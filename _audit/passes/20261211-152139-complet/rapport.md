# Rapport d’audit

Projet : `bernardlebel-maquette` · 11/12/2026 15:42:28 · 21 min · 6 page(s) · audit complet

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261211-152139-complet` · version ?v=1
- Échecs : **1**
- À regarder : **21**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (234), balayage (5), films d’ouverture (9), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (13), souris immobile (4), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-140429-standard | standard | toutes | toutes | 32 | 26 | 1 | échecs |
| 20261211-142523-standard | standard | toutes | toutes | 9 | 19 | 1 | échecs |
| 20261211-144526-standard | standard | toutes | toutes | 4 | 17 | 1 | échecs |
| 20261211-150323-standard-cible-partiel | standard | /,/spectacles | fichiers, parcours | 0 | 2 | 0 | complet |
| 20261211-150759-complet-partiel | complet | toutes | mesures, ecran | 0 | 18 | 0 | complet |
| 20261211-151446-standard-cible | standard | /agence | toutes | 0 | 2 | 1 | complet |
| **20261211-152139-complet** (celle-ci) | complet | toutes | toutes | 1 | 21 | 2 | échecs |

## Échecs

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/` — ol > li:nth-child(1) ; ol > li:nth-child(2) ; ol > li:nth-child(3) — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `soumission.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

### texte de contenu sous 13 px (ordinateur) (9)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.scene-jongle:nth-of-type(2) > div.balles > button.balle:nth-of-type(3) > span « Camp de jour » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1024×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.scene-jongle:nth-of-type(2) > div.balles > button.balle:nth-of-type(4) > span « Ville ou festival » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1024×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#chez-vous > figure.media.chez-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.scene-jongle:nth-of-type(2) > div.balles > button.balle:nth-of-type(3) > span « Camp de jour » — 12.3 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1280×720 normal, 1280×720 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.scene-jongle:nth-of-type(2) > div.balles > button.balle:nth-of-type(4) > span « Ville ou festival » — 12.3 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1280×720 normal, 1280×720 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/ateliers` — section#debut > figure.media.ouv-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/soumission` — section#debut > div.conteneur > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/spectacles` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_

### section sans visuel (9)

- **section sans visuel** — `/` — section#ils-l-ont-recu « ILS L'ONT REÇU Écoles, CPE, camps de jour, villes, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 844×390 sansJs, 768×1024 sansJs, 1024×768 sansJs, +7)_
- **section sans visuel** — `/agence` — section#comment « COMMENT ÇA SE PASSE Vous décrivez votre événement  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/ateliers` — section#formules « DEUX FAÇONS DE JOUER ATELIER LIBRE VIENS ESSAYER L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/ateliers` — section#materiel « LE MATÉRIEL ARRIVE AVEC NOUS Tout ce qu'il faut po » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/soumission` — section#debut « VOTRE SOUMISSION Quatre étapes, deux minutes. Bern » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 320×568 sansJs, 375×667 sansJs, 390×844 sansJs, +3)_
- **section sans visuel** — `/soumission` — section#formulaire « Étape 1 sur 4 VOUS ÊTES École CPE Camp de jour Vil » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles` — section#dosage « CIRQUE OU MAGIE : C'EST VOUS QUI DOSEZ M. Ben sort » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles` — section#fiche-technique « LA FICHE TECHNIQUE, EN BREF Pour M. Ben sort ses v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles` — section#demander « UN SPECTACLE EN TÊTE ? Dites-nous la date, le lieu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/spectacles` — écran différent à la même position après rechargement (5.7 %), voir comparaisons/rechargement-spectacles-*.png _(1366×768)_

## Non lancé

- **film de l'ouverture /soumission 1366×768** : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page (3 tentatives)
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 10 étape(s) notée(s), 111 min de travail pour 140 min de budget, 7 min d’attente de l’utilisateur.
- Journal : « audit, regard neuf et corrections » 75 min pour 40 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2517 ms depuis le premier octet
- Ouverture /agence (1366×768) : 2508 ms depuis le premier octet
- Ouverture /ateliers (1366×768) : 2523 ms depuis le premier octet
- Ouverture /spectacles (1366×768) : 2833 ms depuis le premier octet
- film de l'ouverture /spectacles 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2501 ms depuis le premier octet
- Ouverture /agence (390×844) : 2519 ms depuis le premier octet
- Ouverture /ateliers (390×844) : 2500 ms depuis le premier octet
- Ouverture /soumission (390×844) : 2457 ms depuis le premier octet
- Ouverture /spectacles (390×844) : 2472 ms depuis le premier octet
- bords de l’écran /ateliers 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /soumission 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 429 images d’intro, 18 de voile et 127 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /soumission : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /agence : aucune section épinglée ou plein écran.
- Tient dans l'écran /ateliers : aucune section épinglée ou plein écran.
- Tient dans l'écran /soumission : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 350, tâche la plus longue 0 ms
- Fluidité /agence 1366×768 (molette) : 0 % d'images lentes sur 232, tâche la plus longue 0 ms
- Fluidité /ateliers 1366×768 (molette) : 0 % d'images lentes sur 187, tâche la plus longue 0 ms
- Fluidité /soumission 1366×768 (molette) : 0 % d'images lentes sur 129, tâche la plus longue 0 ms
- Fluidité /spectacles 1366×768 (molette) : 0 % d'images lentes sur 299, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1422, tâche la plus longue 0 ms
- Fluidité /agence 390×844 (doigt) : 0 % d'images lentes sur 1354, tâche la plus longue 0 ms
- Fluidité /ateliers 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /soumission 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /spectacles 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /agence 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /ateliers 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /soumission 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /spectacles 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /agence 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /ateliers 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /soumission 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /spectacles 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse / : 0.52 s de calcul au chargement (téléphone ralenti).
- Vitesse /agence : 0.56 s de calcul au chargement (téléphone ralenti).
- Vitesse /ateliers : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /soumission : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles : 0.44 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --seulement=fichiers,mesures,films
```
