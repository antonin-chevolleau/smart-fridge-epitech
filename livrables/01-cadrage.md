# 🧊 Document de cadrage

> **Statut** : 📝 squelette (T07). Sections d'Antonin prérédigées, sections de Xavier à rédiger (échéance ven
> 20/11), version finale le dim 22/11.

Référence commune pour toutes les parties prenantes. Ce document définit **le cadre dans lequel un produit
pertinent, faisable et bien structuré pourrait être développé**. Il ne conçoit pas le produit et ne présente
aucun résultat d'étude.

## 📖 Sommaire

- [Problème](#-problème)
- [Hypothèses initiales](#-hypothèses-initiales)
- [Périmètre et hors périmètre](#-périmètre-et-hors-périmètre)
- [Parties prenantes](#-parties-prenantes)
- [Critères du go/no-go](#-critères-du-gono-go)

---

## ❓ Problème

> ✍️ Antonin

Une entreprise d'électroménager de taille moyenne voit ses marges sur les réfrigérateurs classiques se réduire
: la concurrence est forte et l'innovation stagne. Le conseil de direction envisage le **réfrigérateur
intelligent connecté** comme prochain levier de croissance, mais ne veut pas engager des millions sans réponse
à trois questions :

| Question                                     | Ce qu'il faut établir                                                                                        |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Existe-t-il un **réel besoin utilisateur** ? | Un problème vécu par des utilisateurs, assez fort pour justifier l'achat d'un produit plus cher.             |
| Le projet a-t-il du **sens business** ?      | Un prix, un volume et une marge compatibles avec l'investissement.                                           |
| Est-il **faisable** ?                        | Techniquement (briques, intégration, sécurité) et opérationnellement (production, certification, livraison). |

L'entreprise n'a pas de méthode claire pour initier un projet au-delà de l'analyse de marché. Le problème à
résoudre ici est donc double : **structurer la phase d'idéation et de conception**, et **fournir au board les
éléments d'une décision go/no-go**.

## 🧭 Hypothèses initiales

> ✍️ Antonin (T05) · 📝 brouillon pour la réunion du mar 17/11 : chaque hypothèse est une
> **proposition** à valider, modifier ou rejeter par les 3 membres.

Ces hypothèses fixent le cadre commun du cadrage (T07), du Gantt (T10), du budget (T17) et de la stratégie de
production (T12). Le sujet ne les donne pas : sans elles, chacun estimerait sur une base différente. Elles
sont **initiales** : les études du plan de recherche (`02-plan-de-recherche.md`) (T08) les confirmeront,
corrigeront ou rejetteront. Tout changement est tracé dans l'historique des commits.

### 🏭 1. Taille de l'entreprise

|                 |                                                                                                                                                   |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Hypothèse**   | Entreprise d'électroménager de taille moyenne : ≈ 1 500 salariés, ≈ 400 M€ de chiffre d'affaires, usines en Europe.                               |
| **Pourquoi**    | Le sujet dit « taille moyenne » et parle d'investir « des millions » : assez grande pour financer un produit, trop petite pour tout internaliser. |
| **Impacte**     | Budget (T17) : capacité d'investissement. Rôles (T13) : équipes déjà présentes (R&D, achats, marketing).                                          |
| **Alternative** | ≈ 300 salariés : moins d'équipes internes, plus de sous-traitance et de recrutement.                                                              |

### 🎯 2. Marché cible

|                 |                                                                                                                                          |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **Hypothèse**   | Foyers urbains de 2 à 4 personnes en Europe de l'Ouest (France d'abord), équipés d'un smartphone, qui font leurs courses chaque semaine. |
| **Pourquoi**    | Premier marché accessible à l'entreprise, avec une réglementation unique (CE, RGPD) à étudier.                                           |
| **Impacte**     | Étude de marché et recherche utilisateur (T08), certification (T12), prix (T16).                                                         |
| **Alternative** | Cible plus étroite : seniors ou familles nombreuses. Plus précis, mais marché plus petit.                                                |

### 🏷️ 3. Positionnement et fonctions clés

|               |                                                                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Hypothèse** | Positionnement milieu-haut de gamme, « premium accessible » : un réfrigérateur d'abord performant, ensuite connecté.                                                            |
| **Fonctions** | Inventaire du contenu (caméra intérieure), alertes de péremption, liste de courses, suggestions de recettes, suivi de la température et de la consommation, application mobile. |
| **Pourquoi**  | Répond au besoin supposé (moins de gaspillage, gain de temps) et se différencie de la concurrence sans viser le très haut de gamme.                                             |
| **Impacte**   | Faisabilité technique (T08), ressources (T15), coût de revient et prix (T16, T17).                                                                                              |
| **À valider** | Ces fonctions sont une **hypothèse de besoin** : c'est la recherche utilisateur (T08) qui doit les confirmer ou les écarter.                                                    |

### 🔧 4. Fabrication : interne ou sous-traitée

|                 |                                                                                                                                                                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Hypothèse**   | Hybride : le réfrigérateur est assemblé dans une usine de l'entreprise ; l'électronique (capteurs, caméra, connectivité) vient d'un sous-traitant ; le logiciel et l'application sont développés en interne ou par un prestataire. |
| **Pourquoi**    | L'entreprise maîtrise le froid et l'assemblage, mais pas l'électronique embarquée ni le logiciel connecté.                                                                                                                         |
| **Impacte**     | Stratégie de production (T12), délais d'approvisionnement (T15), risques fournisseurs (T18, T19).                                                                                                                                  |
| **Alternative** | Tout sous-traité à un fabricant (ODM) : plus rapide et moins cher au départ, moins de contrôle sur la qualité et la marge.                                                                                                         |

### 📅 5. Horizon de commercialisation

|                 |                                                                                                                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Hypothèse**   | Lancement commercial ≈ 30 mois après la décision de départ : idéation et conception ≈ 9 mois, prototypage et certification ≈ 9 mois, industrialisation ≈ 9 mois, lancement ≈ 3 mois. |
| **Pourquoi**    | Ordre de grandeur courant pour un appareil électroménager connecté qui doit être certifié et industrialisé.                                                                          |
| **Impacte**     | Gantt (T10) : durée des phases ; budget (T17) : étalement des dépenses ; jalons go/no-go.                                                                                            |
| **Alternative** | 18 mois (calendrier agressif) : suppose de réutiliser une plateforme existante et augmente le risque.                                                                                |

### ❓ Points à trancher en réunion

- [ ] Taille de l'entreprise : 1 500 salariés ou autre ?
- [ ] Marché : France seule ou Europe de l'Ouest dès le lancement ?
- [ ] Fonctions clés : lesquelles sont indispensables au lancement, lesquelles viennent plus tard ?
- [ ] Fabrication : hybride ou tout sous-traité ?
- [ ] Horizon : 30 mois ou autre ?

### ✅ Décisions

À remplir en réunion : une ligne par hypothèse retenue, avec la date et les 3 validations.

## 🔲 Périmètre et hors périmètre

> ✍️ Xavier (ven 20/11)

**Dans le périmètre**

- _à rédiger_

**Hors périmètre**

- _à rédiger_
- Rappel imposé par le sujet : on **définit** les actions et on étudie la faisabilité, on ne les **exécute**
  pas (pas de conception détaillée, de prototype ni d'études réalisées).

## 👥 Parties prenantes

> ✍️ Xavier (ven 20/11)

| Partie prenante | Rôle dans le projet | Intérêt / attente | Influence |
| --------------- | ------------------- | ----------------- | --------- |
| _à rédiger_     |                     |                   |           |

## 🚦 Critères du go/no-go

> ✍️ Antonin

Le go/no-go est une décision **du board**, éclairée par ce dossier. Chaque critère correspond à l'une des
trois questions du [problème](#-problème). Les seuils sont des **propositions à calibrer** une fois la veille
de marché (T06) terminée.

| Axe                        | Critère de « go »                                                                                                    | Étude qui l'éclaire (T08)     |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Besoin utilisateur         | Un problème récurrent est confirmé et la fonction clé est jugée utile par une large part des utilisateurs interrogés | Recherche utilisateur         |
| Sens business              | Marge positive au prix visé, volume de ventes réaliste, retour sur investissement dans l'horizon fixé                | Étude de marché + concurrence |
| Faisabilité technique      | Les briques clés existent et sont intégrables sans risque bloquant (sécurité, fiabilité)                             | Faisabilité technique         |
| Faisabilité opérationnelle | Certification (CE, RGPD) et production réalisables dans les délais                                                   | Faisabilité technique + T12   |

**Règle de décision** (à valider en réunion) : **go** si les quatre axes sont satisfaits ; **no-go** si un
seul est clairement négatif ; **go conditionnel** (avec plan d'atténuation) dans les autres cas.

Les points de décision se retrouvent comme **jalons du Gantt** (T10).
