import { adderDrawing, circuitDrawing, parcelDrawing, processorDrawing, turtleDrawing } from './drawings.js';
import { Machine, X, Y, HEADING, arithmeticProgram, countdownProgram, compileTurtle, formatInstruction } from './machine.js';

import { escapeHTML, section, tiles, tile, action, panel, bind } from './lab-ui.js';
import { t, words } from './i18n.js';
import { relay, storyGate, latch, clock, routeLab, instructionLab } from './story-labs.js';

function power(root) {
  let closed = false;
  let connected = true;
  const ui = panel(root, action('switch', t('Close switch'), true) + action('battery', t('Disconnect battery')));
  function update() {
    ui.stage.innerHTML = circuitDrawing(closed, connected);
    ui.label('switch', t(closed ? 'Open switch' : 'Close switch'));
    ui.label('battery', t(connected ? 'Disconnect battery' : 'Connect battery'));
    ui.status(t(closed && connected ? 'The loop is complete. The bulb is lit!'
      : connected ? 'Switch open. The bulb is dark.' : 'Battery disconnected. The bulb is dark.'));
  }
  bind(root, id => {
    if (id === 'switch') closed = !closed;
    if (id === 'battery') connected = !connected;
    update();
  });
  update();
}

function binary(root, codebook = false) {
  const bits = [0, 0, 0];
  const weights = [4, 2, 1];
  const messages = {
    '000': 'Wait at the station',
    '011': 'Bring a lantern',
    '101': 'Meet at the dock',
    '111': 'Dock is clear'
  };
  let asMessage = false;
  const ui = panel(root, weights.map((weight, index) => action(index, t('{weight} light', { weight }))).join('') +
    (codebook ? action('number', t('Number')) + action('message', t('Station message')) : ''));
  function update() {
    const number = bits.reduce((total, bit, index) => total + bit * weights[index], 0);
    const pattern = bits.join('');
    const message = t(messages[pattern] ?? 'No message in this codebook');
    const label = codebook ? 'One pattern, two ways to read it' : 'Number from the lit places';
    const result = asMessage ? t('Signal {bits}: {message}.', { bits: pattern, message }) :
      t('{bits} in binary = {number} in decimal', { bits: pattern, number });
    ui.stage.innerHTML = section(t(label), tiles(bits.map((bit, index) =>
      tile(t('{weight}s place', { weight: weights[index] }), bit ? '● 1' : '○ 0', Boolean(bit))).join('')) +
      `<p class="bit-table bit-result">${result}</p>`);
    bits.forEach((bit, index) => ui.toggle(index, bit));
    if (codebook) {
      ui.toggle('number', !asMessage);
      ui.toggle('message', asMessage);
    }
    ui.status(asMessage ? result : t('Pattern {bits}. The lit places add up to {number}.', { bits: pattern, number }));
  }
  bind(root, id => {
    if (id === 'number' || id === 'message') asMessage = id === 'message';
    else bits[id] = 1 - bits[id];
    update();
  });
  update();
}

function adder(root) {
  let a = 0;
  let b = 0;
  const character = name => `<svg width="32" height="32" aria-hidden="true"><use href="./assets/crew.svg#${name.toLowerCase()}"/></svg>${name}`;
  const ui = panel(root, action('a', character('Lumi')) + action('b', character('Tico')),
    `<div class="stage-stack">
      <div class="parcels" role="img">
        <span>${t('Crates')}</span><span>${t('Loose parcels')}</span>
        ${parcelDrawing()}
        <strong class="crate-count"></strong><strong class="loose-count"></strong>
      </div>
      <p class="bit-table"></p>
      <details class="peek"><summary>${t('Peek at the adder')}</summary><div class="diagram-stack"></div></details>
    </div>`);
  const parcels = ui.stage.querySelector('.parcels');
  function update() {
    const sum = a ^ b;
    const carry = a & b;
    parcels.setAttribute('aria-label', `${t('Crates')}: ${carry}. ${t('Loose parcels')}: ${sum}.`);
    parcels.classList.toggle('packed', Boolean(carry));
    parcels.querySelector('.parcel-lumi').toggleAttribute('hidden', !a);
    parcels.querySelector('.parcel-tico').toggleAttribute('hidden', !b);
    parcels.querySelector('.crate-count').textContent = carry;
    parcels.querySelector('.loose-count').textContent = sum;
    ui.stage.querySelector('.bit-table').textContent = t('{a} + {b} = {total} → {bits} in binary', {
      a, b, total: a + b, bits: '' + carry + sum
    });
    ui.stage.querySelector('.diagram-stack').innerHTML = adderDrawing(a, b);
    ui.toggle('a', a);
    ui.toggle('b', b);
    ui.status(carry ? t('Both parcels are in one crate!') :
      sum ? t('{name} has one loose parcel.', { name: a ? 'Lumi' : 'Tico' }) :
      t('Tap Lumi or Tico.'));
  }
  bind(root, id => {
    if (id === 'a') a = 1 - a;
    if (id === 'b') b = 1 - b;
    update();
  });
  update();
}

function memory(root) {
  const ram = [0, 0, 0, 0];
  let address = 0;
  let input = 0;
  const ui = panel(root, ram.map((_, index) => action('address-' + index, t('Address {address}', { address: index }))).join('') +
    action('input', t('Input: {bit}', { bit: 0 })) + action('write', t('Write bit'), true),
  '<div class="lockers"></div>');
  function update(message) {
    ui.stage.querySelector('.lockers').innerHTML = section(t('RAM cells'), tiles(ram.map((bit, index) =>
      tile(t('Address {address}', { address: index }), bit, address === index)).join('')));
    ui.label('input', t('Input: {bit}', { bit: input }));
    ram.forEach((_, index) => ui.toggle('address-' + index, address === index));
    ui.status(message || t('Reading address {address}. Stored bit: {bit}.', { address, bit: ram[address] }));
  }
  bind(root, id => {
    let message;
    if (id === 'input') {
      input = 1 - input;
      message = t('Input changed to {input}. Address {address} still stores {bit}.', { input, address, bit: ram[address] });
    } else if (id === 'write') {
      ram[address] = input;
      message = t('Wrote {bit} to address {address}.', { bit: input, address });
    } else {
      address = Number(id.slice('address-'.length));
    }
    update(message);
  });
  update();
}

function persistence(root) {
  const drawings = ['●', '▲', '✦', '◆'];
  let powered = true;
  let working = null;
  let saved = null;
  let nextDrawing = 0;
  const ui = panel(root, action('edit', t('Edit drawing'), true) + action('save', t('Save copy')) +
    action('load', t('Load saved copy')) + action('power', t('Switch off')));
  function update(message) {
    ui.stage.innerHTML = section(t(powered ? 'Power is on' : 'Power is off'), tiles(
      tile(t('Working RAM'), powered ? working ?? t('Empty') : '—', powered && working !== null) +
      tile(t('Startup ROM'), powered ? t('START') : '—', powered) +
      tile(t('Saved flash'), powered ? saved ?? t('Empty') : '—', powered && saved !== null)
    ));
    ui.label('power', powered ? t('Switch off') : t('Switch on'));
    ui.get('edit').disabled = !powered;
    ui.get('save').disabled = !powered || working === null;
    ui.get('load').disabled = !powered || saved === null;
    ui.status(message);
  }
  bind(root, id => {
    if (id === 'edit') {
      working = drawings[nextDrawing++ % drawings.length];
      update(t('You drew {drawing} in working RAM.', { drawing: working }));
    } else if (id === 'save') {
      saved = working;
      update(t('Saved {drawing} to flash.', { drawing: saved }));
    } else if (id === 'load') {
      working = saved;
      update(t('Loaded {drawing} from flash into working RAM.', { drawing: working }));
    } else {
      powered = !powered;
      if (!powered) working = null;
      update(t(powered ? 'The machine read START from ROM. Working RAM is empty.'
        : 'Power is off. The working drawing is gone.'));
    }
  });
  update(t('Edit a drawing, then decide whether to save it.'));
}

const bitString = (value, width) => value.toString(2).padStart(width, '0');

function pixelStrip(value) {
  return section(t('8 output pixels'), `<div class="pixel-strip" role="img" aria-label="${t('Output bit pattern {bits}', { bits: bitString(value, 8) })}">` +
    [...bitString(value, 8)].map(bit => `<span class="${bit === '1' ? 'on' : ''}" aria-hidden="true">${bit}</span>`).join('') + '</div>');
}

function listing(machine, decision = null) {
  const active = machine.current ? machine.pc - 1 : machine.pc;
  const last = machine.last ? machine.program.indexOf(machine.last) : -1;
  const start = Math.max(0, Math.min(active - 2, machine.program.length - 5));
  return `<ol class="listing" aria-label="${t('Program memory')}" start="${start + 1}">${machine.program.slice(start, start + 6).map((item, index) => {
    const address = start + index;
    const next = !machine.halted && address === active;
    const origin = decision && address === decision.from;
    const destination = decision && address === decision.to;
    return `<li class="${next ? 'next-instruction' : ''} ${address === last ? 'last-instruction' : ''}${origin ? ' branch-origin' : ''}${destination ? ' branch-destination' : ''}"${next ? ' aria-current="step"' : ''}>
      <span class="address">${address}</span><code>${formatInstruction(item)}</code>
      ${origin || destination ? `<span class="branch-label">${t(origin ? 'From' : 'To')}</span>` : ''}</li>`;
  }).join('')}</ol>`;
}

function readouts(machine, turtle = false) {
  const state = tile(t('Next address'), machine.halted ? '—' : machine.pc) +
    tile(t('Accumulator'), machine.acc, true) +
    (turtle ? tile('RAM[0] · X', machine.ram[0]) + tile('RAM[1] · Y', machine.ram[1]) + tile(t('RAM[2] · Heading'), machine.ram[2])
      : tile('RAM[0]', machine.ram[0]) + tile(t('Output'), machine.out));
  return section(t('Inside the CPU'), tiles(state)) +
    `<p class="bit-table">${t('Accumulator bits: {bits}', { bits: bitString(machine.acc, 8) })}</p>`;
}

const cpuSteps = {
  SET: ['The CPU will put {value} in the accumulator.', 'The accumulator changed from {previous} to {acc}.'],
  ADD: ['The CPU will add {acc} and {value}.', '{previous} + {value} = {acc}. The accumulator holds {acc} and the output still shows {out}.'],
  STORE: ['The CPU will copy {acc} to slot {value} in RAM.', 'Both the accumulator and RAM[{value}] now hold {acc}.'],
  OUT: ['The CPU will send {acc} to the output.', 'The output now shows {out}.'],
  HALT: ['This instruction tells the CPU to stop.', 'The program is over. The CPU worked out the answer before it showed {out} on the output.']
};

function cpuMessage(machine, previous) {
  const { current, last, acc, out } = machine;
  if (!current && !last) return t('The accumulator starts at {acc}. Watch it as you step.', { acc });
  // The machine stores the next phase. Describe the one the learner just saw.
  if (machine.phase === 'Decode') {
    return t('Fetch') + ' · ' + t('The CPU read the instruction on line {line}. The accumulator still holds {acc}.',
      { line: machine.pc - 1, acc });
  }
  const { op, value } = current || last;
  if (!cpuSteps[op]) return machine.message;
  const [plan, result] = cpuSteps[op];
  return t(current ? 'Decode' : 'Execute') + ' · ' + t(current ? plan : result, { acc, previous, value, out });
}

// A decision belongs to the executed instruction, not the PC shown during Fetch.
function countdownDecision(machine, executed) {
  if (!executed || !machine.last || !['JZ', 'JMP'].includes(machine.last.op)) return null;
  const from = machine.program.indexOf(machine.last);
  const to = machine.pc;
  if (from < 0) return null;
  const values = { from, to, acc: machine.acc, out: machine.out };
  const message = t(machine.last.op === 'JMP'
    ? '{from} → {to}. JUMP always goes back to the test. The accumulator is {acc}.'
    : machine.acc !== 0
      ? '{from} → {to}. The accumulator is {acc}, not zero. No jump.'
      : '{from} → {to}. The accumulator is zero. Jump to STOP without writing to the output, which still shows {out}.', values);
  return { from, to, message };
}

function arithmeticLab(root, mode) {
  const pixels = mode === 'pixels';
  const countdown = mode === 'branch';
  let second = 3;
  const program = () => countdown ? countdownProgram(second) : arithmeticProgram(2, second, !pixels);
  let machine = new Machine(program());
  const phaseFirst = mode === 'cpu';
  const step = action('step', t('Step instruction'), !phaseFirst);
  const phase = action('phase', t('Step phase'), phaseFirst);
  const ui = panel(root, (phaseFirst ? phase + step : step + phase) +
    action('reset', t('Reset')) + (pixels || countdown ? action('operand', '') : ''));
  function update(previous, executed = false) {
    const decision = countdown ? countdownDecision(machine, executed) : null;
    const message = decision?.message ?? (phaseFirst ? cpuMessage(machine, previous) : machine.message);
    ui.stage.innerHTML = `<div class="stage-stack cpu-panel">${section(t('Program memory'), listing(machine, decision))}
      ${readouts(machine)}${pixels ? pixelStrip(machine.out) : ''}
      <div class="diagram-stack">${processorDrawing(machine, false, message)}</div>
      <p class="figure-note">${t('Next phase: {phase}', { phase: t(machine.halted ? 'Stopped' : machine.phase) })}</p></div>`;
    ui.get('step').disabled = machine.halted;
    ui.get('phase').disabled = machine.halted;
    if (pixels) ui.label('operand', t(second === 3 ? 'Use 2 + 4' : 'Use 2 + 3'));
    if (countdown) ui.label('operand', t('Starting count: {value}', { value: second }));
    ui.status(message);
  }
  bind(root, id => {
    const previous = machine.acc;
    const executed = (id === 'step' || (id === 'phase' && machine.phase === 'Execute')) && !machine.halted;
    if (id === 'step') machine.stepInstruction();
    if (id === 'phase') machine.stepPhase();
    if (id === 'operand') second = countdown ? (second + 1) % 5 : second === 3 ? 4 : 3;
    if (id === 'reset' || id === 'operand') machine = new Machine(program());
    update(previous, executed);
  });
  update();
}

function turtle(root, mode, draft, previousDrawings) {
  const inspect = mode === 'capstone';
  const { forward, right, repeat } = words();
  const starter = mode === 'repeat'
    ? repeat + ' 4 [\n  ' + forward + ' 4\n  ' + right + ' 90\n]'
    : forward + (inspect ? ' 1' : ' 2') + '\n' + right + ' 90\n' + forward + (inspect ? ' 2' : ' 1');
  let loadedSource = starter;
  let machine = new Machine(compileTurtle(loadedSource), true);
  let timer = null;
  const ui = panel(root, (inspect ? action('step', t('Step instruction'), true) : '') +
    action('command', t('Step command'), !inspect) + action('run', t('Run')) + action('reset', t('Reset')) +
    (inspect ? action('phase', t('Step phase')) : action('compare', t('Compare drawings'))),
  `<div class="stage-stack">
    <div class="console">
      <div><label for="program" class="caption turtle-help">${t('Your program')}</label>
        <textarea id="program" aria-describedby="code-help program-draft-status" spellcheck="false" autocomplete="off" autocapitalize="characters" maxlength="4000"></textarea>
        <button class="button" type="button" data-action="load">${t('Load program')}</button>
        <button class="button" type="button" data-action="restore-text" hidden>${t('Restore loaded text')}</button>
        <p id="program-draft-status" class="turtle-help" hidden></p>
        <p id="code-help" class="turtle-help">${t(mode === 'turtle' ? 'FORWARD 1–30 · RIGHT or LEFT 90' : 'FORWARD 1–30 · RIGHT or LEFT 90 · REPEAT 4 [ … ]')}</p>
        <p class="caption turtle-help">${t('Loaded source')}</p>
        <ol class="source-view" aria-label="${t('Loaded source')}"></ol>
      </div>
      ${inspect ? '<div class="inspector-board"><div class="turtle-screen"></div><div class="cell-counts"></div></div>' : '<div class="turtle-screen"></div>'}
    </div>
    ${inspect ? '<div class="cpu-panel"></div>' : '<div class="position"></div>'}
  </div>`);
  const editor = ui.stage.querySelector('textarea');
  const sourceView = ui.stage.querySelector('.source-view');
  const draftStatus = ui.stage.querySelector('#program-draft-status');
  const restoreText = ui.stage.querySelector('[data-action="restore-text"]');
  const loadButton = ui.stage.querySelector('[data-action="load"]');
  const screen = ui.stage.querySelector('.turtle-screen');
  const compare = ui.get('compare');
  let comparing = false;
  function drawScreen() {
    const previous = comparing ? previousDrawings.get(mode) : null;
    screen.innerHTML = turtleDrawing(machine, null, false, previous);
    if (!compare) return;
    compare.hidden = !previousDrawings.has(mode);
    ui.toggle('compare', comparing);
    if (previous) {
      screen.insertAdjacentHTML('beforeend', `<div class="trail-key">
        <span>${t('Before')}</span><span>${t('Now')}</span>
      </div>`);
    }
  }
  // A draft can be different from the code last loaded into the CPU.
  // Preserve that distinction when the lesson is reopened or its language changes.
  const saved = typeof draft === 'string' ? { text: draft, loadedSource: draft } : draft;
  if (saved !== undefined) {
    editor.dataset.edited = '';
    try {
      machine = new Machine(compileTurtle(saved.loadedSource), true);
      loadedSource = saved.loadedSource;
    } catch {
      // Keep the starter loaded if an older draft could not be compiled.
    }
  }
  editor.value = saved?.text ?? loadedSource;
  editor.dataset.loadedSource = loadedSource;
  const hasDraft = () => editor.value !== loadedSource;
  const draftMessage = () => t('Program edited. Press Load program to use your changes.');
  let loadError = '';
  function stop() {
    clearInterval(timer);
    timer = null;
  }
  let prior;
  function explainStep(painted) {
    const { op, value } = machine.last;
    const { ram, acc } = machine;
    if (op === 'PLOT') {
      return painted === prior.painted ? t('This cell was already painted.')
        : t('The screen painted Tico’s square. He stayed in column {x}, row {y}.', { x: ram[X], y: ram[Y] });
    }
    if (op === 'DX' || op === 'DY') {
      const column = op === 'DX';
      const old = ram[column ? X : Y];
      if (old === acc) return t(column ? 'Tico is moving up or down, so the column stays at {n}.' : 'Tico is moving sideways, so the row stays at {n}.', { n: acc });
      return t(column ? 'The CPU worked out the next column, {n}. Tico is still in column {old}.'
        : 'The CPU worked out the next row, {n}. Tico is still in row {old}.', { old, n: acc });
    }
    if (op !== 'LOAD' && op !== 'STORE') return;
    if (value === HEADING) {
      const heading = t(['East', 'South', 'West', 'North'][ram[HEADING]]);
      return t(op === 'LOAD' ? 'Tico is facing {heading}.' : 'Tico turned to face {heading} without changing squares.', { heading });
    }
    if (value !== X && value !== Y) return;
    const column = value === X;
    const old = column ? prior.x : prior.y;
    if (op === 'LOAD') return t(column ? 'The CPU reads Tico’s column from RAM[0]. He’s in column {n}.'
      : 'The CPU reads Tico’s row from RAM[1]. He’s in row {n}.', { n: acc });
    if (old === acc) return t(column ? 'The CPU saved {n} in RAM[0] again. Tico stayed in the same column.'
      : 'The CPU saved {n} in RAM[1] again. Tico stayed in the same row.', { n: acc });
    return t(column ? 'The CPU saved {n} in RAM[0]. Tico moved from column {old} to column {n}. Is his new square painted yet?'
      : 'The CPU saved {n} in RAM[1]. Tico moved from row {old} to row {n}. Is his new square painted yet?', { old, n: acc });
  }

  function update(message, singleInstruction = false) {
    const source = (machine.current || machine.last)?.source;
    const lines = loadedSource.split('\n');
    const start = Math.max(0, Math.min((source ?? 1) - 2, lines.length - 4));
    sourceView.innerHTML = lines.slice(start, start + 5).map((line, index) => {
      const number = start + index + 1;
      const active = number === source;
      return `<li${active ? ' class="active-source" aria-current="step"' : ''}>${number} · ${escapeHTML(line)}</li>`;
    }).join('');
    drawScreen();
    if (inspect) {
      const position = t('Column {x}, row {y}', { x: machine.ram[0], y: machine.ram[1] });
      const painted = machine.pixels.reduce((sum, bit) => sum + bit, 0);
      const sameRun = prior?.machine === machine;
      ui.stage.querySelector('.cell-counts').innerHTML =
        tile(t('Stored position'), position, sameRun && prior.position !== position) +
        tile(t('Painted cells'), painted, sameRun && prior.painted !== painted);
      if (!message && singleInstruction && sameRun && machine.phase === 'Fetch' && machine.last) {
        message = explainStep(painted);
      }
      prior = { machine, position, painted, x: machine.ram[X], y: machine.ram[Y] };
      ui.stage.querySelector('.cpu-panel').innerHTML = section(t('Program memory'), listing(machine)) +
        readouts(machine, true) + `<div class="diagram-stack">${processorDrawing(machine, true)}</div>
        <p class="figure-note">${t('Next phase: {phase}', { phase: t(machine.halted ? 'Stopped' : machine.phase) })}</p>`;
    } else {
      ui.stage.querySelector('.position').innerHTML = tiles(
        tile(t('Column'), machine.ram[0]) + tile(t('Row'), machine.ram[1]) +
        tile(t('Facing'), t(['East', 'South', 'West', 'North'][machine.ram[2]]))
      );
    }
    const pending = hasDraft();
    draftStatus.hidden = !pending;
    draftStatus.textContent = pending ? loadError || draftMessage() : '';
    restoreText.hidden = !pending;
    loadButton.classList.toggle('button-primary', pending);
    for (const id of ['command', 'step', 'phase']) {
      if (ui.get(id)) ui.get(id).disabled = pending || machine.halted || timer !== null;
    }
    ui.get('run').disabled = pending || machine.halted;
    ui.get('reset').disabled = pending;
    ui.label('run', t(timer !== null ? 'Pause' : 'Run'));
    ui.status(message || (pending ? loadError || draftMessage() : machine.message));
  }
  editor.addEventListener('input', () => {
    editor.dataset.edited = '';
    if (timer !== null) stop();
    loadError = '';
    editor.removeAttribute('aria-invalid');
    update(hasDraft() ? draftMessage() : t('The loaded text is restored.'));
  });
  bind(root, id => {
    if (id === 'compare') {
      comparing = !comparing;
      drawScreen();
      return;
    }
    if (id === 'restore-text') {
      editor.value = loadedSource;
      loadError = '';
      editor.removeAttribute('aria-invalid');
      update(t('The loaded text is restored.'));
      editor.focus();
      return;
    }
    if (id === 'load') {
      stop();
      try {
        const compiled = compileTurtle(editor.value);
        if (compare && editor.value !== loadedSource && machine.pixels.reduce((sum, bit) => sum + bit, 0) > 1) {
          previousDrawings.set(mode, machine.pixels.slice());
        }
        loadedSource = editor.value;
        editor.dataset.loadedSource = loadedSource;
        loadError = '';
        machine = new Machine(compiled, true);
        editor.removeAttribute('aria-invalid');
        update(t(inspect ? 'Program loaded. Try Step instruction.' : 'Program loaded. Choose Step command or Run.'));
      } catch (error) {
        editor.setAttribute('aria-invalid', 'true');
        loadError = error.message + ' ' + t('The previous program is still loaded.');
        update(loadError);
        editor.focus();
      }
      return;
    }
    if (hasDraft()) return;
    if (id === 'reset') {
      stop();
      machine = new Machine(compileTurtle(loadedSource), true);
    }
    if (id === 'command') machine.stepCommand();
    if (id === 'step') machine.stepInstruction();
    if (id === 'phase') machine.stepPhase();
    if (id === 'run' && timer !== null) {
      stop();
      update(t('Paused.'));
      return;
    }
    if (id === 'run') {
      timer = setInterval(() => {
        machine.stepCommand();
        if (machine.halted) stop();
        update();
      }, 260);
    }
    update(undefined, id === 'step' || id === 'phase');
  });
  update(inspect && !hasDraft() ? t('Program loaded. Try Step instruction.') : undefined);
  return stop;
}

const lab = (title, mount, controlsFirst = false) => ({ title, mount, controlsFirst });

export const labs = {
  power: lab('Circuit playground', power),
  relay: lab('Relay bell', relay),
  gates: lab('Dock gate', root => storyGate(root, 'both'), true),
  either: lab('Dock bell', root => storyGate(root, 'either'), true),
  invert: lab('Night light', root => storyGate(root, 'invert'), true),
  rules: lab('Path light', root => storyGate(root, 'rules'), true),
  bits: lab('Binary light board', root => binary(root)),
  codes: lab('Signal codebook', root => binary(root, true)),
  adder: lab('Parcel counter', adder, true),
  latch: lab('Flag controller', latch, true),
  memory: lab('Memory lockers', memory),
  storage: lab('Power-cycle test bench', persistence),
  clock: lab('Counter clock', clock),
  route: lab('Delivery route', routeLab, true),
  instructions: lab('Instruction decoder', instructionLab, true),
  cpu: lab('Single-step computer', root => arithmeticLab(root, 'cpu'), true),
  branch: lab('Countdown loop', root => arithmeticLab(root, 'branch'), true),
  pixels: lab('Pixel output machine', root => arithmeticLab(root, 'pixels'), true),
  turtle: lab('Text programming desk', (root, draft, previous) => turtle(root, 'turtle', draft, previous), true),
  repeat: lab('Text programming desk', (root, draft, previous) => turtle(root, 'repeat', draft, previous), true),
  capstone: lab('Turtle and CPU inspector', (root, draft) => turtle(root, 'capstone', draft), true)
};
