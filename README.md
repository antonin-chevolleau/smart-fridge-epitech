# 🧊 Smart Fridge

Projet Epitech **« Initier et planifier un projet »** : cadrer, analyser et structurer le lancement d'un
réfrigérateur intelligent connecté, afin d'éclairer une décision _go/no-go_. On **définit** les actions et on
étudie la faisabilité et la viabilité du projet, sans les **exécuter**.

## 🎯 Objectif

Une entreprise d'électroménager de taille moyenne voit ses marges sur les réfrigérateurs classiques se réduire
face à une concurrence forte. Avant d'investir des millions dans un réfrigérateur connecté, le conseil de
direction veut savoir :

- s'il existe un **réel besoin utilisateur**
- si le projet a du **sens business**
- s'il est **faisable** techniquement et opérationnellement

➡️ Le sujet complet, traduit et condensé, est dans [`sujet/project.fr.md`](sujet/project.fr.md).

📅 **Rendu** : dimanche 13/12/2026, soutenance la semaine suivante.

## 📦 Livrables

Chaque livrable a son fichier dans [`livrables/`](livrables/), numéroté comme dans le sujet.

| #  | Livrable                        | Phase   | Fichier                                                                    | Statut     |
| -- | ------------------------------- | ------- | -------------------------------------------------------------------------- | ---------- |
| 1  | Document de cadrage             | Cadrage | [`01-cadrage.md`](livrables/01-cadrage.md)                                 | 📝 En cours |
| 2  | Plan de recherche               | Cadrage | [`02-plan-de-recherche.md`](livrables/02-plan-de-recherche.md)             | 📝 En cours |
| 3  | Feuille de route de haut niveau | Cadrage | [`03-feuille-de-route.md`](livrables/03-feuille-de-route.md)               | 📝 En cours |
| 4  | PMP — document maître           | PMP     | [`04-pmp.md`](livrables/04-pmp.md)                                         | 📝 En cours |
| 5  | Diagramme de Gantt              | PMP     | [`05-gantt/`](livrables/05-gantt/README.md)                                | 📝 En cours |
| 6  | Profils et compétences          | PMP     | [`06-personas.md`](livrables/06-personas.md)                               | 📝 En cours |
| 7  | Liste de ressources             | PMP     | [`07-ressources.md`](livrables/07-ressources.md)                           | 📝 En cours |
| 8  | Proposition de budget           | PMP     | [`08-budget.md`](livrables/08-budget.md)                                   | 📝 En cours |
| 9  | Registre des risques            | PMP     | [`09-risques.md`](livrables/09-risques.md)                                 | 📝 En cours |
| 10 | Communication interne           | PMP     | [`10-communication-interne.md`](livrables/10-communication-interne.md)     | 📝 En cours |
| 11 | Communication exécutive         | PMP     | [`11-communication-executive.md`](livrables/11-communication-executive.md) | 📝 En cours |
| 12 | Revue de groupe                 | Rendu   | [`12-revue.md`](livrables/12-revue.md)                                     | 📝 En cours |

## 🗺️ Démarche

1. **Cadrage** : définir les étapes de l'idéation et de la conception (quoi, pourquoi, comment, dans quel
   ordre) pour réduire l'incertitude et aligner les parties prenantes.
2. **Plan de management de projet (PMP)** : un document maître léger qui renvoie vers les documents
   spécialisés (temps, ressources humaines et matérielles, coûts, risques, communication).
3. **Revue de groupe** : présenter et justifier les choix, les risques marché, les adaptations du planning et
   les écueils rencontrés.

Règles de travail :

- Les documents sont **itératifs** : chaque modification doit être lisible dans l'historique des commits.
- Le **Gantt** reflète tout changement lié aux compétences, aux ressources, au budget, aux risques et à la
  préparation des communications.

## 📖 Ordre de lecture

1. [`01-cadrage.md`](livrables/01-cadrage.md), [`02-plan-de-recherche.md`](livrables/02-plan-de-recherche.md),
   [`03-feuille-de-route.md`](livrables/03-feuille-de-route.md) : le cadrage.
2. [`04-pmp.md`](livrables/04-pmp.md) : le document maître, qui renvoie vers le reste.
3. [`05-gantt/`](livrables/05-gantt/README.md), [`06-personas.md`](livrables/06-personas.md),
   [`07-ressources.md`](livrables/07-ressources.md), [`08-budget.md`](livrables/08-budget.md),
   [`09-risques.md`](livrables/09-risques.md) : planning, profils, ressources, coûts, risques.
4. [`10-communication-interne.md`](livrables/10-communication-interne.md),
   [`11-communication-executive.md`](livrables/11-communication-executive.md),
   [`12-revue.md`](livrables/12-revue.md) : communication et revue de groupe.
5. [`sources/README.md`](sources/README.md) en appui : les renvois `[n]` des documents y renvoient.

## 📁 Contenu du dépôt

Le dépôt a quatre zones :

| Où                           | Quoi                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ |
| [`livrables/`](livrables/)   | **Ce qui est évalué** : les 12 livrables, un fichier chacun (tableau ci-dessus)                        |
| [`planning.md`](planning.md) | **Organisation de l'équipe** : tâches, estimations, qui fait quoi et quand, suivi, jalons, difficultés |
| [`sujet/`](sujet/)           | **Ce qui vient d'Epitech** : sujet officiel (PDF EN et traduction FR), exercice Gantt, modèle Excel    |
| [`sources/`](sources/)       | **Sources** : [registre](sources/README.md) et copies locales des sources sous licence libre           |

À côté : [`CONTRIBUTING.md`](CONTRIBUTING.md) (conventions de branches, commits, PR et nommage) et
[`.github/workflows/mirror.yml`](.github/workflows/mirror.yml) (copie automatique de `main` vers le dépôt
Epitech).

## 🚀 Avancement

- [x] Organisation : découpage, estimation et planning (validés par l'équipe)
- [x] Phase 1 : cadrage rédigé (cadrage, plan de recherche, feuille de route)
- [x] Phase 2 : PMP et documents de support rédigés
- [x] Communications interne et exécutive rédigées
- [ ] Revue de groupe rédigée, écueils à valider par l'équipe (relecture croisée T26 à faire)
