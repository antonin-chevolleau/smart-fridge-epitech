# 🔬 Plan de recherche

> **Statut** : 📝 version de travail (T08), proposition rédigée par Antonin, **à relire par TK**. Le plan
> décrit les études à mener plus tard ; il n'en présente aucun résultat.

Les 4 études testent les hypothèses H1 à H7 du [cadrage](01-cadrage.md) et alimentent les points de décision
PC1 (≈ M4) et G1 (≈ M9) de la [feuille de route](03-feuille-de-route.md). Les renvois `[n]` pointent vers le
[registre des sources](../sources/README.md). Un choix sans source est marqué _(hypothèse d'équipe)_.

## 📖 Vue d'ensemble

| Étude                      | Hypothèses | Quand (feuille de route)                        | Alimente |
| -------------------------- | ---------- | ----------------------------------------------- | -------- |
| 1. Recherche utilisateur   | H1, H2, H5 | E2 (M1 → M4), puis tests de maquettes en E5     | PC1, G1  |
| 2. Étude de marché         | H3, H7     | Cible et prix de référence en E2, consentement à payer en E5 | PC1, G1 |
| 3. Analyse concurrentielle | H4         | E2 (M1 → M4)                                    | PC1      |
| 4. Faisabilité technique   | H6         | Briques et exigences en E2, démonstrateur en E5 | G1, G2   |

---

## 👥 Étude 1 : recherche utilisateur

| Rubrique              | Contenu                                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| **Objectifs**         | Savoir si le gaspillage, les courses et la peur de la panne sont de vrais irritants (H1), si la fiabilité a de la valeur pour un particulier (H2) et si les foyers acceptent de partager leurs données (H5). Trancher entre les lectures « confort » et « fiabilité » du cadrage. |
| **Méthodes**          | Entretiens approfondis, observation chez les foyers, puis tests d'utilisabilité sur maquettes en E5 [21] |
| **Participants**      | Entretiens : 12 foyers, 6 de 2 à 4 personnes et 6 personnes seules (pour H7). Observation : 6 foyers parmi eux. Tests de maquettes : 6 personnes par tour, 2 tours. _Estimation, voir [calcul](#-calcul-des-échantillons)._ |
| **Résultats attendus** | Irritants classés ; verdict sur H1, H2, H5 ; réponse « confort ou fiabilité » ; liste des problèmes d'usage des maquettes |

## 📊 Étude 2 : étude de marché

| Rubrique              | Contenu                                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| **Objectifs**         | Mesurer le surcoût que les foyers acceptent de payer (H3) et comparer la cible 2 à 4 personnes aux personnes seules (H7). |
| **Méthodes**          | En E2 : taille de la cible à partir des données publiques [5]. En E5 : enquête mesurant le consentement à payer par une méthode incitative plutôt que déclarative, car le déclaratif surestime d'environ 21 % [17] |
| **Participants**      | ≈ 400 répondants (marge d'erreur de ± 5 points). _Estimation, voir [calcul](#-calcul-des-échantillons)._ |
| **Résultats attendus** | Part des foyers prêts à payer le surcoût, à comparer au seuil du go/no-go (> 50 %) ; verdict sur H3 et H7 |

## 🏷️ Étude 3 : analyse concurrentielle

| Rubrique              | Contenu                                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| **Objectifs**         | Savoir si un prix qui laisse une marge positive reste compétitif face à l'offre existante (H4).          |
| **Méthodes**          | Relevé des fonctions et des prix publics de 5 à 8 réfrigérateurs connectés _(hypothèse d'équipe)_, comparés à des modèles classiques de même gamme |
| **Résultats attendus** | Fourchette de prix du marché, fonctions qui différencient, verdict sur H4 ; point d'entrée pour la marge unitaire |

## 🔧 Étude 4 : faisabilité technique

| Rubrique              | Contenu                                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| **Objectifs**         | Vérifier que les briques (capteurs, connectivité, cloud) s'intègrent avec un mode de secours fiable (H6) et que les exigences de conformité peuvent être tenues. |
| **Méthodes**          | En E2 : revue des briques disponibles et des textes applicables, RED, CRA, Data Act, RGPD [12][13][14][9]. En E5 : démonstrateur du mode de secours, qui doit rester fonctionnel sans réseau et redémarrer après une coupure, comme le recommande la norme [8] |
| **Résultats attendus** | Liste des verrous techniques ; liste des exigences et des essais de conformité à planifier ; verdict sur H6 |

---

## 🧮 Calcul des échantillons

**Entretiens, observation, tests de maquettes.** Le Service Manual britannique indique qu'il faut en général
de
4 à 8 participants par tour pour ces méthodes, et de faire plusieurs tours plutôt qu'un seul gros tour [26].
Nous retenons 6 par groupe ou par tour, au milieu de cette fourchette _(hypothèse d'équipe)_. Deux groupes
(foyers de 2 à 4 personnes, personnes seules) donnent 12 entretiens.

**Enquête sur le consentement à payer.** Le même manuel indique qu'il faut des centaines de participants pour
une enquête [26]. Pour fixer le nombre, on suppose une marge d'erreur de ± 5 points à 95 % de confiance.
L'intervalle
à 95 % vaut l'estimation ± 1,96 erreur type [25]. Avec l'erreur type d'une proportion, √(p(1 − p) / n)
_(formule
usuelle de statistique, source non ajoutée)_ :

| Étape                                         | Calcul                                      |
| --------------------------------------------- | ------------------------------------------- |
| Cas le plus défavorable : p = 50 %            | p(1 − p) = 0,25 _(hypothèse d'équipe)_      |
| Nombre de répondants pour une marge de ± 5 pts | n = 1,96² × 0,25 / 0,05² ≈ 384, soit **≈ 400** |

Cet échantillon vaut pour l'ensemble des répondants. Comparer deux sous-groupes (H7) donne des marges plus
larges, ce que le plan accepte pour une première mesure _(hypothèse d'équipe)_.

---

## 📚 Sources

Numéros du [registre des sources](../sources/README.md) :

- [5] INSEE, _Ménages selon la taille en 2022_
- [8] ETSI, _EN 303 645 V3.1.3_
- [9] Union européenne, _RGPD_
- [12] Commission européenne, _Radio Equipment Directive (RED)_
- [13] Commission européenne, _Cyber Resilience Act_
- [14] Commission européenne ; CCPC, _Data Act_
- [17] K. M. Schmidt et T. H. A. Bijmolt, _Accurately measuring willingness to pay_, 2020
- [21] GOV.UK, _Service Manual : méthodes de recherche utilisateur_
- [25] Office for National Statistics, _Uncertainty and how we measure it for our surveys_
- [26] GOV.UK, _Service Manual : Plan user research for your service_
