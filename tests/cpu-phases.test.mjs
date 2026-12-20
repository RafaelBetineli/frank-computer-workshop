import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { setLanguage } from '../i18n.js';
import { labs } from '../labs.js';

function mountCpuLab() {
  const buttons = new Map();
  const stage = { innerHTML: '' };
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
  labs.cpu.mount(root);
  const press = id => {
    const btn = buttons.get(id);
    assert.ok(btn && !btn.disabled, `button ${id} should be enabled`);
    onClick({ target: { closest: () => ({ dataset: { action: id } }) } });
  };
  return { stage, controls, live, buttons, press };
}

test('challenge renders inside lesson before lab and uses subgrid on wide screens', () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const app = fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8');
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

  assert.doesNotMatch(html, /id="challenge"/);
  const challengeIdx = app.indexOf('<aside id="challenge"');
  const labIdx = app.indexOf('<section class="lab');
  assert.ok(challengeIdx !== -1 && challengeIdx < labIdx, 'challenge should appear before lab inside lesson');
  assert.match(css, /@media \(width > 910px\)[\s\S]*?grid-template-columns:\s*subgrid/);
});

test('lesson 16 guides learners through Fetch, Decode, and Execute before output updates', () => {
  setLanguage('en');
  const ui = mountCpuLab();

  assert.match(ui.controls.innerHTML, /data-action="phase"[\s\S]*data-action="step"/);
  assert.match(ui.buttons.get('phase').className, /button-primary/);
  assert.doesNotMatch(ui.buttons.get('step').className, /button-primary/);
  assert.equal(ui.live.textContent, 'The accumulator starts at 0. Watch it as you step.');

  ui.press('phase');
  assert.equal(ui.live.textContent, 'Fetch · The CPU read the instruction on line 0. The accumulator still holds 0.');
  ui.press('phase');
  assert.equal(ui.live.textContent, 'Decode · The CPU will put 2 in the accumulator.');
  ui.press('phase');
  assert.equal(ui.live.textContent, 'Execute · The accumulator changed from 0 to 2.');
  assert.match(ui.stage.innerHTML, /aria-label="Teaching CPU signal map\. Execute · The accumulator changed from 0 to 2\."/);

  ui.press('step');
  assert.equal(ui.live.textContent, 'Execute · 2 + 3 = 5. The accumulator holds 5 and the output still shows 0.');
  ui.press('step');
  assert.equal(ui.live.textContent, 'Execute · Both the accumulator and RAM[0] now hold 5.');
  ui.press('step');
  assert.equal(ui.live.textContent, 'Execute · The output now shows 5.');
  ui.press('step');
  assert.equal(ui.live.textContent, 'Execute · The program is over. The CPU worked out the answer before it showed 5 on the output.');
  assert.equal(ui.buttons.get('step').disabled, true);
  assert.equal(ui.buttons.get('phase').disabled, true);

  setLanguage('pt-BR');
  const ptUi = mountCpuLab();
  ptUi.press('phase');
  ptUi.press('phase');
  ptUi.press('phase');
  assert.equal(ptUi.live.textContent, 'Execução · O acumulador passou de 0 para 2.');
  setLanguage('en');
});
