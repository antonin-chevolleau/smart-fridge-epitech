# 🗂️ Plan de management de projet (PMP)

> **Statut** : 📝 version de travail (T21, T12), proposition rédigée par Antonin. La section « Production et
> livraison » est une **proposition à relire par TK**. Document maître léger : il décrit l'approche et renvoie
> vers les documents de support.

Ce plan dit **comment le projet serait organisé, gouverné et contrôlé** s'il était lancé après la décision du
board (G0). Il ne répète pas le contenu des documents de support : il les relie. Les renvois `[n]` pointent
vers
le [registre des sources](../sources/README.md). Un choix sans source est marqué _(hypothèse d'équipe)_.

## 📖 Sommaire

- [Documents du plan](#-documents-du-plan)
- [Approche](#-approche)
- [Gouvernance](#-gouvernance)
- [Jalons de décision](#-jalons-de-décision)
- [Pilotage et changements](#-pilotage-et-changements)
- [Production et livraison](#-production-et-livraison)
- [Sources](#-sources)

---

## 🔗 Documents du plan

| Sujet                    | Document                                                       |
| ------------------------ | -------------------------------------------------------------- |
| Problème, périmètre, critères de décision | [Cadrage](01-cadrage.md)                      |
| Études à mener           | [Plan de recherche](02-plan-de-recherche.md)                   |
| Étapes de l'idéation     | [Feuille de route](03-feuille-de-route.md)                     |
| Temps                    | [Gantt](05-gantt/README.md) (V1, V2 et journal des révisions)  |
| Compétences              | [Personas](06-personas.md)                                     |
| Ressources matérielles   | [Liste de ressources](07-ressources.md)                        |
| Coûts                    | [Budget](08-budget.md)                                         |
| Risques                  | [Registre des risques](09-risques.md)                          |
| Communication            | [Interne](10-communication-interne.md) · [Exécutive](11-communication-executive.md) |

## 🧭 Approche

Le projet suit une **approche par phases avec des points de décision**, tirée de deux références :

- **PM²**, la méthode de la Commission européenne : chaque phase se termine par un point de contrôle où le
  comité de pilotage décide de passer à la suivante, et le projet est clôturé si le dossier n'est pas approuvé
  [1] ;
- **Stage-Gate** : des jalons de décision go/kill sur la valeur et la maturité du projet [3].

Les 5 phases sont celles du Gantt : idéation et conception (9 mois), prototypage et conformité (9 mois),
industrialisation (9 mois), lancement (3 mois après l'industrialisation, précédés de 3 mois de préparation
marketing et pilote en parallèle) et pilotage tout au long du projet
_(durées : hypothèse d'équipe)_. Le sujet cite aussi PMBOK et PRINCE2 ; nous ne les citons pas, faute d'avoir
pu consulter leurs textes.

## 🏛️ Gouvernance

| Instance                  | Rôle                                                                  | Décide de                           |
| ------------------------- | --------------------------------------------------------------------- | ----------------------------------- |
| **Board**                 | Finance et décide aux jalons                                          | G0, G1, G2, G3                      |
| **Comité de pilotage**    | Suit l'avancement entre les jalons, arbitre les écarts                | PC1, choix de stock, priorités      |
| **Chef de projet**        | Coordonne, tient le Gantt, le budget et le registre des risques       | Organisation quotidienne            |
| **Équipe projet** (7 rôles) | Réalise le travail ([personas](06-personas.md))                     | Choix techniques de son domaine     |

Les parties prenantes et leur rôle (RACI) sont dans le [cadrage](01-cadrage.md#-parties-prenantes).

## 🚦 Jalons de décision

| Jalon  | Quand        | Décision                                                    | Financement ([budget](08-budget.md)) |
| ------ | ------------ | ----------------------------------------------------------- | ------------------------------------ |
| **G0** | 13/12/2026   | Financer l'idéation et la conception                        | ≈ 195 à 425 k€                       |
| PC1    | ≈ M4         | Le besoin est-il confirmé ? Poursuivre, compléter ou arrêter | Dans la tranche G0                   |
| **G1** | ≈ M9         | **Go/no-go produit** sur les 4 critères du cadrage          | Tranche P3 (prototypage)             |
| **G2** | ≈ M18        | Conformité démontrée : passage à l'industrialisation        | Tranche P4                           |
| **G3** | ≈ M29        | Fin du pilote : passage au lancement général                | Tranche P5                           |

Le projet complet est estimé à **≈ 2,2 à 4,5 M€ sur 30 mois**. Seul le coût du travail est sourcé.

## 🔄 Pilotage et changements

| Sujet                | Règle                                                                                                 |
| -------------------- | ----------------------------------------------------------------------------------------------------- |
| **Suivi**            | Un point d'équipe par semaine _(hypothèse d'équipe)_ ; avancement lu dans le Gantt                    |
| **Marge**            | 1 mois par jalon G1, G2 et G3 (3 mois au total, 10 % de 30 mois), hors calendrier ; au-delà, le comité de pilotage décide _(hypothèse d'équipe)_ |
| **Risques**          | Registre revu à chaque jalon ; un risque de criticité ≥ 6 est suivi par le comité de pilotage         |
| **Changements**      | Tout changement de planning, de budget, de ressource ou de risque met à jour les documents touchés, puis le Gantt (nouvelle version dans le journal) |
| **Traçabilité**      | Chaque modification est lisible dans l'historique des commits du dépôt                                |
| **Communication**    | Mail de lancement à l'équipe ; note au board avant chaque jalon                                       |

## 🏭 Production et livraison

> Proposition rédigée par Antonin, **à relire par TK**. Elle part des choix du [cadrage](01-cadrage.md) :
> assemblage en interne, électronique sous-traitée, logiciel en interne ou par un prestataire.

| Étape                  | Ce qui est prévu                                                                                                | Quand     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------- | --------- |
| **Industrialisation**  | Adapter la ligne d'assemblage existante, faire fabriquer l'outillage (4 à 6 mois) et les cartes électroniques par le sous-traitant, avec **deux fournisseurs** qualifiés pour limiter le risque R5 | P4 (M18 → M27) |
| **Certification**      | Essais en laboratoire (RED, écoconception, étiquette énergie) avant G2 [12][15] ; sécurité selon le CRA, la plupart des produits relevant d'une auto-évaluation [13] ; données conçues pour être accessibles à l'utilisateur [14] ; AIPD avant la mise en service [10] | P3 (avant G2) |
| **Présérie et pilote** | 200 appareils pour un public restreint pendant 2 mois ; critères de passage définis dans le [Gantt](05-gantt/README.md) | Fin P4, P5 (M27 → M29) |
| **Logistique**         | Stock partiel (un tiers à la moitié) constitué avant G3, puis production complète après G3 _(hypothèse d'équipe)_ | P5        |
| **Distribution**       | Enseignes et e-commerce, France d'abord ; formation de la vente et du SAV avant le lancement _(hypothèse d'équipe)_ | P5        |
| **Lancement**          | Lancement général en France après G3 ; extension à l'Europe de l'Ouest dans un second temps                     | ≈ M30     |

Les délais de livraison et de réservation sont dans la [liste de ressources](07-ressources.md) : ce sont des
hypothèses à confirmer en E1.

## 📚 Sources

Numéros du [registre des sources](../sources/README.md) :

- [1] Commission européenne, _Méthodologie de Gestion de Projet PM², Guide 3.1_, 2025
- [3] R. G. Cooper, Stage-Gate International, _The Stage-Gate Model: An Overview_
- [10] CNIL, _Analyse d'impact relative à la protection des données (AIPD)_
- [12] Commission européenne, _Radio Equipment Directive (RED)_
- [13] Commission européenne, _Cyber Resilience Act_
- [14] Commission européenne ; CCPC, _Data Act_
- [15] Commission européenne, _Règlements (UE) 2019/2019 et 2019/2016_
