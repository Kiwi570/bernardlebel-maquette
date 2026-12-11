/* Accueil de Bernard Lebel. Plan (outil d'abord) :
   1. le moment « Vous êtes ? » (jonglerie qui trie l'offre par public) · 2. trois métiers, cartes de magicien ·
   3. Monsieur Ben, c'est Bernard (tournée du monde) · 4. Chez vous, en cinq minutes (cotes de la scène) ·
   5. Ils l'ont reçu (quille qui tourne, ruban des 33 clients) · 6. l'agence en mosaïque · 7. appel final (chapeau). */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ben-jongleur-1280.webp' };

const PAYS = ['Canada anglais', 'Saint-Pierre-et-Miquelon', 'Martinique', 'France', 'Suisse', 'Arabie saoudite', 'Japon'];

/* Quille de jonglerie dessinée (décor). */
const quille = (cls = '') => brut(`<svg class="${cls}" viewBox="0 0 40 120" aria-hidden="true" focusable="false"><path d="M20 4c5 0 7 5 7 12 0 9-4 13-4 20 0 8 9 22 9 46 0 18-5 30-12 34-7-4-12-16-12-34 0-24 9-38 9-46 0-7-4-11-4-20 0-7 2-12 7-12z" fill="#fff"/><path d="M13.4 40h13.2M12 46h16" stroke="#FF5A3C" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="8" r="5" fill="#FF5A3C"/></svg>`);

export default (c) => {
  const P = c.donnees.publics;
  const M = (cle) => c.s(`accueil.moment.${cle}`);
  return html`
<section class="moment ecran" id="debut" data-moment>
  <div class="moment-texte">
    <p class="surtitre">${c.t('accueil.moment.surtitre')}</p>
    <h1 class="titre-geant" data-anime="gsap"><span class="tl" data-effet="lettres-qui-s-etirent">${M('titre1')}</span> <span class="tl" data-effet="lettres-qui-s-etirent">${M('titre2')}</span> <span class="tl tl--jaune" data-effet="lettres-qui-s-etirent">${M('titre3')}</span></h1>
    <p class="moment-actions">
      <a class="bouton" href="${c.url('soumission')}" data-libelle="${c.libelle('soumission')}" data-action-principale data-soumission-lien data-survol="magnetique">${c.t('accueil.moment.action')}</a>
      <span class="moment-info" data-info-cle>${c.t('accueil.moment.info')}</span>
    </p>
    <div class="offre" data-offre>
      <div class="offre-volet offre-choix is-actif" data-volet="choix">
        <p class="offre-consigne">${c.t('accueil.moment.consigne')}</p>
        <ul class="puces">${P.map((p) => html`<li><button type="button" class="puce" data-public="${p.id}" aria-pressed="false" aria-controls="offre-${p.id}" style="--c:${p.couleur}"><span class="puce-point" aria-hidden="true"></span>${p.balle}</button></li>`)}</ul>
      </div>
      ${P.map((p) => html`<div class="offre-volet offre-panneau" id="offre-${p.id}" data-volet="${p.id}" role="region" aria-label="${p.titre}">
        <p class="offre-titre"><span class="puce-point" style="--c:${p.couleur}" aria-hidden="true"></span>${p.titre}</p>
        <ul class="offre-liste">${p.offres.map((o) => html`<li><span class="offre-type">${o.type}</span> ${c.lien(o.page, { ancre: o.ancre, texte: o.nom, classe: 'offre-nom' })} <span class="offre-detail">${o.detail}</span></li>`)}</ul>
        <p class="offre-note">${p.note}</p>
        <p class="offre-boutons"><a class="bouton bouton--petit" href="${c.url('soumission', '', `public=${p.id}`)}" data-libelle="${c.libelle('soumission')}">${c.t('accueil.moment.demander')}</a><button type="button" class="lien-bouton" data-changer>${c.t('accueil.moment.changer')}</button></p>
      </div>`)}
    </div>
  </div>
  <div class="scene-jongle" data-scene-jongle data-iris-centre>
    ${c.media({ nom: 'ben-jongleur', alt: M('alt'), priorite: true, classe: 'jongle-ben', sizes: '(max-width: 760px) 100vw, 55vw' })}
    <div class="balles" aria-hidden="true">${P.map((p, i) => html`<button type="button" class="balle" data-effet="jonglerie" tabindex="-1" data-public="${p.id}" data-i="${i}" style="--c:${p.couleur}"><span>${p.balle}</span></button>`)}</div>
  </div>
</section>

<section class="metiers fond-blanc" id="metiers">
  <div class="conteneur">
    <div class="section-tete">
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.metiers.titre')}</h2>
      <p data-anime>${c.t('accueil.metiers.texte')}</p>
    </div>
    <ul class="cartes-magie" data-effet="cartes-magicien">
      ${[['spectacles', 'metier-spectacles'], ['ateliers', 'metier-ateliers'], ['agence', 'metier-agence']].map(([k, img], i) => html`<li class="carte-magie" style="--i:${i}">
        <div class="carte-magie-int">
          <div class="carte-face">
            ${c.media({ nom: img, alt: c.donnees.images?.[img]?.alt || '', classe: 'carte-photo', sizes: '(max-width: 760px) 90vw, 30vw' })}
            <div class="carte-texte"><h3>${c.t(`accueil.metiers.${k}`)}</h3><p>${c.t(`accueil.metiers.${k}Texte`)}</p>${c.lien(k, { classe: 'carte-lien', texte: html`${c.t('accueil.metiers.voir')} ${c.t(`accueil.metiers.${k}`)}` })}</div>
          </div>
          <div class="carte-dos" data-face="dos" aria-hidden="true"><img src="/assets/images/logo.svg" alt="" width="88" height="88"></div>
        </div>
      </li>`)}
    </ul>
  </div>
</section>

<section class="ben" id="monsieur-ben">
  <div class="conteneur ben-grille">
    <div class="ben-texte">
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.ben.titre')}</h2>
      <p data-anime>${c.t('accueil.ben.texte')}</p>
      <ul class="ben-chiffres" data-anime="cascade">
        <li><span class="ben-n" data-compteur="25">25</span><span class="ben-plus">+</span> <span>${c.t('accueil.ben.c1')}</span></li>
        <li><span class="ben-n" data-compteur="9">9</span> <span>${c.t('accueil.ben.c2')}</span></li>
        <li><span class="ben-n" data-compteur="3">3</span> <span>${c.t('accueil.ben.c3')}</span></li>
      </ul>
      <p class="ben-livre" data-anime>${c.t('accueil.ben.livre')}</p>
    </div>
    ${c.media({ nom: 'ben-quilles', alt: c.s('accueil.ben.alt'), classe: 'ben-photo', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-anime="rideau"' })}
  </div>
  <div class="conteneur tournee" data-effet="tournee-du-monde">
    <p class="tournee-titre">${c.t('accueil.ben.monde')}</p>
    <div class="tournee-piste">
      <svg class="tournee-arc" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 150 Q 86 10 171 150 Q 257 10 343 150 Q 429 10 514 150 Q 600 10 686 150 Q 771 10 857 150 Q 943 10 1029 150 Q 1114 10 1200 150" fill="none" stroke="#FFC93C" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
      <span class="tournee-balle" aria-hidden="true"></span>
      <ol class="tournee-pays">${PAYS.map((p, i) => html`<li style="--i:${i}">${p}</li>`)}</ol>
    </div>
  </div>
</section>

<section class="chez" id="chez-vous">
  ${c.media({ nom: 'grok/accueil-chez-vous', alt: c.donnees.images?.['grok/accueil-chez-vous']?.alt || '', classe: 'chez-fond', sizes: '100vw', cadrage: '60% 60%', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur chez-grille">
    <div class="chez-carte fond-blanc">
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.chez.titre')}</h2>
      <p data-anime>${c.t('accueil.chez.texte')}</p>
      <div class="chez-plan" data-effet="cotes-de-scene" data-visuel>
        <svg viewBox="-12 0 372 232" role="img" aria-label="${c.s('accueil.chez.plan')}" focusable="false">
          <g class="plan-scene"><path d="M60 150 L180 200 L320 140 L200 95 Z" fill="#E9EBFB"/><path d="M60 150 L60 60 L200 10 L200 95 Z" fill="#1E2BB8" opacity=".12"/><path d="M200 95 L200 10 L320 55 L320 140 Z" fill="#1E2BB8" opacity=".2"/></g>
          <g class="plan-cotes" fill="none" stroke="#16163A" stroke-width="2" stroke-linecap="round">
            <path data-fx-trait d="M52 166 L172 216"/><path data-fx-trait d="M188 216 L328 156"/><path data-fx-trait d="M40 150 L40 60"/>
          </g>
          <g class="plan-libelles" font-family="Manrope, sans-serif" font-weight="800" font-size="15" fill="#16163A">
            <text x="78" y="212">15 pi</text><text x="262" y="206">12 pi</text><text x="6" y="110">10 pi</text>
          </g>
          <g class="plan-balles"><circle cx="150" cy="150" r="8" fill="#FFC93C"/><circle cx="176" cy="160" r="8" fill="#FF5A3C"/><circle cx="198" cy="148" r="8" fill="#1E2BB8"/></g>
        </svg>
        <p class="chez-chrono"><span class="chez-n" data-compteur="5">5</span> <span>${c.t('accueil.chez.chrono')}</span></p>
      </div>
      <dl class="chez-fiche" data-anime="cascade">
        <div><dt>${c.t('accueil.chez.montage')}</dt><dd>${c.t('accueil.chez.montageVal')}</dd></div>
        <div><dt>${c.t('accueil.chez.demontage')}</dt><dd>${c.t('accueil.chez.demontageVal')}</dd></div>
        <div><dt>${c.t('accueil.chez.espace')}</dt><dd>${c.t('accueil.chez.espaceVal')}</dd></div>
        <div><dt>${c.t('accueil.chez.son')}</dt><dd>${c.t('accueil.chez.sonVal')}</dd></div>
      </dl>
      <p class="chez-petit">${c.t('accueil.chez.petit')}</p>
    </div>
  </div>
</section>

<section class="temoins fond-blanc" id="ils-l-ont-recu">
  <div class="conteneur">
    <div class="section-tete temoins-tete">
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.temoins.titre')}</h2>
      <p data-anime>${c.t('accueil.temoins.texte')}</p>
      <span class="temoins-quille" data-effet="quille-qui-tourne">${quille()}</span>
    </div>
    <ul class="citations" data-anime="cascade">
      ${c.donnees.temoignages.map((t, i) => html`<li class="citation citation--${i}"><blockquote><p>«&nbsp;${t.citation}&nbsp;»</p></blockquote><p class="citation-qui"><strong>${t.qui}</strong><br>${t.ou}</p></li>`)}
    </ul>
  </div>
  <div class="ruban-clients" data-effet="ruban-clients">
    <p class="ruban-titre">${c.t('accueil.temoins.suivant')}</p>
    <div class="ruban" data-ruban data-boucle-css id="ruban-clients" aria-label="${c.s('accueil.temoins.texte')}">
      <ul class="ruban-piste">${[0, 1].map((k) => html`${c.donnees.clients.map((n) => html`<li${k ? brut(' aria-hidden="true"') : ''}>${n}</li>`)}`)}</ul>
    </div>
    <button type="button" class="ruban-pause" data-pause-pour="ruban-clients" aria-pressed="false">${c.t('commun.pause')}</button>
  </div>
</section>

<section class="agence-accueil" id="agence">
  <div class="conteneur agence-grille">
    <div class="agence-texte">
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.agence.titre')}</h2>
      <p data-anime>${c.t('accueil.agence.texte')}</p>
      <p data-anime>${c.lien('agence', { classe: 'bouton bouton--clair', texte: c.t('accueil.agence.voir') })}</p>
    </div>
    <ul class="mosaique" data-effet="mosaique-rebond">
      ${c.donnees.agence.map((f, i) => html`<li class="tuile tuile--${i}" style="--i:${i}">
        <a href="${c.url('agence', f.id)}" data-libelle="${c.libelle('agence')}" class="tuile-lien">
          ${c.media({ nom: f.tuile, alt: c.donnees.images?.[f.tuile]?.alt || '', classe: 'tuile-photo', sizes: '(max-width: 760px) 45vw, 22vw' })}
          <span class="tuile-nom">${f.nom}</span>
        </a>
      </li>`)}
    </ul>
  </div>
</section>

<section class="appel" id="soumission">
  <div class="conteneur appel-grille">
    <div class="appel-chapeau" data-effet="chapeau-bouton">
      <svg class="chapeau" viewBox="0 0 320 240" aria-hidden="true" focusable="false"><ellipse cx="160" cy="226" rx="120" ry="12" fill="#0d0d24"/><path d="M62 44 C62 170 102 222 160 222 S258 170 258 44 Z" fill="#E8341C"/><path d="M62 44 H258 V76 H62 Z" fill="#2a2420"/><ellipse cx="160" cy="42" rx="150" ry="24" fill="#2a2420"/><ellipse cx="160" cy="42" rx="96" ry="13" fill="#0d0d24"/></svg>
      <div class="chapeau-sortie">
        <a class="bouton bouton--grand" href="${c.url('soumission')}" data-libelle="${c.libelle('soumission')}" data-soumission-lien data-survol="magnetique">${c.t('accueil.appel.action')}</a>
      </div>
    </div>
    <div class="appel-texte">
      <h2 class="titre-geant titre-geant--appel" data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
      <p data-anime>${c.t('accueil.appel.texte')}</p>
      <p class="appel-tel" data-anime>${c.t('accueil.appel.ou')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </div>
  </div>
</section>
`;
};
