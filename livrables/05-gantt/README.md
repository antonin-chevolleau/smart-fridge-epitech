# 📅 Diagramme de Gantt

> **Statut** : 📝 **V2 (T20)** du 11/12/2026, proposition rédigée par Antonin, **à relire par TK et Xavier**. La V1
> (29/11/2026) est conservée dans l'historique des commits et dans `gantt-v1.pdf` et `gantt-v1.png`. Les phases 4
> et 5 sont une proposition rédigée par Antonin, à relire par TK.

Le Gantt planifie le projet du cadrage jusqu'au lancement commercial : phases, tâches, dépendances, jalons de
décision et activités parallèles. Il reprend les jalons du [cadrage](../01-cadrage.md) et les étapes de la
[feuille de route](../03-feuille-de-route.md).

![Gantt V2](gantt-v2.png)

## 📖 Sommaire

- [Fichiers](#-fichiers)
- [Lire le Gantt](#-lire-le-gantt)
- [Vue d'ensemble](#️-vue-densemble)
- [Hypothèses](#-hypothèses)
- [Phase pilote](#-phase-pilote)
- [V2 : changements et causes](#-v2--changements-et-causes)
- [Journal des révisions](#-journal-des-révisions)
- [Sources](#-sources)

---

## 📁 Fichiers

| Fichier                                      | Contenu                                                                                        |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| [`gantt.xlsx`](gantt.xlsx)                   | Le Gantt **V2**, à partir du modèle Vertex42 du bootstrap. Un seul fichier, versionné par les commits |
| [`gantt-v2.pdf`](gantt-v2.pdf) · [`gantt-v2.png`](gantt-v2.png) | Exports de la V2, dessinés à partir des dates du tableur. Lignes ajoutées en orange |
| [`gantt-v1.pdf`](gantt-v1.pdf) · [`gantt-v1.png`](gantt-v1.png) | Exports de la V1, conservés                                                 |
| [Journal](#-journal-des-révisions)           | Journal des révisions, dans ce fichier                                                         |

## 🔎 Lire le Gantt

- **1 colonne = 1 mois.** La ligne du haut donne l'année ('27), puis la lettre du mois, puis le numéro de mois
  depuis M0 (M0 = janvier 2027, premier mois après G0).
- **Couleurs** : bleu = tâche · bleu clair = phase · rouge = jalon (◆) · gris = partie réalisée · trait rouge
  = mois en cours.
- **Liens** : la colonne PRÉDÉC. donne le numéro WBS du prédécesseur. Le début de chaque tâche est une formule
  (fin du prédécesseur + 1 jour) : modifier une durée décale automatiquement toute la suite.
- **Cellules à modifier** : C3 (début de M0), C4 (début du projet), G (durée en mois), H (% réalisé). La barre
  de défilement « Mois affiché » fait glisser la fenêtre des mois.
- **Cadrage** : dates réelles de notre mission, reprises de [`planning.md`](../../planning.md).

## 🗺️ Vue d'ensemble

| Phase                                       | Période            | Mois      | Jalon de fin                                     | Rédaction       |
| ------------------------------------------- | ------------------ | --------- | ------------------------------------------------ | --------------- |
| 1 · Cadrage (notre mission)                 | 16/11 → 13/12/2026 | avant M0  | **G0** · remise du dossier au board (13/12/2026) | Antonin         |
| 2 · Idéation et conception                  | 01/2027 → 10/2027  | M0 → M9   | **PC1** (M4) puis **G1** · go/no-go produit (M9) | Antonin         |
| 3 · Prototypage et évaluation de conformité | 10/2027 → 07/2028  | M9 → M18  | **G2** · conformité démontrée (M18)              | Antonin         |
| 4 · Industrialisation                       | 07/2028 → 04/2029  | M18 → M27 | Présérie validée (M27)                           | proposition, TK |
| 5 · Lancement et commercialisation          | 01/2029 → 07/2029  | M24 → M30 | **G3** · fin du pilote (M29), lancement (M30)    | proposition, TK |
| 6 · Pilotage et communication               | 01/2027 → 07/2029  | M0 → M30  | Un dossier de décision avant chaque jalon        | Antonin         |

Activités menées **en parallèle** : les 4 études de la découverte ; le prototype, l'application et la sécurité
; l'outillage et les contrats fournisseurs ; la préparation marketing, dès M24, pendant l'industrialisation.

## 📐 Hypothèses

> Proposition rédigée par Antonin, **à relire par Xavier**.

| Thème           | Hypothèse                                                                                                                                                                      | Appui                |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| Calendrier      | Le cadrage correspond à notre mission (16/11 → 13/12/2026) ; M0 = 04/01/2027, après G0 et les fêtes                                                                            | _hypothèse d'équipe_ |
| Durées          | Phases de 9 + 9 + 9 + 3 mois, comme dans le cadrage ; durée de chaque tâche estimée par l'équipe ; 1 mois = 30,44 jours                                                        | _hypothèse d'équipe_ |
| Jalons          | Une décision à la fin de chaque phase, prise sur un dossier : points de contrôle de PM², gates de Stage-Gate                                                                   | [1], [3]             |
| Enchaînement    | Liens fin → début ; une tâche ne démarre qu'à la fin de son prédécesseur, sauf les activités parallèles signalées                                                              | _hypothèse d'équipe_ |
| Conformité      | Sécurité et protection des données traitées **pendant** le prototypage, pas après : obligation de protection dès la conception, CRA applicable au lancement                    | [9], [13]            |
| Essais          | Essais de conformité RED, écoconception et étiquette énergie sur le prototype, avant G2                                                                                        | [12], [15]           |
| Jalons externes | CRA applicable le 11/12/2027 : jalon dans le Gantt. Data Act : déjà applicable aux produits mis sur le marché depuis le 12/09/2026, donc contrainte de conception et pas jalon | [13], [14]           |
| Staffing        | Le Gantt indique des **rôles** responsables, pas des personnes ni des charges. Les effectifs viendront de T13 à T15                                                            | _hypothèse d'équipe_ |
| % réalisé       | Au 29/11/2026, d'après `planning.md` : terminé = 100 %, en cours = 50 %, à faire = 0 %                                                                                         | _hypothèse d'équipe_ |
| Marges          | **V1** : aucune marge explicite, les retours en arrière de la feuille de route (E2, E4) décaleraient G1. **V2** : marge de **1 mois** par jalon G1, G2 et G3, soit **3 mois au total (10 % de 30 mois)**, hors calendrier : l'horizon engagé reste 30 mois, le plafond est 33 mois | _hypothèse d'équipe_ |

## 🧪 Phase pilote

Le cadrage confie au Gantt la durée et les critères de la phase pilote (jalon G3).

- **Durée** : 2 mois, après la validation de la présérie _(hypothèse d'équipe)_.
- **Critères de passage au lancement général** (**proposition à valider**, issue de la réunion du 25/11) :
  - aucune perte de froid due à une panne réseau ou applicative pendant le pilote ;
  - aucun incident de sécurité ou de données personnelles non résolu ;
  - satisfaction des testeurs au-dessus d'un seuil à fixer avec le marketing ;
  - défauts bloquants corrigés avant le lancement.

## 🔁 V2 : changements et causes

La V2 met le Gantt en cohérence avec les documents produits depuis la V1, comme le demande le sujet. **13
changements**, tous faits dans `gantt.xlsx` ; chacun est relié à sa cause. Les lignes ajoutées forment la phase
**7** du tableur (lignes 7.1 à 7.15, en orange sur l'export).

| #   | Ligne(s)               | Changement                                                                                      | Cause                                          |
| --- | ---------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| 1   | 6.3                    | Le dossier de PC1 va **au comité de pilotage**, pas au board                                    | Rôles ([personas](../06-personas.md))          |
| 2   | 2.2, 2.4, 2.5, 2.6, 3.3, 3.5, 4.1, 4.3, 5.2 | Seconds rôles ajoutés : UX, DPO, R&D, Études                                    | Rôles                                          |
| 3   | 2.6, 6.4               | « VAN » retirée de 2.6 (test du concept), ajoutée à 6.4 (dossier de décision de G1)             | Rôles                                          |
| 4   | 3.4, **7.1**           | 3.4 recentré sur les exigences du CRA ; 7.1 : gestion des vulnérabilités, jusqu'à M30 et au-delà du lancement | Rôles, CRA [13]                  |
| 5   | 3.6, **7.3**           | 3.6 devient « AIPD finale » ; 7.3 : contrat avec l'hébergeur (RGPD art. 28), rôles Achats et DPO | Rôles, RGPD [9][10]                           |
| 6   | **7.2**                | Montée en cadence et stock partiel (un tiers à la moitié) avant G3                              | Rôles, imprévu R5 du [registre des risques](../09-risques.md) |
| 7   | **7.4**                | Contrat avec le prestataire de recrutement des participants, pendant E1                         | [Ressources](../07-ressources.md), ligne 1     |
| 8   | **7.5**                | Réservation du laboratoire d'essais **4 mois avant** 3.7 (réservation de 3 à 6 mois à l'avance)  | Ressources, ligne 7                            |
| 9   | **7.6**                | Banc d'essai du mode de secours (2 mois, pendant E5)                                            | Ressources, ligne 6                            |
| 10  | **7.7**                | Commande des composants électroniques, 4 mois (délai de 3 à 6 mois), après 3.1                  | Ressources, ligne 5, risque R5                 |
| 11  | **7.8 à 7.11**         | Un jalon de **financement de tranche** par décision : G0 (195 à 425 k€), G1, G2, G3             | [Budget](../08-budget.md)                      |
| 12  | **7.12**               | Revue du registre des risques à chaque jalon                                                    | [Risques](../09-risques.md)                    |
| 13  | **7.13 à 7.15**        | **Marge explicite** : glissement toléré de 1 mois par jalon G1, G2 et G3 (3 mois au total), non incluse dans les dates | Évaluation du dossier : aucune marge en V1 |

**Sans changement** : l'outillage (4 à 6 mois de délai, ressource 9) est déjà couvert par 4.1, qui dure 6 mois, et
l'adaptation de la ligne (ressource 10) par la même tâche. Les notes au board (6.3 à 6.6) et le mail de lancement
(6.2) existaient déjà : ils couvrent la préparation des communications.

Les délais sont des hypothèses d'équipe, à confirmer en E1. Les nouvelles lignes démarrent en parallèle de tâches
existantes et ne décalent donc aucun jalon ; si un délai se révélait plus long que prévu, G2 glisserait d'autant,
dans la limite de la marge de 1 mois (changement 13). Au-delà, la décision de décaler revient au comité de pilotage.

## 📓 Journal des révisions

| Version | Date       | Changements                                                              | Raison                                                                                   | Lien                              |
| ------- | ---------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | --------------------------------- |
| V1      | 29/11/2026 | Première version : phases, durées, jalons, hypothèses                    | Durées tirées du cadrage (T07), phases et jalons de la feuille de route (T09)            | [gantt-v1.pdf](gantt-v1.pdf)      |
| V2      | 11/12/2026 | 13 changements : rôles, délais des ressources, jalons de financement, risques, marge (phase 7 du tableur) | Personas (T13, T14), liste des ressources (T15), budget (T17), risques (T18) | [gantt-v2.pdf](gantt-v2.pdf), [détail](#-v2--changements-et-causes) |

## 📚 Sources

Numéros du [registre des sources](../../sources/README.md), qui donne les références complètes et les liens :

- [1] Commission européenne, _Méthodologie de Gestion de Projet PM², Guide 3.1_, 2025 (section 3.2.6)
- [3] R. G. Cooper, Stage-Gate International, _The Stage-Gate Model: An Overview_
- [9] Union européenne, _Règlement (UE) 2016/679 (RGPD)_, art. 25 et 28
- [10] CNIL, _Analyse d'impact relative à la protection des données (AIPD)_
- [12] Commission européenne, _Radio Equipment Directive (RED)_
- [13] Commission européenne, _Cyber Resilience Act_
- [14] Commission européenne ; CCPC, _Data Act_
- [15] Commission européenne, _Règlements (UE) 2019/2019 et 2019/2016_

Modèle : _Gantt Chart Template_ © 2006-2018 Vertex42.com, fourni par le bootstrap Epitech
([`sujet/example-gantt.xlsx`](../../sujet/example-gantt.xlsx)).
