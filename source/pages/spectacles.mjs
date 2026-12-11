/* Spectacles : ouverture scindée (titre à gauche, la valise sur scène à droite), filtre par public,
   dix affiches avec leur fiche, les deux dosages de « M. Ben sort ses valises », la fiche technique, bande courte. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'spectacles', fichier: 'spectacles', imagePartage: 'grok/spectacles-ouverture-1280.webp' };

const DESSINS = {
  monocycle: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="92" r="22" fill="none" stroke="#fff" stroke-width="7"/><path d="M60 92V40" stroke="#fff" stroke-width="7"/><rect x="44" y="30" width="32" height="10" rx="5" fill="#FFC93C"/><circle cx="34" cy="14" r="8" fill="#FF5A3C"/><circle cx="60" cy="8" r="8" fill="#FFC93C"/><circle cx="86" cy="14" r="8" fill="#fff"/></svg>',
  etoile: '<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 8l14 32 35 4-26 23 8 34-31-18-31 18 8-34-26-23 35-4z" fill="#FFC93C"/><circle cx="60" cy="62" r="10" fill="#fff"/></svg>',
  flocon: '<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M60 10v100M17 35l86 50M17 85l86-50"/><path d="M48 18l12 12 12-12M48 102l12-12 12 12"/></g><circle cx="60" cy="60" r="10" fill="#FFC93C"/></svg>',
  cadeau: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="16" y="46" width="88" height="62" rx="6" fill="#FFC93C"/><rect x="10" y="34" width="100" height="18" rx="5" fill="#fff"/><path d="M60 34v74" stroke="#1E2BB8" stroke-width="10"/><path d="M60 34c-10-22-32-22-30-8 2 10 30 8 30 8zm0 0c10-22 32-22 30-8-2 10-30 8-30 8z" fill="#fff"/></svg>',
};

export default (c) => {
  const F = c.donnees.filtres.spectacles;
  return html`
<section class="ouv ouv-spectacles" id="debut">
  <div>
    <p class="surtitre">${c.t('pages.spectacles.accroche')}</p>
    <h1 class="ouv-titre"><span class="tl" data-effet="lettres-qui-s-etirent">${c.t('spectacles.titre1')}</span> <span class="tl" data-effet="lettres-qui-s-etirent">${c.t('spectacles.titre2')}</span></h1>
    <p class="ouv-texte">${c.t('spectacles.texte')}</p>
    <p class="ouv-actions">${c.lien('soumission', { classe: 'bouton', texte: c.t('spectacles.action'), params: 'type=spectacle', attrs: 'data-action-principale data-survol="magnetique"' })}<span class="ouv-info" data-info-cle>${c.t('spectacles.info')}</span></p>
  </div>
  ${c.media({ nom: 'grok/spectacles-ouverture', alt: c.s('spectacles.alt'), priorite: true, classe: 'ouv-media', cadrage: '58% 60%', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
</section>

<div class="filtres fond-blanc" role="group" aria-label="${c.s('spectacles.filtres')}">
  <ul><li><button type="button" class="filtre" data-filtre="tous" aria-pressed="true">${c.t('spectacles.tous')}</button></li>${F.map((f) => html`<li><button type="button" class="filtre" data-filtre="${f.id}" aria-pressed="false">${f.nom}</button></li>`)}</ul>
</div>

<section class="catalogue fond-blanc" id="catalogue">
  <div class="conteneur">
    <h2 class="visuellement-cache">${c.t('pages.spectacles.accroche')}</h2>
    <ul class="affiches">
      ${c.donnees.spectacles.map((s) => html`<li class="affiche" id="${s.id}" data-publics="${s.publics.join(' ')}">
        ${s.image ? c.media({ nom: s.image, alt: c.donnees.images?.[s.image]?.alt || '', classe: 'affiche-visuel', attrs: 'data-fx="zoom" data-fx-force="12"', sizes: '(max-width: 620px) 92vw, (max-width: 1000px) 46vw, 30vw' })
          : html`<div class="affiche-dessin${s.publics.includes('noel') ? ' affiche-dessin--noel' : ''}" data-visuel>${brut(DESSINS[s.affiche] || '')}</div>`}
        <div class="affiche-corps">
          <p class="affiche-public">${s.public}</p>
          <h3>${s.titre}</h3>
          <p>${s.resume}</p>
          ${s.fiche ? html`<dl class="affiche-fiche">${s.fiche.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>` : html`<p class="affiche-sans">${c.t('spectacles.sansFiche')}</p>`}
          <p class="affiche-actions">${c.lien('soumission', { classe: 'bouton bouton--petit', texte: c.t('spectacles.demander'), params: `type=spectacle&choix=${encodeURIComponent(s.titre)}` })}</p>
        </div>
      </li>`)}
    </ul>
  </div>
</section>

<section class="dosage" id="dosage">
  <div class="conteneur dosage-grille">
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.t('spectacles.dosageTitre')}</h2>
      <p data-anime>${c.t('spectacles.dosageTexte')}</p>
    </div>
    <div data-effet="dosage-cirque-magie">
      <div class="dosage-choix" role="group" aria-label="${c.s('spectacles.dosageTitre')}">
        <button type="button" data-cirque="85" aria-pressed="true">${c.t('spectacles.dosageA')} · 85/15</button>
        <button type="button" data-cirque="60" aria-pressed="false">${c.t('spectacles.dosageB')} · 60/40</button>
      </div>
      <div class="jauge" aria-hidden="true"><span class="jauge-cirque"></span><span class="jauge-magie"></span></div>
      <p class="jauge-valeurs" aria-live="polite"><span><b>85</b>&nbsp;% ${c.t('spectacles.cirque')}</span><span><b>15</b>&nbsp;% ${c.t('spectacles.magie')}</span></p>
      <p class="jauge-legende">${c.t('spectacles.jaugeLegende')}</p>
    </div>
  </div>
</section>

<section class="fiche-tech fond-blanc" id="fiche-technique">
  <div class="conteneur">
    <div class="section-tete"><h2 class="titre-section" data-anime="lignes">${c.t('spectacles.ficheTitre')}</h2><p data-anime>${c.t('spectacles.ficheTexte')}</p></div>
    <ul class="fiche-grille" data-anime="cascade">
      <li><strong>5 min</strong><span>${c.t('accueil.chez.montageVal')}</span></li>
      <li><strong>40 min</strong><span>${c.t('accueil.chez.demontageVal')}</span></li>
      <li><strong>12 × 15 pi</strong><span>${c.t('accueil.chez.espaceVal')}</span></li>
      <li><strong>Son</strong><span>${c.t('accueil.chez.sonVal')}</span></li>
    </ul>
  </div>
</section>

<section class="fin-courte" id="demander">
  <div class="conteneur">
    <div><h2 data-anime="lignes">${c.t('spectacles.fin')}</h2><p data-anime>${c.t('spectacles.finTexte')}</p></div>
    ${c.lien('soumission', { classe: 'bouton', texte: c.t('spectacles.finAction'), params: 'type=spectacle' })}
  </div>
</section>
`;
};
