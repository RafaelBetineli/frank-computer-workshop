import assert from 'node:assert/strict';
import test from 'node:test';
import { setLanguage } from '../i18n.js';
import { labs } from '../labs.js';

function mountRoute() {
  let focus;
  const makeArea = () => {
    const buttons = new Map();
    return {
      buttons,
      _html: '',
      set innerHTML(html) {
        this._html = html;
        buttons.clear();
        for (const [, id] of html.matchAll(/<button\b[^>]*\bdata-action="([^"]+)"/g)) {
          buttons.set(id, { disabled: false, matches() { return true; }, focus() { focus = id; } });
        }
      },
      get innerHTML() { return this._html; },
      querySelector(selector) {
        const match = selector.match(/data-action(\^)?="([^"]+)"/);
        if (!match) return null;
        return match[1] ? [...buttons].find(([id]) => id.startsWith(match[2]))?.[1] ?? null
          : buttons.get(match[2]) ?? null;
      }
    };
  };
  const stage = makeArea(), controls = makeArea(), live = { textContent: '' };
  let click;
  const root = {
    querySelector(selector) { return { '.stage': stage, '.controls': controls, '.live': live }[selector]; },
    addEventListener(name, fn) { if (name === 'click') click = fn; },
    contains: () => true
  };
  labs.route.mount(root);
  const press = id => {
    const button = controls.buttons.get(id) ?? stage.buttons.get(id);
    assert.ok(button && !button.disabled, `button ${id} should be enabled`);
    click({ target: { closest: () => ({ dataset: { action: id } }) } });
  };
  const walk = n => { for (let i = 0; i < n; i++) press('step'); };
  return { press, walk, stage, controls, live, focused: () => focus };
}

for (const lang of ['pt-BR', 'en']) {
  test(`${lang}: changing the turn preserves the fourth step and compares heading before position`, () => {
    setLanguage(lang);
    const ui = mountRoute();
    const pt = lang === 'pt-BR';
    for (const move of ['forward', 'forward', 'left', 'forward']) ui.press(move);
    ui.walk(4);
    assert.match(ui.live.textContent, /missed|não chegou/);
    assert.equal(ui.focused(), 'edit-0');
    ui.press('edit-2');
    assert.match(ui.stage.innerHTML, /Change only step 3|Troque só o passo 3/);
    assert.equal(ui.stage.buttons.has('replace-left'), false);
    ui.press('edit-2');
    assert.doesNotMatch(ui.stage.innerHTML, /Change only step 3|Troque só o passo 3/);
    assert.equal(ui.focused(), 'edit-2');
    ui.press('edit-2');
    ui.press('cancel-edit');
    assert.equal(ui.focused(), 'edit-2');
    ui.press('edit-2');
    ui.press('replace-right');
    assert.equal(ui.focused(), 'step');
    assert.equal(ui.stage.innerHTML.match(/<li/g).length, 4);
    assert.doesNotMatch(ui.stage.innerHTML, /route-pair/);
    ui.walk(2);
    assert.match(ui.stage.innerHTML, /Same square, same direction|Mesma casa, mesma direção/);
    ui.walk(1);
    const compare = ui.stage.innerHTML.split('class="route-pair"')[1];
    assert.match(compare, pt ? /Coluna 6, linha 4 · Norte[\s\S]*Coluna 6, linha 4 · Sul/
      : /Column 6, row 4 · North[\s\S]*Column 6, row 4 · South/);
    assert.match(compare, /Same square, different direction|Mesma casa, direção diferente/);
    // Restart midway through the second attempt; the completed reference must survive.
    ui.press('reset');
    assert.doesNotMatch(ui.stage.innerHTML, /route-pair/);
    ui.walk(3);
    assert.match(ui.stage.innerHTML, /Same square, different direction|Mesma casa, direção diferente/);
    ui.walk(1);
    assert.match(ui.live.textContent, /arrived|chegou à casa/);
    const final = ui.stage.innerHTML.split('class="route-pair"')[1];
    assert.match(final, pt ? /Coluna 6, linha 3 · Norte[\s\S]*Coluna 6, linha 5 · Sul/
      : /Column 6, row 3 · North[\s\S]*Column 6, row 5 · South/);
    assert.match(final, /Same move, different squares|Mesmo movimento, casas diferentes/);
    // A third attempt compares against the most recently completed route.
    ui.press('edit-2');
    ui.press('replace-left');
    ui.walk(3);
    assert.match(ui.stage.innerHTML.split('class="route-pair"')[1], pt ? /Sul[\s\S]*Norte/ : /South[\s\S]*North/);
    ui.press('clear');
    assert.doesNotMatch(ui.stage.innerHTML, /route-pair|edit-0/);
    assert.equal(ui.controls.buttons.get('step').disabled, true);
  });
  test(`${lang}: crossing the marker does not complete a route that overshoots it`, () => {
    setLanguage(lang);
    const ui = mountRoute();
    for (const move of ['forward', 'forward', 'right', 'forward', 'forward']) ui.press(move);
    ui.walk(4);
    assert.match(ui.live.textContent, /column 6, row 5|coluna 6, linha 5/);
    assert.doesNotMatch(ui.live.textContent, /arrived|chegou à casa/);
    ui.walk(1);
    assert.match(ui.live.textContent, /missed|não chegou/);
    // Ordinary append/undo after restart invalidates a one-to-one comparison.
    ui.press('edit-4');
    ui.press('replace-right');
    ui.press('undo');
    ui.press('forward');
    ui.walk(5);
    assert.doesNotMatch(ui.stage.innerHTML, /route-pair/);
  });
}
