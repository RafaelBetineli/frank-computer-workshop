import { t } from './i18n.js';
import { turtleDrawing } from './drawings.js';
import { escapeHTML } from './lab-ui.js';
import { GRID, HEADING, SIGNAL, TURTLE_START } from './machine.js';

const cast = { lumi: 'Lumi', tico: 'Tico', nori: 'Nori' };
const trialParts = { keys: 3, feed: 4, clock: 4, load: 5, draw: 5, compare: 5 };
const episodes = {
  1: ['The lighthouse went out. The last ferry is still out there! Can you plug in our sparkstone?', 'There! One little light. Let’s teach it when to shine.'],
  2: ['I found three keys! Which ones control the lamp?', 'The lamp is on! Try C. What changes?'],
  3: ['I brought a moon jar. Catch the signal, then wiggle a key. Will the number stay inside?', 'It stayed! Now the machine can use that number even if we touch the keys.'],
  4: ['I’ve wound the clockwork. Give it the number from the jar and tap the gear, one beat at a time.', 'The clockwork sent a new number. Tico can use it to lay a trail!'],
  5: ['The ferry needs a path of stars. Fit the screen so I can draw it!', 'Look! The ferry can see our stars. What if you send me a different number?']
};

export function adventureScene(board, { selected, tested, fitted, part, partArt, buttons, placeable, notice, cue }) {
  const { state, trial } = board;
  const active = board.connected;
  const consolePart = trial ? trialParts[trial.step] : selected;
  const marked = board.drawing?.pixels.reduce((count, bit) => count + bit, 0) ?? 0;
  const arrived = state.tested === 5 && active === 5 && (marked > 1 || Boolean(trial));
  const shoreline = arrived ? harborTrail(board.drawing.pixels) : '';
  const harborView = board.starterTrail ? '68 30 222 130' : '0 0 300 180';
  const character = cast[part.character];
  const dialogue = sceneDialogue(board, selected, tested, fitted, arrived, cue);
  const title = selected === 1 ? 'The last ferry' : part.mission;
  return `
    <section class="adventure" data-beacon="${board.lamp}" data-arrived="${arrived}" data-cue="${cue}" aria-labelledby="bench-title">
      <div class="adventure-scenery" aria-hidden="true">
        <svg class="harbor-vision" viewBox="${arrived ? harborView : '0 0 400 180'}">
          <g class="star-channel" fill="#fff2a5">${shoreline}</g>
          <g class="ferry-boat${arrived && !trial && board.drawing?.last?.group === 1 ? ' arriving' : ''}" transform="translate(43 131)">
            <path d="m-21 11 42 1-8 12h-24z" fill="#ff9e76" stroke="#322757" stroke-width="2.5"/>
            <path d="M-5 12V-7h15l8 19z" fill="#e1d7f4" stroke="#322757" stroke-width="2.5"/>
            <path d="M-1-2h10v6H-1z" fill="#ffe293"/>
            <path d="m-24 29 14 1m17 0 25-3" stroke="#86d8e9" stroke-width="2" stroke-linecap="round"/>
          </g>
        </svg>
        <span class="dust dust-one">✧</span><span class="dust dust-two">·</span><span class="dust dust-three">✦</span>
      </div>

      <div class="adventure-heading">
        <span class="episode-label">${t('Part {part} of {total}', { part: selected, total: 5 })}</span>
        <h1 id="bench-title">${t(arrived && board.starterTrail ? trailTitle(board, title) : title)}</h1>
      </div>

      <svg class="scene-crew companion-lumi" viewBox="0 0 80 80" aria-hidden="true"><use href="./assets/crew.svg#lumi"/></svg>
      <svg class="scene-crew companion-tico" viewBox="0 0 80 80" aria-hidden="true"><use href="./assets/crew.svg#tico"/></svg>
      <svg class="scene-crew companion-nori" viewBox="0 0 80 80" aria-hidden="true"><use href="./assets/crew.svg#nori"/></svg>

      <div class="glow-machine" aria-label="${t('Your Glowbox')}">
        <div class="machine-top" aria-hidden="true">
          <span class="glow-gem"></span><span class="machine-name">${t('Glowbox')}</span>
          <span class="machine-lights"><i></i><i></i><i></i></span>
        </div>
        <div class="machine-face" data-part="${consolePart}" ${placeable ? 'data-fit-socket' : ''}>
          ${!fitted ? `
            <button type="button" class="fit-piece" data-board-action="fit" ${placeable ? '' : 'disabled'}
              aria-label="${t('Fit {part}', { part: t(part.name) })}">
              <span class="tray-piece" draggable="${placeable}" aria-hidden="true">${partArt(selected - 1)}</span>
              <span>${t('Fit {part}', { part: t(part.name) })}</span>
            </button>`
          : consoleFace(board, consolePart, buttons)}
        </div>
        <div class="machine-trim" aria-hidden="true">${Array.from({ length: 5 }, (_, i) =>
          `<span class="${active > i ? 'rail-mounted' : ''} ${i + 1 === consolePart ? 'rail-current' : ''}">${partArt(i)}</span>`).join('')}</div>
      </div>

      <div class="scene-dialogue">
        <div class="speech">
          <svg viewBox="0 0 80 80" aria-hidden="true"><use href="./assets/crew.svg#${part.character}"/></svg>
          <div><span class="speaker-name">${character}</span><p role="status">${dialogue}</p></div>
        </div>
        <div class="dialogue-controls">
          ${board.unplugged ? buttons('compare', 'Reconnect part', '↻') : ''}
          ${tested && selected < 5 && !board.unplugged ? buttons('next', 'Next chapter', '→') : ''}
          ${arrived && !trial ? `<span class="ferry-home">${t('The ferry is home!')}</span>` : ''}
          ${arrived && board.trailComplete && (!trial || trial.step === 'compare') ? buttons('try-signal', 'Try another signal', '↻') : ''}
          ${trial ? `<button type="button" class="leave-guide" data-board-action="leave-guide">${t(trial.step === 'compare' ? 'End comparison' : 'Leave guide')}</button>` : ''}
        </div>
      </div>
      <div class="adventure-announcement sr-only" role="status">${notice ? t(notice) : ''}</div>
    </section>`;
}

function trailTitle(board, title) {
  const { trial } = board;
  if (trial?.step === 'compare') return board.state.drawInput < trial.signal ? 'I turned sooner!' : 'I turned later!';
  return trial || board.trailComplete ? 'Move the turn' : title;
}

function trialDialogue(board) {
  const { step, signal } = board.trial;
  const { ram, output, drawInput, cpuSteps } = board.state;
  if (step === 'keys') {
    // The keys may have moved since the last capture. The CPU adds one.
    const before = signal - 1;
    if (board.signal === before) return t('Last time we used {before}. Flip a key to make a different number.', { before });
    return t('Last time we used {before}. Tap the jar to catch {now}, or try another key.', { before, now: board.signal });
  }
  if (step === 'feed') return t('The jar holds {ram}. Feed the clockwork.', { ram });
  if (step === 'clock') {
    if (cpuSteps === 0) return t('Tap the gear to read the number in the jar.');
    if (cpuSteps === 1) return t('What is {ram} plus one? Tap the gear to find out.', { ram });
    return t('We got {sum}! Tap the gear to send it.', { sum: board.cpu.acc });
  }
  if (step === 'load') return t('I still have {old}. Load the trail to give me {now}.', { old: drawInput, now: output });
  const { drawing } = board;
  if (step === 'compare') {
    if (board.starterTrail) return t('The first command uses the signal. The last one says 2, so I took 2 steps both times!');
    return t('Compare the two trails. What changed? What stayed the same?');
  }
  const next = drawing.program[drawing.pc];
  if (board.starterTrail) {
    if (board.trailComplete) return t('Now compare the trails. Did the part after the turn change too?');
    if (!drawing.last) return t('The outlines show my old path. With {now} instead of {old}, will I turn sooner or later?', { old: signal, now: drawInput });
    if (next.op === 'LOAD' && next.value === HEADING) return t('Here’s my new corner! Tap “Send Tico” to turn right.');
    return t('Look at the last command. How many steps will I take after the turn?');
  }
  if (board.trailComplete) return t('Ready! Tap Compare trails to see my previous drawing too.');
  if (!drawing.last && next.op === 'LOAD' && next.value === SIGNAL) {
    return t('Last time I got {old}. Now I got {now}. Will I go farther this time?', { old: signal, now: drawInput });
  }
  if (!drawing.last) {
    const usesSignal = drawing.program.some(item => item.op === 'LOAD' && item.value === SIGNAL);
    return t(usesSignal ? 'I got {signal}! Tap Send Tico to try the first command.'
      : 'I got {signal}, but this program does not use it. Tap Send Tico to see.', { signal: drawInput });
  }
  if (next.op === 'LOAD' && next.value === HEADING) return t('Time to turn! Watch where I point when you tap Send Tico.');
  if (drawing.last.op === 'STORE' && drawing.last.value === HEADING) return t('I turned! Will the new signal change this stretch too?');
  return t('What will my next command do? Tap Send Tico to find out.');
}

function harborTrail(pixels) {
  // Project the same marked cells from Tico's screen onto the water.
  return Array.from(pixels, (bit, index) => {
    if (!bit) return '';
    // A square grid keeps the stars separated even on a vertical stretch.
    const x = 40 + (index % GRID) * 14;
    const y = 6 + Math.floor(index / GRID) * 14;
    if (index === TURTLE_START) return `<circle cx="${x}" cy="${y}" r="4" fill="#30234c" stroke="#aee6d0" stroke-width="2"/>`;
    return `<path d="M0-4 1.3-1.3 4 0 1.3 1.3 0 4-1.3 1.3-4 0-1.3-1.3Z" transform="translate(${x} ${y})"/>`;
  }).join('');
}

function sceneDialogue(board, step, completed, fitted, arrived, cue) {
  const { power, ram, output } = board.state;
  if (board.trial) return trialDialogue(board);
  const next = board.drawing?.program[board.drawing.pc];
  if (arrived && board.starterTrail && (board.trailComplete || next?.group > 1)) {
    if (board.trailComplete) return t('Can you make me turn in a different spot? Change the signal and keep the same program.');
    return t(next.group === 2
      ? 'The first command used my signal. Tap “Send Tico” to turn right.'
      : 'I turned without moving forward. Look at the 2 in the last command and tap “Send Tico”.');
  }
  if (arrived && !board.trailComplete) {
    return t('I’m still drawing! Tap “Send Tico” to finish my trail.');
  }
  if (board.unplugged) return t('I pulled out the last part. See what our machine can still do?');
  if (completed && step < 5 && step !== 2) return t(episodes[step][1]);
  if (step === 5 && arrived) return t(episodes[step][1]);
  if (!fitted) return t(episodes[step][0]);
  if (!power) return t('Sparkstone’s in! Press it to wake the machine.');
  if (step === 1) return t('Now pull the little lever. Can you bring the lighthouse back?');
  if (step === 2) return keyDialogue(board, completed, cue);
  if (step === 3) return t(ram === null ? 'Tap the jar to catch the number you see.' : 'Now try a different key. The number in the jar should stay put.');
  if (step === 4) {
    if (ram === null) return t('We need a number in the jar first. Catch one with the keys.');
    return t(board.cpu ? 'Tap the gear. Watch the number as it gets read, changed, and sent.' : 'Copy the number from the jar into the clockwork.');
  }
  if (output === null) return t('Our lights went out! Fill the jar, then run the clockwork again.');
  if (board.starterTrail) return t('My signal is {signal}. Count the stars from the green circle to my turn!', { signal: board.state.drawInput });
  if (!board.drawing) return t('Let’s light the way for the ferry! Load the trail to give me the number {signal} from the clockwork.', { signal: output });
  return t('Send Tico forward. Count the stars behind him!');
}

function keyDialogue(board, completed, cue) {
  const { rule, switches: [a, b] } = board.state;
  if (board.lamp && completed) {
    return t(cue === 'bit-2' ? 'The number changed, but the light stayed on! Shall we save the signal?' : episodes[2][1]);
  }
  if (rule === 'dark') return t(board.lamp ? 'The lamp is on. Try turning A on.' : 'What happens if you turn A off?');
  if (board.lamp) return t('Turn off both A and B. What happens to the light?');
  if (rule === 'either') return t('Can you light the lamp with just A or just B?');
  if (a || b) return t('{key} is on. What if you turn on {other} too?', { key: a ? 'A' : 'B', other: a ? 'B' : 'A' });
  return t('Try A and B. Is one enough to light the lamp?');
}

export function switchHint(rule) {
  return t(rule === 'dark' ? 'Only A controls the lamp. All three switches make the signal.' :
    'A and B control the lamp. All three switches make the signal.');
}

function keyLamp(board) {
  return `<span class="key-lamp" data-single="${board.state.rule === 'dark'}" role="img"
      aria-label="${t(board.lamp ? 'Lamp is lit' : 'Lamp is dark')}">
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
      ${board.lamp ? '<path d="M20 2v3M6 6l3 3M34 6l-3 3M2 19h3m30 0h3"/>' : ''}
      <path d="M15 30c0-5-6-5-6-12a11 11 0 0 1 22 0c0 7-6 7-6 12Z" fill="${board.lamp ? '#ffe390' : '#53466f'}"/>
      <path d="M16 34h8m-6 4h4"/>
    </svg>
  </span>`;
}

function keys(board, showLamp = false) {
  return `<div class="moon-keys" role="group" aria-label="${showLamp ? switchHint(board.state.rule) : t('Switch board')}">
    ${showLamp ? keyLamp(board) : ''}
    ${board.state.switches.map((bit, i) =>
    `<button type="button" class="moon-key key-${i}" data-board-action="bit-${i}" aria-pressed="${Boolean(bit)}"
      aria-label="${'ABC'[i]} · ${t('Switch worth {weight}', { weight: [4, 2, 1][i] })}"><strong>${'ABC'[i]}</strong><small>${bit}</small></button>`
  ).join('')}</div>`;
}

function readout(label, value, highlighted = false) {
  return `<div class="story-number${highlighted ? ' highlighted' : ''}"><small>${t(label)}</small><strong>${value ?? '–'}</strong></div>`;
}

function trailLengths(label, signal) {
  return `<div class="trail-lengths">
    <small>${t(label)}</small>
    <strong aria-hidden="true">→ ${signal} &nbsp; ↓ 2</strong>
    <span class="sr-only">${t('Steps before the turn: {signal}. Steps after: 2.', { signal })}</span>
  </div>`;
}

function drawingCommands(board) {
  const { drawing, state, trial } = board;
  if (!drawing) return '';
  const commands = drawing.program.filter(item => item.command);
  if (!commands.length) return '';
  const next = drawing.program[drawing.pc]?.group;
  const last = drawing.halted ? commands.at(-1).group : drawing.last?.group;
  const active = last ?? next;
  const index = commands.findIndex(item => item.group === active);
  const start = Math.max(0, Math.min(index - 1, commands.length - 3));
  const signal = trial?.step === 'compare' && board.starterTrail
    ? `${trial.signal} → ${state.drawInput}` : `= ${state.drawInput}`;
  const rows = commands.slice(start, start + 3).map((item, i) => {
    const current = item.group === active;
    const pending = item.group === next;
    const status = pending ? t(current && last ? 'In progress' : 'Up next') : current ? t('Just ran') : '';
    return `<li${current ? ' aria-current="step"' : ''}>
      <span class="command-number">${start + i + 1}</span>
      <code>${escapeHTML(item.command)}</code>
      ${item.op === 'LOAD' && item.value === SIGNAL ? `<b>${signal}</b>` : ''}
      <span class="command-status">${status}</span>
    </li>`;
  }).join('');
  return `<div class="tico-program">
    <div class="program-heading">${t('Tico’s program')}
      <button type="button" class="open-toolbox" data-board-action="edit" aria-label="${t('Edit Tico’s program')}">${t('Edit')}</button>
    </div>
    <ol start="${start + 1}" aria-label="${t('Tico’s program')}"${last ? '' : ' class="ready"'}>${rows}</ol>
  </div>`;
}

function consoleFace(board, selected, buttons) {
  const { trial } = board;
  const { power, ram, output } = board.state;
  const step = Math.min(selected, board.connected);
  if (step === 0) return buttons('compare', 'Reconnect part', '↻');
  if (!power) return `<div class="sparkstone-console">${buttons('power', 'Wake the sparkstone', '✦')}</div>`;
  if (step === 1) return `<div class="lever-console">
    <span class="pilot-light" aria-label="${t(board.lamp ? 'Lamp is lit' : 'Lamp is dark')}" role="img">✺</span>
    ${buttons('lamp', board.state.lampSwitch ? 'Open the lever' : 'Pull the lever', board.state.lampSwitch ? '╱' : '╲')}
    </div>`;
  if (step === 2) return `<div class="key-console">${keys(board, true)}${readout('Live signal', board.signal)}</div>`;
  if (step === 3 || ram === null) {
    return `<div class="number-console jar-console">
      ${keys(board)}${readout('Live signal', board.signal)}
      <button type="button" class="moon-jar" data-board-action="capture" aria-label="${t('Catch the signal')}"
        ${trial && board.signal + 1 === trial.signal ? 'disabled' : ''}>
        <span aria-hidden="true">${ram ?? '✧'}</span><small>${t('Catch the signal')}</small>
      </button>
    </div>`;
  }
  if (step === 4 || output === null) {
    const cpu = trial?.step === 'feed' ? null : board.cpu;
    const last = cpu?.last?.op;
    return `<div class="gear-console">
      <div class="gear-values" role="status" aria-atomic="true">
        ${readout('Jar', ram)}
        ${readout('Clockwork', last ? cpu.acc : null, last === 'LOAD' || last === 'ADD')}
        ${readout('Output', output, last === 'OUT')}
      </div>
      ${cpu && !cpu.halted ? buttons('clock', 'Tap the gear', '⚙') : buttons('load-cpu', 'Feed the clockwork', '⟶')}
      <div class="clock-beats" aria-label="${t('Clock & CPU')}">${['Read', 'Add one', 'Send'].map((label, i) =>
        `<span class="${cpu && board.state.cpuSteps > i ? 'beat-done' : ''}">${t(label)}</span>`).join('')}</div>
    </div>`;
  }
  const { drawing, state: { drawInput } } = board;
  const comparing = trial?.step === 'compare';
  const lengths = comparing && board.starterTrail;
  const previous = comparing || (trial?.step === 'draw' && board.starterTrail) ? trial.pixels : null;
  const waiting = drawInput !== output;
  const commands = drawingCommands(board);
  let action = '';
  if (trial?.step === 'draw' && board.trailComplete) {
    action = buttons('screen-command', 'Compare trails', '☆');
  } else if (drawing && !board.trailComplete && trial?.step !== 'load') {
    action = buttons('screen-command', 'Send Tico', '✦');
  } else if (!comparing) {
    action = buttons('load-screen', 'Load the trail', '↥');
  }
  return `<div class="star-console${comparing ? ' comparing' : ''}">
    <div class="little-sky">${drawing ? turtleDrawing(drawing, null, true, previous) : '<span aria-hidden="true">✧</span>'}</div>
    <div>
      ${lengths ? trailLengths('☆ Before', trial.signal) + trailLengths('★ Now', drawInput) : `
        ${comparing ? readout('☆ Previous signal', trial.signal) : ''}
        ${drawing ? readout(comparing ? '★ Signal received by Tico' : 'Signal received by Tico', drawInput) : ''}`}
      ${waiting ? readout('Available signal', output) : ''}
      ${action}
      ${commands ? '' : `<button type="button" class="open-toolbox" data-board-action="edit">${t('Edit Tico’s program')}</button>`}
    </div>
    ${commands}
  </div>`;
}
