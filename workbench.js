import { adventureScene } from './adventure.js';
import { formatInstruction, SIGNAL, X, Y } from './machine.js';
import { starterProgram, stageCount } from './board.js';
import { escapeHTML } from './lab-ui.js';
import { t } from './i18n.js';
import { turtleDrawing } from './drawings.js';

export const parts = [
  {
    name: 'Battery & lamp', mission: 'Catch the first spark', character: 'lumi',
    task: 'Fit the battery and lamp. Turn on the power, then close the lamp switch to see the loop working.',
    gain: 'Light a lamp with a powered loop.',
    labs: ['power']
  },
  {
    name: 'Switch board', mission: 'Teach the Glowbox a spell', character: 'tico',
    task: 'Fit the switch board where the lamp switch used to decide. Try a rule and find one input that turns the lamp on and one that keeps it off.',
    gain: 'Make the same lamp obey a rule and send a three-bit signal.',
    labs: ['relay', 'gates', 'either', 'invert', 'rules', 'bits', 'codes']
  },
  {
    name: 'Memory drawer', mission: 'Bottle a signal', character: 'nori',
    task: 'Fit the memory drawer. Capture the current signal, then change the switches. Watch the number in RAM stay put.',
    gain: 'Hold a signal in RAM while the switches change. Try saving it to flash before cutting the power.',
    labs: ['latch', 'memory', 'storage']
  },
  {
    name: 'Clock & CPU', mission: 'Wake the clockwork', character: 'nori',
    task: 'Fit the CPU. Load the number from RAM and tap the clock until the CPU reads it, adds one, and sends it to the display.',
    gain: 'Use instructions to change a number held in RAM.',
    labs: ['adder', 'clock', 'instructions', 'cpu', 'branch', 'pixels']
  },
  {
    name: 'Drawing screen', mission: 'Draw a trail of starlight', character: 'tico',
    task: 'Light the way for the ferry. Run the starter program twice with different signals. Where does Tico turn each time? How far does he go after the turn?',
    gain: 'Use the CPU’s number to draw a trail. Change the switches, capture a new number, run the CPU, and draw again.',
    labs: ['route', 'turtle', 'repeat', 'capstone']
  }
];

const art = [
  '<path d="M48 16 65 27 66 49 48 61 30 49 31 27Z" fill="#ffd785" stroke="#9a5634"/><path d="M48 16v45M31 27l17 10 17-10M30 49l18-12 18 12" stroke="#e99a53"/><path d="M15 17v12m-6-6h12m64 22v10m-5-5h10" stroke="#9f6cb9"/>',
  '<rect x="17" y="20" width="61" height="37" rx="8" fill="#afe8d6" stroke="#355e66"/><path d="M29 32h36M29 45h36" stroke="#578d8d"/><circle cx="38" cy="32" r="6" fill="#edf9ed" stroke="#355e66"/><circle cx="57" cy="45" r="6" fill="#ffca79" stroke="#355e66"/>',
  '<rect x="19" y="22" width="58" height="37" rx="8" fill="#cfb5f1" stroke="#684385"/><path d="M24 39h48v14H24z" fill="#f1e5fb" stroke="#684385"/><path d="M43 45h10m-5-17 4 6h-8z" stroke="#684385" fill="#ffcc82"/>',
  '<path d="M28 15v11m13-11v11m14-11v11m13-11v11M28 52v12m13-12v12m14-12v12m13-12v12M15 30h12m-12 16h12m44-16h12m-12 16h12" stroke="#7e60a7"/><rect x="25" y="22" width="46" height="33" rx="7" fill="#e2c6fa" stroke="#684385"/><circle cx="48" cy="39" r="10" fill="#fff0bc" stroke="#684385"/><path d="M48 32v8l5 2" stroke="#684385"/>',
  '<rect x="18" y="18" width="60" height="43" rx="8" fill="#3d2b58" stroke="#936ebd"/><path d="M26 50q12-25 22-10t22-11" stroke="#afefd7" stroke-dasharray="3 6"/><path d="m55 27 3-6 3 6 6 3-6 3-3 6-3-6-6-3z" fill="#ffe6a1" stroke="#e8b275"/>'
];

const pattern = value => value.toString(2).padStart(3, '0');
const display = value => value ?? '—';

function control(id, label, options = {}) {
  const { disabled, primary, pressed } = options;
  return `<button type="button" class="button${primary ? ' button-primary' : ''}" data-board-action="${id}"
    ${disabled ? ' disabled' : ''}${pressed === undefined ? '' : ` aria-pressed="${Boolean(pressed)}"`}>${label}</button>`;
}

function panel(title, contents) {
  return `<section class="bench-panel"><h3>${t(title)}</h3>${contents}</section>`;
}

function readout(label, value) {
  return `<div class="bench-readout"><span>${t(label)}</span><strong>${display(value)}</strong></div>`;
}

function partArt(index) {
  return `<svg viewBox="0 0 96 76" aria-hidden="true" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${art[index]}</svg>`;
}

export function mountWorkbench(root, board, lessonLinks, progress) {
  let selected = board.viewStage;
  let notice = '';
  let error = '';
  let toolbox = false;

  function sceneButton(id, label, icon) {
    return `<button class="scene-button scene-${id}" type="button" data-board-action="${id}">
      <span class="scene-icon" aria-hidden="true">${icon}</span><span>${t(label)}</span></button>`;
  }

  function render(focusAction, fromToolbox = false) {
    const oldScroll = root.querySelector('.toolbox-scroll')?.scrollTop ?? 0;
    const state = board.state;
    const attached = board.connected;
    const fitted = selected <= state.installed;
    const tested = selected <= state.tested;
    const placeable = !fitted && !board.unplugged;
    const part = parts[selected - 1];
    const values = [
      t(board.lamp ? 'Lamp is lit' : 'Lamp is dark'),
      state.power ? pattern(board.signal) + ' → ' + board.signal : '—',
      display(state.ram), display(state.output),
      board.drawing ? board.drawing.ram[X] + ', ' + board.drawing.ram[Y] : '—'
    ];
    const sockets = parts.map((item, index) => {
      const number = index + 1;
      const installed = number <= attached;
      const open = number === selected && placeable;
      const fresh = number === selected && notice === 'Part fitted';
      return `<li class="bench-socket${installed ? ' socket-fitted' : ''}${number === selected ? ' socket-selected' : ''}${fresh ? ' socket-pop' : ''}"
        ${number === selected ? ' aria-current="step"' : ''}${open ? ' data-fit-socket' : ''} title="${t(item.name)}">
        ${open ? `<button type="button" class="socket-fit" data-board-action="fit"
          aria-label="${t('Fit {part}', { part: t(item.name) })}"></button>` : ''}
        <span class="socket-number">${number}</span>${partArt(index)}
        <strong class="sr-only">${t(item.name)}</strong>
        <span class="sr-only socket-value" ${number === 1 ? ' data-lit="' + board.lamp + '"' : ''}>${installed ? values[index] : t('Socket empty')}</span>
      </li>`;
    }).join('');
    root.innerHTML = `
      <div class="adventure-toolbar">
        <button type="button" class="button inspect-button" data-board-action="toolbox"
          aria-controls="glowbox-tools" aria-expanded="${toolbox}">${t(toolbox ? 'Close the Glowbox' : 'Open the Glowbox')}</button>
        <details class="field-guide">
          <summary>${t('Field guide')}</summary>
          <div>
            <p>${t(part.task)}</p>
            ${selected > 1 ? `<p><strong>${t('Before this part')}</strong> · ${t(parts[selected - 2].gain)}</p>` : ''}
            <details class="bench-links"><summary>${t('Practice this part')}</summary>${lessonLinks(part.labs)}</details>
            <details class="bench-links"><summary>${t('Explore the other practice labs')}</summary>${lessonLinks(parts.flatMap(entry => entry.labs))}</details>
            ${state.installed || progress.any() ? control('restart', t('Start a fresh adventure')) : ''}
          </div>
        </details>
      </div>
      <div class="adventure-layout" data-tools="${toolbox}">
        ${adventureScene(board, { selected, tested, fitted, part, partArt, buttons: sceneButton, placeable, notice, cue: focusAction || '' })}
        <aside id="glowbox-tools" class="toolbox" aria-labelledby="toolbox-title" ${toolbox ? '' : 'hidden'}>
          <div class="toolbox-heading">
            <h2 id="toolbox-title">${t('Inside the Glowbox')}</h2>
            <button type="button" data-board-action="close-toolbox" aria-label="${t('Close the Glowbox')}">×</button>
          </div>
          ${toolboxMonitor(board)}
          <div class="toolbox-scroll">
            <ol class="bench-board" data-powered="${state.power && attached > 0}" aria-label="${t('Your Glowbox')}">${sockets}</ol>
            <div class="toolbox-controls">
              ${state.installed ? control('compare', t(board.unplugged ? 'Reconnect part' : 'Unplug latest part'), { pressed: board.unplugged }) : ''}
              <span class="bench-progress">${t('{built} of {total} parts fitted', { built: state.installed, total: stageCount })}</span>
            </div>
            <div class="bench-controls">
              ${attached > 0 ? powerPanel(board) : ''}
              ${attached >= 5 ? screenPanel(board, error) : ''}
              ${attached >= 4 ? cpuPanel(board) : ''}
              ${attached >= 3 ? memoryPanel(state) : ''}
              ${attached >= 2 ? switchesPanel(board) : ''}
            </div>
          </div>
        </aside>
      </div>`;
    root.querySelector('.toolbox-scroll').scrollTop = oldScroll;
    if (focusAction) {
      const buttons = [...root.querySelectorAll(`[data-board-action="${focusAction}"]`)];
      const visible = button => button.offsetWidth && !button.disabled;
      const target = buttons.find(button => visible(button) && Boolean(button.closest('.toolbox')) === fromToolbox) ||
        buttons.find(visible);
      const fallback = root.querySelector('.dialogue-controls .scene-button, .machine-face button:not(:disabled)');
      (target || fallback)?.focus({ preventScroll: focusAction !== 'try-signal' });
    }
  }

  function focusProgram() {
    const field = root.querySelector('#bench-program');
    if (!field) return;
    const scroll = root.querySelector('.toolbox-scroll');
    field.focus({ preventScroll: true });
    scroll.scrollTop += field.getBoundingClientRect().top - scroll.getBoundingClientRect().top - 26;
  }

  function onClick(event) {
    const button = event.target.closest('[data-board-action]');
    if (!button || !root.contains(button)) return;
    const id = button.dataset.boardAction;
    const fromToolbox = Boolean(button.closest('.toolbox'));
    if (id === 'toolbox' || id === 'close-toolbox' || id === 'edit') {
      toolbox = id === 'edit' || (id === 'toolbox' && !toolbox);
      render(id === 'edit' ? undefined : toolbox ? 'close-toolbox' : 'toolbox');
      if (id === 'edit') focusProgram();
      return;
    }
    error = '';
    notice = '';
    if (fromToolbox) board.trial = null;
    const { trial } = board;
    switch (id) {
      case 'try-signal':
        if (!board.trailComplete) return;
        board.trial = { step: 'keys', signal: board.state.drawInput, pixels: board.drawing.pixels,
          starter: board.starterTrail };
        toolbox = false;
        break;
      case 'leave-guide':
        board.trial = null;
        break;
      case 'restart':
        if (!window.confirm(t('Start over? This clears the Glowbox, its program, lesson drafts, and completed lessons on this device.'))) return;
        board.restart();
        progress.clear();
        selected = board.viewStage;
        toolbox = false;
        break;
      case 'fit':
        if (!board.unplugged && board.attach()) notice = 'Part fitted';
        break;
      case 'next':
        if (selected <= board.state.tested) board.viewStage = selected = Math.min(selected + 1, stageCount);
        break;
      case 'compare': board.compare(); break;
      case 'power': board.flipPower(); break;
      case 'lamp': board.flipLampSwitch(); break;
      case 'capture':
        board.capture();
        if (trial) trial.step = 'feed';
        break;
      case 'flash': board.saveToFlash(); break;
      case 'restore': board.restoreFlash(); break;
      case 'load-cpu':
        board.startCPU();
        if (trial) trial.step = 'clock';
        break;
      case 'clock':
        board.stepCPU();
        if (trial && board.cpu?.last?.op === 'OUT') trial.step = 'load';
        break;
      case 'load-screen':
        try {
          board.loadDrawing(root.querySelector('#bench-program').value);
          if (trial) trial.step = 'draw';
        } catch (failure) { error = failure.message; }
        break;
      case 'screen-command':
        board.stepDrawing(true);
        if (trial && board.drawing.halted) trial.step = 'compare';
        break;
      case 'screen-instruction': board.stepDrawing(); break;
      default:
        if (id.startsWith('bit-')) board.flipBit(Number(id.at(-1)));
        else if (id.startsWith('rule-')) board.setRule(id.slice(5));
    }
    if (error) toolbox = true;
    const finishedTrail = !fromToolbox && id === 'screen-command' && board.trailComplete && board.trial?.step !== 'draw';
    render(finishedTrail || id === 'leave-guide' ? 'try-signal' : id, fromToolbox);
    if (error) focusProgram();
  }

  function onInput(event) {
    if (event.target.id !== 'bench-program') return;
    board.state.draft = event.target.value;
    board.save();
    root.querySelector('#bench-drawing-status').textContent = t('Draft saved. Load it to try it with the current CPU output.');
    event.target.removeAttribute('aria-invalid');
  }

  const partType = 'application/x-glowbox-part';
  function onDragStart(event) {
    if (!event.target.closest('.tray-piece[draggable="true"]')) return;
    event.dataTransfer.setData(partType, String(selected));
    event.dataTransfer.effectAllowed = 'move';
  }

  function canDrop(event) {
    return event.target.closest('[data-fit-socket]') && event.dataTransfer.types.includes(partType);
  }

  function onDragOver(event) {
    if (!canDrop(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }

  function onDrop(event) {
    if (!canDrop(event)) return;
    event.preventDefault();
    if (event.dataTransfer.getData(partType) === String(selected) && !board.unplugged && board.attach()) {
      notice = 'Part fitted';
      render('fit', Boolean(event.target.closest('.toolbox')));
    }
  }

  function onKeyDown(event) {
    if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    if (!toolbox && board.trial) {
      board.trial = null;
      render('try-signal');
      return;
    }
    if (!toolbox) return;
    toolbox = false;
    render('toolbox');
  }

  root.addEventListener('keydown', onKeyDown);
  root.addEventListener('click', onClick);
  root.addEventListener('input', onInput);
  root.addEventListener('dragstart', onDragStart);
  root.addEventListener('dragover', onDragOver);
  root.addEventListener('drop', onDrop);
  render();
  return () => {
    root.removeEventListener('keydown', onKeyDown);
    root.removeEventListener('click', onClick);
    root.removeEventListener('input', onInput);
    root.removeEventListener('dragstart', onDragStart);
    root.removeEventListener('dragover', onDragOver);
    root.removeEventListener('drop', onDrop);
  };
}

function toolboxMonitor(board) {
  const { state } = board;
  const preview = board.connected >= 5 && board.drawing;
  return `<div class="toolbox-monitor" data-lit="${board.lamp}">
    <div class="monitor-thumb">${preview ? turtleDrawing(board.drawing, null, true) : '<span aria-hidden="true">✦</span>'}</div>
    <div class="monitor-readouts">
      <strong>${t(board.lamp ? 'Lamp is lit' : 'Lamp is dark')}</strong>
      ${board.connected >= 2 ? readout('Live signal', state.power ? board.signal : null) : ''}
      ${board.connected >= 3 ? readout('Working RAM', state.ram) : ''}
      ${board.connected >= 4 ? readout('CPU output', state.output) : ''}
    </div>
  </div>`;
}

function powerPanel(board) {
  return panel('Battery & lamp', `
    <div class="bench-controls-row">
      <span class="lamp-gem${board.lamp ? ' glowing' : ''}" aria-hidden="true">✦</span>
      <div class="bench-buttons">
        ${control('power', t(board.state.power ? 'Turn power off' : 'Turn power on'))}
        ${board.connected === 1 ? control('lamp', t(board.state.lampSwitch ? 'Open lamp switch' : 'Close lamp switch')) : ''}
      </div>
    </div>`);
}

function switchesPanel(board) {
  const { switches, rule } = board.state;
  const names = { both: 'Both A and B', either: 'A or B, or both', dark: 'When A is off' };
  const weights = [4, 2, 1];
  return panel('Switch board', `
    <div class="bench-readouts">${readout('Live signal', board.state.power ? pattern(board.signal) + ' = ' + board.signal : null)}</div>
    <div class="bench-buttons">${switches.map((value, i) => control('bit-' + i,
      'ABC'[i] + ' · ' + t('Switch worth {weight}', { weight: weights[i] }) + ' · ' + value, { pressed: value })).join('')}</div>
    <small>${t('A and B control the lamp. All three switches make the signal.')}</small>
    <div class="bench-buttons" role="group" aria-label="${t('Lamp rule')}">${Object.entries(names).map(([key, label]) =>
      control('rule-' + key, t(label), { pressed: rule === key })).join('')}</div>`);
}

function memoryPanel(state) {
  return panel('Memory drawer', `
    <div class="bench-readouts">${readout('Working RAM', state.ram)}${readout('Previous saved signal', state.flash)}</div>
    <div class="bench-buttons">
      ${control('capture', t('Capture signal in RAM'), { disabled: !state.power })}
      ${control('flash', t('Save RAM to flash'), { disabled: !state.power || state.ram === null })}
      ${control('restore', t('Restore flash into RAM'), { disabled: !state.power || state.flash === null })}
    </div>
    <small>${t('RAM keeps this number when the switches move.')}</small>`);
}

function cpuPanel(board) {
  const { state, cpu } = board;
  const next = cpu?.program[cpu.pc];
  return panel('Clock & CPU', `
    <div class="bench-readouts">
      ${readout('CPU input', state.cpuInput)}${readout('Accumulator', cpu?.acc)}${readout('CPU output', state.output)}
      ${readout('Next instruction', next && formatInstruction(next))}
    </div>
    <div class="bench-buttons">
      ${control('load-cpu', t('Load number from RAM'), { disabled: !state.power || state.ram === null })}
      ${control('clock', t('Tap clock once'), { disabled: !state.power || !cpu || cpu.halted })}
    </div>
    <small>${t('The CPU adds one to the captured number and sends the result.')}</small>`);
}

function screenPanel(board, error) {
  const { state, drawing } = board;
  const next = drawing?.program[drawing.pc];
  const waiting = !state.power || state.output === null;
  return panel('Drawing screen', `
    <div class="bench-editor">
      <div>
        <label for="bench-program">${t('Your program')}</label>
        <textarea id="bench-program" maxlength="4000" spellcheck="false" autocomplete="off" ${error ? 'aria-invalid="true"' : ''}
          aria-describedby="bench-drawing-status">${escapeHTML(state.draft ?? starterProgram())}</textarea>
        <small>${t('A command can use the signal as its distance.')}</small>
      </div>
      <div class="bench-display">${drawing ? turtleDrawing(drawing, null, true) : partArt(4)}</div>
    </div>
    <div class="bench-buttons">
      ${control('load-screen', t('Load from CPU output'), { disabled: waiting })}
      ${control('screen-command', t('Step a drawing command'), { disabled: !drawing || drawing.halted })}
      ${control('screen-instruction', t('Step a drawing instruction'), { disabled: !drawing || drawing.halted })}
    </div>
    <div class="bench-readouts">
      ${readout('Signal in drawing RAM', drawing?.ram[SIGNAL])}
      ${readout('Accumulator', drawing?.acc)}
      ${readout('Next instruction', next && formatInstruction(next))}
    </div>
    <p id="bench-drawing-status" class="live" role="status">${escapeHTML(error || (waiting ? t('Waiting for a CPU output') :
      drawing?.last ? t('Instruction just run: {instruction}', { instruction: formatInstruction(drawing.last) }) : ''))}</p>`);
}
