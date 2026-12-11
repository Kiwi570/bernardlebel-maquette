/* 404 : « Balle perdue », une quille seule sur la scène. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable ouv" id="debut">
  <div>
    <h1 class="ouv-titre"><span class="tl">${c.t('introuvable.titre')}</span></h1>
    <p class="ouv-texte" data-info-cle>${c.t('introuvable.texte')}</p>
    <p>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
  </div>
  ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), priorite: true, classe: 'ouv-media', cadrage: '40% 60%', sizes: '(max-width: 760px) 100vw, 52vw', attrs: 'data-iris-centre data-fx="zoom"' })}
</section>
`;
