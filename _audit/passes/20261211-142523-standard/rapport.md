# Rapport d’audit

Projet : `bernardlebel-maquette` · 11/12/2026 14:42:48 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **9 échec(s)**
- Passe : `20261211-142523-standard` · version ?v=1
- Échecs : **9**
- À regarder : **19**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (13), souris immobile (4), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-140429-standard | standard | toutes | toutes | 32 | 26 | 1 | échecs |
| **20261211-142523-standard** (celle-ci) | standard | toutes | toutes | 9 | 19 | 1 | échecs |

## Échecs

### élément recouvert (1)

- **élément recouvert** — `/` — section#debut > div.scene-jongle:nth-of-type(2) > div.balles > button.balle:nth-of-type(1) « École » — par section#debut > div.scene-jongle:nth-of-type(2) > div.balles > button.balle:nth-of-type(2) « CPE » _(390×844 normal)_

### contraste insuffisant (2)

- **contraste insuffisant** — `/spectacles` — div:nth-of-type(2) > p.jauge-valeurs:nth-of-type(1) > span:nth-of-type(2) > b « 15 » — 4.36:1 (minimum 4.5:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **contraste insuffisant** — `/spectacles` — div.conteneur.dosage-grille > div:nth-of-type(2) > p.jauge-valeurs:nth-of-type(1) > span:nth-of-type(2) « 15 % MAGIE » — 4.36:1 (minimum 4.5:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/spectacles` — li#mille-et-un-tours > figure.media.affiche-visuel > picture > img « Monsieur Ben montre un gobelet de magicien » — spec-mille (3/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/spectacles` — .jauge-valeurs > span:nth-child(2) ; span:nth-child(2) > b — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_

### positions non recalculées après un changement de hauteur (4)

- **positions non recalculées après un changement de hauteur** — `/spectacles` — Tous — décalage de 9 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/spectacles` — Jeune public et familles — décalage de 11 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/spectacles` — Petite enfance — décalage de 3 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/spectacles` — Aînés — décalage de 3 px _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `soumission.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (11)

- **section sans visuel** — `/` — section#ils-l-ont-recu « ILS L'ONT REÇU Écoles, CPE, camps de jour, villes, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/agence` — section#comment « COMMENT ÇA SE PASSE Vous décrivez votre événement  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/agence` — section#demander « UNE FÊTE, UN FESTIVAL, UN ÉVÉNEMENT ? Demander des » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/ateliers` — section#formules « DEUX FAÇONS DE JOUER ATELIER LIBRE VIENS ESSAYER L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/ateliers` — section#materiel « LE MATÉRIEL ARRIVE AVEC NOUS Tout ce qu'il faut po » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/ateliers` — section#demander « QUEL ATELIER POUR VOTRE GROUPE ? Âge, nombre de pa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/soumission` — section#debut « VOTRE SOUMISSION Quatre étapes, deux minutes. Bern » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/soumission` — section#formulaire « Étape 1 sur 4 VOUS ÊTES École CPE Camp de jour Vil » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles` — section#dosage « CIRQUE OU MAGIE : C'EST VOUS QUI DOSEZ M. Ben sort » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles` — section#fiche-technique « LA FICHE TECHNIQUE, EN BREF Pour M. Ben sort ses v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles` — section#demander « UN SPECTACLE EN TÊTE ? Dites-nous la date, le lieu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (5)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#chez-vous > figure.media.chez-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/ateliers` — section#debut > figure.media.ouv-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/soumission` — section#debut > div.conteneur > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/spectacles` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/agence` — écran différent à la même position après rechargement (27.9 %), voir comparaisons/rechargement-agence-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/spectacles` — écran différent à la même position après rechargement (5.7 %), voir comparaisons/rechargement-spectacles-*.png _(1366×768)_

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
- Ouverture / (1366×768) : 2587 ms depuis le premier octet
- Ouverture /agence (1366×768) : 2528 ms depuis le premier octet
- Ouverture /ateliers (1366×768) : 2534 ms depuis le premier octet
- Ouverture /soumission (1366×768) : 2469 ms depuis le premier octet
- Ouverture /spectacles (1366×768) : 2497 ms depuis le premier octet
- Ouverture / (390×844) : 2504 ms depuis le premier octet
- Ouverture /agence (390×844) : 2499 ms depuis le premier octet
- film de l'ouverture /agence 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /ateliers (390×844) : 2481 ms depuis le premier octet
- film de l'ouverture /ateliers 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /soumission (390×844) : 2471 ms depuis le premier octet
- Ouverture /spectacles (390×844) : 2497 ms depuis le premier octet
- bords de l’écran /spectacles 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 396 images d’intro, 21 de voile et 129 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /soumission : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /agence : aucune section épinglée ou plein écran.
- Tient dans l'écran /ateliers : aucune section épinglée ou plein écran.
- Tient dans l'écran /soumission : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 331, tâche la plus longue 58 ms
- Fluidité /agence 1366×768 (molette) : 0 % d'images lentes sur 196, tâche la plus longue 0 ms
- Fluidité /ateliers 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité /soumission 1366×768 (molette) : 0 % d'images lentes sur 127, tâche la plus longue 0 ms
- Fluidité /spectacles 1366×768 (molette) : 0 % d'images lentes sur 294, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1441, tâche la plus longue 0 ms
- Fluidité /agence 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /ateliers 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- Fluidité /soumission 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /spectacles 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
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
- Vitesse / : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /agence : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /ateliers : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /soumission : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles : 0.40 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/spectacles --seulement=fichiers,mesures,parcours
```
