import { lessons } from './lessons.js';
import { labs } from './labs.js';
import { getLanguage, setLanguage, t } from './i18n.js';
import { Board } from './board.js';
import { mountWorkbench, parts } from './workbench.js';

const trail = document.querySelector('#trail');
const lesson = document.querySelector('#lesson');
const guide = document.querySelector('#guide');
const guideContent = document.querySelector('#guide-content');
const build = document.querySelector('#build');
const workshop = document.querySelector('.workshop');
let browserStorage;
try { browserStorage = window.localStorage; } catch { /* Use a temporary board. */ }
let board;
const storageKey = 'computer-workshop:completed';
const languageKey = 'computer-workshop:language';
const done = readProgress();
const drafts = new Map();
const previousDrawings = new Map();
const staticText = [...document.querySelectorAll('[data-text]')].map(node => [node, node.textContent]);
const chapterMembers = groupChapters();
const speakers = { Lumi: 'Lumi the firefly', Tico: 'Tico the turtle', Nori: 'Nori the otter' };
const progress = {
  any: () => done.size > 0 || drafts.size > 0 || previousDrawings.size > 0,
  clear() {
    done.clear();
    drafts.clear();
    previousDrawings.clear();
    try { localStorage.removeItem(storageKey); } catch { /* Progress is already cleared for this visit. */ }
  }
};
let active;
let cleanup;

function groupChapters() {
  const groups = new Map();
  for (const item of lessons) {
    if (!groups.has(item.chapter)) groups.set(item.chapter, []);
    groups.get(item.chapter).push(item);
  }
  return groups;
}

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) return new Set(lessons.filter(item => saved.includes(item.id)).map(item => item.id));
  } catch {
    // Lessons still work when browser storage is blocked.
  }
  return new Set();
}

function applyLanguage(value, updateURL = false) {
  setLanguage(value);
  const language = getLanguage();
  document.documentElement.lang = language;
  document.title = t('Computer Workshop');
  document.querySelector('meta[name="description"]').content =
    t('Lumi, Tico, and Nori have an empty workbench. Fit a lamp, add switches and memory, then program the machine you built.');
  for (const [node, key] of staticText) node.textContent = t(key);
  for (const node of document.querySelectorAll('[data-label]')) node.setAttribute('aria-label', t(node.dataset.label));
  for (const button of document.querySelectorAll('[data-language]')) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  if (updateURL) {
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    history.replaceState(null, '', url);
    try { localStorage.setItem(languageKey, language); } catch { /* Preference stays active for this visit. */ }
  }
}

function renderTrail() {
  workshop.style.setProperty('--lesson-progress', `${100 * done.size / lessons.length}%`);
  const chapters = [...chapterMembers.entries()].map(([chapter, members]) => {
    const step = lessons.indexOf(members[0]);
    const label = members[0].localize(getLanguage()).chapterName;
    return `<details class="trail-chapter"${chapter === active.chapter ? ' open' : ''}>
      <summary>${label}</summary>
      <ol>${members.map((item, index) => `
        <li><a href="#${item.id}"${item.id === active.id ? ' aria-current="page"' : ''}>
          <span class="${done.has(item.id) ? 'done' : ''}" aria-hidden="true">${done.has(item.id) ? '✓' : step + index + 1}</span>
          ${item.localize(getLanguage()).name}${done.has(item.id) ? `<span class="sr-only">, ${t('complete')}</span>` : ''}</a></li>`
      ).join('')}</ol></details>`;
  }).join('');
  trail.innerHTML = `
    <h2>${t('Your lesson trail')}</h2>
    <div class="progress-track" aria-hidden="true"><span></span></div>
    <small class="progress-text">${t('{done} of {total} lessons complete', { done: done.size, total: lessons.length })}</small>
    ${chapters}`;
}

function renderGuide() {
  if (!active) {
    guideContent.innerHTML = `
      <h3>${t('Your Glowbox')}</h3>
      <p>${t('The workbench keeps the same machine as the learner adds each part. The practice labs give close-up views of individual ideas.')}</p>
      <p>${t('Let the learner predict what changes after a part is fitted. Use the unplug control to compare with the previous version. The lamp, bits, memory, and CPU output are linked on the board.')}</p>
      <p>${t('In this teaching model, the drawing screen receives the arithmetic result in its signal cell when you load a program. The clock button advances one CPU instruction at a time.')}</p>
      <p>${t('Machine state is saved on this browser. Switching off the simulated power clears RAM, the CPU output, and the screen. Parts, saved flash, and the typed program stay.')}</p>`;
    return;
  }
  const item = active.localize(getLanguage());
  guideContent.innerHTML = `
    <h3>${item.title}</h3>
    <dl>
      <dt>${t('Before you start')}</dt><dd>${item.prep}</dd>
      <dt>${t('What to explain')}</dt><dd>${item.teach}</dd>
      <dt>${t('Check for understanding')}</dt><dd>${item.check}</dd>
    </dl>
    <p><a href="${item.source[1]}" target="_blank" rel="noopener noreferrer">${item.source[0]} ↗</a></p>
    <details><summary>${t('How to teach the course')}</summary>
      <p>${t('Try 20–30 minutes for ages 8–11. For younger learners, try shorter visits and help with typing. Let children point, draw, act out the steps, or explain aloud.')}</p>
      <p>${t('Start with the story problem. Ask the child to predict what happens, try a case, and explain the result in their own words. Open the circuit view together once they can describe the rule.')}</p>
      <p><a href="https://doi.org/10.1080/08993408.2019.1608781" target="_blank" rel="noopener noreferrer">${t('Research on predicting and tracing code')} ↗</a></p>
    </details>`;
}

function leaveActivity() {
  const editor = lesson.querySelector('#program[data-edited]');
  if (active && editor) drafts.set(active.id, { text: editor.value, loadedSource: editor.dataset.loadedSource });
  if (cleanup) cleanup();
}

function lessonLinks(ids) {
  return `<ul>${ids.map(id => {
    const entry = lessons.find(item => item.id === id);
    return `<li><a href="#${id}">${entry.localize(getLanguage()).name}</a></li>`;
  }).join('')}</ul>`;
}

function renderBuild() {
  leaveActivity();
  active = null;
  workshop.hidden = true;
  build.hidden = false;
  cleanup = mountWorkbench(build, board, lessonLinks, progress);
  if (guide.open) renderGuide();
}

function renderLesson(entry) {
  leaveActivity();
  active = entry;
  build.hidden = true;
  workshop.hidden = false;
  const item = entry.localize(getLanguage());
  const index = lessons.indexOf(entry);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  renderTrail();
  const controls = '<div class="lab-footer"><div class="controls"></div><p class="live" role="status" aria-atomic="true"></p></div>';
  const lab = labs[item.id];
  const part = parts.find(entryPart => entryPart.labs.includes(item.id));
  lesson.innerHTML = `
    <header>
      <a class="back-to-build" href="#build">← ${t('Back to your machine')}</a>
      <p class="eyebrow lesson-step">${t('Lesson {now} / {total}', { now: String(index + 1).padStart(2, '0'), total: lessons.length })}</p>
      <h2 id="lesson-title">${item.title}</h2>
      <div class="mission">
        <svg viewBox="0 0 80 80" aria-hidden="true"><use href="./assets/crew.svg#${item.character.toLowerCase()}"/></svg>
        <div><span class="mission-speaker">${t(speakers[item.character])}</span>
        <p class="mission-quote">“${item.quote}”</p></div>
      </div>
      <p class="lesson-intro">${item.intro}</p>
    </header>
    <aside id="challenge" class="challenge" aria-label="${t('Lesson challenge')}">
      <div class="challenge-icon" aria-hidden="true">✦</div>
      <p class="eyebrow">${t('A lab to help with your build')}</p>
      <h2>${t('Try this')}</h2>
      <p>${item.challenge}</p>
      <details><summary>${t('Show a hint')}</summary><p>${item.hint}</p></details>
      <a class="bench-lab-return" href="#build">${t(part.name)} →</a>
    </aside>
    <section class="lab${lab.controlsFirst ? ' controls-first' : ''}" aria-labelledby="lab-title">
      <div class="lab-head"><span class="dot" aria-hidden="true"></span><h3 id="lab-title">${t(lab.title)}</h3></div>
      ${lab.controlsFirst ? controls : ''}
      <div class="stage"></div>
      ${lab.controlsFirst ? '' : controls}
    </section>
    <nav class="lesson-nav" aria-label="${t('Adjacent lessons')}">
      <button type="button" class="text-button" id="mark-complete"></button>
      <div>${previous ? `<a class="button" href="#${previous.id}">← ${t('Previous')}</a>` : ''}
      ${next ? `<a class="button" href="#${next.id}">${t('Next lesson')} →</a>` : ''}</div>
    </nav>`;
  cleanup = lab.mount(lesson.querySelector('.lab'), drafts.get(item.id), previousDrawings);
  const mark = lesson.querySelector('#mark-complete');
  const updateMark = () => {
    mark.textContent = done.has(item.id) ? '✓ ' + t('Lesson complete') : t('Mark complete');
    mark.setAttribute('aria-pressed', String(done.has(item.id)));
  };
  updateMark();
  mark.addEventListener('click', () => {
    if (done.has(item.id)) done.delete(item.id);
    else done.add(item.id);
    try { localStorage.setItem(storageKey, JSON.stringify([...done])); } catch { /* Keep progress for this visit. */ }
    renderTrail();
    updateMark();
  });
  if (guide.open) renderGuide();
}

function scrollToActivity(behavior = 'auto') {
  const target = active ? lesson : build;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start', behavior });
}

function route(scroll, behavior = 'auto', rerender = false) {
  const id = location.hash.slice(1);
  const item = lessons.find(entry => entry.id === id);
  if (item && (item !== active || rerender)) renderLesson(item);
  else if (!item && (active || build.hidden || rerender)) renderBuild();
  if (scroll) scrollToActivity(behavior);
}

for (const id of ['#open-guide', '#footer-guide']) {
  document.querySelector(id).addEventListener('click', () => {
    renderGuide();
    guide.showModal();
  });
}

document.querySelector('.languages').addEventListener('click', event => {
  const language = event.target.closest('button[data-language]')?.dataset.language;
  if (language && language !== getLanguage()) {
    applyLanguage(language, true);
    route(false, 'auto', true);
  }
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && (link.hash === location.hash || link.hash === '#activity')) {
    event.preventDefault();
    scrollToActivity();
  }
});
window.addEventListener('hashchange', () => route(true));

let preference;
try { preference = localStorage.getItem(languageKey); } catch { /* Use English if no preference is available. */ }
applyLanguage(new URLSearchParams(location.search).get('lang') || preference);
board = new Board(browserStorage);
route(Boolean(location.hash), 'instant');
