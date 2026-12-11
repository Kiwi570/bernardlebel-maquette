# Bernard Lebel · maquette v1

Maquette du site de Bernard Lebel (jongleur, magicien, agent d'artistes et concepteur d'ateliers de cirque au Québec), d'après https://bernardlebel.ca. Site statique prêt pour Vercel : https://bernardlebel-maquette.vercel.app.

Direction « Le numéro » : affiche de cirque d'aujourd'hui en aplats. Bleu piste #1E2BB8, blanc, bleu nuit #16163A, jaune projecteur #FFC93C pour les boutons, rouge balle #FF5A3C. Titres Anybody (largeur variable) en capitales, texte Manrope, polices hébergées avec le site.

## Pages

- **Accueil**. Le moment : Monsieur Ben jongle avec six balles, une par public. On en attrape une, et l'offre de ce public s'ouvre. Puis les trois métiers en cartes de magicien, Monsieur Ben, « Chez vous, en cinq minutes », les témoignages et les 33 clients, l'agence, et l'appel final.
- **Spectacles** : 10 spectacles filtrables par public, les fiches connues, les deux dosages cirque et magie, la fiche technique.
- **Ateliers** : atelier libre ou guidé, ateliers par public, le matériel, Culture-Éducation.
- **Agence d'artistes** : quatre familles, numéros et photos.
- **Soumission** : formulaire simulé en quatre étapes, prérempli depuis les boutons (`?public=cpe`, `?type=spectacle&choix=…`).
- **404** : « Balle perdue ».

Hors de la v1, disponibles en v2 : À propos (complet), Clients satisfaits, Vous êtes ? (pages par public), les fiches détaillées de chaque spectacle et de chaque atelier, Particuliers et privés, Team building.

## À fournir par le client

| Information | Où | État |
|---|---|---|
| Mentions légales (éditeur, NEQ ou équivalent, assurances) | pied de page | à compléter |
| Politique de confidentialité (Loi 25) | pied de page, formulaire de soumission | à compléter |
| Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis | mentions légales | à vérifier au moment de publier |
| Durée et fiche technique de 8 spectacles sur 10 (connues seulement pour *M. Ben sort ses valises* et *Les 1001 tours*) | Spectacles | remplacé par « Durée et fiche technique envoyées avec la soumission » |
| Durée, nombre de participants et âge de chaque atelier | Ateliers | non affiché |
| Ce que couvre la subvention Culture-Éducation | Ateliers | « Subvention disponible ; on vous en parle dans la soumission » |
| Prix ou fourchettes de prix | partout | non affiché (« Demander une soumission ») |
| Noms des artistes de l'agence | Agence | non affiché (le site actuel n'en donne pas) |
| Photo plus grande (2 000 px au moins) du portrait détouré de Monsieur Ben | ouverture de l'accueil | l'actuelle fait 1 131 px de large : légèrement agrandie sur grand écran |
| Confirmer : « plus de 25 ans » (accueil) ou « plus de 30 ans » (en-tête de la page À propos) | accueil | « plus de 25 ans » retenu |

## Incohérences du site actuel

- Le lien du courriel ouvre contact@mysite.com au lieu de info@bernardlebel.ca, et le lien du téléphone compose 123-456-7890 au lieu du 514 937-6702. La maquette utilise les bonnes coordonnées.
- 25 ans ou 30 ans d'expérience, selon la page.
- La page Écoles (/ecoles-ateliers/) répond en erreur.
- Coquilles dans la liste des clients : Stanilas, Nominingues, Varenne, Cherstey, Place Public, Bois-des-Fillion. Elles sont corrigées dans la maquette, sauf « Place Publique », à confirmer.
- « Apprenti-Crique » (pour Apprenti-Cirque) dans un témoignage, et des attributions qui diffèrent entre l'accueil et la page Clients satisfaits (Laurie Brochu). La maquette cite sans nom quand l'auteur n'est pas certain.
- Métadonnées Facebook « groupeballenson » en plus de la page bernard.lebel.58.

## Images

- Photos du site actuel : portrait détouré de Monsieur Ben (bords nettoyés), photos de spectacles, d'ateliers et des artistes de l'agence.
- Logo : le chapeau melon, les lunettes et le nœud papillon du logo « Bernard en spectacle », redessinés en vectoriel (`assets/images/logo.svg`) pour rester nets à toutes les tailles.
- Illustrations générées par IA (Grok), marquées « Illustration générée » sur le site, sans personne ni lieu réel :
  - la valise sur scène (Spectacles) ;
  - le matériel d'atelier vu de haut (Ateliers) ;
  - la salle polyvalente vide (accueil) ;
  - le chapeau, les lunettes et le nœud papillon (Soumission) ;
  - la quille seule (404).

  Garder la mention sur le site final, et la reporter dans les crédits des mentions légales.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le formulaire simulé (le brancher sur un vrai envoi), les mentions « à compléter » du pied de page, les phrases d'attente ci-dessus une fois les vraies informations fournies.
- Garder : la mention « Illustration générée ».

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; données (publics, spectacles, ateliers, agence, témoignages, clients) : `donnees/*.json`.
- Pages : `source/pages/*.mjs`, puis `node outils/generer.mjs` (ne jamais modifier les `.html` à la main).
- Effets : `assets/js/site.js` (jonglerie du moment en tête), style : `assets/css/site.css`.
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
