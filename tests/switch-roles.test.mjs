import assert from 'node:assert/strict';
import test from 'node:test';
import { Board } from '../board.js';
import { setLanguage } from '../i18n.js';
import { mountWorkbench } from '../workbench.js';

function mountScene(board) {
  const handlers = {};
  const root = {
    innerHTML: '',
    addEventListener(name, fn) { handlers[name] = fn; },
    removeEventListener() {},
    contains: () => true,
    querySelectorAll: () => [],
    querySelector: selector => selector === '.toolbox-scroll' ? { scrollTop: 0 } : null
  };
  mountWorkbench(root, board, () => '', { any: () => false });
  const press = (id, fromToolbox = false) => {
    const button = {
      dataset: { boardAction: id },
      closest: selector => (selector === '.toolbox' && fromToolbox ? {} : null)
    };
    handlers.click({ target: { closest: () => button } });
  };
  return {
    root,
    press,
    scene: () => root.innerHTML.split('<aside')[0],
    toolbox: () => root.innerHTML.split('<aside')[1] ?? ''
  };
}

test('part 2 shows which switches control the lamp and guides trying C without blocking advance', () => {
  setLanguage('en');
  const board = new Board();
  const ui = mountScene(board);

  ui.press('fit');
  ui.press('power');
  ui.press('lamp');
  ui.press('next');
  ui.press('fit');

  assert.match(ui.scene(), /class="key-lamp" data-single="false"/);
  assert.match(ui.scene(), /role="group" aria-label="A and B control the lamp\. All three switches make the signal\."/);
  assert.match(ui.scene(), /Try A and B\. Is one enough to light the lamp\?/);

  ui.press('bit-0');
  ui.press('bit-2');
  assert.equal(board.signal, 5);
  assert.equal(board.lamp, false);
  assert.match(ui.scene(), /A is on\. What if you turn on B too\?/);

  ui.press('bit-1');
  assert.equal(board.signal, 7);
  assert.equal(board.lamp, true);
  assert.match(ui.scene(), /data-board-action="next"/);
  assert.match(ui.scene(), /The lamp is on! Try C\. What changes\?/);

  ui.press('bit-2');
  assert.equal(board.signal, 6);
  assert.equal(board.lamp, true);
  assert.match(ui.scene(), /The number changed, but the light stayed on! Shall we save the signal\?/);

  setLanguage('pt-BR');
  ui.press('rule-dark', true);
  assert.match(ui.scene(), /class="key-lamp" data-single="true"/);
  assert.match(ui.scene(), /aria-label="Só A controla a lâmpada\. Os três interruptores formam o sinal\."/);
  assert.match(ui.toolbox(), /Só A controla a lâmpada\. Os três interruptores formam o sinal\./);
  setLanguage('en');
});
