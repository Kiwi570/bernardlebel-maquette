# Rapport d’audit

Projet : `bernardlebel-maquette` · 11/12/2026 14:21:49 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **32 échec(s)**
- Passe : `20261211-140429-standard` · version ?v=1
- Échecs : **32**
- À regarder : **26**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (13), souris immobile (4), vitesse (5), captures (1)

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.moment-texte:nth-of-type(1) > p.moment-actions:nth-of-type(2) > a.bouton « Demander une soumission » _(320×568 normal, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.moment-texte:nth-of-type(1) > p.moment-actions:nth-of-type(2) > span.moment-info « Plus de 25 ans de métier · partout au Québec » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div > p.ouv-texte:nth-of-type(1) « Cette page a roulé sous la scène. Revenez à l'accu » _(844×390 normal)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — section#chez-vous > figure.media.chez-fond > figcaption.mention-ia « Illustration générée » — avec section#chez-vous > div.conteneur.chez-grille > div.chez-carte.fond-blanc > h2.titre-section « CHEZ VOUS, EN CINQ MINUTES » _(320×568 normal, 320×568 sansJs)_

### élément recouvert (1)

- **élément recouvert** — `/` — div.carte-magie-int > div.carte-face:nth-of-type(1) > div.carte-texte > h3 « AGENCE D'ARTISTES » — par div.carte-face:nth-of-type(1) > figure.media.carte-photo > picture > img « Deux échassiers costumés lors d'une fête en plein  » _(390×844 normal)_

### contraste sur image (2)

- **contraste sur image** — `/` — div.scene-jongle:nth-of-type(2) > div.balles > button.balle:nth-of-type(4) > span « Ville ou festival » — 1.73:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/` — div.scene-jongle:nth-of-type(2) > div.balles > button.balle:nth-of-type(6) > span « Entreprise » — 1.95:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### zone tactile sous 44 px (13)

- **zone tactile sous 44 px** — `/` — div#offre-ecole > ul.offre-liste > li:nth-of-type(1) > a.offre-nom « M. Ben sort ses valises » — 229 × 26 px _(390×844 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-ecole > ul.offre-liste > li:nth-of-type(2) > a.offre-nom « Culture-Éducation » — 252 × 26 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-ecole > ul.offre-liste > li:nth-of-type(3) > a.offre-nom « On bouge par la jonglerie » — 252 × 26 px _(390×844 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-cpe > ul.offre-liste > li:nth-of-type(3) > a.offre-nom « Ateliers guidés » — 252 × 26 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-camp > ul.offre-liste > li:nth-of-type(1) > a.offre-nom « Place au cirque » — 252 × 26 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-camp > ul.offre-liste > li:nth-of-type(2) > a.offre-nom « Parfaitement Magie » — 252 × 26 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-camp > ul.offre-liste > li:nth-of-type(3) > a.offre-nom « Les Cousins » — 229 × 26 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-ville > ul.offre-liste > li:nth-of-type(1) > a.offre-nom « Viens essayer le cirque » — 214 × 26 px _(390×844 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-ville > ul.offre-liste > li:nth-of-type(2) > a.offre-nom « Amuseurs publics » — 241 × 26 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-aines > ul.offre-liste > li:nth-of-type(1) > a.offre-nom « Monsieur Ben en visite » — 229 × 26 px _(390×844 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-entreprise > ul.offre-liste > li:nth-of-type(1) > a.offre-nom « Team building » — 252 × 26 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-entreprise > ul.offre-liste > li:nth-of-type(2) > a.offre-nom « Animation ambulante » — 241 × 26 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div#offre-entreprise > ul.offre-liste > li:nth-of-type(3) > a.offre-nom « Artistes de cirque » — 241 × 26 px _(390×844 sansJs, 320×568 sansJs)_

### texte coupé (1)

- **texte coupé** — `/spectacles` — div.conteneur.dosage-grille > div:nth-of-type(2) > div.jauge:nth-of-type(2) > span.jauge-cirque:nth-of-type(1) « 85 % CIRQUE » — le contenu dépasse de son cadre _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1920×1080 normal, 1366×768 normal, +2)_

### lien profond (11)

- **lien profond** — `/ → /spectacles#valises` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /ateliers#ecoles` — section cachée sous l'en-tête (8 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /ateliers#ecoles` — section cachée sous l'en-tête (7 px) _(390×844 lien profond)_
- **lien profond** — `/ → /spectacles#mille-et-un-tours` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /spectacles#noel-monsieur-ben` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /ateliers#camps` — section cachée sous l'en-tête (8 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /spectacles#cousins` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /ateliers#viens-essayer` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /spectacles#mario` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /spectacles#en-visite` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /ateliers#villes` — section cachée sous l'en-tête (8 px) _(1366×768 lien profond)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `soumission.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### ouverture : objet d’ouverture hors du premier écran (1)

- **ouverture : objet d’ouverture hors du premier écran** — `/soumission` — 0 × 0 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.moment-texte:nth-of-type(1) > p.moment-actions:nth-of-type(2) > span.moment-info « Plus de 25 ans de métier · partout au Québec » _(320×568 normal, 320×568 sansJs)_

### section sans visuel (11)

- **section sans visuel** — `/` — section#ils-l-ont-recu « ILS L'ONT REÇU Écoles, CPE, camps de jour, villes, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/agence` — section#comment « COMMENT ÇA SE PASSE Vous décrivez votre événement  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/agence` — section#demander « UNE FÊTE, UN FESTIVAL, UN ÉVÉNEMENT ? Demander des » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/ateliers` — section#formules « DEUX FAÇONS DE JOUER ATELIER LIBRE VIENS ESSAYER L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/ateliers` — section#materiel « LE MATÉRIEL ARRIVE AVEC NOUS Tout ce qu'il faut po » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/ateliers` — section#demander « QUEL ATELIER POUR VOTRE GROUPE ? Âge, nombre de pa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/soumission` — section#debut « VOTRE SOUMISSION Quatre étapes, deux minutes. Bern » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/soumission` — section#formulaire « Étape 1 sur 4 VOUS ÊTES École CPE Camp de jour Vil » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles` — section#dosage « CIRQUE OU MAGIE : C'EST VOUS QUI DOSEZ M. Ben sort » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/spectacles` — section#fiche-technique « LA FICHE TECHNIQUE, EN BREF Pour M. Ben sort ses v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/spectacles` — section#demander « UN SPECTACLE EN TÊTE ? Dites-nous la date, le lieu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (9)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#chez-vous > figure.media.chez-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div#offre-ville > ul.offre-liste > li:nth-of-type(1) > span.offre-type:nth-of-type(1) « ATELIER LIBRE » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1366×768 sansJs, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/ateliers` — section#debut > figure.media.ouv-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/ateliers` — article#viens-essayer > span.etiquette « ATELIER LIBRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/ateliers` — div.conteneur > div.formules-grille.fx-fini > article.formule:nth-of-type(2) > span.etiquette « ATELIERS GUIDÉS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/ateliers` — div.conteneur > div.formules-grille > article.formule:nth-of-type(2) > span.etiquette « ATELIERS GUIDÉS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/soumission` — section#debut > div.conteneur > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/spectacles` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/spectacles` — à 57 ms (différence 22 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/agence` — écran différent à la même position après rechargement (27.9 %), voir comparaisons/rechargement-agence-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/spectacles` — écran différent à la même position après rechargement (5.6 %), voir comparaisons/rechargement-spectacles-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 35 min de travail pour 95 min de budget, 7 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /agence, /ateliers, /soumission, /spectacles.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2552 ms depuis le premier octet
- Ouverture /agence (1366×768) : 2496 ms depuis le premier octet
- film de l'ouverture /agence 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /ateliers (1366×768) : 2468 ms depuis le premier octet
- Ouverture /soumission (1366×768) : 2417 ms depuis le premier octet
- Ouverture /spectacles (1366×768) : 2468 ms depuis le premier octet
- Ouverture / (390×844) : 2526 ms depuis le premier octet
- Ouverture /agence (390×844) : 2477 ms depuis le premier octet
- Ouverture /ateliers (390×844) : 2455 ms depuis le premier octet
- film de l'ouverture /ateliers 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /soumission (390×844) : 2442 ms depuis le premier octet
- film de l'ouverture /soumission 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /spectacles (390×844) : 2549 ms depuis le premier octet
- bords de l’écran /spectacles 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 439 images d’intro, 14 de voile et 133 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /soumission : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /agence : aucune section épinglée ou plein écran.
- Tient dans l'écran /ateliers : aucune section épinglée ou plein écran.
- Tient dans l'écran /soumission : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 340, tâche la plus longue 0 ms
- Fluidité /agence 1366×768 (molette) : 0 % d'images lentes sur 194, tâche la plus longue 0 ms
- Fluidité /ateliers 1366×768 (molette) : 0 % d'images lentes sur 217, tâche la plus longue 0 ms
- Fluidité /soumission 1366×768 (molette) : 0 % d'images lentes sur 127, tâche la plus longue 0 ms
- Fluidité /spectacles 1366×768 (molette) : 0 % d'images lentes sur 282, tâche la plus longue 54 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1436, tâche la plus longue 0 ms
- Fluidité /agence 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /ateliers 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /soumission 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /spectacles 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /agence 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /ateliers 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /soumission 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /spectacles 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /agence 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /ateliers 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /soumission 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /spectacles 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse / : 0.73 s de calcul au chargement (téléphone ralenti).
- Vitesse /agence : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /ateliers : 0.52 s de calcul au chargement (téléphone ralenti).
- Vitesse /soumission : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles : 0.66 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours
```
