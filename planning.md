# 📅 Planning de l'équipe

> **Statut** : ✅ découpage, estimation et répartition validés par l'équipe.

Fichier unique de l'organisation interne : **quoi** (tâches), **combien** (heures), **qui et quand**
(responsables, semaines, dates), **où on en est** (statut). Cocher la tâche (colonne Statut) **à la fusion de
sa PR** sur `main`.

---

## 📖 Sommaire

- [Hypothèses](#-hypothèses)
- [Tâches](#-tâches)
- [Totaux et marge](#-totaux-et-marge)
- [Planning semaine par semaine](#-planning-semaine-par-semaine)
- [Suivi hebdomadaire](#-suivi-hebdomadaire)
- [Jalons](#-jalons)
- [Journal des difficultés](#-journal-des-difficultés)

---

## 📐 Hypothèses

**Calendrier**

- **Période** : 4 semaines, du lundi 16/11 au dimanche 13/12/2026.

  | Semaine | Dates         |
  | ------- | ------------- |
  | S1      | 16/11 → 22/11 |
  | S2      | 23/11 → 29/11 |
  | S3      | 30/11 → 06/12 |
  | S4      | 07/12 → 13/12 |

- **Disponibilité** : environ 6 h par personne et par semaine, soit **≈ 72 h** pour l'équipe.
- **Charge** : 66,5 h en réaliste (Must + Should).
- **Marge** : il reste ≈ 5,5 h de capacité libre. Les tâches Should (7,5 h) servent de variable d'ajustement.
  Au total, la marge disponible est d'environ **13 h, soit ≈ 20 %**.
- **Marge avant le rendu** : tout est terminé et relu le **vendredi 11/12**. Le week-end du 12-13/12 n'a
  aucune tâche prévue.
- **Réunion hebdomadaire** : en présentiel, en classe, jour à fixer en début de S1.

**Estimation**

- Les estimations sont en **heures de travail cumulées** (2 personnes × 1 h = 2 h).
- **Optimiste** : tout se passe bien du premier coup. **Réaliste** : inclut une relecture et une petite
  correction après la PR.
- Les estimations tiennent compte de l'usage de l'IA pour les squelettes et les premiers brouillons. Les
  décisions de fond restent prises par l'équipe.
- Le temps des réunions hebdomadaires est compté **uniquement** dans T03, pas dans les autres tâches.
- La marge d'environ **20 %** s'applique sur le total, pas tâche par tâche.

**Lecture du tableau des tâches**

- **Priorités (MoSCoW)** : **🔴 Must** exigé explicitement par le sujet · **🟠 Should** attendu à la
  soutenance ou nécessaire à la qualité · **🟡 Could** bonus · **⚪ Won't** hors des 4 semaines ou hors sujet.
- **h** : heures optimiste – réaliste.
- **●** : tâche sur le chemin critique.
- **Sem.** : semaines de travail (`·` = mise à jour ponctuelle).
- **Statut** : ✅ fusionnée · ⬜ à faire · 🔄 en cours · ❌ abandonné · `1/2` tâche livrée en deux temps,
  première partie fusionnée.
- Les pages (`p.3`) renvoient au PDF du sujet ([`sujet/project.pdf`](sujet/project.pdf)).

---

## 📋 Tâches

### 🧭 Organisation et pilotage

| ID  | Tâche                              | Contenu et critère de fin                                                                                                                                                     | Dép. | Prio      | h     | Qui            | Sem.     | ●   | Statut |
| --- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | --------- | ----- | -------------- | -------- | --- | ------ |
| T01 | Mise en place du dépôt et du suivi | Arborescence des livrables, conventions de branches, commits et PR, tâches saisies. **Fin** : arborescence fusionnée sur `main`, toutes les tâches suivies. p.4 (traçabilité) | —    | 🔴 Must   | 0,5–1 | Antonin        | S1       |     | ✅     |
| T02 | Planning de l'équipe               | Résultat des étapes d'estimation et de répartition, versionné. **Fin** : fichier fusionné, mis à jour après chaque réunion                                                    | T01  | 🔴 Must   | 0,5–1 | Antonin        | S1 · · · |     | ✅     |
| T03 | Pilotage hebdo                     | 1 réunion par semaine (avancement, blocages, replanification) + relecture et fusion des PR. **Fin** : 4 réunions tenues, décisions notées                                     | —    | 🔴 Must   | 4–7   | Antonin + tous | S1–S4    |     | ✅     |
| T04 | Préparation des suivis pédago      | Point d'avancement et questions à poser. **Fin** : liste prête la veille de chaque suivi                                                                                      | —    | 🟠 Should | 0,5–1 | Xavier         | S1, S3   |     | ❌     |

### 🔍 Phase 1 : Cadrage

| ID  | Tâche                                     | Contenu et critère de fin                                                                                                                                                                                      | Dép.     | Prio    | h       | Qui              | Sem. | ●   | Statut |
| --- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------- | ------- | ---------------- | ---- | --- | ------ |
| T05 | Hypothèses sur l'entreprise et le produit | Taille de l'entreprise, marché cible, positionnement et fonctions clés, fabrication interne ou sous-traitée, horizon de commercialisation. **Fin** : 1 page validée par les 3 membres en réunion. p.3          | —        | 🔴 Must | 1,5–2,5 | TK + tous        | S1   |     | 🔄     |
| T06 | Veille marché et concurrence              | Recherche documentaire sourcée : concurrents, prix publics, adoption, briques techniques, réglementation (CE, RGPD). **Fin** : ≥ 10 sources datées, résumées en 1 ligne chacune. p.2 + p.8                     | —        | 🔴 Must | 1,5–3   | TK               | S1   | ●   | 🔄     |
| T07 | Document de cadrage                       | Problème, hypothèses initiales, périmètre et hors périmètre, parties prenantes, critères du go/no-go. **Fin** : document fusionné couvrant les 4 rubriques imposées. p.3                                       | T05, T06 | 🔴 Must | 2–3     | Antonin + Xavier | S1   | ●   | ✅     |
| T08 | Plan de recherche                         | Étude de marché, recherche utilisateur, analyse concurrentielle et **faisabilité technique** : pour chacune, objectifs, méthodes et résultats attendus. **Fin** : 4 études décrites selon ces 3 rubriques. p.3 | T07      | 🔴 Must | 1,5–2,5 | TK               | S2   | ●   | 🔄     |
| T09 | Feuille de route idéation et conception   | Étapes, pourquoi, outils et méthodes, ordre, dépendances, ce qu'il faut valider en premier et pourquoi. **Fin** : les 4 points « You must clearly describe » sont couverts. p.3                                | T07, T08 | 🔴 Must | 1,5–2,5 | Antonin          | S2   | ●   | ✅     |

### 🗂️ Phase 2 : PMP

| ID  | Tâche                                   | Contenu et critère de fin                                                                                                                                                                                                                                                                                | Dép.                         | Prio      | h       | Qui              | Sem.   | ●   | Statut |
| --- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | --------- | ------- | ---------------- | ------ | --- | ------ |
| T10 | Gantt V1                                | À partir du modèle Excel : phases du cadrage à la commercialisation, tâches, dépendances, jalons go/no-go, activités parallèles, hypothèses de durée et de staffing. **Fin** : `.xlsx` fusionné + export image + hypothèses listées. p.4                                                                 | T09                          | 🔴 Must   | 3–5     | Antonin + tous   | S2     | ●   | ✅     |
| T11 | Journal des révisions du Gantt          | Pour chaque version : date, changements, raison, lien vers l'export. **Fin** : V1 consignée, puis complété à chaque version. p.4                                                                                                                                                                         | T10                          | 🔴 Must   | 0,5–1   | Xavier           | S3, S4 |     | 🔄     |
| T12 | Stratégie de production et de livraison | Industrialisation, fabrication, certification, logistique, distribution, lancement. **Fin** : section d'1 à 2 pages rattachée au PMP. p.2                                                                                                                                                                | T05, T10                     | 🔴 Must   | 1–2     | TK               | S4     |     | 🔄     |
| T13 | Liste des rôles du projet               | Analyse du Gantt V1 : 6 à 8 rôles du projet, phases où chacun intervient, tâches manquantes repérées. **Fin** : liste des rôles + liste des corrections à apporter au Gantt. p.5                                                                                                                         | T10                          | 🔴 Must   | 1–1,5   | Antonin          | S3     |     | 🔄     |
| T14 | Fiches personas                         | Une persona par page : rôle, responsabilités, compétences, contribution. **Fin** : 1 fiche par rôle de T13, toutes au même format. p.5                                                                                                                                                                   | T13                          | 🔴 Must   | 2–3,5   | Xavier           | S1, S3 |     | 🔄     |
| T15 | Liste des ressources matérielles        | Tableau des outils, technologies, équipements, services, formations et ateliers, avec quantités, disponibilité et délais. **Fin** : tableau fusionné, chaque ressource à délai signalée pour le Gantt. p.5                                                                                               | T10                          | 🔴 Must   | 1,5–2,5 | TK               | S3     | ●   | 🔄     |
| T16 | Recherche de fourchettes de prix        | Salaires par rôle, équipements, services, certification, prototypage, production, marketing. **Fin** : chaque poste du budget a une fourchette sourcée. p.6                                                                                                                                              | T13, T15                     | 🔴 Must   | 2–3,5   | TK + Antonin     | S3     | ●   | 🔄     |
| T17 | Proposition de budget (Excel)           | Catégories, dépenses ponctuelles et récurrentes, fourchettes, total, justifications, échéances de financement liées aux go/no-go. **Fin** : `.xlsx` fusionné, total en fourchette, chaque ligne justifiée. p.6                                                                                           | T16                          | 🔴 Must   | 2–3     | TK + Antonin     | S3     | ●   | 🔄     |
| T18 | Registre des risques                    | ≥ 5 risques majeurs dont les 3 risques marché (adoption, prix, concurrence), avec probabilité, impact, atténuation et documents touchés. **Fin** : ≥ 5 risques, les 3 risques marché couverts. p.6 + p.8                                                                                                 | T07, T10                     | 🔴 Must   | 1,5–2,5 | Xavier + Antonin | S3     |     | 🔄     |
| T19 | Imprévus simulés                        | 1 ou 2 événements crédibles dans le projet (ex. pénurie de composants), avec impact et réponse. **Fin** : événements décrits, impact chiffré (délai et coût). p.8                                                                                                                                        | T10, T18                     | 🟠 Should | 0,5–1   | TK               | S3     |     | 🔄     |
| T20 | Gantt V2 et mise en cohérence           | Intégrer tâches manquantes (T13), contraintes de ressources (T15), échéances budgétaires (T17), impacts des risques (T18), imprévus (T19) et préparation des communications ; mettre à jour les documents touchés. **Fin** : V2 fusionnée, journal complété, chaque changement relié à sa cause. p.4 à 7 | T13, T15, T17, T18, T19      | 🔴 Must   | 2–3,5   | Antonin + tous   | S4     | ●   | 🔄     |
| T21 | Document maître du PMP                  | Approche (PMBOK / PRINCE2), gouvernance, jalons de décision, pilotage, gestion des changements, renvoi vers chaque document. **Fin** : document léger (≤ 4 pages), lien valide vers chaque livrable. p.4                                                                                                 | T12, T20 (squelette dès T07) | 🔴 Must   | 1,5–2,5 | Antonin          | S4     | ●   | 🔄     |
| T22 | Communication interne                   | Mail de lancement à l'équipe du projet : structure, objectifs, approche de management. **Fin** : ≤ 1 page, relu après T21. p.7                                                                                                                                                                           | T07, T10                     | 🔴 Must   | 0,5–1   | Xavier + Antonin | S2, S3 |     | 🔄     |
| T23 | Communication exécutive                 | Note au board : montant demandé, justification, risques clés, go/no-go. **Fin** : ≤ 1 page, mêmes chiffres que le budget. p.7                                                                                                                                                                            | T17, T18                     | 🔴 Must   | 0,5–1   | TK               | S4     |     | 🔄     |

### 🎤 Rendu

| ID  | Tâche                                        | Contenu et critère de fin                                                                                                                                                                    | Dép.          | Prio         | h     | Qui              | Sem.   | ●   | Statut |
| --- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------ | ----- | ---------------- | ------ | --- | ------ |
| T24 | Journal des difficultés                      | Tenu au fil de l'eau dans [ce fichier](#-journal-des-difficultés) : difficulté méthodologique rencontrée et décision prise. **Fin** : ≥ 3 entrées au 13/12. p.8                              | —             | 🟠 Should    | 0,5–1 | Xavier + tous    | S1–S4  |     | 🔄     |
| T25 | README et index                              | Sommaire des livrables avec liens et statuts, correction des liens morts. **Fin** : tous les liens fonctionnent. p.8                                                                         | T21, T22, T23 | 🔴 Must      | 0,5–1 | Xavier + Antonin | S2, S4 | ●   | 🔄     |
| T26 | Relecture croisée finale                     | Orthographe, mêmes chiffres partout, liens. **Fin** : liste de contrôle cochée, PR de corrections fusionnée. p.8                                                                             | T25           | 🔴 Must      | 1,5–3 | Antonin + tous   | S4     | ●   | ⬜     |
| T27 | Exports PDF                                  | Personas (une par page) + autres documents si besoin. **Fin** : PDF dans le dépôt. p.5                                                                                                       | T14           | 🟠 Should    | 0,5–1 | TK               | S4     |     | ❌     |
| T28 | Slides de soutenance V1                      | Faisabilité, choix de ressources et de budget, risques marché, adaptations du planning, difficultés ; répartition de la parole. **Fin** : deck V1 avant le 13/12, une partie par membre. p.8 | T17, T18, T20 | 🟠 Should    | 2–3,5 | Xavier + tous    | S4     |     | ❌     |
| —   | Répétition, Gantt V3, réalisation des études | Hors des 4 semaines ou hors sujet                                                                                                                                                            | —             | **⚪ Won't** | —     | —                | —      |     | —      |

---

## 🧮 Totaux et marge

| Phase                    | Optimiste (h) | Réaliste (h) |
| ------------------------ | ------------- | ------------ |
| Organisation et pilotage | 5,5           | 10           |
| Phase 1 : Cadrage        | 8             | 13,5         |
| Phase 2 : PMP            | 19,5          | 33,5         |
| Rendu                    | 5             | 9,5          |

| Périmètre                 | Optimiste (h) | Réaliste (h) | Réaliste + 20 % (h) |
| ------------------------- | ------------- | ------------ | ------------------- |
| 🔴 Must uniquement        | 34            | 59           | **≈ 71**            |
| 🟠 Should                 | 4             | 7,5          | ≈ 9                 |
| **Total (Must + Should)** | **38**        | **66,5**     | **≈ 80**            |

---

## 📆 Planning semaine par semaine

Les dates indiquées sont des **échéances de fusion sur `main`**.

### S1 : 16/11 → 22/11 · Cadrage

| Personne | Tâches                                                                                                                                                                                                                                               |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Antonin  | T01 et T02 (mar 17/11) · T05 en réunion (mar 17/11) · T07 : rédaction, intégration et version finale (dim 22/11)                                                                                                                                     |
| TK       | T05 : préparation et rédaction de la page d'hypothèses (mar 17/11) · T06 (mer 18/11)                                                                                                                                                                 |
| Xavier   | T05 en réunion (mar 17/11) · T04 : préparation du suivi 1 (veille du suivi) · T07 : sections « Périmètre / hors périmètre » et « Parties prenantes » (ven 20/11) · T14 : gabarit commun des fiches personas (dim 22/11) · T24 : ouverture du journal |

### S2 : 23/11 → 29/11 · Fin du cadrage et Gantt V1

| Personne | Tâches                                                                                                                                                                                                         |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Antonin  | T09 (jeu 26/11) · T10 : phases cadrage et conception (dim 29/11)                                                                                                                                               |
| TK       | T08 (mar 24/11) · T10 : phases industrialisation et commercialisation (dim 29/11)                                                                                                                              |
| Xavier   | T25 : squelette du README, structure et tableau des livrables (jeu 26/11) · T10 : relecture de la V1 et liste des hypothèses (dim 29/11) · T22 : premier jet à partir du document de cadrage (dim 29/11) · T24 |

### S3 : 30/11 → 06/12 · Ressources, budget, risques

| Personne | Tâches                                                                                                                                                                                                                           |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Antonin  | T13 (lun 30/11) · T18 : les 3 risques marché (mer 02/12) · T16 et T17 avec TK · T22 : relecture (dim 06/12)                                                                                                                      |
| TK       | T15 (mar 01/12) · T16 (jeu 03/12) · T19 (ven 04/12) · T17 (dim 06/12)                                                                                                                                                            |
| Xavier   | T11 : V1 du journal (lun 30/11) · T18 : autres risques et consolidation du registre (mer 02/12) · T04 : préparation du suivi 2 (date à confirmer) · T14 : toutes les fiches (sam 05/12) · T22 : version finale (dim 06/12) · T24 |

### S4 : 07/12 → 13/12 · Consolidation et rendu

| Personne | Tâches                                                                                                                                                                                          |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Antonin  | T20 (mar 08/12) · T21 (mer 09/12) · T25 : relecture (jeu 10/12) · T26 : cohérence des chiffres et des liens (ven 11/12) · contenu de T28                                                        |
| TK       | T23 (lun 07/12) · T12 (mar 08/12) · T20 (mar 08/12) · T26 : cohérence des chiffres et des liens (ven 11/12) · T27 (ven 11/12) · contenu de T28                                                  |
| Xavier   | T20 et T11 : V2 du journal des révisions (mer 09/12) · T25 : version finale du README (jeu 10/12) · T26 : orthographe et mise en forme (ven 11/12) · T28 : assemblage du deck (ven 11/12) · T24 |
| Tous     | **Sam 12/12 → dim 13/12 : marge, aucune tâche prévue**                                                                                                                                          |

---

## 📅 Suivi hebdomadaire

### S1 : 16/11 → 22/11 · Cadrage

| Statut | Tâche   | Description                                            | Priorité  | Responsable            |
| ------ | ------- | ------------------------------------------------------ | --------- | ---------------------- |
| ✅     | **T01** | Mise en place du dépôt et du suivi                     | 🔴 Must   | 🐸 Antonin             |
| ✅     | **T02** | Planning de l'équipe                                   | 🔴 Must   | 🐸 Antonin             |
| ✅     | **T03** | Pilotage hebdo                                         | 🔴 Must   | 👥 Tous                |
| ❌     | **T04** | Préparation des suivis pédago (préparation du suivi 1) | 🟠 Should | 🐙 Xavier              |
| 🔄     | **T05** | Hypothèses sur l'entreprise et le produit              | 🔴 Must   | 👥 Tous                |
| 🔄     | **T06** | Veille marché et concurrence                           | 🔴 Must   | 🐬 TK                  |
| ✅     | **T07** | Document de cadrage                                    | 🔴 Must   | 🐸 Antonin + 🐙 Xavier |
| 🔄     | **T14** | Fiches personas (gabarit commun des fiches)            | 🔴 Must   | 🐙 Xavier              |
| 🔄     | **T24** | Journal des difficultés                                | 🟠 Should | 👥 Tous                |

### S2 : 23/11 → 29/11 · Fin du cadrage et Gantt V1

| Statut | Tâche   | Description                             | Priorité  | Responsable            |
| ------ | ------- | --------------------------------------- | --------- | ---------------------- |
| ✅     | **T03** | Pilotage hebdo                          | 🔴 Must   | 👥 Tous                |
| 🔄     | **T08** | Plan de recherche                       | 🔴 Must   | 🐬 TK                  |
| ✅     | **T09** | Feuille de route idéation et conception | 🔴 Must   | 🐸 Antonin             |
| ✅     | **T10** | Gantt V1                                | 🔴 Must   | 👥 Tous                |
| 🔄     | **T22** | Communication interne (premier jet)     | 🔴 Must   | 🐙 Xavier + 🐸 Antonin |
| 🔄     | **T24** | Journal des difficultés                 | 🟠 Should | 👥 Tous                |
| 🔄     | **T25** | README et index (squelette)             | 🔴 Must   | 🐙 Xavier + 🐸 Antonin |

### S3 : 30/11 → 06/12 · Ressources, budget, risques

| Statut | Tâche   | Description                                            | Priorité  | Responsable            |
| ------ | ------- | ------------------------------------------------------ | --------- | ---------------------- |
| ⬜     | **T03** | Pilotage hebdo                                         | 🔴 Must   | 👥 Tous                |
| ⬜     | **T04** | Préparation des suivis pédago (préparation du suivi 2) | 🟠 Should | 🐙 Xavier              |
| 🔄     | **T11** | Journal des révisions du Gantt (V1 du journal)         | 🔴 Must   | 🐙 Xavier              |
| 🔄     | **T13** | Liste des rôles du projet                              | 🔴 Must   | 🐸 Antonin             |
| 🔄     | **T14** | Fiches personas (toutes les fiches)                    | 🔴 Must   | 🐙 Xavier              |
| 🔄     | **T15** | Liste des ressources matérielles                       | 🔴 Must   | 🐬 TK                  |
| 🔄     | **T16** | Recherche de fourchettes de prix                       | 🔴 Must   | 🐬 TK + 🐸 Antonin     |
| 🔄     | **T17** | Proposition de budget (Excel)                          | 🔴 Must   | 🐬 TK + 🐸 Antonin     |
| 🔄     | **T18** | Registre des risques                                   | 🔴 Must   | 🐙 Xavier + 🐸 Antonin |
| 🔄     | **T19** | Imprévus simulés                                       | 🟠 Should | 🐬 TK                  |
| 🔄     | **T22** | Communication interne (version finale)                 | 🔴 Must   | 🐙 Xavier + 🐸 Antonin |
| 🔄     | **T24** | Journal des difficultés                                | 🟠 Should | 👥 Tous                |

### S4 : 07/12 → 13/12 · Consolidation et rendu

| Statut | Tâche   | Description                                    | Priorité  | Responsable            |
| ------ | ------- | ---------------------------------------------- | --------- | ---------------------- |
| ⬜     | **T03** | Pilotage hebdo                                 | 🔴 Must   | 👥 Tous                |
| 🔄     | **T11** | Journal des révisions du Gantt (V2 du journal) | 🔴 Must   | 🐙 Xavier              |
| 🔄     | **T12** | Stratégie de production et de livraison        | 🔴 Must   | 🐬 TK                  |
| 🔄     | **T20** | Gantt V2 et mise en cohérence                  | 🔴 Must   | 👥 Tous                |
| 🔄     | **T21** | Document maître du PMP                         | 🔴 Must   | 🐸 Antonin             |
| 🔄     | **T23** | Communication exécutive                        | 🔴 Must   | 🐬 TK                  |
| 🔄     | **T24** | Journal des difficultés                        | 🟠 Should | 👥 Tous                |
| 🔄     | **T25** | README et index (version finale)               | 🔴 Must   | 🐙 Xavier + 🐸 Antonin |
| ⬜     | **T26** | Relecture croisée finale                       | 🔴 Must   | 👥 Tous                |
| ⬜     | **T27** | Exports PDF                                    | 🟠 Should | 🐬 TK                  |
| ❌     | **T28** | Slides de soutenance V1                        | 🟠 Should | 👥 Tous                |

---

## 🏁 Jalons

| Jalon | Date             | Critère                                                             |
| ----- | ---------------- | ------------------------------------------------------------------- |
| J1    | mar 17/11        | Hypothèses sur l'entreprise et le produit validées (T05)            |
| J2    | S1, à confirmer  | Suivi pédago 1 : hypothèses, planning et cadrage en cours présentés |
| J3    | dim 22/11        | Document de cadrage fusionné (T07)                                  |
| J4    | dim 29/11        | Phase 1 complète et Gantt V1 fusionné (T08 → T10)                   |
| J5    | S3, à confirmer  | Suivi pédago 2                                                      |
| J6    | dim 06/12        | Personas, ressources, budget et risques fusionnés (T13 → T19)       |
| J7    | mer 09/12        | Gantt V2 et PMP fusionnés (T20, T21)                                |
| J8    | ven 11/12        | Relecture finale terminée, dépôt gelé (T25, T26)                    |
| 🎯    | **dim 13/12**    | **Rendu GitHub**                                                    |
| —     | semaine du 14/12 | Soutenance orale (date à confirmer)                                 |

---

## 🧗 Journal des difficultés

> T24 · une ligne par difficulté méthodologique rencontrée, avec la décision prise. Sert de matière pour la
> partie « écueils » de la revue de groupe.

| Date        | Difficulté                                                                                                       | Décision                                                                                              |
| ----------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 25/11       | La valeur de la fiabilité (H2) n'est pas démontrée : les attaques évoquées en réunion visaient des installations professionnelles | Le cadrage ne tranche pas entre « confort » et « fiabilité » ; c'est le rôle de l'étude 1 du plan de recherche |
| 10 et 11/12 | Deux versions concurrentes de la liste des rôles (branches `docs/T13-roles` et `docs/T13-liste-des-roles`)       | Conservation de la version la plus complète (branche T14) pour garder des personas cohérentes         |
| 11/12       | Plan de recherche, ressources, budget, risques et communications non rédigés à quelques jours du rendu           | Documents plus courts, 12 livrables conservés ; slides, exports PDF et suivis pédagogiques abandonnés |
| 11/12       | Peu de prix publics fiables pour chiffrer le budget                                                              | Coût du travail sourcé (Eurostat) ; autres lignes marquées « hypothèse d'équipe » avec leur calcul     |
