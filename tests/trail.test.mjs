import assert from 'node:assert/strict';
import test from 'node:test';
import { Board, starterProgram } from '../board.js';
import { GRID, HEADING, X, Y } from '../machine.js';
import { mountWorkbench } from '../workbench.js';

test('the ferry can arrive early, but both trails include the turn and final two steps', () => {
  const board = new Board();
  board.attach(); board.flipPower(); board.flipLampSwitch();
  board.attach(); board.flipBit(0); board.flipBit(1);
  board.attach(); board.capture(); board.saveToFlash(); board.flipBit(0);
  board.attach(); board.startCPU();
  for (let i = 0; i < 3; i++) board.stepCPU();
  board.attach(); board.flipBit(0);
  board.viewStage = 5;
  board.loadDrawing(starterProgram());

  // Exercise the same actions as the scene, without a browser or saved progress.
  const handlers = {};
  const root = {
    addEventListener(name, fn) { handlers[name] = fn; },
    contains: () => true,
    querySelectorAll: () => [],
    querySelector: () => ({ value: starterProgram(), focus() {} })
  };
  mountWorkbench(root, board, () => '', { any: () => false });
  const scene = () => root.innerHTML.split('<aside')[0];
  function press(id) {
    assert.ok(scene().includes(`data-board-action="${id}"`), id);
    const button = { dataset: { boardAction: id }, closest: () => null };
    handlers.click({ target: { closest: () => button } });
  }
  const position = () => [X, Y, HEADING].map(i => board.drawing.ram[i]);
  const highlighted = () => scene().match(/<li aria-current="step">([\s\S]*?)<\/li>/)?.[1];
  function checkHarbor(steps) {
    const channel = scene().match(/class="star-channel"[^>]*>(.*?)<\/g>/s)[1];
    const stars = [...channel.matchAll(/translate\((\d+) (\d+)\)/g)].map(([, x, y]) => [+x, +y]);
    assert.match(channel, /<circle /); // The starting cell isn't a step.
    assert.equal(stars.length, steps + 2);
    const [x, y] = stars[steps - 1];
    const gap = x - stars[steps - 2][0];
    assert.ok(gap > 8); // Each star is eight units across.
    assert.deepEqual(stars.slice(steps), [[x, y + gap], [x, y + 2 * gap]]);
  }
  assert.match(highlighted(), /FORWARD SIGNAL.*= 7.*Up next/s);
  press('screen-command');
  assert.match(highlighted(), /FORWARD SIGNAL.*= 7.*Just ran/s);
  assert.match(scene(), /data-arrived="true"/);
  assert.deepEqual(position(), [11, 4, 0]);
  assert.doesNotMatch(scene(), /try-signal/);
  press('screen-command');
  assert.deepEqual(position(), [11, 4, 1]);
  assert.match(highlighted(), /RIGHT 90.*Just ran/s);
  assert.doesNotMatch(scene(), /try-signal/);
  press('screen-command');
  assert.deepEqual(position(), [11, 6, 1]);
  assert.match(highlighted(), /FORWARD 2.*Just ran/s);
  checkHarbor(7);
  assert.equal(board.drawing.halted, false);
  press('try-signal');
  for (const id of ['bit-0', 'capture', 'load-cpu', 'clock', 'clock', 'clock', 'load-screen']) press(id);
  assert.match(scene(), /Previous drawing: 10 marked cells/);
  assert.match(highlighted(), /FORWARD SIGNAL.*= 3.*Up next/s);
  for (const point of [[7, 4, 0], [7, 4, 1], [7, 6, 1]]) {
    press('screen-command');
    assert.deepEqual(position(), point);
  }
  press('screen-command'); // Compare trails
  assert.equal(board.trial.step, 'compare');
  assert.match(scene(), /FORWARD SIGNAL<\/code>\s*<b>7 → 3<\/b>/);
  assert.match(highlighted(), /FORWARD 2.*Just ran/s);
  assert.deepEqual([board.trial.signal, board.state.drawInput], [7, 3]);
  checkHarbor(3);
  assert.match(scene(), /Steps before the turn: 7. Steps after: 2/);
  assert.match(scene(), /Steps before the turn: 3. Steps after: 2/);
  for (const [pixels, x] of [[board.trial.pixels, 11], [board.drawing.pixels, 7]]) {
    for (const y of [4, 5, 6]) assert.equal(pixels[y * GRID + x], 1);
  }
  press('leave-guide');
  assert.equal(board.trial, null);
  assert.equal(board.state.flash, 6);
  assert.equal(board.state.installed, 5);
  assert.equal(board.state.drawProgram, starterProgram());
});

test('stepping by single CPU instruction does not report a turn while the first move is still in progress', () => {
  const board = new Board();
  board.attach(); board.flipPower(); board.flipLampSwitch();
  board.attach(); board.flipBit(0); board.flipBit(1);
  board.attach(); board.capture(); board.flipBit(0);
  board.attach(); board.startCPU();
  for (let i = 0; i < 3; i++) board.stepCPU();
  board.attach();
  board.viewStage = 5;
  board.loadDrawing(starterProgram());

  const handlers = {};
  const root = {
    addEventListener(name, fn) { handlers[name] = fn; },
    contains: () => true,
    querySelectorAll: () => [],
    querySelector: () => ({ value: starterProgram(), focus() {}, scrollTop: 0 })
  };
  mountWorkbench(root, board, () => '', { any: () => false });
  const scene = () => root.innerHTML.split('<aside')[0];
  function pressInstruction() {
    const button = { dataset: { boardAction: 'screen-instruction' }, closest: sel => sel === '.toolbox' ? {} : null };
    handlers.click({ target: { closest: () => button } });
  }

  // 10 instructions complete the first cell plot of FORWARD SIGNAL (LOAD, STORE, JZ, LOAD X, DX, STORE X, LOAD Y, DY, STORE Y, PLOT)
  for (let i = 0; i < 10; i++) pressInstruction();
  assert.match(scene(), /data-arrived="true"/);
  assert.match(scene(), /In progress/);
  assert.match(scene(), /I’m still drawing! Tap “Send Tico” to finish my trail\./);

  // 3 more instructions reach JMP 2 (value === 2, same numeric value as HEADING) while still in group 1
  for (let i = 0; i < 3; i++) pressInstruction();
  assert.match(scene(), /I’m still drawing! Tap “Send Tico” to finish my trail\./);
});
