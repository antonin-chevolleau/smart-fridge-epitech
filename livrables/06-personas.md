# 👤 Profils et compétences

> **Statut** : 📝 version de travail (T13), rédigée le 09/12/2026 à partir du Gantt V1. Elle donne la liste des
> rôles du projet et les corrections à apporter au Gantt. Les fiches personas (T14), une par rôle et une par
> page, viendront compléter ce fichier.

## 📖 Sommaire

- [Méthode](#-méthode)
- [Les sept rôles du projet](#-les-sept-rôles-du-projet)
- [Choix à justifier](#️-choix-à-justifier)
- [Corrections à apporter au Gantt](#-corrections-à-apporter-au-gantt)
- [Fiches personas](#-fiches-personas)
- [Sources](#-sources)

---

## 🔍 Méthode

Le sujet demande d'analyser le travail pour identifier les compétences et les profils nécessaires, et de se
servir de cette analyse comme test de cohérence du plan. La liste des rôles part donc du
[Gantt V1](05-gantt/README.md) :

1. relever les entrées de la colonne RÔLE : 18 entrées distinctes, trop nombreuses pour 6 à 8 rôles ;
2. écarter les entrées qui ne désignent pas un rôle de l'équipe projet ;
3. regrouper les autres selon les compétences qu'elles demandent ;
4. relever, pour chaque rôle, les lignes du Gantt où il intervient ;
5. repérer les tâches manquantes et les rôles absents d'une tâche qui les concerne.

**Entrées écartées** :

| Entrée du Gantt | Raison                                                                                                   |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| Board           | Décide aux jalons G0 à G3 (continuer à investir ou arrêter) ; déjà dans le RACI du [cadrage](01-cadrage.md) |
| Comité pilot.   | Instance du projet qui suit son avancement et décide aux étapes intermédiaires (PC1) ; déjà dans le RACI |
| UE              | Jalon externe : entrée en application du Cyber Resilience Act [13]                                       |
| Équipe          | Notre équipe de consultants, pendant le cadrage (phase 1)                                                |

La **phase 1 (cadrage)** n'entre pas dans l'analyse : c'est notre mission de préparation du dossier, pas le
travail de l'équipe qui mènera le projet. Board et comité de pilotage restent dans le Gantt, sans persona.

## 🧑‍🤝‍🧑 Les sept rôles du projet

| Rôle                              | Entrées du Gantt regroupées          | Lignes du Gantt V1             | Lignes ajoutées par les corrections |
| --------------------------------- | ------------------------------------ | ------------------------------ | ----------------------------------- |
| Chef de projet                    | Chef de projet                       | 2.1, 6.1 à 6.6                 | —                                   |
| Conception                        | R&D                                  | 2.2, 2.5, 2.6, 3.2             | 4.1, 4.3                            |
| Connectivité                      | Logiciel, Sécurité                   | 2.5, 3.3, 3.4                  | 6.8 (nouvelle)                      |
| Protection des données (DPO)      | DPO                                  | 2.6, 3.6                       | 2.4, 2.5, 3.3, 3.5, 5.2             |
| Industrialisation                 | Achats, Production, Qualité, SAV     | 3.1, 3.7, 4.1 à 4.5, 4.7, 5.2  | montée en cadence (nouvelle)        |
| Produit et expérience utilisateur | Produit, UX                          | 2.4, 2.6, 3.5, 5.2             | 2.2                                 |
| Marketing                         | Études, Marketing, Commercial        | 2.2, 4.6, 5.1, 5.4, 6.7        | 2.6                                 |

**Phases où chaque rôle intervient**, une fois les corrections appliquées :

| Rôle                              | 2 · Idéation et conception | 3 · Prototypage et conformité | 4 · Industrialisation | 5 · Lancement | 6 · Pilotage |
| --------------------------------- | :------------------------: | :---------------------------: | :-------------------: | :-----------: | :----------: |
| Chef de projet                    |             ■              |               ·               |           ·           |       ·       |      ■       |
| Conception                        |             ■              |               ■               |           ■           |               |              |
| Connectivité                      |             ■              |               ■               |                       |               |      ■       |
| Protection des données (DPO)      |             ■              |               ■               |                       |       ■       |              |
| Industrialisation                 |                            |               ■               |           ■           |       ■       |              |
| Produit et expérience utilisateur |             ■              |               ■               |                       |       ■       |              |
| Marketing                         |             ■              |                               |           ■           |       ■       |      ■       |

■ tâche dans la phase · · présence par le pilotage (6.1, qui couvre tout le projet)

## ⚖️ Choix à justifier

- **Chef de projet, rôle à part.** Il pilote le projet pendant 30 mois (6.1) et prépare les dossiers de
  décision de PC1 à G3 (6.3 à 6.6). Il ne réalise pas les travaux des autres rôles : il les coordonne et en
  rassemble les résultats pour les instances de décision [1].
- **Protection des données (DPO), rôle à part.** Le RGPD impose que le DPO soit associé à toutes les
  questions de protection des données et qu'il exerce ses missions en toute indépendance (art. 38) ; ses
  missions sont d'informer, de conseiller et de contrôler (art. 39) [9]. Le rattacher à un autre rôle,
  comme la Connectivité, le placerait sous l'autorité d'une équipe dont il contrôle les traitements.
- **Ce qui ne relève pas du DPO.** La sécurité du produit au sens du CRA [13] et la déclaration UE de
  conformité (4.4) relèvent de la Connectivité et de la Qualité. Le DPO est consulté, il ne réalise pas.
- **Produit et expérience utilisateur, rôle à part.** Il représente l'utilisateur dans le projet : il
  définit la proposition de valeur, les personas des clients et les exigences (2.4), puis vérifie que le
  produit y répond (2.6, 3.5, 5.2). Il fait le lien entre le Marketing et la Conception, avec des
  compétences propres : recherche utilisateur, tests d'utilisabilité [21]. L'expérience utilisateur (UX)
  dépasse l'interface (UI) : elle couvre tout l'usage du produit.
- **Marketing, recentré sur faire connaître et vendre.** Une fois le Produit et l'UX à part, le Marketing
  regroupe les études de marché, le plan marketing, la distribution et le lancement.
- **Industrialisation, un seul rôle pour quatre entrées.** Achats, production, qualité et SAV ont en commun
  de préparer la fabrication en série et sa mise sur le marché. Ce rôle pourra être décliné en plusieurs
  profils lors de l'estimation des ressources (T15).

## 🔧 Corrections à apporter au Gantt

Ces corrections sont proposées pour la V2 du Gantt (T20) et pourront être reportées dans le journal des
révisions (T11).

| #   | Ligne                    | Correction proposée                                                                                                                                                     | Raison                                                                                                                                                                                                                                         |
| --- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 6.3                      | « Dossier de décision et communication **au comité de pilotage** pour PC1 »                                                                                             | C'est le comité de pilotage qui décide en PC1 (2.3), pas le Board.                                                                                                                                                                             |
| 2   | 4.1, 4.3                 | Ajouter R&D en second rôle                                                                                                                                              | 4.1 : passage de relais entre la conception et la production. 4.3 : corriger les défauts que révèle la présérie. La conception pour la fabrication (DFM) associe concepteurs, production, qualité et achats pour réduire coûts et défauts [23]. |
| 3   | 3.4 ; nouvelle ligne 6.8 | Renommer 3.4 « Sécurité du produit : exigences du CRA ». Créer 6.8 « Gestion des vulnérabilités (CRA), se poursuit après le lancement », rôle Sécurité, du 04/10/2027 (début de 3.4) au 03/07/2029 | La gestion des vulnérabilités ne s'arrête pas à la fin du prototypage : le CRA l'impose pendant toute la période d'assistance du produit [13]. Dans le Gantt, « en continu » s'arrête à la fin du projet.                                       |
| 4   | 2.4, 2.5, 3.3, 3.5, 5.2  | Ajouter DPO en second rôle                                                                                                                                              | Protection des données dès la conception (RGPD, art. 25) [9] : le DPO intervient à chaque étape où un traitement de données est décidé ou commence (exigences, architecture, application et cloud, tests avec des utilisateurs, pilote).       |
| 5   | nouvelle ligne en phase 5 | « Montée en cadence et constitution des stocks », rôle Production, de la fin de 4.7 jusqu'au lancement général (5.4)                                                    | La présérie ne produit que quelques appareils pour valider la ligne, pas le stock d'un lancement national. La montée en cadence est le passage progressif d'une production réduite au rythme de série [24]. Voir ci-dessous.                    |
| 6   | 2.2                      | Ajouter UX en second rôle                                                                                                                                               | L'étude des utilisateurs relève de la recherche utilisateur [21]. En 2.4, l'UX rédige les personas et les exigences : si elle n'a pas participé aux études de 2.2, elle travaille à partir de comptes rendus et une partie des observations se perd. |
| 7   | 2.6                      | Ajouter Études en second rôle                                                                                                                                           | La mesure du consentement à payer est une étude de marché, qui sert à fixer le prix [17].                                                                                                                                                      |
| 8   | 2.6, 6.4                 | Retirer « VAN » de 2.6 ; renommer 6.4 « Dossier de décision pour G1 (dont calcul de la VAN) »                                                                           | Le chef de projet calcule la VAN avec l'appui de la direction financière, à partir des résultats des autres rôles (coûts, consentement à payer), et la présente au Board pour G1. Le Board décide, il ne calcule pas.                            |

**Précision sur la correction 5.** Avant G3, on produit **un tiers à la moitié du stock**, sur décision du
comité de pilotage ; la production complète reprend après G3 _(hypothèse d'équipe)_. Ce choix limite la
perte si la phase pilote révèle un problème matériel ou logiciel, sans retarder le lancement ni le
marketing. La décision est portée par une instance, et non laissée à la production seule.

## 🪪 Fiches personas

À venir (T14) : une fiche par rôle, une par page, toutes au même format (rôle, responsabilités principales,
compétences clés, contribution au projet).

## 📚 Sources

Consultées le 09/12/2026. Les numéros sont ceux du [registre des sources](../sources/README.md) : la
numérotation a donc des trous.

**Méthode de projet**

1. Commission européenne, Centre d'excellence en gestion de projets (CoEPM²), _Méthodologie de Gestion de
   Projet PM², Guide 3.1_, Office des publications de l'Union européenne, 2025, licence CC BY 4.0.
   [op.europa.eu](https://op.europa.eu/en/publication-detail/-/publication/97cc2f12-c648-11ee-95d9-01aa75ed71a1/language-fr)
   · [copie locale](../sources/pm2-guide-3.1-fr.pdf)

**Normes et réglementation**

9. Union européenne, _Règlement (UE) 2016/679 (RGPD)_, art. 25, 38 et 39, texte publié par la CNIL, 2016.
   [cnil.fr](https://www.cnil.fr/fr/reglement-europeen-protection-donnees)
13. Commission européenne, _Cyber Resilience Act_, en ligne.
    [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act)

**Études et utilisateurs**

17. K. M. Schmidt, T. H. A. Bijmolt, « Accurately measuring willingness to pay for consumer goods: a
    meta-analysis of the hypothetical bias », _Journal of the Academy of Marketing Science_ 48, 2020.
    [link.springer.com](https://link.springer.com/article/10.1007/s11747-019-00666-6)
21. GOV.UK (Government Digital Service), _Service Manual_ : méthodes de recherche utilisateur, en ligne.
    [gov.uk](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs)

**Industrialisation**

23. Kaizen Institute, _Conception pour la fabrication (DFM) : principes, processus et bonnes pratiques_,
    en ligne. [kaizen.com](https://kaizen.com/fr/publications/conception-pour-la-fabrication-dfm/)
24. KPMG en France, _Montée en cadence industrielle : réussir son ramp-up_, 12/02/2026.
    [kpmg.com](https://kpmg.com/fr/fr/articles/industrie/reussir-ramp-up-industriel.html)
