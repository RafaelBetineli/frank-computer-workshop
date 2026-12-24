import { t, words } from './i18n.js';
import { action, bind, panel, section, tile, tiles } from './lab-ui.js';
import { dockScene, flagDrawing, gateDrawing, latchDrawing, relayDrawing, switchRulesDrawing, turtleDrawing } from './drawings.js';
import { compileTurtle, instruction, Machine, X, Y, HEADING } from './machine.js';

export function relay(root) {
  let signal = false;
  let power = true;
  const ui = panel(root, action('signal', t('Press dock button'), true) + action('battery', t('Toggle bell battery')));
  const update = () => {
    ui.stage.innerHTML = relayDrawing(signal, power);
    ui.label('signal', t(signal ? 'Release dock button' : 'Press dock button'));
    ui.toggle('battery', power);
    ui.status(t(signal ? power ? 'Switch moved. The bell rings!' : 'Switch moved. The bell has no battery.'
      : 'The control signal is off. The bell switch is open.'));
  };
  bind(root, id => {
    if (id === 'signal') signal = !signal;
    if (id === 'battery') power = !power;
    update();
  });
  update();
}

const gateModes = {
  both: {
    labels: ['Lumi’s key', 'Tico’s key'], controls: ['Turn Lumi’s key', 'Turn Tico’s key'],
    result: (a, b) => a && b, outcomes: ['The dock gate stays shut.', 'The dock gate opens.'],
    explanation: 'Both keys complete the same path. Engineers call this AND.', symbol: 'AND'
  },
  either: {
    labels: ['Left button', 'Right button'], controls: ['Left button', 'Right button'],
    result: (a, b) => a || b, outcomes: ['The bell stays quiet.', 'The bell rings!'],
    explanation: 'Either switch completes its own path. Engineers call this OR.', symbol: 'OR'
  },
  invert: {
    labels: ['Bright sensor'], controls: ['Cover sensor'], result: a => !a,
    outcomes: ['The light stays dark.', 'The light shines.'],
    explanation: 'The lamp does the opposite of the bright signal. Engineers call this NOT.', symbol: 'NOT'
  },
  rules: {
    labels: ['Bright sensor', 'Visitor button'], controls: ['Cover sensor', 'Visitor button'],
    result: (a, b) => !a && b, outcomes: ['The light stays dark.', 'The light shines.'],
    explanation: 'First NOT turns bright into dark. Then AND checks for darkness and the visitor.', symbol: 'AND'
  }
};

export function storyGate(root, kind) {
  const mode = gateModes[kind];
  const tests = new Map();
  const single = kind === 'invert';
  const usesSensor = kind === 'rules' || single;
  let a = usesSensor;
  let b = false;
  let outcome = null;
  const ui = panel(root, mode.controls.map((label, index) => action(index ? 'b' : 'a', t(label))).join('') +
    action('test', t('Test this case'), true), `
      <div class="story-stage">
        <div class="story-outcome"></div>
        <div class="story-inputs"></div>
        <div class="case-book"></div>
        <details class="peek" hidden>
          <summary>${t('Look inside the circuit')}</summary>
          <p>${t(mode.explanation)}</p>
          <div class="inside-gate"></div>
        </details>
      </div>`);
  const peek = ui.stage.querySelector('.peek');
  const yesNo = value => t(value ? 'Yes' : 'No');
  const inputValues = () => single ? [a] : [a, b];
  const outcomeText = value => t(mode.outcomes[Number(value)]);

  function update() {
    ui.stage.querySelector('.story-outcome').innerHTML = dockScene(kind, outcome);
    ui.stage.querySelector('.story-inputs').innerHTML = tiles(inputValues().map((bit, index) =>
      tile(t(mode.labels[index]), t(bit ? 'On' : 'Off'), bit)).join(''));
    if (usesSensor) ui.label('a', t(a ? 'Cover sensor' : 'Uncover sensor'));
    else ui.toggle('a', a);
    if (!single) ui.toggle('b', b);

    const count = t('{tested} of {total} cases tested', { tested: tests.size, total: single ? 2 : 4 });
    ui.stage.querySelector('.case-book').innerHTML = `<p class="case-count">${count}</p>` + (tests.size ? `
      <table class="case-table"><caption class="sr-only">${t('Cases you tested')}</caption>
        <thead><tr>${mode.labels.map(label => `<th scope="col">${t(label)}</th>`).join('')}<th scope="col">${t('Output')}</th></tr></thead>
        <tbody>${[...tests.values()].map(({ bits, result }) => `<tr>${bits.map(bit => `<td>${yesNo(bit)}</td>`).join('')}
          <td>${outcomeText(result)}</td></tr>`).join('')}</tbody>
      </table>` : '');

    peek.hidden = !tests.size;
    const dark = Number(!a);
    const result = Number(mode.result(a, b));
    const simpleSwitches = kind === 'both' || kind === 'either';
    const switchView = simpleSwitches ? switchRulesDrawing(kind, a, b) : '';
    const composed = kind === 'rules'
      ? gateDrawing('NOT', Number(a), 0, dark) + `<p class="bit-table">${t('Dark signal')}: <strong>${dark}</strong> → ${t('AND')}</p>`
      : '';
    const firstInput = kind === 'rules' ? dark : Number(a);
    peek.querySelector('.inside-gate').innerHTML = switchView + composed +
      gateDrawing(mode.symbol, firstInput, Number(b), result);
    ui.status(outcome === null ? t('Make a prediction, then test your case.') : outcomeText(outcome) + ' ' + count);
  }

  bind(root, id => {
    if (id === 'test') {
      const bits = inputValues();
      outcome = Boolean(mode.result(a, b));
      tests.set(bits.map(Number).join(''), { bits, result: outcome });
    } else {
      if (id === 'a') a = !a;
      if (id === 'b') b = !b;
      outcome = null;
    }
    update();
  });
  update();
}

export function latch(root) {
  let up = false;
  let pressed = false;
  const ui = panel(root, action('raise', t('Raise flag'), true) + action('release', t('Release button')) +
    action('lower', t('Lower flag')),
  `<div class="story-stage"><div class="flag-view"></div><details class="peek"><summary>${t('Peek at the feedback circuit')}</summary><div class="flag-circuit"></div></details></div>`);
  const update = message => {
    ui.stage.querySelector('.flag-view').innerHTML = flagDrawing(up);
    ui.stage.querySelector('.flag-circuit').innerHTML = latchDrawing(Number(up));
    ui.get('release').disabled = !pressed;
    ui.status(message || t('The flag is {state}. Let go or choose the other signal.', { state: t(up ? 'raised' : 'lowered') }));
  };
  bind(root, id => {
    if (id === 'release') {
      pressed = false;
      update(t('Button released. The flag still holds its state.'));
    } else {
      up = id === 'raise';
      pressed = true;
      update();
    }
  });
  update();
}

export function clock(root) {
  let ticks = 0;
  let value = 0;
  let hold = false;
  const ui = panel(root, action('tick', t('Tap the bell'), true) + action('hold', t('Hold counter')) + action('reset', t('Reset')));
  const update = message => {
    ui.stage.innerHTML = section(t('Counter clock'), tiles(
      tile(t('Clock ticks'), ticks) + tile(t('Counter'), value, !hold) +
      tile(t('Counter bits'), value.toString(2).padStart(3, '0'))
    ));
    ui.toggle('hold', hold);
    if (message) ui.status(message);
  };
  bind(root, id => {
    if (id === 'tick') {
      ticks++;
      if (!hold) value = (value + 1) % 8;
      update(t(hold ? 'The tick arrived, but Hold kept the number at {number}.' : 'One tick moved the counter to {number}.', { number: value }));
    } else if (id === 'reset') {
      ticks = value = 0;
      hold = false;
      update(t('Tap the bell to send one clock tick.'));
    } else {
      hold = !hold;
      update(t(hold ? 'Hold is on. The next tick will not change the counter.' : 'Hold is off. The next tick will count again.'));
    }
  });
  update(t('Tap the bell to send one clock tick.'));
}

export function routeLab(root) {
  const marker = { x: 6, y: 5 };
  const directions = {
    forward: [t('Forward one'), words().forward + ' 1'],
    right: [t('Right turn'), words().right + ' 90'],
    left: [t('Left turn'), words().left + ' 90']
  };
  const plan = [];
  let next = 0;
  let machine = new Machine([], true);
  let trace = [];
  let previous = null;
  let editing = null;
  const headingNames = ['East', 'South', 'West', 'North'];
  const headingArrows = ['→', '↓', '←', '↑'];
  const snapshot = () => ({ x: machine.ram[X], y: machine.ram[Y], heading: machine.ram[HEADING] });
  const finished = () => plan.length > 0 && next === plan.length;
  const rewind = () => {
    next = 0;
    trace = [];
    machine = new Machine([], true);
    editing = null;
  };
  const ui = panel(root, Object.entries(directions).map(([id, [label]]) => action(id, label)).join('') +
    action('step', t('Walk next step'), true) + action('undo', t('Remove last move')) +
    action('reset', t('Start route again')) + action('clear', t('Clear route')));
  const stageButton = id => ui.stage.querySelector('[data-action="' + id + '"]');
  const describe = state => t('Column {x}, row {y}', state) + ' · ' + t(headingNames[state.heading]);
  const comparison = () => {
    if (!previous || !next || !previous.trace[next - 1]) return '';
    const before = previous.trace[next - 1], now = trace[next - 1];
    const sameSquare = before.x === now.x && before.y === now.y;
    const sameHeading = before.heading === now.heading;
    const sameMove = previous.plan[next - 1] === plan[next - 1];
    const observation = t(!sameSquare ? (sameMove ? 'Same move, different squares.' : 'Tico reached different squares.') :
      !sameHeading ? 'Same square, different direction.' : 'Same square, same direction.');
    const card = (label, state, id) => `<div class="route-state">
      <strong>${label}</strong><span>${directions[id][0]}</span>
      <span><b class="route-heading" aria-hidden="true">${headingArrows[state.heading]}</b> ${describe(state)}</span></div>`;
    return `<div class="route-compare"><p class="stage-title">${t('Compare step {number}', { number: next })}</p>
      <div class="route-pair">${card(t('Before'), before, previous.plan[next - 1])}
      ${card(t('Now'), now, plan[next - 1])}</div>
      <p class="route-observation">${observation}</p></div>`;
  };
  const update = message => {
    const canEdit = finished();
    ui.stage.innerHTML = `<div class="route-playground"><div class="turtle-screen">${turtleDrawing(machine, marker)}</div>
      <div><p class="stage-title">${t('Your route')}</p>
      ${canEdit ? `<p class="route-edit-hint">${t('Choose a move to change.')}</p>` : ''}
      <ol class="route-list">${plan.map((id, index) => `<li${next === index ? ' aria-current="step"' : ''}>
        ${canEdit ? `<button type="button" class="button route-edit${editing === index ? ' control-on' : ''}"
          data-action="edit-${index}" aria-pressed="${editing === index}"
          aria-label="${t('Change step {number}: {move}', { number: index + 1, move: directions[id][0] })}">${directions[id][0]}</button>`
          : directions[id][0]}
        ${previous && previous.plan[index] !== id ? `<span class="route-changed">${t('Changed move')}</span>` : ''}</li>`).join('')}</ol></div></div>
      ${editing !== null ? `<div class="route-compare"><p class="stage-title">${t('Change only step {number}', { number: editing + 1 })}</p>
        <div class="route-replacements">${Object.entries(directions).filter(([id]) => id !== plan[editing])
          .map(([id, [label]]) => action('replace-' + id, label)).join('')}${action('cancel-edit', t('Keep this move'))}</div></div>` : ''}
      ${comparison()}`;
    ui.get('step').disabled = next >= plan.length;
    ui.get('undo').disabled = next > 0 || !plan.length;
    for (const id of Object.keys(directions)) ui.get(id).disabled = next > 0 || plan.length >= 15;
    ui.status(message);
  };
  bind(root, id => {
    if (id.startsWith('edit-') && finished()) {
      const index = Number(id.slice(5));
      if (!Number.isInteger(index) || index < 0 || index >= plan.length) return;
      if (editing === index) {
        editing = null;
        update(t('The route stayed the same.'));
        stageButton('edit-' + index)?.focus();
        return;
      }
      editing = index;
      update(t('Choose a different move for step {number}.', { number: index + 1 }));
      ui.stage.querySelector('[data-action^="replace-"]')?.focus();
      return;
    }
    if (id === 'cancel-edit' && editing !== null) {
      const index = editing;
      editing = null;
      update(t('The route stayed the same.'));
      stageButton('edit-' + index)?.focus();
      return;
    }
    if (id.startsWith('replace-') && finished() && editing !== null) {
      const move = id.slice(8);
      if (!Object.hasOwn(directions, move) || move === plan[editing]) return;
      previous = { plan: plan.slice(), trace: trace.slice() };
      plan[editing] = move;
      rewind();
      update(t('Only one move changed. Walk the route again and compare each step.'));
      ui.get('step').focus();
      return;
    }
    if (id === 'step' && next < plan.length) {
      const keyboard = ui.get('step').matches(':focus-visible');
      if (!next) machine = new Machine(compileTurtle(plan.map(key => directions[key][1]).join('\n')), true);
      machine.stepCommand();
      next++;
      trace.push(snapshot());
      const position = trace[next - 1];
      const arrived = position.x === marker.x && position.y === marker.y;
      update(!finished() ? t('Tico is at column {x}, row {y}. Facing {heading}.', {
        ...position, heading: t(headingNames[position.heading])
      }) : t(arrived ? 'The delivery arrived at the marked square!' :
        'Tico missed the marker. Change a move or start again.'));
      if (finished()) stageButton('edit-0')?.focus({ preventScroll: !keyboard });
    } else if (id === 'reset' || id === 'clear') {
      if (id === 'clear') {
        plan.length = 0;
        previous = null;
      }
      rewind();
      update(previous ? t('Walk the route again and compare each step.') :
        t('Plan a few moves first, then walk the route.'));
    } else if (next === 0 && (id === 'undo' || Object.hasOwn(directions, id))) {
      // Appending or removing changes the shape of the route, so discard the
      // one-to-one comparison rather than pairing unrelated steps.
      if (id === 'undo' && plan.length) plan.pop();
      else if (Object.hasOwn(directions, id) && plan.length < 15) plan.push(id);
      else return;
      previous = null;
      update(t('Route added. Can you predict where Tico will end up?'));
    }
  });
  update(t('Plan a few moves first, then walk the route.'));
}

export function instructionLab(root) {
  const ops = ['SET', 'ADD', 'OUT', 'HALT'];
  const names = ['LOAD', 'ADD', 'OUT', 'STOP'];
  const bits = [0, 0, 0, 0];
  let machine = new Machine([]);
  const ui = panel(root, bits.map((_, index) => action('bit' + index, t('Bit {number}', { number: index + 1 }))).join('') +
    action('send', t('Send to the machine'), true) + action('reset', t('Reset')));
  const choice = () => bits[0] * 2 + bits[1];
  const operand = () => bits[2] * 2 + bits[3];
  const update = message => {
    const values = { operation: bits.slice(0, 2).join(''), operand: bits.slice(2).join('') };
    ui.stage.innerHTML = `<div class="stage-stack">${section(t('Instruction word'), tiles(
      tile(t('Operation'), values.operation, true) + tile(t('Operand'), values.operand)
    ))}
    <p class="figure-note">${t(names[choice()])} · ${choice() < 2 ? operand() : t('Ignored')}</p>
    <p class="figure-note instruction-key">${names.map((name, index) => index.toString(2).padStart(2, '0') + ' = ' + t(name)).join(' · ')}</p>
    ${tiles(tile(t('Accumulator'), machine.acc) + tile(t('Output'), machine.out))}</div>`;
    bits.forEach((bit, index) => ui.toggle('bit' + index, bit));
    ui.get('send').disabled = machine.halted;
    ui.status(message);
  };
  bind(root, id => {
    if (id === 'send') {
      const next = new Machine([instruction(ops[choice()], choice() < 2 ? operand() : undefined)]);
      next.acc = machine.acc;
      next.out = machine.out;
      machine = next;
      machine.stepInstruction();
      update(machine.halted ? t('Program finished.') + ' ' + t('Reset the machine before sending another word.') : machine.message);
    } else if (id === 'reset') {
      bits.fill(0);
      machine = new Machine([]);
      update(t('Turn the bits to choose an instruction and its number.'));
    } else {
      const index = Number(id.slice(3));
      bits[index] = 1 - bits[index];
      update(t('Turn the bits to choose an instruction and its number.'));
    }
  });
  update(t('Turn the bits to choose an instruction and its number.'));
}
