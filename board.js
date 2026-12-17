import { Machine, SIGNAL, instruction, compileTurtle } from './machine.js';
import { words } from './i18n.js';

const storageKey = 'computer-workshop:board-v1';
export const stageCount = 5;
export const rules = ['both', 'either', 'dark'];

export function starterProgram(language) {
  const { forward, signal, right } = words(language);
  return `${forward} ${signal}\n${right} 90\n${forward} 2`;
}

const starterTrails = new Set([starterProgram('en'), starterProgram('pt-BR')]);

function fresh() {
  return {
    installed: 0, tested: 0, power: false, lampSwitch: false,
    switches: [0, 0, 0], rule: 'both', observed: 0, ram: null, flash: null, output: null,
    cpuInput: null, cpuSteps: 0, draft: null, drawProgram: null, drawInput: null, drawSteps: 0
  };
}

function number(value, max, fallback = null) {
  return Number.isInteger(value) && value >= 0 && value <= max ? value : fallback;
}

function programText(value) {
  return typeof value === 'string' && value.length <= 4000 ? value : null;
}

function read(storage) {
  const next = fresh();
  try {
    const saved = JSON.parse(storage?.getItem(storageKey));
    if (!saved) return next;
    next.installed = number(saved.installed, stageCount, 0);
    next.tested = number(saved.tested, next.installed, 0);
    next.power = next.installed > 0 && saved.power === true;
    next.lampSwitch = saved.lampSwitch === true;
    next.switches = next.switches.map((_, i) => number(saved.switches?.[i], 1, 0));
    next.rule = rules.includes(saved.rule) ? saved.rule : next.rule;
    next.observed = number(saved.observed, 3, 0);
    next.flash = number(saved.flash, 7);
    next.ram = next.power ? number(saved.ram, 7) : null;
    next.output = next.power ? number(saved.output, 8) : null;
    next.cpuInput = next.power ? number(saved.cpuInput, 7) : null;
    next.cpuSteps = number(saved.cpuSteps, 4, 0);
    next.draft = programText(saved.draft);
    next.drawProgram = programText(saved.drawProgram);
    next.drawInput = next.power ? number(saved.drawInput, 8) : null;
    next.drawSteps = number(saved.drawSteps, 100000, 0);
  } catch {
    // The board also works with storage disabled.
  }
  return next;
}

function numberProgram() {
  return [instruction('LOAD', 0), instruction('ADD', 1), instruction('OUT'), instruction('HALT')];
}

export class Board {
  // Keep the guide across language changes, outside the saved machine state.
  trial = null;

  constructor(storage) {
    this.storage = storage;
    this.state = read(storage);
    this.viewStage = this.stage;
    this.unplugged = false;
    this.cpu = null;
    this.drawing = null;
    if (this.state.cpuInput !== null) {
      this.cpu = this.makeCPU(this.state.cpuInput);
      for (let i = 0; i < this.state.cpuSteps && !this.cpu.halted; i++) this.cpu.stepInstruction();
    }
    if (this.state.drawProgram && this.state.drawInput !== null) {
      try {
        this.drawing = this.makeDrawing(this.state.drawProgram, this.state.drawInput);
        for (let i = 0; i < this.state.drawSteps && !this.drawing.halted; i++) this.drawing.stepInstruction();
      } catch {
        this.state.drawProgram = this.state.drawInput = null;
        this.state.drawSteps = 0;
      }
    }
  }

  get stage() {
    return Math.min(this.state.tested + 1, stageCount);
  }

  get connected() {
    return this.state.installed - Number(this.unplugged);
  }

  get trailComplete() {
    const drawing = this.drawing;
    // HALT ends the program without moving Tico or marking another star.
    return Boolean(drawing && (drawing.halted || drawing.program[drawing.pc]?.op === 'HALT'));
  }

  get starterTrail() {
    // A saved program can be in either language, even after a language change.
    return starterTrails.has(this.state.drawProgram) && (!this.trial || this.trial.starter);
  }

  get signal() {
    return this.state.switches.reduce((value, bit) => value * 2 + bit, 0);
  }

  get lamp() {
    if (!this.state.power || !this.connected) return false;
    if (this.connected === 1) return this.state.lampSwitch;
    const [a, b] = this.state.switches;
    return Boolean(this.state.rule === 'both' ? a && b : this.state.rule === 'either' ? a || b : !a);
  }

  save() {
    try { this.storage?.setItem(storageKey, JSON.stringify(this.state)); } catch { /* Keep this visit's state. */ }
  }

  restart() {
    this.state = fresh();
    this.trial = null;
    this.viewStage = 1;
    this.unplugged = false;
    this.cpu = this.drawing = null;
    this.save();
  }

  attach() {
    if (this.state.installed !== this.state.tested || this.state.installed === stageCount) return false;
    this.unplugged = false;
    this.state.installed++;
    this.check();
    return true;
  }

  compare() {
    if (this.state.installed) this.unplugged = !this.unplugged;
  }

  check() {
    const state = this.state;
    if (!this.unplugged && state.installed > state.tested && state.power) {
      if (this.stage === 2) state.observed |= this.lamp ? 2 : 1;
      const demonstrated = [
        this.lamp,
        state.observed === 3,
        state.ram !== null && state.ram !== this.signal,
        state.output !== null,
        this.drawing?.last?.op === 'PLOT' || this.drawing?.pixels.reduce((count, bit) => count + bit, 0) > 1
      ][this.stage - 1];
      if (demonstrated) state.tested++;
    }
    this.save();
  }

  flipPower() {
    if (!this.connected) return;
    this.state.power = !this.state.power;
    if (!this.state.power) {
      this.state.ram = this.state.output = this.state.cpuInput = this.state.drawInput = null;
      this.state.cpuSteps = this.state.drawSteps = 0;
      this.cpu = this.drawing = null;
    }
    this.check();
  }

  flipLampSwitch() {
    if (this.connected !== 1) return;
    this.state.lampSwitch = !this.state.lampSwitch;
    this.check();
  }

  flipBit(index) {
    if (this.connected < 2 || ![0, 1, 2].includes(index)) return;
    this.state.switches[index] ^= 1;
    this.check();
  }

  setRule(rule) {
    if (this.connected < 2 || !rules.includes(rule)) return;
    if (this.state.tested < 2 && this.state.rule !== rule) this.state.observed = 0;
    this.state.rule = rule;
    this.check();
  }

  capture() {
    if (this.connected < 3 || !this.state.power) return;
    this.state.ram = this.signal;
    this.check();
  }

  saveToFlash() {
    if (this.connected < 3 || !this.state.power || this.state.ram === null) return;
    this.state.flash = this.state.ram;
    this.save();
  }

  restoreFlash() {
    if (this.connected < 3 || !this.state.power || this.state.flash === null) return;
    this.state.ram = this.state.flash;
    this.check();
  }

  makeCPU(value) {
    const cpu = new Machine(numberProgram());
    cpu.ram[0] = value;
    return cpu;
  }

  startCPU() {
    if (this.connected < 4 || !this.state.power || this.state.ram === null) return;
    this.state.cpuInput = this.state.ram;
    this.state.cpuSteps = 0;
    this.cpu = this.makeCPU(this.state.cpuInput);
    this.save();
  }

  stepCPU() {
    if (this.connected < 4 || !this.state.power || !this.cpu || this.cpu.halted) return;
    this.cpu.stepInstruction();
    this.state.cpuSteps++;
    if (this.cpu.last.op === 'OUT') this.state.output = this.cpu.out;
    this.check();
  }

  makeDrawing(text, value) {
    const machine = new Machine(compileTurtle(text), true);
    machine.ram[SIGNAL] = value;
    return machine;
  }

  loadDrawing(text) {
    if (this.connected < 5 || !this.state.power || this.state.output === null) return;
    const drawing = this.makeDrawing(text, this.state.output);
    this.drawing = drawing;
    this.state.drawProgram = text;
    this.state.drawInput = this.state.output;
    this.state.drawSteps = 0;
    this.save();
  }

  stepDrawing(command = false) {
    if (this.connected < 5 || !this.state.power || !this.drawing || this.drawing.halted) return;
    const machine = this.drawing;
    const group = machine.program[machine.pc].group;
    do {
      machine.stepInstruction();
      this.state.drawSteps++;
    } while (command && !machine.halted && machine.program[machine.pc].group === group);
    this.check();
  }
}
