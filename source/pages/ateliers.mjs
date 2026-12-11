/* Ateliers : grand titre puis bandeau du matériel vu de haut ; deux formules ; ateliers par public (onglets) ;
   le matériel qui tombe sur l'étagère ; Culture-Éducation ; bande courte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'ateliers', fichier: 'ateliers', imagePartage: 'grok/ateliers-ouverture-1280.webp' };

const COULEURS = ['#FFC93C', '#FF5A3C', '#C9CCF5', '#FFFFFF', '#7FD8FF'];

export default (c) => html`
<section class="ouv ouv-ateliers" id="debut">
  <div class="conteneur ouv-haut">
    <h1 class="ouv-titre"><span class="tl" data-effet="lettres-qui-s-etirent">${c.t('ateliers.titre1')}</span> <span class="tl tl--jaune" data-effet="lettres-qui-s-etirent">${c.t('ateliers.titre2')}</span></h1>
    <div>
      <p class="ouv-texte masque-ecran-bas">${c.t('ateliers.texte')}</p>
      <p class="ouv-actions">${c.lien('soumission', { classe: 'bouton', texte: c.t('ateliers.action'), params: 'type=atelier', attrs: 'data-action-principale data-survol="magnetique"' })}<span class="ouv-info" data-info-cle>${c.t('ateliers.info')}</span></p>
    </div>
  </div>
  ${c.media({ nom: 'grok/ateliers-ouverture', alt: c.s('ateliers.alt'), priorite: true, classe: 'ouv-bandeau', cadrage: '50% 55%', sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="10"' })}
</section>

<section class="formules fond-blanc" id="formules">
  <div class="conteneur">
    <h2 class="titre-section" data-anime="lignes">${c.t('ateliers.formulesTitre')}</h2>
    <div class="formules-grille" data-anime="cascade">
      <article class="formule formule--libre"><span class="etiquette">${c.t('ateliers.libre')}</span><h3>${c.t('ateliers.libreTitre')}</h3><p>${c.t('ateliers.libreTexte')}</p></article>
      <article class="formule"><span class="etiquette">${c.t('ateliers.guide')}</span><h3>${c.t('ateliers.guideTitre')}</h3><p>${c.t('ateliers.guideTexte')}</p></article>
    </div>
  </div>
</section>

<section class="publics-ateliers" id="publics">
  <div class="conteneur">
    <h2 class="titre-section" data-anime="lignes">${c.t('ateliers.publicsTitre')}</h2>
    <div class="onglets" role="tablist" aria-label="${c.s('ateliers.publicsTitre')}">
      ${c.donnees.ateliers.map((g, i) => html`<button type="button" class="onglet" role="tab" id="onglet-${g.id}" aria-controls="${g.id}" aria-selected="${String(i === 0)}" tabindex="${i === 0 ? '0' : '-1'}">${g.public}</button>`)}
    </div>
    <div class="panneaux">
      ${c.donnees.ateliers.map((g, i) => html`<div class="panneau${i === 0 ? ' is-actif' : ''}" id="${g.id}" role="tabpanel" aria-labelledby="onglet-${g.id}">
        ${c.media({ nom: g.image, alt: g.alt, classe: 'panneau-photo', sizes: '(max-width: 760px) 92vw, 42vw' })}
        <div><h3>${g.public}</h3><ul class="liste-ateliers">${g.ateliers.map(([n, t]) => html`<li><strong>${n}</strong><span>${t}</span></li>`)}</ul></div>
      </div>`)}
    </div>
  </div>
</section>

<section class="materiel fond-blanc" id="materiel">
  <div class="conteneur">
    <div class="section-tete"><h2 class="titre-section" data-anime="lignes">${c.t('ateliers.materielTitre')}</h2><p data-anime>${c.t('ateliers.materielTexte')}</p></div>
    <ul class="etagere" data-effet="accessoires-qui-tombent">${c.donnees.materiel.map((m, i) => html`<li style="--c:${COULEURS[i % COULEURS.length]}">${m}</li>`)}</ul>
  </div>
</section>

<section class="culture fond-blanc" id="culture-education">
  <div class="conteneur">
    <div class="culture-carte">
      <div>
        <h2 class="titre-section" data-anime="lignes">${c.t('ateliers.cultureTitre')}</h2>
        <p data-anime>${c.t('ateliers.cultureTexte')}</p>
        <p class="culture-fin" data-anime><strong>${c.t('ateliers.fin')}</strong> ${c.t('ateliers.finTexte')}</p>
        <p data-anime>${c.lien('soumission', { classe: 'bouton', texte: c.t('ateliers.finAction'), params: 'type=atelier' })}</p>
      </div>
      ${c.media({ nom: 'atelier-gymnase', alt: c.donnees.images?.['atelier-gymnase']?.alt || '', classe: 'culture-photo', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
    </div>
  </div>
</section>
`;
