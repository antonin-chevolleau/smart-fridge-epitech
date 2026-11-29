# 🤝 Conventions de travail

Ces règles s'appliquent aux 3 membres de l'équipe. Le sujet exige que chaque modification soit lisible dans
l'historique des commits : une branche et une PR par tâche.

## 🌿 Branches

Format : `type/Txx-slug`, créée depuis `main` à jour.

| Type    | Usage                                  | Exemple                 |
| ------- | -------------------------------------- | ----------------------- |
| `docs`  | Rédaction ou mise à jour d'un livrable | `docs/T07-cadrage`      |
| `chore` | Organisation, outillage, suivi         | `chore/T01-setup-suivi` |
| `fix`   | Correction (lien mort, chiffre, faute) | `fix/T26-liens`         |

- Une tâche = une branche = une PR. Si une tâche est partagée, chacun travaille sur sa branche
  (`docs/T10-gantt-antonin`).
- On ne pousse jamais directement sur `main`.

## ✍️ Commits

[Conventional Commits](https://www.conventionalcommits.org/) en minuscules, à l'impératif, avec l'ID de tâche
en portée :

```
docs(T07): add scope and out-of-scope sections
chore(T01): add contributing guide
fix(T26): repair broken links in README
```

- Un commit = une modification cohérente et lisible.
- Les documents itératifs (Gantt, budget, risques) : un commit par version, avec la raison du changement dans
  le message.

## 🔀 Pull requests

- Titre : `Txx : titre de la tâche`.
- Description : ce qui a changé, pourquoi, critère de fin de la tâche (voir [`planning.md`](planning.md)).
- Au moins **1 relecture** d'un autre membre avant fusion (`CODEOWNERS` assigne la relecture).
- Fusion sur `main` **au plus tard à l'échéance** du [planning](planning.md).
- Après la fusion : cocher la tâche (colonne Statut) dans [`planning.md`](planning.md) et supprimer la
  branche.

## 📂 Où ranger quoi

Chaque livrable a **un fichier** dans `livrables/`, numéroté comme dans le sujet. Un dossier seulement si le
livrable a plusieurs fichiers (Gantt, revue). Le fichier est créé par la première tâche qui en a besoin.

| Fichier dans `livrables/`                         | Tâches                                     |
| ------------------------------------------------- | ------------------------------------------ |
| `01-cadrage.md`                                   | T05 (hypothèses), T06 (annexe veille), T07 |
| `02-plan-de-recherche.md`                         | T08                                        |
| `03-feuille-de-route.md`                          | T09                                        |
| `04-pmp.md`                                       | T21, T12 (section stratégie de production) |
| `05-gantt/` (`gantt.xlsx`, `journal.md`, exports) | T10, T11, T20                              |
| `06-personas.md` (+ export `.pdf`)                | T13, T14, T27                              |
| `07-ressources.md`                                | T15                                        |
| `08-budget.xlsx`                                  | T16, T17                                   |
| `09-risques.md`                                   | T18, T19                                   |
| `10-communication-interne.md`                     | T22                                        |
| `11-communication-executive.md`                   | T23                                        |
| `12-revue/` (slides)                              | T28                                        |

Hors livrables : l'organisation de l'équipe (T01–T04, T24 journal des difficultés) va dans
[`planning.md`](planning.md), les documents d'Epitech restent dans `sujet/` sans modification.

Sources : chaque livrable cite ses sources dans une section « Sources » numérotée, avec les numéros du
[registre des sources](sources/README.md). On ne cite que ce qu'on a lu. Une source dont la licence autorise
la copie (par exemple CC BY) peut être gardée dans `sources/`, avec un lien vers la copie locale à côté du
lien officiel.

Nommage : minuscules, sans accents ni espaces, tirets (`02-plan-de-recherche.md`).
