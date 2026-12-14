# 🎤 Revue de groupe

> **Statut** : 📝 version de travail (T26), proposition rédigée par Antonin. La section « Écueils » ne contient
> que des faits visibles dans le dépôt : **à compléter et valider par l'équipe**. Document de synthèse : il
> renvoie
> vers les livrables, sans les répéter.

Le projet répond à une question du board : **faut-il investir dans un réfrigérateur connecté ?** Nous n'y
répondons pas, nous préparons la décision : cadrage, études à mener, planning, ressources, budget, risques et
communications. Le dossier est décrit dans le [PMP](04-pmp.md).

## 📖 Sommaire

- [Faisabilité technique](#-faisabilité-technique)
- [Ressources et budget](#-ressources-et-budget)
- [Risques de marché](#-risques-de-marché)
- [Adaptations du planning](#-adaptations-du-planning)
- [Écueils](#-écueils)
- [Limites](#-limites)

---

## 🔧 Faisabilité technique

On ne **valide** pas la faisabilité : on définit comment elle sera validée, et à quel moment.

| Question                                       | Comment ce sera validé                                                                            | Quand       |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------- |
| Les briques s'intègrent-elles ?                | Revue des briques disponibles ([étude 4](02-plan-de-recherche.md))                                | E2 (M1 → M4) |
| Le froid tient-il sans réseau ?                | Démonstrateur du mode de secours : fonctionnement local et redémarrage après coupure [8]          | E5 (M7 → M9), avant G1 |
| Le produit sera-t-il conforme ?                | Essais en laboratoire, dossier CRA, AIPD, avant la fin du prototypage [10][12][13][14][15]        | Avant G2 (M18) |

Le mode de secours est un **socle retenu par l'équipe** : aucune fonction connectée ne doit pouvoir empêcher
le froid.
La norme [8] le **recommande** (disposition 5.9, « should ») ; elle ne l'impose pas.
Critères détaillés dans le [cadrage](01-cadrage.md#-critères-du-gonogo).

## 💰 Ressources et budget

| Choix                          | Justification                                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Budget de **2,2 à 4,5 M€** sur 30 mois | Équipe de 2 à 7 équivalents temps plein selon la phase, lignes par catégorie, réserve de 10 % ([budget](08-budget.md)) |
| Coût du travail                | Seule donnée sourcée : coût horaire en France de 43,4 à 45,7 € [27], ajusté par catégorie de métier avec les salaires Eurostat [29] (≈ 8 200 à 8 600 € par mois et par personne) |
| Autres lignes                  | **Hypothèses d'équipe** : aucune source ouverte et fiable trouvée ; à remplacer par des devis en E1     |
| **195 à 425 k€ demandés à G0** | Financer d'abord la phase d'études, limiter la perte en cas d'arrêt ([note au board](11-communication-executive.md)) |
| **Retour attendu**             | Point mort : de 11 000 à 45 000 appareils, selon une marge de 100 à 200 € par appareil (hypothèse) ; VAN calculée avant G1 ([budget](08-budget.md)) |
| Ressources à délai             | 7 lignes repérées (laboratoire, composants, outillage…) et reportées dans le Gantt ([liste](07-ressources.md)) |

## ⚠️ Risques de marché

| Risque       | Atténuation                                                                                              | Où              |
| ------------ | -------------------------------------------------------------------------------------------------------- | --------------- |
| **Adoption** | Recherche utilisateur avant tout investissement lourd ; arrêt possible à PC1 (≈ M4)                      | Étude 1, R1     |
| **Prix**     | Consentement à payer mesuré par une méthode incitative, le déclaratif surestimant d'environ 21 % [17] ; seuil de go > 50 % ; plancher de no-go sur la marge | Étude 2, R2 |
| **Concurrence** | Analyse de l'offre et des prix dès E2 ; différenciation par le mode de secours et la maîtrise des données | Étude 3, R3  |

Détail : [registre des risques](09-risques.md) (6 risques, criticité de 3 à 9).

## 🔁 Adaptations du planning

Le Gantt est passé de la V1 à la V2 avec **13 changements**, chacun relié à sa cause
([Gantt](05-gantt/README.md#-v2--changements-et-causes)). Exemples :

| Cause                        | Ce qui a changé dans le planning                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------ |
| Analyse des rôles            | Seconds rôles ajoutés (R&D, DPO, UX), nouvelles lignes : vulnérabilités du CRA, contrat d'hébergement |
| Délais des ressources        | Réservation du laboratoire 3 à 6 mois avant les essais, commande des composants dès le début de la phase 3 |
| Budget                       | Un jalon de financement par décision (G0 à G3)                                             |
| **Imprévu simulé** : un composant indisponible 3 mois | Stock partiel constitué avant G3 ; impact estimé de 120 à 180 k€, couvert par la réserve de 10 % |

## 🧗 Écueils

> Faits relevés dans le dépôt. **À valider et à compléter par l'équipe** : nous n'ajoutons ici aucun événement
> que nous ne pouvons pas montrer.

| Écueil                                                                  | Ce que nous avons fait                                                                    |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Le plan de recherche et les ressources sont arrivés tard dans la phase 2 | Remise en ordre des priorités : on garde les 12 livrables, avec des documents plus courts, et on abandonne ce qui n'est pas exigé (slides, exports PDF) |
| Deux versions concurrentes de la liste des rôles                        | Conservation d'une seule, la plus complète, pour garder des personas cohérentes           |
| La valeur de la fiabilité (H2) n'est pas démontrée : les attaques citées visaient des installations professionnelles | Le cadrage ne tranche pas entre « confort » et « fiabilité » ; c'est le rôle de l'étude 1 |
| Peu de prix publics fiables pour un projet de ce type                   | Coût du travail sourcé ; autres lignes marquées « hypothèse d'équipe » avec leur calcul   |
| Sources de consultants ou de cabinets, hors de nos règles de sourcing   | Retrait de ces sources, qui ne sont qu'un appui                                           |
| Les fonctions les plus attractives (caméra intérieure, suivi des aliments) peuvent révéler des données sensibles (santé, convictions religieuses) | Caméra reportée au nom de la minimisation des données ; AIPD prévue avant la mise en service ([cadrage](01-cadrage.md)) |

## 🚧 Limites

- Aucune étude n'a été menée : le sujet demande de les **définir**, pas de les réaliser.
- Les exports du Gantt V2 sont dessinés à partir des dates du tableur, pas exportés depuis Excel ; le fichier
  n'a pas été rouvert dans Excel.
- Les hypothèses de cadre sont confirmées par Antonin et Xavier ; la confirmation de TK est en attente.
- Les chiffres du budget (hors coût du travail) sont des ordres de grandeur.

## 📚 Sources

Numéros du [registre des sources](../sources/README.md) :

- [8] ETSI, _EN 303 645_ · [10] CNIL, _AIPD_ · [12] _RED_ · [13] _CRA_ · [14] _Data Act_ · [15] _Écoconception
  et
  étiquette énergie_
- [17] Schmidt et Bijmolt, _Accurately measuring willingness to pay_, 2020
- [27] Eurostat, _Labour cost levels_, 2024
- [29] Eurostat, _Mean hourly earnings_, 2022
