import assert from 'node:assert/strict';
import test from 'node:test';
import { turtleDrawing } from '../drawings.js';
import { setLanguage } from '../i18n.js';
import { labs } from '../labs.js';
import { compileTurtle, Machine } from '../machine.js';

function mountCapstone(draft) {
  const buttons = new Map();
  let onInput;
  const textarea = {
    value: '',
    dataset: {},
    attrs: new Map(),
    setAttribute(k, v) { this.attrs.set(k, v); },
    removeAttribute(k) { this.attrs.delete(k); },
    hasAttribute(k) { return this.attrs.has(k); },
    addEventListener(name, fn) { if (name === 'input') onInput = fn; },
    focus() {}
  };
  const sourceView = { innerHTML: '' };
  const draftStatus = { hidden: true, textContent: '' };
  const restoreText = { hidden: true };
  const loadButton = { classList: { toggle() {} } };
  const screen = { innerHTML: '', insertAdjacentHTML() {} };
  const cellCounts = { innerHTML: '' };
  const cpuPanel = { innerHTML: '' };
  const stage = {
    innerHTML: '',
    querySelector(selector) {
      if (selector === 'textarea') return textarea;
      if (selector === '.source-view') return sourceView;
      if (selector === '#program-draft-status') return draftStatus;
      if (selector === '[data-action="restore-text"]') return restoreText;
      if (selector === '[data-action="load"]') return loadButton;
      if (selector === '.turtle-screen') return screen;
      if (selector === '.cell-counts') return cellCounts;
      if (selector === '.cpu-panel') return cpuPanel;
      return null;
    }
  };
  const controls = {
    _html: '',
    set innerHTML(html) {
      this._html = html;
      buttons.clear();
      for (const [, cls, id, label] of html.matchAll(/class="([^"]*)"\s+data-action="([^"]+)">([^<]*)</g)) {
        buttons.set(id, { id, className: cls, textContent: label, disabled: false });
      }
    },
    get innerHTML() { return this._html; },
    querySelector(selector) {
      const id = selector.match(/data-action="([^"]+)"/)?.[1];
      return buttons.get(id) ?? null;
    }
  };
  const live = { textContent: '' };
  let onClick;
  const root = {
    querySelector(selector) {
      if (selector === '.stage') return stage;
      if (selector === '.controls') return controls;
      if (selector === '.live') return live;
      return null;
    },
    addEventListener(name, fn) { if (name === 'click') onClick = fn; },
    contains: () => true
  };
  const cleanup = labs.capstone.mount(root, draft);
  const press = id => onClick({ target: { closest: () => ({ dataset: { action: id } }) } });
  const parseTiles = () => [...cellCounts.innerHTML.matchAll(/class="tile (selected|)"[^>]*><small>([^<]+)<\/small><strong>([^<]+)<\/strong>/g)]
    .map(([, sel, label, value]) => ({ label, value, selected: sel === 'selected' }));
  return { textarea, screen, cellCounts, live, buttons, press, parseTiles, cleanup, draftStatus, restoreText,
    edit(text) { textarea.value = text; onInput(); } };
}

test('lesson 21 highlights stored position on STORE and painted cells on PLOT separately', () => {
  setLanguage('en');
  const ui = mountCapstone('FORWARD 1');

  assert.equal(ui.live.textContent, 'Program loaded. Try Step instruction.');
  assert.deepEqual(ui.parseTiles(), [
    { label: 'Stored position', value: 'Column 4, row 4', selected: false },
    { label: 'Painted cells', value: '1', selected: false }
  ]);

  ui.press('step'); // LOAD X
  ui.press('step'); // DX
  assert.equal(ui.live.textContent, 'The CPU worked out the next column, 5. Tico is still in column 4.');
  ui.press('step'); // STORE X
  assert.equal(ui.live.textContent, 'The CPU saved 5 in RAM[0]. Tico moved from column 4 to column 5. Is his new square painted yet?');
  assert.deepEqual(ui.parseTiles(), [
    { label: 'Stored position', value: 'Column 5, row 4', selected: true },
    { label: 'Painted cells', value: '1', selected: false }
  ]);

  ui.press('step'); // LOAD Y
  ui.press('step'); // DY
  ui.press('step'); // STORE Y
  assert.deepEqual(ui.parseTiles(), [
    { label: 'Stored position', value: 'Column 5, row 4', selected: false },
    { label: 'Painted cells', value: '1', selected: false }
  ]);

  ui.press('step'); // PLOT
  assert.equal(ui.live.textContent, 'The screen painted Tico’s square. He stayed in column 5, row 4.');
  assert.deepEqual(ui.parseTiles(), [
    { label: 'Stored position', value: 'Column 5, row 4', selected: false },
    { label: 'Painted cells', value: '2', selected: true }
  ]);
  ui.cleanup();
});

test('lesson 21 keeps painted cell count unchanged when revisiting an already painted cell', () => {
  setLanguage('en');
  const ui = mountCapstone('FORWARD 1\nRIGHT 180\nFORWARD 1');

  for (let i = 0; i < 7; i++) ui.press('step'); // FORWARD 1 -> (5, 4), painted = 2
  for (let i = 0; i < 4; i++) ui.press('step'); // RIGHT 180 -> facing West
  assert.equal(ui.live.textContent, 'Tico turned to face West without changing squares.');
  for (let i = 0; i < 7; i++) ui.press('step'); // FORWARD 1 -> back to (4, 4), already painted

  assert.equal(ui.live.textContent, 'This cell was already painted.');
  assert.deepEqual(ui.parseTiles(), [
    { label: 'Stored position', value: 'Column 4, row 4', selected: false },
    { label: 'Painted cells', value: '2', selected: false }
  ]);
  ui.cleanup();
});

test('lesson 21 Step command highlights both changed tiles without claiming Tico stayed in place', () => {
  setLanguage('en');
  const ui = mountCapstone('FORWARD 1');

  ui.press('command');
  assert.deepEqual(ui.parseTiles(), [
    { label: 'Stored position', value: 'Column 5, row 4', selected: true },
    { label: 'Painted cells', value: '2', selected: true }
  ]);
  assert.doesNotMatch(ui.live.textContent, /stayed in column 5/);
  assert.equal(ui.live.textContent, 'Wrote a 1 at display pixel (5, 4).');
  ui.cleanup();
});

test('grid accessible name distinguishes an unpainted vs already painted current square without spoiling live prompt', () => {
  const programA = 'DIREITA 180\nAVANCE 1\nDIREITA 180\nAVANCE 1\nDIREITA 0\nAVANCE 1';
  const programB = 'DIREITA 0\nAVANCE 1\nDIREITA 180\nAVANCE 1\nDIREITA 180\nAVANCE 1';
  const gridLabel = html => html.match(/aria-label="([^"]+)"/)?.[1];

  for (const [lang, unpainted, painted, prompt] of [
    ['pt-BR', 'A casa atual não está pintada.', 'A casa atual está pintada.', 'A nova casa já está pintada?'],
    ['en', 'Current square is not painted.', 'Current square is painted.', 'Is his new square painted yet?']
  ]) {
    setLanguage(lang);
    const uiA = mountCapstone(programA);
    const uiB = mountCapstone(programB);
    for (let i = 0; i < 5; i++) {
      uiA.press('command');
      uiB.press('command');
    }
    for (let i = 0; i < 3; i++) {
      uiA.press('step');
      uiB.press('step');
    }

    // Both reach column 5, row 4, East, with 2 painted cells and the identical live prediction prompt.
    assert.deepEqual(uiA.parseTiles(), uiB.parseTiles());
    assert.equal(uiA.live.textContent, uiB.live.textContent);
    assert.ok(uiA.live.textContent.endsWith(prompt));

    // Only the non-live SVG accessible name reveals whether Tico's current square is already painted.
    assert.notEqual(gridLabel(uiA.screen.innerHTML), gridLabel(uiB.screen.innerHTML));
    assert.ok(gridLabel(uiA.screen.innerHTML).includes(unpainted), gridLabel(uiA.screen.innerHTML));
    assert.ok(gridLabel(uiB.screen.innerHTML).includes(painted), gridLabel(uiB.screen.innerHTML));
    uiA.cleanup();
    uiB.cleanup();
  }

  // Parallel front door: Glowbox starlight grid single-instruction stepping before PLOT.
  setLanguage('en');
  const starMachine = new Machine(compileTurtle('FORWARD 1'), true);
  assert.match(turtleDrawing(starMachine, null, true), /Current square is marked\./);
  for (let i = 0; i < 3; i++) starMachine.stepInstruction();
  assert.match(turtleDrawing(starMachine, null, true), /Current square is not marked\./);
});

test('editing the capstone does not execute stale instructions while the draft is pending', () => {
  setLanguage('en');
  const ui = mountCapstone('FORWARD 1');
  ui.press('phase'); // Fetch, leaving the old instruction in flight.
  ui.edit('FORWARD 3');
  assert.equal(ui.draftStatus.hidden, false);
  assert.equal(ui.restoreText.hidden, false);
  assert.match(ui.draftStatus.textContent, /Press Load program/);
  for (const id of ['step', 'command', 'phase', 'run', 'reset']) {
    assert.equal(ui.buttons.get(id).disabled, true, id);
    ui.press(id);
  }
  assert.equal(ui.parseTiles()[0].value, 'Column 4, row 4');
  ui.press('load');
  assert.equal(ui.draftStatus.hidden, true);
  assert.equal(ui.buttons.get('step').disabled, false);
  ui.press('command');
  assert.equal(ui.parseTiles()[0].value, 'Column 7, row 4');
  assert.equal(ui.parseTiles()[1].value, '4');
  ui.cleanup();
});

test('a failed load retains the valid program but cannot run it accidentally', () => {
  setLanguage('pt-BR');
  const ui = mountCapstone('AVANCE 1');
  ui.edit('AVANCE XYZ');
  ui.press('load');
  assert.equal(ui.textarea.hasAttribute('aria-invalid'), true);
  assert.match(ui.draftStatus.textContent, /programa anterior continua carregado/);
  assert.equal(ui.buttons.get('command').disabled, true);
  ui.press('command');
  assert.equal(ui.parseTiles()[0].value, 'Coluna 4, linha 4');
  ui.press('restore-text');
  assert.equal(ui.textarea.value, 'AVANCE 1');
  assert.equal(ui.textarea.hasAttribute('aria-invalid'), false);
  assert.equal(ui.draftStatus.hidden, true);
  ui.press('command');
  assert.equal(ui.parseTiles()[0].value, 'Coluna 5, linha 4');
  ui.cleanup();
});

test('reverting the text without loading resumes the exact previously loaded program', () => {
  setLanguage('en');
  const ui = mountCapstone('FORWARD 1');
  ui.press('step'); // LOAD X
  ui.press('step'); // DX (next x=5; RAM still x=4)
  ui.edit('FORWARD 3');
  ui.edit('FORWARD 1');
  assert.equal(ui.draftStatus.hidden, true);
  ui.press('step'); // STORE X, not a fresh run
  assert.equal(ui.parseTiles()[0].value, 'Column 5, row 4');
  assert.equal(ui.parseTiles()[1].value, '1');
  assert.match(ui.screen.innerHTML, /Current square is not painted\./);
  assert.ok(ui.live.textContent.endsWith('Is his new square painted yet?'));
  ui.cleanup();
});

test('reopening a lesson with pending text restores the loaded source separately', () => {
  setLanguage('pt-BR');
  const ui = mountCapstone({ text: 'FORWARD 3', loadedSource: 'FORWARD 1' });
  assert.equal(ui.textarea.value, 'FORWARD 3');
  assert.equal(ui.textarea.dataset.loadedSource, 'FORWARD 1');
  assert.equal(ui.buttons.get('command').disabled, true);
  ui.press('restore-text');
  ui.press('command');
  assert.equal(ui.parseTiles()[0].value, 'Coluna 5, linha 4');
  ui.cleanup();
});
