import assert from 'node:assert/strict';
import test from 'node:test';
import { setLanguage } from '../i18n.js';
import { labs } from '../labs.js';

function mountCapstone(draft) {
  const buttons = new Map();
  const textarea = {
    value: '',
    dataset: {},
    attrs: new Map(),
    setAttribute(k, v) { this.attrs.set(k, v); },
    removeAttribute(k) { this.attrs.delete(k); },
    hasAttribute(k) { return this.attrs.has(k); },
    addEventListener() {},
    focus() {}
  };
  const sourceView = { innerHTML: '' };
  const screen = { innerHTML: '', insertAdjacentHTML() {} };
  const cellCounts = { innerHTML: '' };
  const cpuPanel = { innerHTML: '' };
  const stage = {
    innerHTML: '',
    querySelector(selector) {
      if (selector === 'textarea') return textarea;
      if (selector === '.source-view') return sourceView;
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
  return { textarea, cellCounts, live, buttons, press, parseTiles, cleanup };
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
