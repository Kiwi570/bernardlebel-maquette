/* Soumission : ouverture à grand titre et colonne illustrée ; formulaire simulé en quatre étapes
   (public, ce qui vous intéresse, quand et où, coordonnées), une balle de plus à chaque étape, récapitulatif à côté. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'soumission', fichier: 'soumission', imagePartage: 'grok/soumission-fond-640.webp' };

export default (c) => {
  const S = (k) => c.t(`soumission.${k}`);
  const P = c.donnees.publics;
  const choix = [...c.donnees.spectacles.map((s) => s.titre), ...new Set(c.donnees.ateliers.flatMap((g) => g.ateliers.map((a) => a[0])))];
  return html`
<section class="ouv ouv-soumission" id="debut">
  <div class="conteneur">
    <div>
      <h1 class="ouv-titre" data-iris-centre><span class="tl" data-effet="lettres-qui-s-etirent">${S('titre1')}</span> <span class="tl tl--jaune" data-effet="lettres-qui-s-etirent">${S('titre2')}</span></h1>
      <p class="ouv-texte">${S('texte')}</p>
      <p class="ouv-actions"><a class="bouton" href="#formulaire" data-action-principale data-sans-transition>${S('action')}</a><span class="ouv-info" data-info-cle>${S('info')}</span></p>
    </div>
    ${c.media({ nom: 'grok/soumission-fond', alt: c.s('soumission.alt'), priorite: true, classe: 'ouv-media', sizes: '340px', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="formulaire-zone" id="formulaire">
  <div class="conteneur form-grille">
    <div class="etapes-form" data-effet="balles-des-etapes">
      <ol class="etapes-balles" aria-hidden="true">${P.slice(0, 4).map((p) => html`<li style="--c:${p.couleur === '#FFFFFF' ? '#1E2BB8' : p.couleur}"></li>`)}</ol>
      <p class="etape-num">${S('etape')} <span data-etape-num>1</span> ${S('sur')} 4</p>
      <form data-formulaire data-etapes class="formulaire" action="#" novalidate>
        <fieldset class="etape is-active">
          <legend class="etape-titre">${S('e1')}</legend>
          <ul class="choix-public">${P.map((p, i) => html`<li><label><input type="radio" name="public" value="${p.id}"${i === 0 ? ' required' : ''}> ${p.balle}</label></li>`)}</ul>
        </fieldset>
        <fieldset class="etape">
          <legend class="etape-titre">${S('e2')}</legend>
          <ul class="choix-type">
            <li><label><input type="radio" name="type" value="spectacle" required> ${S('typeSpectacle')}</label></li>
            <li><label><input type="radio" name="type" value="atelier"> ${S('typeAtelier')}</label></li>
            <li><label><input type="radio" name="type" value="artistes"> ${S('typeArtistes')}</label></li>
            <li><label><input type="radio" name="type" value="conseil"> ${S('typeConseil')}</label></li>
          </ul>
          <div class="champ"><label for="f-choix">${S('choix')}</label>
            <select id="f-choix" name="choix"><option value="">${S('choixVide')}</option>${choix.map((x) => html`<option value="${x}">${x}</option>`)}</select></div>
        </fieldset>
        <fieldset class="etape">
          <legend class="etape-titre">${S('e3')}</legend>
          <div class="form-deux">
            <div class="champ"><label for="f-date">${S('date')}</label><input id="f-date" name="date" type="date" required></div>
            <div class="champ"><label for="f-ville">${S('ville')}</label><input id="f-ville" name="ville" autocomplete="address-level2" required></div>
            <div class="champ"><label for="f-nombre">${S('nombre')}</label><input id="f-nombre" name="nombre" type="number" min="1" inputmode="numeric"></div>
            <div class="champ"><label for="f-age">${S('age')}</label><input id="f-age" name="age"></div>
          </div>
          <div class="champ"><label for="f-lieu">${S('lieu')}</label><select id="f-lieu" name="lieu"><option value="interieur">${S('lieuInterieur')}</option><option value="exterieur">${S('lieuExterieur')}</option></select></div>
        </fieldset>
        <fieldset class="etape">
          <legend class="etape-titre">${S('e4')}</legend>
          <div class="form-deux">
            <div class="champ"><label for="f-nom">${S('nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
            <div class="champ"><label for="f-org">${S('organisme')}</label><input id="f-org" name="organisme" autocomplete="organization"></div>
            <div class="champ"><label for="f-email">${S('email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
            <div class="champ"><label for="f-tel">${S('tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
          </div>
          <div class="champ"><label for="f-message">${S('message')}</label><textarea id="f-message" name="message" rows="4"></textarea></div>
          <p class="mention-donnees">${c.tb('soumission.donnees')}</p>
        </fieldset>
        <p class="form-boutons">
          <button type="button" class="bouton bouton--contour" data-precedent hidden>${S('precedent')}</button>
          <button type="button" class="bouton" data-suivant>${S('suivant')}</button>
          <button type="submit" class="bouton" hidden>${S('envoyer')}</button>
        </p>
        <p data-message-envoi role="status" tabindex="-1" hidden></p>
      </form>
    </div>
    <aside class="recap-col" data-anime>
      <div class="recap">
        <h2>${S('recap')}</h2>
        <dl>
          <div><dt>${S('e1')}</dt><dd data-recap="public" data-vide="${c.s('soumission.recapVide')}">${S('recapVide')}</dd></div>
          <div><dt>${S('type')}</dt><dd data-recap="type" data-vide="${c.s('soumission.recapVide')}">${S('recapVide')}</dd></div>
          <div><dt>${S('choix')}</dt><dd data-recap="choix" data-vide="${c.s('soumission.choixVide')}">${S('choixVide')}</dd></div>
          <div><dt>${S('date')}</dt><dd data-recap="date" data-vide="${c.s('soumission.recapVide')}">${S('recapVide')}</dd></div>
          <div><dt>${S('ville')}</dt><dd data-recap="ville" data-vide="${c.s('soumission.recapVide')}">${S('recapVide')}</dd></div>
        </dl>
      </div>
      <div class="contact-carte">
        <h2 class="etape-titre">${S('contactTitre')}</h2>
        <p>${S('contactTexte')}</p>
        <p><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a><br><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
      </div>
    </aside>
  </div>
</section>
`;
};
