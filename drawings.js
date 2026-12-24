import { t } from './i18n.js';
import { GRID, X, Y, HEADING, TURTLE_START } from './machine.js';

const diagram = (name, contents, height = 190) =>
  `<svg viewBox="0 0 530 ${height}" role="img" aria-label="${name}" xmlns="http://www.w3.org/2000/svg">${contents}</svg>`;

function bulb(x, y, on) {
  const rays = on
    ? '<path d="M0-46v-8m-32 20-6-6m70 6 6-6M-44-10h-8m96 0h8" stroke="#ce8035" stroke-width="3.5" stroke-linecap="round"/>'
    : '';
  return `<g transform="translate(${x} ${y})" stroke="#4b376b" stroke-width="3.2" stroke-linejoin="round">
    ${rays}
    <path d="M-11 16c-1-11-16-14-16-29a27 27 0 1 1 54 0c0 15-15 18-16 29z" fill="${on ? '#ffda76' : '#fffaf1'}"/>
    <path d="M-11 16h22v8h-22zm3 8H8q-2 8-8 8t-8-8Z" fill="#c1aceb"/>
    <path d="M-5 16V-6l-8-8m18 30V-6l8-8m-18 8H5" fill="none" stroke="${on ? '#a45c24' : '#89749a'}" stroke-width="2.2"/>
    <path d="M-18-15q1-9 9-12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

export function circuitDrawing(closed, connected) {
  const on = closed && connected;
  const loop = 'M304 141H438a12 12 0 0 0 12-12V65a12 12 0 0 0-12-12H359M279 53H203M158 53H91a12 12 0 0 0-12 12v64a12 12 0 0 0 12 12h135';
  const links = 'M359 53h-15l-7 12m-30 0-6-12h-22';
  return diagram(t('Circuit status: switch {switchState}, battery {batteryState}, bulb {bulbState}.', {
    switchState: t(closed ? 'closed' : 'open'),
    batteryState: t(connected ? 'connected' : 'disconnected'),
    bulbState: t(on ? 'lit' : 'dark')
  }), `
    <ellipse cx="267" cy="150" rx="215" ry="19" fill="#e4d9f3" opacity=".68"/>
    <path class="wire" d="${loop} ${links}"/>
    ${on ? `<path class="wire-current" d="${loop}"/> ` : ''}
    <path d="M226 141h${connected ? 4 : -8}m86 0h${connected ? -4 : -8}" stroke="#73569c" stroke-width="6" stroke-linecap="round"/>
    <g transform="translate(180 53)" stroke="#543874" stroke-width="3.5" stroke-linecap="round">
      <path d="M-22 0 ${closed ? 'H22' : 'L18-25'}" stroke="${closed ? '#328e76' : '#9b60bd'}" stroke-width="5"/>
      <circle cx="-22" r="5" fill="#fff9fc"/><circle cx="22" r="5" fill="#fff9fc"/>
    </g>
    <g transform="translate(266 ${connected ? 141 : 155})" stroke="#513567" stroke-width="3" stroke-linejoin="round">
      <path d="M31-11h10v22H31z" fill="#f5ad64"/>
      <rect x="-40" y="-16" width="77" height="32" rx="6" fill="#a8e8d2"/>
      <path d="M10-16h22q5 0 5 5v22q0 5-5 5H10Z" fill="#ffbf83"/>
      <path d="M-29 0h10M21 0h9m-4-5v10" stroke-width="2.3" stroke-linecap="round"/>
    </g>
    ${bulb(322, 57, on)}
    <text class="svg-caption" x="180" y="89" text-anchor="middle">${t('SWITCH')}</text>
    <text class="svg-caption" x="322" y="108" text-anchor="middle">${t('BULB')}</text>
    <text class="svg-caption" x="266" y="${connected ? 174 : 184}" text-anchor="middle">${t('BATTERY')}</text>
  `);
}

export function gateDrawing(gate, a, b, result) {
  const signal = level => level ? 'signal high' : 'signal';
  const second = gate === 'NOT' ? '' : `
    <path d="M94 122H231" class="${signal(b)}"/>
    <circle cx="94" cy="122" r="19" fill="${b ? '#a5e6cf' : '#fffafc'}" stroke="#513567" stroke-width="3"/>
    <text x="94" y="127" text-anchor="middle" class="svg-caption">${b}</text>
    <text x="55" y="127" class="svg-caption">B</text>`;
  const shapes = {
    AND: '<path d="M227 47h53a44 44 0 0 1 0 88h-53z"/>',
    OR: '<path d="M218 47q67-1 110 44-43 45-110 44 29-44 0-88Z"/>',
    NOT: '<path d="M227 47l78 44-78 44z"/><circle cx="314" cy="91" r="9"/>'
  };
  const aY = gate === 'NOT' ? 91 : 60;
  return diagram(t('Gate {gate}. A is {a}. Output is {result}.', { gate: t(gate), a, result }), `
    <path d="M94 ${aY}H237" class="${signal(a)}"/>
    <circle cx="94" cy="${aY}" r="19" fill="${a ? '#a5e6cf' : '#fffafc'}" stroke="#513567" stroke-width="3"/>
    <text x="94" y="${aY + 5}" text-anchor="middle" class="svg-caption">${a}</text>
    <text x="55" y="${aY + 5}" class="svg-caption">A</text>
    ${second}
    <path d="M312 91h105" class="${signal(result)}"/>
    <g fill="#dbcef7" stroke="#563979" stroke-width="3.5">${shapes[gate]}</g>
    <text x="${gate === 'NOT' ? 253 : 271}" y="96" class="svg-caption" text-anchor="middle">${t(gate)}</text>
    ${bulb(421, 88, result)}
    <text x="421" y="148" class="svg-caption" text-anchor="middle">${t('OUTPUT')} ${result}</text>
  `, 167);
}

export function latchDrawing(bit) {
  const high = value => value ? 'signal high' : 'signal';
  return diagram(t('Powered latch feedback. Q is {bit}, and the opposite signal is {opposite}.', { bit, opposite: 1 - bit }), `
    <path d="M355 48h46v13L133 131v18h44" class="${high(bit)}"/>
    <path d="M355 149h46v-13L133 66V48h44" stroke="#f4ecfd" fill="none" stroke-width="12"/>
    <path d="M355 149h46v-13L133 66V48h44" class="${high(1 - bit)}"/>
    <g fill="#dfd2fa" stroke="#563979" stroke-width="3">
      <path d="M176 20l75 28-75 28z"/><circle cx="258" cy="48" r="7"/>
      <path d="M176 121l75 28-75 28z"/><circle cx="258" cy="149" r="7"/>
    </g>
    <path d="M266 48h95" class="${high(bit)}"/>
    <path d="M266 149h95" class="${high(1 - bit)}"/>
    <text x="190" y="52" class="svg-caption">${t('NOT')}</text>
    <text x="190" y="153" class="svg-caption">${t('NOT')}</text>
    <text x="420" y="52" class="svg-caption">Q: ${bit}</text>
    <text x="420" y="153" class="svg-caption">${t('NOT Q')}: ${1 - bit}</text>
  `);
}

export function turtleDrawing(machine, marker = null, starlight = false, previous = null) {
  const { ram, pixels } = machine;
  const size = 16;
  const inset = 8;
  const extent = GRID * size + 2 * inset;
  const center = coordinate => inset + coordinate * size + size / 2;
  const lit = [...pixels].flatMap((value, index) => {
    if (!value && !previous?.[index]) return [];
    const x = index % GRID;
    const y = Math.floor(index / GRID);
    if (starlight) {
      if (index === TURTLE_START) {
        return [`<circle cx="${center(x)}" cy="${center(y)}" r="6" fill="#30234c" stroke="#aee6d0" stroke-width="2.5"/>`];
      }
      const star = 'M0-6 1.8-1.8 6 0 1.8 1.8 0 6-1.8 1.8-6 0-1.8-1.8Z';
      return [`<g transform="translate(${center(x)} ${center(y)})">
        ${previous?.[index] ? `<path d="${star}" fill="none" stroke="#d7c4ff" stroke-width="1.6"/>` : ''}
        ${value ? `<path d="${star}" fill="#ffe3a2"/>` : ''}
      </g>`];
    }
    if (previous?.[index]) {
      return [`<g transform="translate(${center(x)} ${center(y)})">
        <rect x="-7" y="-7" width="14" height="14" rx="3" fill="none" stroke="#ffda88" stroke-width="1.6" stroke-dasharray="3 2"/>
        ${value ? '<rect x="-5" y="-5" width="10" height="10" rx="2" fill="#a5ebcd"/>' : ''}
      </g>`];
    }
    return [`<rect x="${inset + x * size + 1}" y="${inset + y * size + 1}" width="14" height="14" rx="3" fill="#a5ebcd"/>`];
  }).join('');
  const grid = Array.from({ length: GRID + 1 }, (_, i) => {
    const point = inset + i * size;
    return `<path d="M${inset} ${point}H${extent - inset} M${point} ${inset}V${extent - inset}"/>`;
  }).join('');
  const heading = t(['East', 'South', 'West', 'North'][ram[HEADING]]);
  const currentMarked = Boolean(pixels[ram[Y] * GRID + ram[X]]);
  const currentState = starlight
    ? currentMarked ? 'Current square is marked.' : 'Current square is not marked.'
    : currentMarked ? 'Current square is painted.' : 'Current square is not painted.';
  const label = t('Turtle at column {x}, row {y}, facing {heading}. Marked cells: {cells}.', {
    x: ram[X], y: ram[Y], heading, cells: pixels.reduce((sum, bit) => sum + bit, 0)
  }) + ' ' + t(currentState) + (marker ? ' ' + t('Parcel marker at column {x}, row {y}.', marker) : '') +
    (previous ? ' ' + t('Previous drawing: {cells} marked cells, {shared} in common.', {
      cells: previous.reduce((sum, bit) => sum + bit, 0),
      shared: previous.reduce((sum, bit, i) => sum + bit * pixels[i], 0)
    }) : '');
  return `<svg viewBox="0 0 ${extent} ${extent}" role="img" aria-label="${label}">
    <g stroke="#63517d" stroke-width=".7">${grid}</g>${lit}
    ${marker ? `<rect x="${center(marker.x) - 5}" y="${center(marker.y) - 5}" width="10" height="10" rx="2" fill="#ffd37f" stroke="#412c4b"/>
      <path d="M${center(marker.x)} ${center(marker.y) - 5}v10" stroke="#926335"/>` : ''}
    <g transform="translate(${center(ram[X])} ${center(ram[Y])}) rotate(${90 * ram[HEADING]})">
      <path d="M-5-6L7 0-5 6l1-6z" ${starlight ? 'transform="translate(10 0) scale(.72)"' : ''} fill="#ffb673" stroke="#3d2947" stroke-width="1.2" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

export function parcelDrawing() {
  const parcel = (name, paper, tape) => `
    <g class="parcel-item parcel-${name.toLowerCase()}">
      <rect x="-37" y="-64" width="74" height="66" rx="6" fill="${paper}"/>
      <path d="M-37-49h74M-7-64h14v66H-7z" fill="${tape}"/>
      <rect x="-29" y="-45" width="58" height="26" rx="4" fill="#fffdf4" stroke-width="1.5"/>
      <text y="-26" text-anchor="middle" font-size="18" font-weight="750" fill="#382850" stroke="none">${name}</text>
    </g>`;
  return `<svg viewBox="0 0 460 122" aria-hidden="true" stroke="#473256" stroke-width="2.6" stroke-linejoin="round">
    <path d="M26 100h178m52 0h178" stroke="#d4c6e7" stroke-width="4" stroke-linecap="round"/>
    <g class="parcel-crate">
      <path d="M26 58l12-25h154l12 25v39H26z" fill="#ad6e4a"/>
      <path d="M28 58h174" stroke="#774e42"/>
    </g>
    ${parcel('Lumi', '#ffda78', '#f59756')}
    ${parcel('Tico', '#83e1c3', '#4eae9c')}
    <g class="parcel-crate">
      <rect x="26" y="63" width="178" height="35" rx="4" fill="#ecaa68"/>
      <rect x="22" y="60" width="186" height="10" rx="3" fill="#ffd28d"/>
      <rect x="92" y="78" width="46" height="9" rx="4.5" fill="#774e42"/>
      <path d="M39 76v16m152-16v16" stroke="#ad6e4a" stroke-width="5"/>
    </g>
  </svg>`;
}

export function adderDrawing(a, b) {
  const signal = level => level ? 'signal high' : 'signal';
  const carry = a & b;
  const sum = a ^ b;
  return diagram(t('Half-adder. A is {a}, B is {b}, carry is {carry}, and sum is {sum}.', { a, b, carry, sum }), `
    <path d="M78 64h79v67h70M157 64V43h70" class="${signal(a)}"/>
    <path d="M78 113h42v37h107" class="${signal(b)}"/>
    <path d="M120 113V62h107" stroke="#f5effb" fill="none" stroke-width="11"/>
    <path d="M120 113V62h107" class="${signal(b)}"/>
    <path d="M306 53h112" class="${signal(carry)}"/>
    <path d="M306 140h112" class="${signal(sum)}"/>
    <g stroke="#513567" stroke-width="3" fill="#ded1f7" stroke-linejoin="round">
      <path d="M226 24h47a29 29 0 1 1 0 58h-47z"/>
      <path d="M226 112q52-1 81 28-29 29-81 28 20-28 0-56z"/>
      <path d="M216 112q19 28 0 56" fill="none"/>
      <circle cx="78" cy="64" r="15" fill="${a ? '#a5e6cf' : '#fffafc'}"/>
      <circle cx="78" cy="113" r="15" fill="${b ? '#a5e6cf' : '#fffafc'}"/>
      <circle cx="419" cy="53" r="17" fill="${carry ? '#a5e6cf' : '#fffafc'}"/>
      <circle cx="419" cy="140" r="17" fill="${sum ? '#a5e6cf' : '#fffafc'}"/>
    </g>
    <g class="svg-caption" text-anchor="middle">
      <text x="52" y="69">A</text><text x="78" y="69">${a}</text>
      <text x="52" y="118">B</text><text x="78" y="118">${b}</text>
      <text x="264" y="58">${t('AND')}</text><text x="267" y="145">XOR</text>
      <text x="419" y="58">${carry}</text><text x="479" y="58">${t('CARRY')}</text>
      <text x="419" y="145">${sum}</text><text x="466" y="145">${t('SUM')}</text>
    </g>
  `);
}

export function processorDrawing(machine, turtle, message = machine.message) {
  const active = machine.halted ? null : machine.current ? 'program' : ({
    SET: 'constant', LOAD: 'load', STORE: 'store', ADD: 'math', MOD: 'math',
    DX: 'math', DY: 'math', PLOT: 'plot', OUT: 'out'
  })[machine.last?.op];
  const links = {
    program: 'M154 36H206',
    constant: 'M265 59v49',
    math: 'M326 131h52v57h-52',
    load: 'M146 123h60',
    store: 'M206 142h-60',
    plot: 'M89 155v33h316',
    out: 'M265 154v22h140'
  };
  const block = (x, y, width, label, lit) => `<rect x="${x}" y="${y}" width="${width}" height="46" rx="10"
     fill="${lit ? '#a5e6cf' : '#fff9fc'}" stroke="${lit ? '#328e76' : '#8060a3'}" stroke-width="2.4"/>
     <text class="svg-caption" x="${x + width / 2}" y="${y + 28}" text-anchor="middle">${label}</text>`;
  return diagram(t('Teaching CPU signal map. {message}', { message }), `
    <defs><marker id="signal-arrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M0 0l8 4-8 4z" fill="#26765f"/></marker></defs>
    ${Object.entries(links).map(([key, path]) =>
      `<path d="${path}" fill="none" stroke="#bfafd7" stroke-width="3.5" stroke-linecap="round"/>
      ${active === key ? `<path d="${path}" fill="none" stroke="#26765f" stroke-width="4" marker-end="url(#signal-arrow)"/>` : ''}`
    ).join('')}
    ${block(14, 13, 140, t('PROGRAM'), active === 'program')}
    ${block(206, 13, 120, t('CONTROL'), active === 'program' || active === 'constant')}
    ${block(31, 109, 115, 'RAM', ['load', 'store', 'plot'].includes(active))}
    ${block(206, 109, 120, t('REGISTER'), ['load', 'store', 'constant', 'math', 'out'].includes(active))}
    ${block(206, 168, 120, t('ADDER / ALU'), active === 'math')}
    ${block(405, 156, 115, t(turtle ? 'DISPLAY' : 'OUTPUT'), ['out', 'plot'].includes(active))}
  `, 224);
}

export function relayDrawing(signal, power) {
  const ringing = signal && power;
  const text = ringing ? 'Switch moved. The bell rings!' : signal ? 'Switch moved. The bell has no battery.' : 'The control signal is off. The bell switch is open.';
  return diagram(t(text), `
    <rect x="24" y="24" width="217" height="144" rx="15" fill="#f5e9ff" stroke="#c3a8e6" stroke-width="2"/>
    <rect x="286" y="24" width="220" height="144" rx="15" fill="#e3f8ef" stroke="#a4d9c7" stroke-width="2"/>
    <g text-anchor="middle" class="svg-caption"><text x="132" y="47">${t('Control circuit')}</text><text x="395" y="47">${t('Bell circuit')}</text></g>
    <path d="M100 76H64v55h29m49 0h37v-8m0-29V76h-34" class="signal ${signal ? 'high' : ''}"/>
    <path d="M100 76 ${signal ? 'h45' : 'l35-14'}" stroke="#573978" stroke-width="4"/>
    <circle cx="100" cy="76" r="4" fill="#f8f3ff" stroke="#573978"/><circle cx="145" cy="76" r="4" fill="#f8f3ff" stroke="#573978"/>
    <path d="M179 94q20 4 0 9 20 5 0 10 20 5 0 10" class="signal ${signal ? 'high' : ''}"/>
    <path d="M210 100h100" stroke="#9b7fbd" stroke-dasharray="5 7" stroke-width="3"/>
    <path d="M350 76h-29v55h40m53 0h39v-31m0-24V66h-44" class="signal ${ringing ? 'high' : ''}"/>
    <path d="M350 76 ${signal ? 'h51' : 'l47-19'}" stroke="#573978" stroke-width="4"/>
    <path d="M401 76h8v-10" fill="none" stroke="#573978" stroke-width="3"/>
    <circle cx="350" cy="76" r="5" fill="#fffdf9" stroke="#573978" stroke-width="2"/><circle cx="401" cy="76" r="5" fill="#fffdf9" stroke="#573978" stroke-width="2"/>
    <rect x="93" y="119" width="49" height="24" rx="5" fill="#ffcf83" stroke="#573978" stroke-width="2.5"/>
    <rect x="361" y="${power ? 119 : 143}" width="53" height="24" rx="5" fill="${power ? '#ffcf83' : '#efecf0'}" stroke="#573978" stroke-width="2.5"/>
    <path d="M439 94q4-4 4-12a10 10 0 0 1 20 0q0 8 4 12z" fill="${ringing ? '#ffce75' : '#ece5fa'}" stroke="#573978" stroke-width="2.5"/>
    <circle cx="453" cy="97" r="3" fill="#573978"/>
    ${ringing ? '<path d="M434 78l-7-4m44 4 7-4" stroke="#9c6022" stroke-width="3" stroke-linecap="round"/>' : ''}
  `);
}

export function dockScene(kind, result) {
  const active = result === true;
  const state = result === null ? 'Awaiting test' : kind === 'both'
    ? active ? 'Gate open' : 'Gate shut'
    : kind === 'either' ? active ? 'Ring' : 'Quiet' : active ? 'On' : 'Off';
  const landscape = `
    <rect x="17" y="14" width="496" height="161" rx="19" fill="#d8eeef"/>
    <path d="M17 102q54-29 113-6t122-1 147-5 114 8v38H17z" fill="#b3ddd0"/>
    <path d="M17 133q41-6 80 0t86 0 82 0 82 0 86 0 80 0v42H17z" fill="#a9cbea"/>
    <path d="M117 149h300l25 13H92z" fill="#d6a578" stroke="#7e5b72" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M124 155h284m-266-11v19m31-19v19m186-19v19m31-19v19" stroke="#986b77" stroke-width="1.7"/>
    <use href="./assets/crew.svg#lumi" x="95" y="61" width="72" height="72"/>
    <use href="./assets/crew.svg#tico" x="371" y="82" width="79" height="79"/>`;
  const props = {
    both: `<path d="M215 151V57l45-20 45 20v94" fill="#ddc2ed" stroke="#4d3564" stroke-width="4" stroke-linejoin="round"/>
      <path d="M232 151v-41a28 28 0 0 1 56 0v41" fill="${active ? '#75bda8' : '#664685'}" stroke="#4d3564" stroke-width="3"/>
      ${active ? '<path d="M231 110l-22 9v32l22-2m57-39 22 9v32l-22-2" fill="#be92db" stroke="#4d3564" stroke-width="3"/>' : '<path d="M239 105h42m-42 16h42m-42 16h42m-21-53v67" stroke="#aa90c8" stroke-width="2.5"/>'}
      <circle cx="260" cy="59" r="6" fill="${active ? '#ffe597' : '#b6a1ca'}" stroke="#4d3564" stroke-width="2"/>`,
    either: `<path d="M204 150V66h111v84m-124-78 70-40 68 40z" fill="#eacaed" stroke="#4d3564" stroke-width="4" stroke-linejoin="round"/>
      <path d="M235 123q7-7 7-24a18 18 0 0 1 36 0q0 17 7 24Z" fill="${active ? '#ffd077' : '#bda6d9'}" stroke="#4d3564" stroke-width="3"/>
      <circle cx="260" cy="127" r="5" fill="#543466"/>
      ${active ? '<path d="m229 94-13-10m75 10 13-10m-44-13V61" stroke="#a96227" stroke-width="3" stroke-linecap="round"/>' : ''}`,
    lamp: `<path d="M261 151V60q1-18 22-18h18" stroke="#503867" stroke-width="7" fill="none" stroke-linecap="round"/>
      ${active ? '<path d="M303 75l-20 76h71l-31-76z" fill="#ffd98c" opacity=".7"/>' : ''}
      <path d="M296 50h20l10 24h-39z" fill="#ae91d6" stroke="#503867" stroke-width="3"/>
      <path d="M293 75q11 18 26 0z" fill="${active ? '#ffce67' : '#f0e5fb'}" stroke="#503867" stroke-width="2.5"/>
      <path d="M244 151h30" stroke="#503867" stroke-width="4" stroke-linecap="round"/>`
  };
  const message = kind === 'both' ? 'Station gate test: {state}.' : kind === 'either' ? 'Dock bell test: {state}.' : 'Lamp test: {state}.';
  const effect = active ? '<path class="scene-sparkles" d="M186 61v10m-5-5h10m146-22v12m-6-6h12m15 46v8m-4-4h8" stroke="#aa6536" stroke-width="2.5" stroke-linecap="round"/>' : '';
  return diagram(t(message, { state: t(state) }), landscape + (props[kind] || props.lamp) + effect);
}

export function switchRulesDrawing(mode, a, b) {
  const both = mode === 'both';
  const wire = (path, on) => `<path d="${path}" class="signal ${on ? 'high' : ''}"/>`;
  const sw = (x, y, state) => `
    <path d="M${x} ${y}l25 ${state ? 0 : -13}" stroke="#603b82" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="#503867" stroke-width="2"/>
    <circle cx="${x + 25}" cy="${y}" r="4" fill="#fff" stroke="#503867" stroke-width="2"/>`;
  const on = both ? a && b : a || b;
  const paths = both
    ? wire('M70 143V70h98m25 0h57m25 0h67', on) + sw(168, 70, a) + sw(250, 70, b)
    : wire('M70 98V42h98m25 0h65v56', a) + wire('M70 98h98m25 0h65', b) +
      wire('M70 143V98m188 0h84', on) + sw(168, 42, a) + sw(168, 98, b);
  return diagram(t(both ? 'Two switches in one path.' : 'Two paths, one switch on each path.'), `
    ${paths}
    ${wire('M70 143h150m45 0h197V' + (both ? '70' : '98') + 'h-58', on)}
    <rect x="220" y="131" width="45" height="24" rx="4" fill="#ffcb87" stroke="#503867" stroke-width="2"/>
    <path d="M228 143h7m13 0h8m-4-4v8" stroke="#503867" stroke-width="2" stroke-linecap="round"/>
    ${bulb(373, both ? 75 : 103, on)}
  `);
}

export function flagDrawing(up) {
  return diagram(t(up ? 'Flag up' : 'Flag down'), `
    <rect x="23" y="16" width="484" height="155" rx="18" fill="#ddf1ee"/>
    <path d="M24 144h482v27H24z" fill="#b5dccd"/>
    <path d="M256 36v116m-26 0h53" stroke="#523867" stroke-width="6" stroke-linecap="round"/>
    <path d="M260 ${up ? 40 : 103}h83l-13 13 13 13h-83z" fill="${up ? '#ffbc73' : '#bda6d9'}" stroke="#523867" stroke-width="3" stroke-linejoin="round"/>
    <use href="./assets/crew.svg#tico" x="110" y="84" width="83" height="83"/>
  `);
}
