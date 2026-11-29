# 📅 Diagramme de Gantt

> **Statut** : 📝 V1 (T10), version du 29/11/2026. Les phases 4 et 5 (industrialisation, commercialisation)
> sont une **proposition rédigée par Antonin, à relire par TK**. La liste des hypothèses est une **proposition
> à relire par Xavier**. La V2 (T20) intégrera les rôles, les ressources, le budget et les risques.

Le Gantt planifie le projet du cadrage jusqu'au lancement commercial : phases, tâches, dépendances, jalons de
décision et activités parallèles. Il reprend les jalons du [cadrage](../01-cadrage.md) et les étapes de la
[feuille de route](../03-feuille-de-route.md).

![Gantt V1](gantt-v1.png)

## 📖 Sommaire

- [Fichiers](#-fichiers)
- [Lire le Gantt](#-lire-le-gantt)
- [Vue d'ensemble](#️-vue-densemble)
- [Hypothèses](#-hypothèses)
- [Phase pilote](#-phase-pilote)
- [À intégrer en V2](#-à-intégrer-en-v2)
- [Sources](#-sources)

---

## 📁 Fichiers

| Fichier                        | Contenu                                                                                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------- |
| [`gantt.xlsx`](gantt.xlsx)     | Le Gantt, à partir du modèle Vertex42 du bootstrap. Un seul fichier, versionné par les commits |
| [`gantt-v1.pdf`](gantt-v1.pdf) | Export de la V1, une page A4 paysage                                                           |
| [`gantt-v1.png`](gantt-v1.png) | Export image de la V1                                                                          |
| `journal.md`                   | Journal des révisions : à venir (T11)                                                          |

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
| Marges          | Aucune marge explicite en V1 : les retours en arrière de la feuille de route (E2, E4) décaleraient G1                                                                          | _hypothèse d'équipe_ |

## 🧪 Phase pilote

Le cadrage confie au Gantt la durée et les critères de la phase pilote (jalon G3).

- **Durée** : 2 mois, après la validation de la présérie _(hypothèse d'équipe)_.
- **Critères de passage au lancement général** (**proposition à valider**, issue de la réunion du 25/11) :
  - aucune perte de froid due à une panne réseau ou applicative pendant le pilote ;
  - aucun incident de sécurité ou de données personnelles non résolu ;
  - satisfaction des testeurs au-dessus d'un seuil à fixer avec le marketing ;
  - défauts bloquants corrigés avant le lancement.

## 🔁 À intégrer en V2

La V2 (T20) mettra le Gantt en cohérence avec :

- les tâches manquantes révélées par les rôles (T13) ;
- les délais des ressources (T15) ;
- les échéances budgétaires (T17) ;
- les risques (T18) et les imprévus simulés (T19) ;
- la préparation des communications (T22, T23).

Chaque changement sera consigné dans le journal des révisions (T11).

## 📚 Sources

Numéros du [registre des sources](../../sources/README.md), qui donne les références complètes et les liens :

- [1] Commission européenne, _Méthodologie de Gestion de Projet PM², Guide 3.1_, 2025 (section 3.2.6)
- [3] R. G. Cooper, Stage-Gate International, _The Stage-Gate Model: An Overview_
- [9] Union européenne, _Règlement (UE) 2016/679 (RGPD)_, art. 25 et 28
- [12] Commission européenne, _Radio Equipment Directive (RED)_
- [13] Commission européenne, _Cyber Resilience Act_
- [14] Commission européenne ; CCPC, _Data Act_
- [15] Commission européenne, _Règlements (UE) 2019/2019 et 2019/2016_

Modèle : _Gantt Chart Template_ © 2006-2018 Vertex42.com, fourni par le bootstrap Epitech
([`sujet/example-gantt.xlsx`](../../sujet/example-gantt.xlsx)).
