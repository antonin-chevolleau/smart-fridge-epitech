# 💰 Proposition de budget

> **Statut** : 📝 version de travail (T16, T17), proposition rédigée par Antonin, **à relire par TK**. C'est un
> **ordre de grandeur** pour la décision, pas de la comptabilité. Seul le coût du travail est sourcé ; les
> autres
> lignes sont des hypothèses d'équipe, à remplacer par des devis en E1.

Budget du projet, du lancement des études (M0) jusqu'au lancement commercial (M30), en milliers d'euros (k€).
Il suit les phases du [Gantt](05-gantt/README.md) et les ressources de la [liste](07-ressources.md). Les
renvois
`[n]` pointent vers le [registre des sources](../sources/README.md).

## 🧮 Coût du travail

Le coût d'un métier se déduit de deux sources : le **coût horaire moyen du travail** en France, charges
comprises
[27], et le **salaire horaire brut par catégorie de métier** [29]. Un ingénieur ou un juriste coûte plus que
la
moyenne ; un chef de projet encore davantage.

| Étape                                             | Valeur                                                   | Source                |
| ------------------------------------------------- | -------------------------------------------------------- | --------------------- |
| Coût horaire moyen, France 2024                   | **43,4 €** (ensemble) · **45,7 €** (industrie manufacturière) | Eurostat [27]    |
| Salaire horaire brut moyen, France 2022, toutes catégories | 20,13 €                                         | Eurostat [29]         |
| Cadres dirigeants (chef de projet)                | 37,56 €                                                  | Eurostat [29]         |
| Professions intellectuelles (ingénieurs, juristes, marketing, UX) | 26,97 €                                  | Eurostat [29]         |
| Salaire moyen d'une équipe de 7 rôles (1 chef de projet + 6 professions intellectuelles) | (37,56 + 6 × 26,97) / 7 = **28,48 €** | calcul, rôles : [personas](06-personas.md) |
| Indice par rapport à la moyenne                   | 28,48 / 20,13 = **1,415**                                | calcul                |
| **Coût horaire de l'équipe projet**               | 43,4 × 1,415 ≈ **61,4 €** · 45,7 × 1,415 ≈ **64,7 €**    | calcul                |
| Heures par personne et par an                     | 1 600 h, soit ≈ 133 h par mois                           | _hypothèse d'équipe_  |
| **Coût d'une personne à temps plein par mois**    | 61,4 × 133 ≈ **8 200 €** · 64,7 × 133 ≈ **8 600 €**      | calcul                |

Hypothèses de méthode : les charges sont proportionnelles aux salaires, les 7 rôles pèsent autant, et l'écart
entre
2022 (salaires) et 2024 (coût du travail) est ignoré _(hypothèses d'équipe)_.

### Équipe projet par phase

| Phase                        | Durée  | Équivalents temps plein (bas – haut) | Mois-personnes (bas – haut) | Coût (bas – haut)       |
| ---------------------------- | ------ | ------------------------------------ | --------------------------- | ----------------------- |
| P2 · Idéation et conception  | 9 mois | 2 – 4                                | 18 – 36                     | 148 – 310 k€            |
| P3 · Prototypage             | 9 mois | 5 – 7                                | 45 – 63                     | 369 – 542 k€            |
| P4 · Industrialisation       | 9 mois | 5 – 7                                | 45 – 63                     | 369 – 542 k€            |
| P5 · Lancement et pilote     | 6 mois | 3 – 5                                | 18 – 30                     | 148 – 258 k€            |
| **Total**                    | 33 mois | —                                   | **126 – 192**               | **≈ 1 033 – 1 651 k€**  |

Les équivalents temps plein sont une hypothèse : 7 rôles décrits dans les [personas](06-personas.md), qui ne
sont
pas tous à plein temps ni à toutes les phases. Les durées des phases viennent du cadrage. P5 dure 6 mois : 3
mois de
préparation (marketing, pilote) en parallèle de la fin de P4, puis les 3 mois de lancement du cadrage. Ce
chevauchement explique 33 mois pour 30 mois de calendrier. Coût bas = effectif bas × 8 200 € ; coût haut =
effectif haut × 8 600 €.

## 📋 Budget par catégorie

**Type** : **P** = dépense ponctuelle · **R** = dépense récurrente (mensuelle ou par appareil).

| #   | Catégorie                       | Type | Bas (k€) | Haut (k€) | Justification (calcul)                                                         | Phase | Source           |
| --- | ------------------------------- | ---- | -------- | --------- | ------------------------------------------------------------------------------ | ----- | ---------------- |
| B1  | Équipe projet                   | R    | 1 033    | 1 651     | Tableau ci-dessus                                                              | P2 à P5 | [27], [29]     |
| B2  | Études de recherche             | P    | 10       | 30        | 400 répondants × 15 à 30 € ≈ 6 à 12 k€ ; 24 participants (entretiens, tests) × 50 à 100 € ≈ 1 à 3 k€ ; prestataire de recrutement et outil d'enquête | P2 | _hypothèse d'équipe_ |
| B3  | Prototypes                      | P    | 60       | 240       | 3 à 6 prototypes × 20 000 à 40 000 €                                           | P3    | _hypothèse d'équipe_ |
| B4  | Développement logiciel (application et cloud) par prestataire | P | 150 | 400   | Hybride retenu au cadrage : logiciel en interne ou par un prestataire          | P3    | _hypothèse d'équipe_ |
| B5  | Essais de conformité            | P    | 50       | 150       | Campagne en laboratoire (RED, écoconception, étiquette énergie) + dossier CRA  | P3    | _hypothèse d'équipe_ |
| B6  | Outillage et industrialisation  | P    | 300      | 800       | Cartes électroniques, pièces, adaptation de la ligne d'assemblage              | P4    | _hypothèse d'équipe_ |
| B7  | Présérie et pilote              | P    | 100      | 180       | 200 appareils × 500 à 900 € de coût de revient                                 | P4, P5 | _hypothèse d'équipe_ |
| B8  | Marketing de lancement          | P    | 200      | 500       | Campagne, argumentaire distributeurs, supports                                 | P5    | _hypothèse d'équipe_ |
| B9  | Formation et ateliers           | P    | 10       | 30        | 5 personnes en formation + 2 ateliers utilisateurs                             | P2, P3 | _hypothèse d'équipe_ |
| B10 | Cloud et connectivité           | R    | 30       | 90        | 1 000 à 3 000 € par mois × 30 mois ; la connexion d'un appareil coûte 0,042 $ par an chez un grand fournisseur, en région États-Unis Est [28] ; le reste est de l'infrastructure fixe | P2 à P5 | [28], _hypothèse d'équipe_ |
| B11 | Licences et outils              | R    | 30       | 60        | 1 000 à 2 000 € par mois × 30 mois (conception, tests, suivi de projet)        | P2 à P5 | _hypothèse d'équipe_ |
|     | **Sous-total**                  |      | **1 973** | **4 131** |                                                                              |       |                  |
| B12 | Réserve pour imprévus           | P    | 197      | 413       | 10 % du sous-total                                                             | P2 à P5 | _hypothèse d'équipe_ |
|     | **Total**                       |      | **≈ 2 170** | **≈ 4 544** | **≈ 2,2 à 4,5 M€ sur 30 mois**                                              |       |                  |

Répartition : **ponctuel** (B2 à B9 et B12) et **récurrent** (B1, B10, B11). Le coût récurrent de
l'exploitation
après le lancement (cloud par appareil, support) n'est pas chiffré : il dépend du volume de ventes, inconnu à
ce
stade. Les lignes B2 à B11 (hors coût du travail) sont des **ordres de grandeur d'équipe** : aucune source
ouverte et
fiable n'a été trouvée, elles seront remplacées par des devis en E1.

## 🏁 Financement par jalon de décision

Le board ne libère pas tout le budget d'un coup : chaque jalon ouvre une tranche, ce qui limite la perte en
cas
d'arrêt.

| Jalon | Ce qu'il débloque                           | Montant demandé (bas – haut)          |
| ----- | ------------------------------------------- | ------------------------------------- |
| **G0** | P2 : équipe, études, formation, outils     | **≈ 195 – 425 k€** (calcul ci-dessous) |
| G1    | P3 : prototypes, essais, développement      | Tranche suivante                      |
| G2    | P4 : outillage, présérie                    | Tranche suivante                      |
| G3    | P5 : lancement général, marketing           | Tranche suivante                      |

Calcul de G0 : équipe P2 (148 – 310) + études (10 – 30) + cloud et licences pour 9 mois (≈ 18 – 45) = 176 –
385,
plus 10 % de réserve ≈ 194 – 424, soit **≈ 195 – 425 k€** _(hypothèse d'équipe sur la répartition des coûts
récurrents entre phases)_.

## 📈 Retour sur investissement : point mort

Le board demande quel volume rembourse l'investissement. Le **point mort** donne le nombre d'appareils à
vendre pour
récupérer le budget, selon la **marge supplémentaire** que dégage un appareil connecté par rapport à un
réfrigérateur classique. Cette marge est inconnue : l'étude de marché (étude 2) et le calcul du coût de
revient
doivent la fixer avant G1. Nous testons deux valeurs _(hypothèses d'équipe)_.

| Budget total \ marge supplémentaire par appareil | 100 €             | 200 €            |
| ------------------------------------------------ | ----------------- | ---------------- |
| **2,2 M€** (bas)                                 | ≈ 21 700 appareils | ≈ 10 900 appareils |
| **4,5 M€** (haut)                                | ≈ 45 400 appareils | ≈ 22 700 appareils |

Calcul : budget / marge (exemple : 2 170 000 € / 200 € ≈ 10 850). Le point mort est **non actualisé** : il ne
remplace pas la valeur actuelle nette (VAN) de G1. Il ne tient compte ni de l'exploitation après lancement, ni
des
ventes prises à la gamme classique. Ordre de grandeur à retenir : **de 11 000 à 45 000 appareils**.
Nous n'avons pas de source ouverte sur les volumes de ventes de réfrigérateurs : la comparaison du point mort
avec
le marché est donc à faire en étude 2.

## 🎲 Lien avec les risques

L'imprévu simulé de R5 (composant indisponible 3 mois en P4) immobilise l'équipe : 5 à 7 personnes × 3 mois ×
8 200 à 8 600 € ≈ **120 à 180 k€**. La réserve de B12 le couvre. Voir le [registre des
risques](09-risques.md).

## 📐 Hypothèses à valider

| Hypothèse                                                                  | Pourquoi                                                              |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 1 600 heures par personne et par an                                        | Ordre de grandeur d'un temps plein                                    |
| Charges proportionnelles aux salaires, 7 rôles de poids égal, 2022 ≈ 2024  | Simplification pour passer du salaire au coût du travail par métier   |
| Chef de projet = cadre dirigeant, 6 autres rôles = professions intellectuelles | Classification Eurostat (ISCO) la plus proche                      |
| Effectifs de 2 à 7 équivalents temps plein selon la phase                  | 7 rôles, rarement tous à plein temps                                  |
| Toutes les lignes B2 à B11 sauf le coût du travail                         | Aucune source ouverte et fiable trouvée ; à remplacer par des devis en E1 |
| Réserve de 10 %                                                            | Marge simple pour un projet à incertitudes fortes                     |
| Marge supplémentaire de 100 à 200 € par appareil                           | Inconnue à ce stade ; à fixer par l'étude 2 avant G1                  |
| Hors budget : exploitation après lancement, coût de revient en série       | Dépend du volume de ventes et de la conception                        |

## 📚 Sources

Numéros du [registre des sources](../sources/README.md) :

- [27] Eurostat, _Labour cost levels by NACE Rev. 2 activity_ (lc_lci_lev), 2024
- [28] Amazon Web Services, _AWS IoT Core: Pricing_ (coût de connexion d'un appareil)
- [29] Eurostat, _Mean hourly earnings by sex, occupation and economic activity_ (earn_ses22_47), 2022
