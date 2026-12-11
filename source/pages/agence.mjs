/* Agence d'artistes : « 4 » en très grand sur une mosaïque de vraies photos ; familles filtrables ; comment ça se passe ; bande courte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'agence', fichier: 'agence', imagePartage: 'metier-agence-640.webp' };

export default (c) => {
  const A = c.donnees.agence;
  const ouv = ['tuile-cirque', 'ag-magicien', 'tuile-musiciens', 'ag-fees', 'tuile-amuseurs', 'ag-mimes'];
  return html`
<section class="ouv ouv-agence" id="debut">
  <div>
    <h1 class="ouv-titre"><span class="grand-chiffre">${c.t('agence.chiffre')}</span><span class="tl" data-effet="lettres-qui-s-etirent">${c.t('agence.titre1')}</span> <span class="tl tl--jaune" data-effet="lettres-qui-s-etirent">${c.t('agence.titre2')}</span></h1>
    <p class="ouv-texte masque-ecran-bas">${c.t('agence.texte')}</p>
    <p class="ouv-actions">${c.lien('soumission', { classe: 'bouton', texte: c.t('agence.action'), params: 'type=artistes', attrs: 'data-action-principale data-survol="magnetique"' })}<span class="ouv-info" data-info-cle>${c.t('agence.info')}</span></p>
  </div>
  <ul class="ouv-mosaique" data-iris-centre>${ouv.map((n, i) => html`<li data-effet="mosaique-agence">${c.media({ nom: n, alt: c.donnees.images?.[n]?.alt || '', priorite: i < 3, sizes: '(max-width: 760px) 30vw, 16vw' })}</li>`)}</ul>
</section>

<div class="filtres fond-blanc" role="group" aria-label="${c.s('agence.filtres')}">
  <ul><li><button type="button" class="filtre" data-famille="toutes" aria-pressed="true">${c.t('agence.toutes')}</button></li>${A.map((f) => html`<li><button type="button" class="filtre" data-famille="${f.id}" aria-pressed="false">${f.nom}</button></li>`)}</ul>
</div>

<section class="familles fond-blanc" id="familles">
  <div class="conteneur">
    <h2 class="visuellement-cache">${c.t('agence.titre')}</h2>
    ${A.map((f) => html`<article class="famille" id="${f.id}">
      <div>
        <h2 data-anime="lignes">${f.nom}</h2>
        <ul class="numeros" data-anime="cascade">${f.numeros.map((n) => html`<li>${n}</li>`)}</ul>
      </div>
      <ul class="famille-photos" data-anime="cascade">${f.photos.map(([n, l]) => html`<li>${c.media({ nom: n, alt: c.donnees.images?.[n]?.alt || '', sizes: '(max-width: 760px) 45vw, 18vw', legende: l })}</li>`)}</ul>
    </article>`)}
  </div>
</section>

<section class="comment" id="comment">
  <div class="conteneur">
    <h2 class="titre-section" data-anime="lignes">${c.t('agence.commentTitre')}</h2>
    <ol class="etapes" data-anime="cascade">
      <li><strong>${c.t('agence.etape1')}</strong>${c.t('agence.etape1Texte')}</li>
      <li><strong>${c.t('agence.etape2')}</strong>${c.t('agence.etape2Texte')}</li>
      <li><strong>${c.t('agence.etape3')}</strong>${c.t('agence.etape3Texte')}</li>
    </ol>
    <p class="comment-fin" data-anime><span>${c.t('agence.fin')}</span>${c.lien('soumission', { classe: 'bouton', texte: c.t('agence.finAction'), params: 'type=artistes' })}</p>
  </div>
</section>
`;
};
