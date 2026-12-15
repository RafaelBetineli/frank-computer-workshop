import { t } from './i18n.js';
import { turtleDrawing } from './drawings.js';
import { GRID } from './machine.js';

const cast = { lumi: 'Lumi', tico: 'Tico', nori: 'Nori' };
const episodes = {
  1: ['The lighthouse went out. The last ferry is still out there! Can you plug in our sparkstone?', 'There! One little light. Let’s teach it when to shine.'],
  2: ['I found the keys! Could we make the lamp shine only when we turn both?', 'Two keys, one light. Can we bottle the signal they made?'],
  3: ['I brought a moon jar. Catch the signal, then wiggle a key. Will the number stay inside?', 'It stayed! Now the machine can use that number even if we touch the keys.'],
  4: ['I’ve wound the clockwork. Give it the number from the jar and tap the gear, one beat at a time.', 'The clockwork sent a new number. Tico can use it to lay a trail!'],
  5: ['I’ll lay stars where you tell me to go. Let’s send my first command and see where the trail leads.', 'Look! The ferry can see our stars. What if you send me a different number?']
};

export function adventureScene(board, { selected, tested, fitted, part, partArt, buttons, placeable, notice, cue }) {
  const state = board.state;
  const active = board.connected;
  const marked = board.drawing?.pixels.reduce((count, bit) => count + bit, 0) ?? 0;
  const arrived = state.tested === 5 && active === 5 && marked > 1;
  const shoreline = arrived ? harborTrail(board.drawing.pixels) : '';
  const character = cast[part.character];
  const dialogue = sceneDialogue(board, selected, tested, fitted, arrived);
  const title = selected === 1 ? 'The last ferry' : part.mission;
  return `
    <section class="adventure" data-beacon="${board.lamp}" data-arrived="${arrived}" data-cue="${cue}" aria-labelledby="bench-title">
      <div class="adventure-scenery" aria-hidden="true">
        <svg class="harbor-vision" viewBox="0 0 400 180">
          <g class="star-channel" fill="#fff2a5">${shoreline}</g>
          <g class="ferry-boat" transform="translate(43 131)">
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
        <h1 id="bench-title">${t(title)}</h1>
      </div>

      <svg class="scene-crew companion-lumi" viewBox="0 0 80 80" aria-hidden="true"><use href="./assets/crew.svg#lumi"/></svg>
      <svg class="scene-crew companion-tico" viewBox="0 0 80 80" aria-hidden="true"><use href="./assets/crew.svg#tico"/></svg>
      <svg class="scene-crew companion-nori" viewBox="0 0 80 80" aria-hidden="true"><use href="./assets/crew.svg#nori"/></svg>

      <div class="glow-machine" aria-label="${t('Your Glowbox')}">
        <div class="machine-top" aria-hidden="true">
          <span class="glow-gem"></span><span class="machine-name">${t('Glowbox')}</span>
          <span class="machine-lights"><i></i><i></i><i></i></span>
        </div>
        <div class="machine-face" data-part="${selected}" ${placeable ? 'data-fit-socket' : ''}>
          ${!fitted ? `
            <button type="button" class="fit-piece" data-board-action="fit" ${placeable ? '' : 'disabled'}
              aria-label="${t('Fit {part}', { part: t(part.name) })}">
              <span class="tray-piece" draggable="${placeable}" aria-hidden="true">${partArt(selected - 1)}</span>
              <span>${t('Fit {part}', { part: t(part.name) })}</span>
            </button>`
          : consoleFace(board, selected, buttons)}
        </div>
        <div class="machine-trim" aria-hidden="true">${Array.from({ length: 5 }, (_, i) =>
          `<span class="${active > i ? 'rail-mounted' : ''} ${i + 1 === selected ? 'rail-current' : ''}">${partArt(i)}</span>`).join('')}</div>
      </div>

      <div class="scene-dialogue">
        <div class="speech">
          <svg viewBox="0 0 80 80" aria-hidden="true"><use href="./assets/crew.svg#${part.character}"/></svg>
          <div><span class="speaker-name">${character}</span><p role="status">${dialogue}</p></div>
        </div>
        <div class="dialogue-controls">
          ${board.unplugged ? buttons('compare', 'Reconnect part', '↻') : ''}
          ${tested && selected < 5 && !board.unplugged ? buttons('next', 'Next chapter', '→') : ''}
          ${arrived ? `<span class="ferry-home">${t('The ferry is home!')}</span>` : ''}
        </div>
      </div>
      <div class="adventure-announcement sr-only" role="status">${notice ? t(notice) : ''}</div>
    </section>`;
}

function harborTrail(pixels) {
  // Project the same marked cells from Tico's screen onto the water.
  return Array.from(pixels, (bit, index) => {
    if (!bit) return '';
    const x = 47 + (index % GRID) * 18;
    const y = 95 + Math.floor(index / GRID) * 4.2;
    return `<path d="M0-4 1.3-1.3 4 0 1.3 1.3 0 4-1.3 1.3-4 0-1.3-1.3Z" transform="translate(${x} ${y})"/>`;
  }).join('');
}

function sceneDialogue(board, step, completed, fitted, arrived) {
  const { power, ram, output } = board.state;
  if (board.unplugged) return t('I pulled out the last part. See what our machine can still do?');
  if (completed && step < 5) return t(episodes[step][1]);
  if (step === 5 && arrived) return t(episodes[step][1]);
  if (!fitted) return t(episodes[step][0]);
  if (!power) return t('Sparkstone’s in! Press it to wake the machine.');
  if (step === 1) return t('Now pull the little lever. Can you bring the lighthouse back?');
  if (step === 2) return t('Try one key first. What changes when you turn on the other one?');
  if (step === 3) return t(ram === null ? 'Tap the jar to catch the number you see.' : 'Now try a different key. The number in the jar should stay put.');
  if (step === 4) {
    if (ram === null) return t('We need a number in the jar first. Catch one with the keys.');
    return t(board.cpu ? 'Tap the gear. Watch the number as it gets read, changed, and sent.' : 'Copy the number from the jar into the clockwork.');
  }
  if (output === null) return t('Our lights went out! Fill the jar, then run the clockwork again.');
  return t(board.drawing ? 'Send Tico forward. Count the stars behind him!' : 'Load the trail. It will use the number the clockwork sent.');
}

function keys(board) {
  return `<div class="moon-keys" aria-label="${t('Switch board')}">${board.state.switches.map((bit, i) =>
    `<button type="button" class="moon-key key-${i}" data-board-action="bit-${i}" aria-pressed="${Boolean(bit)}"
      aria-label="${'ABC'[i]} · ${t('Switch worth {weight}', { weight: [4, 2, 1][i] })}"><strong>${'ABC'[i]}</strong><small>${bit}</small></button>`
  ).join('')}</div>`;
}

function readout(label, value, highlighted = false) {
  return `<div class="story-number${highlighted ? ' highlighted' : ''}"><small>${t(label)}</small><strong>${value ?? '–'}</strong></div>`;
}

function consoleFace(board, selected, buttons) {
  const { power, ram, output } = board.state;
  const step = Math.min(selected, board.connected);
  if (step === 0) return buttons('compare', 'Reconnect part', '↻');
  if (!power) return `<div class="sparkstone-console">${buttons('power', 'Wake the sparkstone', '✦')}</div>`;
  if (step === 1) return `<div class="lever-console">
    <span class="pilot-light" aria-label="${t(board.lamp ? 'Lamp is lit' : 'Lamp is dark')}" role="img">✺</span>
    ${buttons('lamp', board.state.lampSwitch ? 'Open the lever' : 'Pull the lever', board.state.lampSwitch ? '╱' : '╲')}
    </div>`;
  if (step === 2) return `<div class="number-console">${keys(board)}${readout('Live signal', board.signal)}</div>`;
  if (step === 3 || ram === null) {
    return `<div class="number-console jar-console">
      ${keys(board)}${readout('Live signal', board.signal)}
      <button type="button" class="moon-jar" data-board-action="capture" aria-label="${t('Catch the signal')}">
        <span aria-hidden="true">${ram ?? '✧'}</span><small>${t('Catch the signal')}</small>
      </button>
    </div>`;
  }
  if (step === 4 || output === null) {
    const last = board.cpu?.last?.op;
    return `<div class="gear-console">
      <div class="gear-values" role="status" aria-atomic="true">
        ${readout('Jar', ram)}
        ${readout('Clockwork', last ? board.cpu.acc : null, last === 'LOAD' || last === 'ADD')}
        ${readout('Output', output, last === 'OUT')}
      </div>
      ${board.cpu && !board.cpu.halted ? buttons('clock', 'Tap the gear', '⚙') : buttons('load-cpu', 'Feed the clockwork', '⟶')}
      <div class="clock-beats" aria-label="${t('Clock & CPU')}">${['Read', 'Add one', 'Send'].map((label, i) =>
        `<span class="${board.state.cpuSteps > i ? 'beat-done' : ''}">${t(label)}</span>`).join('')}</div>
    </div>`;
  }
  return `<div class="star-console">
    <div class="little-sky">${board.drawing ? turtleDrawing(board.drawing, null, true) : '<span aria-hidden="true">✧</span>'}</div>
    <div>${readout('Trail length', board.state.drawInput ?? output)}
      ${board.drawing && !board.drawing.halted ? buttons('screen-command', 'Send Tico', '✦') : buttons('load-screen', 'Load the trail', '↥')}
      <button type="button" class="open-toolbox" data-board-action="edit">${t('Edit Tico’s program')}</button>
    </div>
  </div>`;
}
