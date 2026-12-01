/* ============================================================
   THE LAST SCENE — knight & glowing bride finale animation
   Injected by index.html via <script src="finale.js" defer>
   ============================================================ */
(function () {
  'use strict';

  var IMG_URL = 'assets/finale-scene.jpg';

  var CSS = [
    '/* ===== Eternal Scene: knight & glowing bride ===== */',
    '.finale-scene-wrap{position:absolute;inset:0;overflow:hidden;pointer-events:none}',
    '.finale-scene-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.42;transform-origin:center 62%;will-change:transform;animation:fsSceneDrift 44s ease-in-out infinite alternate}',
    '@keyframes fsSceneDrift{from{transform:scale(1.03) translateY(0)}to{transform:scale(1.18) translateY(-2.4%)}}',
    '.finale-scene-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(3,5,16,.84) 0%,rgba(3,5,16,.22) 30%,rgba(3,5,16,.26) 56%,rgba(3,5,16,.92) 100%),radial-gradient(ellipse at 50% 60%,rgba(255,116,38,.14),rgba(3,5,16,0) 62%)}',
    '.fs-petal-host{position:absolute;inset:0;overflow:hidden}',
    '.fs-petal{position:absolute;top:-5vh;left:var(--fspx,50%);width:13px;height:19px;border-radius:62% 38% 55% 45%/55% 60% 40% 45%;background:radial-gradient(ellipse at 32% 30%,#ff8a97 0%,#b3122e 55%,#520a1b 100%);box-shadow:0 0 6px rgba(255,60,90,.35);opacity:0;will-change:transform,opacity;animation:fsPetalFall var(--fsdu,14s) linear infinite var(--fsde,0s)}',
    '@keyframes fsPetalFall{0%{transform:translate3d(0,-8vh,0) rotate(0deg);opacity:0}8%{opacity:var(--fspo,.85)}90%{opacity:var(--fspo,.85)}100%{transform:translate3d(var(--fssw,4vw),112vh,0) rotate(540deg);opacity:0}}',
    '/* ===== The Last Scene cinematic overlay ===== */',
    '#fs-cinema{position:fixed;inset:0;z-index:120;background:#02030a;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .7s ease}',
    '#fs-cinema.show{opacity:1;pointer-events:auto}',
    '#fs-cinema-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.05)}',
    '#fs-cinema.playing #fs-cinema-img{animation:fsZoom 15s ease-out forwards}',
    '@keyframes fsZoom{0%{opacity:0;transform:scale(1.05) translateY(0)}12%{opacity:1}100%{opacity:1;transform:scale(1.24) translateY(-1.6%)}}',
    '#fs-cinema-vignette{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 38%,rgba(0,0,0,.5) 100%),linear-gradient(180deg,rgba(0,0,0,.4) 0%,rgba(0,0,0,0) 28%,rgba(0,0,0,0) 72%,rgba(0,0,0,.45) 100%)}',
    '#fs-cinema-veil{position:absolute;inset:0;background:#02030a;opacity:0;pointer-events:none}',
    '#fs-cinema.playing #fs-cinema-veil{animation:fsVeil 15s ease-in forwards}',
    '@keyframes fsVeil{0%{opacity:0}70%{opacity:0}100%{opacity:1}}',
    '#fs-cinema-text{position:absolute;left:0;right:0;bottom:12%;text-align:center;padding:0 7vw;opacity:0;transform:translateY(16px)}',
    '#fs-cinema.playing #fs-cinema-text{animation:fsText 15s ease-out forwards}',
    '@keyframes fsText{0%{opacity:0;transform:translateY(16px)}20%{opacity:0;transform:translateY(16px)}32%{opacity:1;transform:translateY(0)}72%{opacity:1;transform:translateY(0)}86%{opacity:0;transform:translateY(-8px)}100%{opacity:0}}',
    '#fs-cinema-skip{position:absolute;top:max(1.2rem,env(safe-area-inset-top));right:1.2rem;z-index:5;padding:.5rem 1rem;border-radius:9999px;font-size:.72rem;letter-spacing:.18em;color:rgba(254,205,170,.9);border:1px solid rgba(254,205,170,.4);background:rgba(2,3,10,.45);backdrop-filter:blur(6px);cursor:pointer}',
    '#fs-cinema-skip:hover{border-color:rgba(254,205,170,.9);color:#fff}',
    '@media (prefers-reduced-motion:reduce){.finale-scene-img,.fs-petal,#fs-cinema.playing #fs-cinema-img,#fs-cinema.playing #fs-cinema-veil,#fs-cinema.playing #fs-cinema-text{animation-duration:.01s!important;animation-iteration-count:1!important}}'
  ].join('\n');

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function makePetals(host, count) {
    if (!host || host.childElementCount) return;
    for (var i = 0; i < count; i++) {
      var p = el('span', 'fs-petal');
      p.style.setProperty('--fspx', (Math.random() * 100).toFixed(1) + 'vw');
      p.style.setProperty('--fssw', (Math.random() * 10 - 3).toFixed(1) + 'vw');
      p.style.setProperty('--fsdu', (11 + Math.random() * 9).toFixed(1) + 's');
      p.style.setProperty('--fsde', (-Math.random() * 18).toFixed(1) + 's');
      p.style.setProperty('--fspo', (0.45 + Math.random() * 0.45).toFixed(2));
      p.style.transform = 'scale(' + (0.55 + Math.random() * 0.95).toFixed(2) + ')';
      host.appendChild(p);
    }
  }

  function applyImage(img) {
    img.src = IMG_URL;
    img.onerror = function () {
      img.onerror = null;
      fetch(IMG_URL).then(function (r) { return r.text(); }).then(function (t) {
        t = (t || '').replace(/\s+/g, '');
        if (t.length > 1000) img.src = 'data:image/jpeg;base64,' + t;
      }).catch(function () {});
    };
  }

  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  var finale = document.getElementById('section-finale');
  if (finale) {
    var wrap = el('div', 'finale-scene-wrap');
    wrap.setAttribute('aria-hidden', 'true');
    var img = document.createElement('img');
    img.className = 'finale-scene-img';
    img.alt = '';
    img.loading = 'lazy';
    applyImage(img);
    wrap.appendChild(img);
    wrap.appendChild(el('div', 'finale-scene-shade'));
    var petals = el('div', 'fs-petal-host');
    petals.id = 'finalePetals';
    wrap.appendChild(petals);
    var arc = finale.querySelector('.horizon-arc');
    if (arc && arc.parentNode === finale) finale.insertBefore(wrap, arc.nextSibling);
    else finale.insertBefore(wrap, finale.firstChild);
    makePetals(petals, 16);
  }

  var replay = document.getElementById('btn-replay-intro-finale');
  if (replay && replay.parentNode && !document.getElementById('btn-fs-cinema')) {
    var btn = el('button', 'px-8 py-4 rounded-full glass-cosmic border border-rose-300/45 text-xs sm:text-sm font-semibold uppercase tracking-widest text-rose-100 hover:bg-white/10 hover:border-rose-300/80 transition w-full sm:w-auto');
    btn.type = 'button';
    btn.id = 'btn-fs-cinema';
    btn.textContent = 'The Last Scene \uD83C\uDF39';
    replay.parentNode.appendChild(btn);
  }

  var cinema = el('div');
  cinema.id = 'fs-cinema';
  cinema.setAttribute('aria-hidden', 'true');
  cinema.setAttribute('role', 'dialog');
  cinema.setAttribute('aria-label', 'The Last Scene');
  var cimg = document.createElement('img');
  cimg.id = 'fs-cinema-img';
  cimg.alt = '';
  applyImage(cimg);
  cinema.appendChild(cimg);
  cinema.appendChild(el('div', '', ''), )
})();
