import { t, words } from './i18n.js';

export const GRID = 13;
export const TURTLE_START = 4 * GRID + 4;
export const X = 0;
export const Y = 1;
export const HEADING = 2;
export const SIGNAL = 3;
const REMAINING = 4;

const directions = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const modulo = (number, modulus) => ((number % modulus) + modulus) % modulus;

export const instruction = (op, value, source = null, group = null) => ({ op, value, source, group });

export class Machine {
  constructor(program, turtle = false) {
    this.program = program;
    this.ram = new Uint8Array(5);
    this.pixels = new Uint8Array(GRID * GRID);
    this.acc = 0;
    this.out = 0;
    this.pc = 0;
    this.phase = 'Fetch';
    this.halted = false;
    this.current = null;
    this.last = null;
    this.message = t('Ready to fetch the first instruction.');
    if (turtle) {
      this.ram[X] = TURTLE_START % GRID;
      this.ram[Y] = Math.floor(TURTLE_START / GRID);
      this.pixels[TURTLE_START] = 1;
    }
  }

  stepPhase() {
    if (this.halted) return;
    if (this.phase === 'Fetch') {
      this.current = this.program[this.pc++];
      this.phase = 'Decode';
      this.message = t('Fetched {instruction} from program memory.', { instruction: formatInstruction(this.current) });
    } else if (this.phase === 'Decode') {
      this.phase = 'Execute';
      this.message = t('Decoded {instruction}. Ready to execute.', { instruction: formatInstruction(this.current) });
    } else {
      this.execute(this.current);
      this.last = this.current;
      this.current = null;
      this.phase = 'Fetch';
    }
  }

  stepInstruction() {
    if (this.halted) return;
    do {
      this.stepPhase();
    } while (this.phase !== 'Fetch');
  }

  stepCommand() {
    if (this.halted) return;
    const group = (this.current || this.program[this.pc]).group;
    do {
      this.stepInstruction();
    } while (!this.halted && this.program[this.pc].group === group);
  }

  execute({ op, value }) {
    switch (op) {
      case 'SET':
        this.acc = value;
        this.message = t('Loaded {value} into the accumulator.', { value });
        break;
      case 'ADD':
        this.acc = modulo(this.acc + value, 256);
        this.message = t('Accumulator now holds {value}.', { value: this.acc });
        break;
      case 'LOAD':
        this.acc = this.ram[value];
        this.message = t('Copied RAM[{address}] into the accumulator.', { address: value });
        break;
      case 'STORE':
        this.ram[value] = this.acc;
        this.message = t('Copied {value} into RAM[{address}].', { value: this.acc, address: value });
        break;
      case 'DX':
      case 'DY': {
        const delta = directions[this.ram[HEADING]][op === 'DX' ? 0 : 1];
        this.acc = modulo(this.acc + delta, GRID);
        this.message = t('Added {delta} to the coordinate, wrapping at the grid edge.', { delta });
        break;
      }
      case 'MOD':
        this.acc = modulo(this.acc, value);
        this.message = t('Wrapped the heading to {heading}.', { heading: this.acc });
        break;
      case 'OUT':
        this.out = this.acc;
        this.message = t('Copied {value} into the output register.', { value: this.acc });
        break;
      case 'PLOT': {
        const x = this.ram[X];
        const y = this.ram[Y];
        this.pixels[y * GRID + x] = 1;
        this.message = t('Wrote a 1 at display pixel ({x}, {y}).', { x, y });
        break;
      }
      case 'JZ':
        if (this.acc !== 0) {
          this.message = t('The accumulator is not zero. Continue to the next address.');
          break;
        }
        this.pc = value;
        this.message = t('Jumped to address {address}.', { address: value });
        break;
      case 'JMP':
        this.pc = value;
        this.message = t('Jumped to address {address}.', { address: value });
        break;
      case 'HALT':
        this.halted = true;
        this.message = t('Program finished.');
        break;
    }
  }
}

const names = {
  SET: 'LOAD', LOAD: 'READ', STORE: 'STORE', ADD: 'ADD',
  OUT: 'OUT', PLOT: 'PLOT', MOD: 'WRAP', HALT: 'STOP',
  JMP: 'JUMP', JZ: 'IF ZERO, JUMP'
};

export function formatInstruction({ op, value }) {
  if (op === 'DX' || op === 'DY') return t('ADD') + ' ' + op;
  if (op === 'LOAD' || op === 'STORE') return t(names[op]) + ' [' + value + ']';
  return value === undefined ? t(names[op]) : t(names[op]) + ' ' + value;
}

export function countdownProgram(value) {
  return [
    instruction('SET', value),
    instruction('JZ', 5),
    instruction('OUT'),
    instruction('ADD', -1),
    instruction('JMP', 1),
    instruction('HALT')
  ];
}

export function arithmeticProgram(first, second, store = false) {
  return [
    instruction('SET', first),
    instruction('ADD', second),
    ...(store ? [instruction('STORE', 0)] : []),
    instruction('OUT'),
    instruction('HALT')
  ];
}

export function compileTurtle(source) {
  if (source.length > 4000) throw new Error(t('Keep the program under 4,000 characters.'));
  const tokens = source.split('\n').flatMap((row, index) =>
    [...row.split(';')[0].matchAll(/\[|\]|[^\s[\]]+/g)].map(match => ({
      value: match[0].toUpperCase(), line: index + 1
    }))
  );
  if (!tokens.length) throw new Error(t('Type a command, such as {example}.', { example: words().forward + ' 1' }));
  let cursor = 0;
  const readNumber = (command, max) => {
    const token = tokens[cursor++];
    if (!token || !/^\d+$/.test(token.value) || Number(token.value) > max) {
      throw new Error(t('Line {line} needs a whole number from 0 to {max}.', { line: command.line, max }));
    }
    return Number(token.value);
  };
  function readCommands(depth) {
    const commands = [];
    while (cursor < tokens.length) {
      const command = tokens[cursor++];
      if (command.value === ']' && depth > 0) return commands;
      if (['FORWARD', 'FD', 'AVANCE'].includes(command.value)) {
        const fromSignal = ['SIGNAL', 'SINAL'].includes(tokens[cursor]?.value);
        if (fromSignal) cursor++;
        const count = fromSignal ? null : readNumber(command, 30);
        commands.push({ ...command, kind: 'move', count, argument: count ?? tokens[cursor - 1].value });
      } else if (['RIGHT', 'RT', 'LEFT', 'LT', 'DIREITA', 'ESQUERDA'].includes(command.value)) {
        const angle = readNumber(command, 360);
        if (angle % 90) throw new Error(t('Line {line} needs a turn in multiples of 90 degrees.', { line: command.line }));
        const sign = ['LEFT', 'LT', 'ESQUERDA'].includes(command.value) ? -1 : 1;
        commands.push({ ...command, kind: 'turn', count: modulo(sign * angle / 90, 4), argument: angle });
      } else if (['REPEAT', 'REPITA'].includes(command.value)) {
        const count = readNumber(command, 20);
        if (depth === 6) throw new Error(t('Use at most six nested repeat commands.'));
        if (tokens[cursor++]?.value !== '[') throw new Error(t('Add [ after the repeat count on line {line}.', { line: command.line }));
        commands.push({ ...command, kind: 'repeat', count, body: readCommands(depth + 1) });
      } else {
        throw new Error(t('Unknown command on line {line}. Try {commands}.', { line: command.line, commands: Object.values(words()).join(', ') }));
      }
    }
    if (depth) throw new Error(t('Add ] to finish the repeat command.'));
    return commands;
  }
  const commands = readCommands(0);
  const program = [];
  let group = 0;
  let expandedCommands = 0;
  function emit(commandsToExpand) {
    for (const command of commandsToExpand) {
      if (++expandedCommands > 1500 || program.length > 4000) {
        throw new Error(t('This program is too long after repeating. Try fewer steps or repeats.'));
      }
      if (command.kind === 'repeat') {
        for (let i = 0; i < command.count; i++) emit(command.body);
        continue;
      }
      group++;
      const start = program.length;
      const add = (op, value) => program.push(instruction(op, value, command.line, group));
      if (command.kind === 'turn') {
        add('LOAD', HEADING);
        add('ADD', command.count);
        add('MOD', 4);
        add('STORE', HEADING);
      } else {
        const moveOneCell = () => {
          add('LOAD', X);
          add('DX');
          add('STORE', X);
          add('LOAD', Y);
          add('DY');
          add('STORE', Y);
          add('PLOT');
        };
        if (command.count === null) {
          add('LOAD', SIGNAL);
          add('STORE', REMAINING);
          const check = program.length;
          add('JZ', 0);
          moveOneCell();
          add('LOAD', REMAINING);
          add('ADD', -1);
          add('STORE', REMAINING);
          add('JMP', check);
          program[check].value = program.length;
        } else {
          for (let i = 0; i < command.count; i++) moveOneCell();
        }
      }
      // Keep the original command with its first instruction, including each repeat.
      if (program.length > start) program[start].command = command.value + ' ' + command.argument;
    }
  }
  emit(commands);
  if (program.length > 4000) throw new Error(t('This program is too long after repeating. Try fewer steps or repeats.'));
  program.push(instruction('HALT'));
  return program;
}
