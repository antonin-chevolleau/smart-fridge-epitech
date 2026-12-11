# 🧰 Liste des ressources

> **Statut** : 📝 version de travail (T15), proposition rédigée par Antonin, **à relire par TK**. Les quantités
> et les délais sont des hypothèses d'équipe, à confirmer auprès des fournisseurs pendant l'étape E1.

Ce tableau liste ce dont le projet a besoin **en plus des personnes** (rôles décrits dans les
[personas](06-personas.md)). Les prix sont dans le [budget](08-budget.md) ; les phases (P2 à P5) sont celles
du
[Gantt](05-gantt/README.md). Une ressource marquée ⏱️ a un **délai** qui doit apparaître dans le Gantt.

## 📋 Ressources

| #   | Ressource                                        | Type              | Quantité                     | Disponibilité et délai                                                  | Phase | Gantt |
| --- | ------------------------------------------------ | ----------------- | ---------------------------- | ----------------------------------------------------------------------- | ----- | ----- |
| 1   | Prestataire de recrutement de participants       | Service           | 1                            | Contact en E1, 1 mois avant les études                                  | P2    | ⏱️    |
| 2   | Outil d'enquête en ligne                         | Outil             | 1 licence                    | Immédiate                                                               | P2    |       |
| 3   | Plateforme cloud pour objets connectés           | Technologie       | 1 compte                     | Immédiate ; contrat d'hébergement RGPD (art. 28) à signer avant le pilote [9] | P2 à P5 | ⏱️ |
| 4   | Réfrigérateurs de la gamme existante             | Équipement        | 3 à 6 (prototypes)           | Disponibles en interne                                                  | P3    |       |
| 5   | Capteurs et modules de connectivité              | Composants        | 3 à 6 jeux, puis 200 (pilote) | Délai d'approvisionnement de 3 à 6 mois                                 | P3, P4 | ⏱️   |
| 6   | Banc d'essai du mode de secours (coupures réseau et courant) | Équipement | 1                  | À construire, 2 mois                                                    | P2 (E5), P3 | ⏱️ |
| 7   | Laboratoire d'essais pour la conformité (RED, écoconception, étiquette énergie) [12][15] | Service | 1 campagne | Réservation 3 à 6 mois à l'avance                                       | P3    | ⏱️    |
| 8   | Évaluation CRA : auto-évaluation, ou organisme notifié si le produit l'exige [13] | Service | 1 dossier  | Pas de délai externe si auto-évaluation                                 | P3    |       |
| 9   | Outillage industriel (cartes électroniques, pièces)      | Équipement | 1 jeu                  | Fabrication de 4 à 6 mois                                               | P4    | ⏱️    |
| 10  | Ligne d'assemblage existante adaptée à l'électronique    | Équipement | 1                      | Adaptation de 2 à 3 mois                                                | P4    | ⏱️    |
| 11  | Appareils de présérie pour le pilote                     | Équipement | 200                    | Après validation de la présérie                                         | P4, P5 |      |
| 12  | Formation sécurité des produits connectés (exigences CRA) [13] | Formation | 2 personnes (rôle Connectivité) | 1 semaine, avant le prototypage                         | P2    |       |
| 13  | Formation conception pour la fabrication              | Formation   | 3 personnes                  | 1 semaine, avant l'industrialisation                                    | P3    |       |
| 14  | Ateliers de conception avec des utilisateurs          | Atelier     | 2                            | Organisés en E4, après le recrutement des participants                  | P2    |       |
| 15  | Outils de projet (dépôt Git, tableur, visioconférence) | Outil      | Équipe entière               | Déjà en place                                                           | P2 à P6 |     |

## 🔎 À signaler dans le Gantt

Les lignes ⏱️ imposent un démarrage anticipé : recrutement des participants (1), contrat d'hébergement (3),
composants (5), banc d'essai (6), laboratoire (7), outillage (9) et adaptation de la ligne (10). Ces délais
seront
intégrés à la V2 du Gantt.

## 📐 Hypothèses

| Hypothèse                                                                  | Pourquoi                                                     |
| -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Les délais de livraison et de réservation (lignes 1, 5, 6, 7, 9, 10)       | Aucune donnée publique fiable ; à confirmer en E1 _(hypothèse d'équipe)_ |
| 3 à 6 prototypes, 200 appareils de présérie                                | Suffisant pour les essais et un pilote restreint _(hypothèse d'équipe)_ |
| Pas d'organisme notifié par défaut                                         | La plupart des produits relèvent d'une auto-évaluation du fabricant [13] |

## 📚 Sources

Numéros du [registre des sources](../sources/README.md) :

- [9] Union européenne, _RGPD_ (art. 28)
- [12] Commission européenne, _Radio Equipment Directive (RED)_
- [13] Commission européenne, _Cyber Resilience Act_
- [15] Commission européenne, _Règlements (UE) 2019/2019 et 2019/2016_
