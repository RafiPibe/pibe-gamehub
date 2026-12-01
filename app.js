import { GAMES } from './games.js';

const app = document.getElementById('app');

const playBtn = (g, cls = '') =>
  `<a class="play ${cls}" href="${g.url}" target="_blank" rel="noopener">Play now <span aria-hidden="true">↗</span></a>`;

function home() {
  document.title = 'Pibe Gamehub';
  app.innerHTML = `
    <section class="hero">
      <h1>Games I made.<br>Grab some friends and play.</h1>
      <p>All of them run in the browser. No downloads, no accounts.</p>
    </section>
    <ul class="grid">
      ${GAMES.map((g) => `
        <li class="card" style="--accent:${g.accent}">
          <a class="cover" href="#/${g.id}" aria-label="${g.title}: details">
            <img src="${g.cover}" alt="" loading="lazy">
          </a>
          <div class="overlay">
            <p>${g.overview}</p>
            ${playBtn(g)}
          </div>
          <div class="meta">
            <h2><a href="#/${g.id}">${g.title}</a></h2>
            <p>${g.tagline}</p>
          </div>
        </li>`).join('')}
    </ul>`;
}

function detail(g) {
  document.title = `${g.title} · Pibe Gamehub`;
  app.innerHTML = `
    <article class="detail" style="--accent:${g.accent}">
      <a class="back" href="#/">← All games</a>
      <div class="head">
        <div>
          <h1>${g.title}</h1>
          <p class="tag">${g.tagline}</p>
        </div>
        ${playBtn(g, 'big')}
      </div>
      <img class="shot main" src="${g.shots[0]}" alt="${g.title} screenshot">
      <div class="body">
        <div class="about">${g.about.map((p) => `<p>${p}</p>`).join('')}</div>
        <dl class="facts">
          <dt>Players</dt><dd>${g.players}</dd>
          <dt>Genre</dt><dd>${g.genre}</dd>
          <dt>Platform</dt><dd>${g.platform}</dd>
        </dl>
      </div>
      <div class="shots">
        ${g.shots.slice(1).map((s) => `<img class="shot" src="${s}" alt="${g.title} screenshot" loading="lazy">`).join('')}
      </div>
      <div class="cta">${playBtn(g, 'big')}</div>
    </article>`;
}

function route() {
  const id = location.hash.replace(/^#\/?/, '');
  const game = GAMES.find((g) => g.id === id);
  game ? detail(game) : home();
  scrollTo(0, 0);
}

addEventListener('hashchange', route);
route();
