/* ============================================================
   THE LAST SCENE — knight & glowing bride finale animation
   Loaded from index.html via <script src="finale.js" defer>
   ============================================================ */
(function () {
  'use strict';

  var IMG_URL = (window.innerHeight > window.innerWidth) ? 'assets/finale-scene-tall2.jpg' : 'assets/finale-scene2.jpg';
  var CINEMA_MS = 15600;
  var cinemaTimer = null;

  var CSS = [
    '/* Eternal scene: knight & glowing bride */',
    '.finale-scene-wrap{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}',
    '.finale-scene-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.22;transform-origin:center 62%;will-change:transform;animation:fsSceneDrift 44s ease-in-out infinite alternate}',
    '@keyframes fsSceneDrift{from{transform:scale(1.03) translateY(0)}to{transform:scale(1.18) translateY(-2.4%)}}',
    '.finale-scene-shade{position:absolute;inset:0;background:linear-gradient(180deg,#030510 0%,rgba(3,5,16,.6) 14%,rgba(3,5,16,.22) 34%,rgba(3,5,16,.26) 56%,rgba(3,5,16,.92) 100%),radial-gradient(ellipse at 50% 60%,rgba(255,116,38,.14),rgba(3,5,16,0) 62%)}',
    '.fs-petal-host{position:absolute;inset:0;overflow:hidden}',
    '.fs-petal{position:absolute;top:-5vh;left:var(--fspx,50%);width:13px;height:19px;border-radius:62% 38% 55% 45%/55% 60% 40% 45%;background:radial-gradient(ellipse at 32% 30%,#ff8a97 0%,#b3122e 55%,#520a1b 100%);box-shadow:0 0 6px rgba(255,60,90,.35);opacity:0;will-change:transform,opacity;animation:fsPetalFall var(--fsdu,14s) linear infinite var(--fsde,0s)}',
    '@keyframes fsPetalFall{0%{transform:translate3d(0,-8vh,0) rotate(0deg);opacity:0}8%{opacity:var(--fspo,.85)}90%{opacity:var(--fspo,.85)}100%{transform:translate3d(var(--fssw,4vw),112vh,0) rotate(540deg);opacity:0}}',
    '#btn-fs-cinema{position:relative;z-index:10;margin:1rem 0 0;display:inline-flex;align-items:center;justify-content:center;gap:.6rem;padding:.95rem 1.9rem;border-radius:9999px;font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;font-weight:600;color:#fff6ec;background:linear-gradient(135deg,#d94f2b,#8f1f3d);border:1px solid rgba(255,196,150,.85);box-shadow:0 0 22px rgba(255,110,70,.45);cursor:pointer;transition:all .3s ease;font-family:inherit}',
    '#btn-fs-cinema:hover{background:linear-gradient(135deg,#ef6a3a,#a52449);border-color:#ffd9a8;color:#fff}',
    '#fs-cinema{position:fixed;inset:0;z-index:120;background:#02030a;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .7s ease}',
    '#fs-cinema.show{opacity:1;pointer-events:auto}',
    '#fs-cinema-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55;filter:blur(2px)}',
    '#fs-cinema-video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#02030a;opacity:0;transition:opacity .8s ease}',
    '#fs-cinema.playing #fs-cinema-video{opacity:1}',
    '@keyframes fsZoom{0%{opacity:0;transform:scale(1.05) translateY(0)}12%{opacity:1}100%{opacity:1;transform:scale(1.24) translateY(-1.6%)}}',
    '#fs-cinema-vignette{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 38%,rgba(0,0,0,.5) 100%),linear-gradient(180deg,rgba(0,0,0,.4) 0%,rgba(0,0,0,0) 28%,rgba(0,0,0,0) 72%,rgba(0,0,0,.45) 100%)}',
    '#fs-cinema-veil{position:absolute;inset:0;background:#02030a;opacity:0;pointer-events:none}',
                                    '#fs-cinema-skip{position:absolute;top:max(1.2rem,env(safe-area-inset-top));right:1.2rem;z-index:5;padding:.5rem 1rem;border-radius:9999px;font-size:.72rem;letter-spacing:.18em;color:rgba(254,205,170,.9);border:1px solid rgba(254,205,170,.4);background:rgba(2,3,10,.45);backdrop-filter:blur(6px);cursor:pointer;font-family:inherit}',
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

  /* 1. Eternal scene inside the finale section */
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
    if (arc && arc.parentNode === finale) {
      finale.insertBefore(wrap, arc.nextSibling);
    } else {
      finale.insertBefore(wrap, finale.firstChild);
    }
    makePetals(petals, 16);
  }

  /* 2. The Last Scene button */
  var replay = document.getElementById('btn-replay-intro-finale');
  var btn = null;
  var fsSec = document.getElementById('section-finale');
  if (fsSec && !document.getElementById('btn-fs-cinema')) {
    btn = el('button');
    btn.type = 'button';
    btn.id = 'btn-fs-cinema';
    btn.textContent = 'The Last Scene \uD83C\uDF39';
    fsSec.appendChild(btn);
  }

  /* 3. Cinematic overlay */
  var cinema = el('div');
  cinema.id = 'fs-cinema';
  cinema.setAttribute('role', 'dialog');
  cinema.setAttribute('aria-label', 'The Last Scene');
  cinema.setAttribute('aria-hidden', 'true');

  var cimg = document.createElement('img');
  cimg.id = 'fs-cinema-img';
  cimg.alt = '';
  applyImage(cimg);
  cinema.appendChild(cimg);

  var cvid = document.createElement('video');
  cvid.id = 'fs-cinema-video';
  cvid.src = 'assets/last-scene.mp4';
  cvid.preload = 'none';
  cvid.playsInline = true;
  cvid.setAttribute('playsinline', '');
  cvid.setAttribute('webkit-playsinline', '');
  cinema.appendChild(cvid);

  var vignette = el('div');
  vignette.id = 'fs-cinema-vignette';
  cinema.appendChild(vignette);

  var skip = el('button');
  skip.type = 'button';
  skip.id = 'fs-cinema-skip';
  skip.textContent = 'SKIP \u2715';
  cinema.appendChild(skip);

  document.body.appendChild(cinema);

  function endCinema() {
    if (cinemaTimer) { clearTimeout(cinemaTimer); cinemaTimer = null; }
    try { if (window.CosmicAudio && window.CosmicAudio.suppress) window.CosmicAudio.suppress('video', false); } catch (e) {}
    cinema.classList.remove('show');
    cinema.classList.remove('playing');
    cinema.setAttribute('aria-hidden', 'true');
    if (typeof cvid !== 'undefined') {
      cvid.pause();
      try { cvid.currentTime = 0; } catch (e) {}
    }
  }

  function playCinema() {
    if (cinema.classList.contains('show')) return;
    endCinema();
    if (window.hbVinylPause) { try { window.hbVinylPause(); } catch (e) {} }
    try { if (window.CosmicAudio && window.CosmicAudio.suppress) window.CosmicAudio.suppress('video', true); } catch (e) {}
    cinema.classList.add('show');
    cinema.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { cinema.classList.add('playing'); });
    });
    var p = cvid.play();
    if (p && p.catch) p.catch(function () {});
  }

  if (btn) btn.addEventListener('click', playCinema);
  skip.addEventListener('click', endCinema);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && cinema.classList.contains('show')) endCinema();
  });
})();
