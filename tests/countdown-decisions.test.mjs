import assert from 'node:assert/strict';
import test from 'node:test';
import { setLanguage } from '../i18n.js';
import { labs } from '../labs.js';

function mountCountdown() {
  const buttons = new Map();
  const stage = { innerHTML: '' };
  const controls = {
    set innerHTML(html) {
      for (const [, id, label] of html.matchAll(/data-action="([^"]+)">([^<]*)</g)) {
        buttons.set(id, { textContent: label, disabled: false });
      }
    },
    querySelector(selector) { return buttons.get(selector.match(/data-action="([^"]+)"/)?.[1]); }
  };
  const live = { textContent: '' };
  let click;
  const root = {
    querySelector(selector) { return { '.stage': stage, '.controls': controls, '.live': live }[selector]; },
    addEventListener(name, fn) { if (name === 'click') click = fn; },
    contains: () => true
  };
  labs.branch.mount(root);
  function press(id) {
    assert.ok(buttons.has(id) && !buttons.get(id).disabled);
    click({ target: { closest: () => ({ dataset: { action: id } }) } });
  }
  return { stage, live, buttons, press };
}

const address = (stage, role) => [...stage.innerHTML.matchAll(/<li class="([^"]*)"[^>]*>\s*<span class="address">(\d+)<\/span>/g)]
  .find(([, classes]) => classes.split(' ').includes(role))?.[2];
const value = (stage, label) => stage.innerHTML.match(new RegExp(`<small>${label}</small><strong>([^<]*)`))?.[1];
function assertDecision(ui, from, to) {
  assert.equal(address(ui.stage, 'branch-origin'), String(from));
  assert.equal(address(ui.stage, 'branch-destination'), String(to));
  assert.match(ui.live.textContent, new RegExp(`^${from} → ${to}\\.`));
}
function assertNoDecision(ui) {
  assert.equal(address(ui.stage, 'branch-origin'), undefined);
  assert.equal(address(ui.stage, 'branch-destination'), undefined);
  assert.doesNotMatch(ui.live.textContent, /^\d+ → \d+/);
}

for (const lang of ['pt-BR', 'en']) {
  const pt = lang === 'pt-BR';
  for (let start = 0; start <= 4; start++) {
    test(`${lang}: countdown from ${start} shows only executed decisions and retains output`, () => {
      setLanguage(lang);
      const ui = mountCountdown();
      const output = () => value(ui.stage, pt ? 'Saída' : 'Output');
      const acc = () => value(ui.stage, pt ? 'Acumulador' : 'Accumulator');
      const pc = () => value(ui.stage, pt ? 'Próximo endereço' : 'Next address');
      for (let i = 0; i < (start + 2) % 5; i++) ui.press('operand'); // 3 → start
      ui.press('step'); // LOAD starting count
      assertNoDecision(ui);
      for (let n = start; n >= 0; n--) {
        // Mix the controls: fetch + decode, then finish the same instruction.
        ui.press('phase');
        assert.equal(address(ui.stage, 'next-instruction'), '1');
        assert.equal(pc(), '2'); // FETCH increments this, but hasn't decided.
        assertNoDecision(ui);
        ui.press('phase');
        assertNoDecision(ui);
        ui.press('step');
        if (n === 0) {
          assertDecision(ui, 1, 5);
          assert.equal(acc(), '0');
          assert.equal(output(), String(start === 0 ? 0 : 1));
          assert.match(ui.live.textContent, pt ? /sem gravar na saída/ : /without writing to the output/);
          ui.press('step'); // STOP
          assertNoDecision(ui);
          assert.equal(ui.buttons.get('step').disabled, true);
        } else {
          assertDecision(ui, 1, 2);
          assert.match(ui.live.textContent, pt ? /Não saltou/ : /No jump/);
          ui.press('step'); // OUT
          assertNoDecision(ui);
          assert.equal(output(), String(n));
          ui.press('step'); // ADD -1
          assertNoDecision(ui);
          assert.equal(acc(), String(n-1));
          assert.equal(output(), String(n));
          for (let j=0; j<2; j++) { ui.press('phase'); assertNoDecision(ui); }
          ui.press('phase'); // unconditional JUMP, even at zero
          assertDecision(ui, 4, 1);
          assert.match(ui.live.textContent, pt ? /SALTE sempre volta ao teste/ : /JUMP always goes back to the test/);
        }
      }
      ui.press('reset');
      assertNoDecision(ui);
      ui.press('operand');
      assertNoDecision(ui);
    });
  }
}
