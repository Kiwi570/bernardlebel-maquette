/* Effets propres à Bernard Lebel. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures, les compteurs et la bibliothèque d'effets (lignes, cascade, rideau, parallaxe, trace…).
   Chaque effet propre porte data-effet="nom-du-plan" :
   jonglerie (le moment), lettres-qui-s-etirent, cartes-magicien, tournee-du-monde, cotes-de-scene, quille-qui-tourne,
   ruban-clients (CSS), mosaique-rebond, chapeau-bouton, dosage-cirque-magie, accessoires-qui-tombent, balles-des-etapes. */
import { demarrer, boucle, versObjet, quand, aller } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const telephone = () => matchMedia('(max-width: 760px)').matches;

/* Déclencheur joué une fois : à l'entrée, ou tout de suite si la page est déjà plus bas (rechargement, lien profond). */
function unefois(trigger, start, fn) {
  let fait = false;
  const go = (self) => { if (!fait && window.scrollY + 1 >= self.start) { fait = true; fn(); } };
  ST().create({ trigger, start, onEnter: go, onLeave: go, onRefresh: go });
}

/* ------------------------------------------------------------------------------------------------
   1. Le moment : Monsieur Ben jongle avec six balles, une par public. On en attrape une : elle file vers
   l'offre de ce public, les autres continuent. Motif « shower » : grand arc de la main basse vers la main
   levée, passe courte pour revenir. Positions calculées à chaque image d'après le temps écoulé. */
const IMG_RATIO = 1131 / 847;  /* ben-jongleur, recadrée en 4:3 */
const MAIN_BASSE = [0.515, 0.53];   /* fractions de la photo (main près du menton) */
const MAIN_HAUTE = [0.855, 0.25];   /* main levée */
const CYCLE = 7.6, PART_HAUT = 0.74;

function moment() {
  const scene = $('[data-scene-jongle]');
  if (!scene) return null;
  const balles = $$('.balle', scene);
  const section = scene.closest('.moment');
  const volets = $$('[data-volet]', section);
  const puces = $$('.puce', section);
  const liensSoumission = $$('[data-soumission-lien]', section);
  let geo = null, vitesse = 1, cible = 1, temps = 0, attrapee = null;
  const etats = balles.map((b, i) => ({ el: b, id: b.dataset.public, phase: i / balles.length, x: 0, y: 0, tenue: false, retour: 0, depuis: null, d: 0 }));

  function mesurer() {
    const W = scene.clientWidth, H = scene.clientHeight;
    const fig = $('.jongle-ben', scene);
    const fw = fig.clientWidth, fh = fig.clientHeight;
    const dw = Math.min(fw, fh * IMG_RATIO), dh = dw / IMG_RATIO;
    const img = $('img', fig), px = parseFloat((img ? getComputedStyle(img).objectPosition : '50%').split(' ')[0]) / 100;
    const left = fig.offsetLeft + (fw - dw) * (Number.isFinite(px) ? px : 0.5), top = fig.offsetTop + fh - dh;
    const p = (f) => [left + f[0] * dw, top + f[1] * dh];
    const d = balles[0] ? balles[0].offsetWidth : 80;
    const A = p(MAIN_BASSE), B = p(MAIN_HAUTE);
    const sommet = Math.max(d * 0.62 + 4, Math.min(A[1], B[1]) - H * 0.62);
    geo = { W, H, A, B, d, sommet, dw };
    etats.forEach((s) => { s.d = d; const sp = $('span', s.el); s.lw = Math.max(d, sp ? sp.offsetWidth : d); });
    tabler();
  }
  /* Orbite échantillonnée une fois par mesure, puis parcourue à vitesse constante : les six balles restent
     également espacées (sinon elles s'entassent au sommet et se cachent). */
  function brut(phi) {
    const { A, B, sommet, dw, W, H, d } = geo;
    /* Petit écran (scène basse) : les balles tournent en ovale au-dessus de la main levée, une jonglerie vue de face. */
    if (W < 560) {
      const cx = W * 0.66, cy = H * 0.4, rx = W * 0.28 - d * 0.15, ry = H * 0.38 - d * 0.38;
      const a = -Math.PI / 2 + phi * Math.PI * 2;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
    }
    if (phi < PART_HAUT) {
      /* Grand arc en courbe de Bézier : il monte un peu à gauche de la main basse, s'élargit au sommet
         et redescend à droite de la main levée (balles plus espacées en haut). */
      const u = phi / PART_HAUT, v = 1 - u;
      const py = (8 * sommet - A[1] - B[1]) / 6;
      const p1 = [A[0] - dw * 0.05, py], p2 = [W < 560 ? W - d * 0.6 : Math.min(W - d * 0.6, B[0] + dw * 0.16), py];
      const x = v ** 3 * A[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u ** 3 * B[0];
      const y = v ** 3 * A[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u ** 3 * B[1];
      return [x, y];
    }
    const u = (phi - PART_HAUT) / (1 - PART_HAUT);
    return [B[0] + (A[0] - B[0]) * u, B[1] + (A[1] - B[1]) * u - Math.sin(Math.PI * u) * d * 0.9];
  }
  function tabler() {
    const N = 360, pts = [], cumul = [0];
    for (let i = 0; i <= N; i++) pts.push(brut(i / N));
    for (let i = 1; i <= N; i++) cumul.push(cumul[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    geo.pts = pts; geo.cumul = cumul; geo.L = cumul[N];
  }
  function orbite(phi) {
    const { pts, cumul, L } = geo, s = phi * L;
    let lo = 0, hi = cumul.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cumul[m] < s) lo = m; else hi = m; }
    const k = (s - cumul[lo]) / ((cumul[hi] - cumul[lo]) || 1);
    return [pts[lo][0] + (pts[hi][0] - pts[lo][0]) * k, pts[lo][1] + (pts[hi][1] - pts[lo][1]) * k];
  }
  function poser(s, x, y, echelle = 1) {
    s.x = x; s.y = y;
    s.el.style.transform = `translate3d(${(x - s.d / 2).toFixed(1)}px, ${(y - s.d / 2).toFixed(1)}px, 0) scale(${echelle})`;
  }
  function image(dt) {
    if (!geo) return;
    vitesse += (cible - vitesse) * Math.min(1, dt * 4);
    temps += dt * vitesse;
    etats.forEach((s) => {
      if (s.tenue) return;
      const phi = ((temps / CYCLE) + s.phase) % 1;
      let [x, y] = orbite(phi);
      x = Math.min(Math.max(x, s.lw / 2 + 4), geo.W - s.lw / 2 - 4);
      if (s.retour < 1 && s.depuis) {
        s.retour = Math.min(1, s.retour + dt / 0.7);
        const k = 1 - (1 - s.retour) ** 3;
        poser(s, s.depuis[0] + (x - s.depuis[0]) * k, s.depuis[1] + (y - s.depuis[1]) * k, 0.4 + 0.6 * k);
        if (s.retour >= 1) s.depuis = null;
      } else poser(s, x, y);
    });
  }

  function montrer(id) {
    volets.forEach((v) => v.classList.toggle('is-actif', v.dataset.volet === (id || 'choix')));
    puces.forEach((p) => p.setAttribute('aria-pressed', String(p.dataset.public === id)));
    liensSoumission.forEach((a) => { const u = new URL(a.href, location.href); if (id) u.searchParams.set('public', id); else u.searchParams.delete('public'); a.href = u.pathname + u.search; });
  }
  function relacher(s) {
    if (!s) return;
    s.tenue = false; s.retour = 0; s.depuis = [s.x, s.y];
    s.el.style.opacity = '';
  }
  function attraper(id, { depuisBalle = true } = {}) {
    const s = etats.find((e) => e.id === id);
    if (!s) return;
    if (attrapee && attrapee !== s) relacher(attrapee);
    attrapee = s;
    montrer(id);
    s.tenue = true;
    /* Vol jusqu'au point de couleur du titre de l'offre. */
    const point = $(`#offre-${id} .offre-titre .puce-point`);
    const r0 = scene.getBoundingClientRect();
    const rp = point ? point.getBoundingClientRect() : null;
    const fin = rp ? [rp.left + rp.width / 2 - r0.left, rp.top + rp.height / 2 - r0.top] : [s.x, s.y];
    const deb = [s.x, s.y];
    const o = { k: 0 };
    s.el.style.opacity = '1';
    if (!gsap || !depuisBalle && !geo) { s.el.style.opacity = '0'; return; }
    gsap.to(o, { k: 1, duration: 0.75, ease: 'power2.inOut', onUpdate: () => {
      const k = o.k, arc = Math.sin(Math.PI * k) * -120;
      poser(s, deb[0] + (fin[0] - deb[0]) * k, deb[1] + (fin[1] - deb[1]) * k + arc, 1 - 0.75 * k);
    }, onComplete: () => { if (s.tenue) s.el.style.opacity = '0'; } });
  }
  function rendre() {
    relacher(attrapee); attrapee = null; montrer(null);
    const p = $('.puce', section); if (p) p.focus({ preventScroll: true });
  }

  balles.forEach((b) => b.addEventListener('click', () => attraper(b.dataset.public)));
  puces.forEach((p) => p.addEventListener('click', () => {
    attraper(p.dataset.public);
    const v = $(`#offre-${p.dataset.public} .offre-nom`); if (v) setTimeout(() => v.focus({ preventScroll: true }), 60);
  }));
  /* Sur téléphone, l'offre est sous la scène : on y descend après l'attrapé. */
  balles.forEach((b) => b.addEventListener('click', () => { if (telephone()) setTimeout(() => { const o = $(`#offre-${b.dataset.public}`); if (o) aller(o); }, 450); }));
  $$('[data-changer]', section).forEach((b) => b.addEventListener('click', rendre));
  /* Sous la souris ou le doigt, la jonglerie ralentit : les balles se laissent attraper. */
  scene.addEventListener('pointerenter', () => (cible = 0.3));
  scene.addEventListener('pointerleave', () => (cible = 1));
  scene.addEventListener('pointerdown', () => { cible = 0.3; clearTimeout(scene._t); scene._t = setTimeout(() => (cible = 1), 2600); }, { passive: true });

  mesurer();
  new ResizeObserver(() => { mesurer(); image(0); }).observe(scene);
  image(0);
  boucle(scene, (dt) => image(dt));
  /* Lien vers un public depuis l'adresse (#offre-cpe). */
  const h = location.hash.match(/^#offre-(\w+)/);
  if (h) attraper(h[1], { depuisBalle: false });
  return { scene };
}

/* Titres qui s'étirent (Anybody, axe de largeur) : variable --wdth sans unité, unité dans le calcul CSS. */
function etirer(cibles, { delai = 0 } = {}) {
  if (!gsap || !cibles.length) return;
  gsap.fromTo(cibles, { '--wdth': 52, opacity: 0 }, { '--wdth': 100, opacity: 1, duration: 1.1, ease: 'elastic.out(1, .55)', stagger: 0.12, delay: delai, overwrite: true });
}

/* 2. Cartes de magicien : elles se retournent au défilement, l'une après l'autre. */
function cartesMagicien() {
  const liste = $('.cartes-magie');
  if (!liste || !gsap || !ST()) return;
  /* Retournement joué une fois, à l'entrée de chaque carte : jamais figé à mi-chemin quand le défilement s'arrête. */
  $$('.carte-magie', liste).forEach((li, i) => {
    const c = $('.carte-magie-int', li);
    gsap.set(c, { rotateY: 180 });
    unefois(li, 'top 82%', () => gsap.to(c, { rotateY: 0, duration: 1.1, ease: 'back.out(1.4)', delay: telephone() ? 0 : i * 0.15, clearProps: 'transform' }));
  });
  quand('retour', () => gsap.set($$('.carte-magie-int', liste), { clearProps: 'transform' }));
}

/* 3. Tournée du monde : une balle rebondit de pays en pays le long de l'arc, au défilement. */
function tournee() {
  const zone = $('[data-effet="tournee-du-monde"]');
  if (!zone || !gsap || !ST()) return;
  const balle = $('.tournee-balle', zone), piste = $('.tournee-piste', zone), pays = $$('.tournee-pays li', zone);
  const N = 7;
  const placer = (p) => {
    const w = piste.clientWidth, x = p * w;
    const seg = Math.min(N - 1, Math.floor(p * N)), u = p * N - seg;
    const y = 150 - 280 * u * (1 - u);
    balle.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    pays.forEach((li, i) => li.classList.toggle('on', p >= (i + 1) / N - 0.004));
  };
  placer(0);
  ST().create({ trigger: zone, start: 'top 85%', end: 'bottom 45%', scrub: 0.5, onUpdate: (s) => placer(s.progress), onRefresh: (s) => placer(s.progress) });
}

/* 4. Cotes de la scène : petites balles qui rebondissent quand le plan arrive. */
function cotes() {
  const plan = $('.chez-plan');
  if (!plan || !gsap || !ST()) return;
  const b = $$('.plan-balles circle', plan);
  unefois(plan, 'top 80%', () => gsap.fromTo(b, { y: -60 }, { y: 0, duration: 0.9, ease: 'bounce.out', stagger: 0.12 }));
}

/* 5. Quille qui tourne dans sa pastille, au rythme du défilement. */
function quille() {
  const q = $('.temoins-quille svg');
  if (!q || !gsap || !ST()) return;
  gsap.fromTo(q, { rotate: -30 }, { rotate: 690, ease: 'none', scrollTrigger: { trigger: '.temoins', start: 'top bottom', end: 'bottom top', scrub: 0.4 } });
}

/* 6. Mosaïque de l'agence : les tuiles rebondissent comme des balles en arrivant. */
function mosaique() {
  const m = $('.mosaique');
  if (!m || !gsap || !ST()) return;
  const tuiles = $$('.tuile-lien', m);
  gsap.set(tuiles, { scale: 0.5, opacity: 0, transformOrigin: '50% 100%' });
  unefois(m.closest('section'), 'top 70%', () => gsap.fromTo(tuiles, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'back.out(2.2)', stagger: 0.12, clearProps: 'transform,opacity' }));
  quand('retour', () => gsap.set(tuiles, { clearProps: 'transform,opacity' }));
}

/* 7. Le bouton sort du chapeau. */
function chapeau() {
  const z = $('[data-effet="chapeau-bouton"]');
  if (!z || !gsap || !ST()) return;
  const b = $('.chapeau-sortie .bouton', z);
  gsap.fromTo(b, { yPercent: 160, rotate: -6 }, { yPercent: 0, rotate: 0, ease: 'back.out(1.6)', scrollTrigger: { trigger: z, start: 'top 85%', end: 'top 40%', scrub: 0.5 } });
}

/* ------------------------------------------------------------------------------------------------
   Pages intérieures */
function filtresSpectacles() {
  const boutons = $$('button[data-filtre]');
  if (!boutons.length) return;
  const cartes = $$('.affiche');
  const appliquer = (f) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
    cartes.forEach((c) => c.classList.toggle('cache', f !== 'tous' && !c.dataset.publics.split(' ').includes(f)));
    if (ST()) ST().refresh();
    const u = new URL(location.href); if (f === 'tous') u.searchParams.delete('public'); else u.searchParams.set('public', f);
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    /* Fondu seulement (aucun déplacement) : les positions des effets restent justes pendant l'animation. */
    if (gsap) gsap.fromTo(cartes.filter((c) => !c.classList.contains('cache')), { opacity: 0 }, { opacity: 1, duration: 0.45, stagger: 0.04, clearProps: 'opacity' });
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.filtre)));
  const p = new URLSearchParams(location.search).get('public');
  if (p && boutons.some((b) => b.dataset.filtre === p)) appliquer(p);
}

function dosage() {
  const z = $('[data-effet="dosage-cirque-magie"]');
  if (!z) return;
  const jauge = $('.jauge', z), boutons = $$('button[data-cirque]', z), lc = $('.jauge-valeurs span:first-child b', z), lm = $('.jauge-valeurs span:last-child b', z);
  const regler = (c) => {
    jauge.style.setProperty('--cirque', c + '%');
    lc.textContent = c; lm.textContent = 100 - c;
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.cirque === c)));
  };
  boutons.forEach((b) => b.addEventListener('click', () => regler(+b.dataset.cirque)));
  /* Au défilement, la jauge se remplit jusqu'à la première version. */
  if (gsap && ST()) gsap.fromTo(jauge, { '--cirque': '8%' }, { '--cirque': '85%', ease: 'none', scrollTrigger: { trigger: z, start: 'top 80%', end: 'top 35%', scrub: 0.6 } });
}

function onglets() {
  const t = $$('[role="tab"]');
  if (!t.length) return;
  const choisir = (o, focus) => {
    t.forEach((x) => { const on = x === o; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.classList.toggle('is-actif', on); });
    if (focus) o.focus();
    if (gsap) { const p = document.getElementById(o.getAttribute('aria-controls')); gsap.fromTo($$('.liste-ateliers li', p), { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, stagger: 0.05, clearProps: 'transform,opacity' }); }
  };
  t.forEach((o, i) => {
    o.addEventListener('click', () => choisir(o));
    o.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); choisir(t[(i + k + t.length) % t.length], true); } });
  });
  const h = location.hash.slice(1), cible = t.find((o) => o.getAttribute('aria-controls') === h);
  if (cible) choisir(cible);
}

function etagere() {
  const e = $('[data-effet="accessoires-qui-tombent"]');
  if (!e || !gsap || !ST()) return;
  const li = $$('li', e);
  unefois(e, 'top 85%', () => gsap.fromTo(li, { y: -70, opacity: 0, rotate: (i) => (i % 2 ? 14 : -14) }, { y: 0, opacity: 1, rotate: 0, ease: 'bounce.out', duration: 0.9, stagger: 0.05, clearProps: 'transform,opacity' }));
}

function familles() {
  const boutons = $$('button[data-famille]');
  if (!boutons.length) return;
  const blocs = $$('.famille');
  const appliquer = (f) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.famille === f)));
    blocs.forEach((b) => b.classList.toggle('cache', f !== 'toutes' && b.id !== f));
    const u = new URL(location.href); if (f === 'toutes') u.searchParams.delete('famille'); else u.searchParams.set('famille', f);
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    if (ST()) ST().refresh();
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.famille)));
  /* Le filtre reste dans l'adresse : une sélection se partage et survit au rechargement. */
  const f = new URLSearchParams(location.search).get('famille');
  if (f && boutons.some((b) => b.dataset.famille === f)) appliquer(f);
}

function mosaiqueAgence() {
  const m = $('.ouv-mosaique');
  if (!m || !gsap || !ST()) return;
  $$('li', m).forEach((li, i) => gsap.fromTo(li, { y: 0 }, { y: (i % 3 === 1 ? -60 : 40), ease: 'none', scrollTrigger: { trigger: m, start: 'top 60%', end: 'bottom top', scrub: 0.6 } }));
}

/* Soumission : quatre étapes, une balle de plus à chaque étape franchie, récapitulatif en direct. */
function soumission() {
  const f = $('[data-etapes]');
  if (!f) return;
  const etapes = $$('.etape', f), balles = $$('.etapes-balles li', f.closest('.etapes-form'));
  const num = $('[data-etape-num]'), prec = $('[data-precedent]', f), suiv = $('[data-suivant]', f), envoi = $('[type="submit"]', f);
  let n = 0;
  const champsRequis = (e) => $$('input[required], select[required], textarea[required]', e);
  const valide = (e) => {
    let ok = true;
    champsRequis(e).forEach((c) => {
      const radio = c.type === 'radio' ? $$(`[name="${c.name}"]`, e).some((x) => x.checked) : null;
      const vide = radio === null ? !(c.value || '').trim() : !radio;
      if (vide && ok) { ok = false; c.focus(); c.dispatchEvent(new Event('invalid')); }
    });
    return ok;
  };
  const montrer = (i, focus = true) => {
    n = i;
    etapes.forEach((e, k) => e.classList.toggle('is-active', k === i));
    balles.forEach((b, k) => b.classList.toggle('on', k <= i));
    if (gsap && balles[i]) gsap.fromTo(balles[i], { y: -26 }, { y: 0, duration: 0.7, ease: 'bounce.out' });
    if (num) num.textContent = String(i + 1);
    prec.hidden = i === 0; suiv.hidden = i === etapes.length - 1; envoi.hidden = i !== etapes.length - 1;
    if (focus) { const t = $('.etape-titre', etapes[i]); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } }
  };
  suiv.addEventListener('click', () => { if (valide(etapes[n])) montrer(Math.min(n + 1, etapes.length - 1)); });
  prec.addEventListener('click', () => montrer(Math.max(n - 1, 0)));
  /* Récapitulatif. */
  const recap = $$('[data-recap]');
  const maj = () => recap.forEach((d) => {
    const nom = d.dataset.recap, c = $$(`[name="${nom}"]`, f);
    let v = '';
    if (c[0] && c[0].type === 'radio') { const x = c.find((r) => r.checked); v = x ? x.closest('label').textContent.trim() : ''; }
    else if (c[0] && c[0].tagName === 'SELECT') v = c[0].value ? c[0].selectedOptions[0].textContent.trim() : '';
    else v = c.map((x) => x.value.trim()).filter(Boolean).join(', ');
    d.textContent = v || d.dataset.vide;
  });
  f.addEventListener('input', maj); f.addEventListener('change', maj);
  maj();
  montrer(0, false);
}

/* ------------------------------------------------------------------------------------------------ */
demarrer({
  preparer() {
    moment();
    cartesMagicien(); tournee(); cotes(); quille(); mosaique(); chapeau();
    filtresSpectacles(); dosage(); onglets(); etagere(); familles(); mosaiqueAgence(); soumission();
  },
  /* Intro (moins de 3 s) : le nom s'étire, deux balles jonglent, la balle jaune file vers la scène de l'ouverture
     et le panneau s'ouvre en cercle depuis elle (versObjet, fin à 2,3 s). Les lignes du titre s'étirent ensuite. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-nom', { '--wdth': 50, opacity: 0 }, { '--wdth': 108, opacity: 1, duration: 0.9, ease: 'elastic.out(1, .6)' }, 0.1)
      .fromTo('.ouverture-ligne', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, 0.35)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-jongle .ob', { opacity: 0, duration: 0.25 }, 0.9);
    versObjet(tl, { a: 1.0 });
    const lignes = $$('.moment .tl, .ouv .tl');
    if (lignes.length) tl.call(() => { etirer(lignes); setTimeout(() => document.documentElement.classList.add('moment-pret', 'ouv-prete'), 1300); }, null, 1.55);
    else tl.call(() => document.documentElement.classList.add('moment-pret', 'ouv-prete'), null, 1.55);
    return tl;
  },
  etatFinal() {
    document.documentElement.classList.add('moment-pret', 'ouv-prete');
    if (gsap) gsap.set('.moment .tl, .ouv .tl', { clearProps: 'opacity' });
  },
  arrivee() {
    const lignes = $$('.moment .tl, .ouv .tl');
    etirer(lignes, { delai: 0.15 });
    setTimeout(() => document.documentElement.classList.add('moment-pret', 'ouv-prete'), 1500);
  },
});
