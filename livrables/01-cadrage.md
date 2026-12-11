# 🧊 Document de cadrage

> **Statut** : 📝 version de travail (T07), sourcée le 29/11. Les décisions du 25/11 doivent encore être
> confirmées par Xavier et TK ; les sections de Xavier et la section Objectifs sont des propositions à relire.

Référence commune pour toutes les parties prenantes, du board à l'équipe projet. Ce document fixe **le cadre
dans lequel un produit pertinent, faisable et bien structuré pourrait être développé** : les objectifs, le
problème, les hypothèses de départ, ce qui est dans le projet et ce qui n'y est pas, qui est concerné et sur
quels critères on décidera. Ce contenu reprend celui de l'Étude d'Opportunité et de la Charte du Projet de la
méthode PM² de la Commission européenne [1]. Le document ne conçoit pas le produit et ne présente aucun
résultat d'étude.

Les renvois `[n]` pointent vers les [sources](#-sources). Un choix sans source sérieuse est marqué _(hypothèse
d'équipe)_.

## 📖 Sommaire

- [Objectifs](#-objectifs)
- [Problème](#-problème)
- [Hypothèses initiales](#-hypothèses-initiales)
- [Périmètre et hors périmètre](#-périmètre-et-hors-périmètre)
- [Parties prenantes](#-parties-prenantes)
- [Critères du go/no-go](#-critères-du-gono-go)
- [Sources](#-sources)
- [Questions ouvertes et suites](#-questions-ouvertes-et-suites)

---

## 🎯 Objectifs

> ✍️ Antonin · **proposition à valider**, ajoutée le 29/11 : dans PM², la Charte du Projet fixe les objectifs
> (périmètre, durée, coût, qualité) dès la phase de lancement [1]

| #  | Objectif                                                                                                    | Mesure                                                                                                                                    | Échéance                                                                         |
| -- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| O1 | Remettre au board un dossier qui lui permet de décider du financement de la phase d'études                  | Dossier complet (cadrage, plan de recherche, PMP) remis                                                                                   | Jalon G0 : 13/12/2026                                                            |
| O2 | Confirmer ou infirmer chaque hypothèse à tester (H1 à H7) avant la décision produit                         | Une conclusion par hypothèse, appuyée sur une étude du T08                                                                                | Jalon G1 : ≈ M9                                                                  |
| O3 | En cas de go, lancer en France un réfrigérateur connecté conforme à la réglementation européenne applicable | Déclaration UE de conformité, AIPD réalisée, produit en vente, critères de fin de pilote remplis                                          | ≈ 30 mois après G0, **33 mois au plus** (marge de 3 mois) _(hypothèse d'équipe)_ |
| O4 | Garantir que le projet crée de la valeur pour l'entreprise                                                  | Valeur actuelle nette **positive** ; point mort atteint à **45 000 appareils vendus au plus** [budget](08-budget.md) _(seuil provisoire)_ | VAN calculée avant G1 (T17, étude 2)                                             |

---

## ❓ Problème

> ✍️ Antonin

### Côté entreprise

Une entreprise d'électroménager de taille moyenne voit ses marges sur les réfrigérateurs classiques se réduire
: la concurrence est forte et l'innovation stagne. Le conseil de direction envisage le **réfrigérateur
intelligent connecté** comme prochain levier de croissance, mais ne veut pas engager des millions sans réponse
à trois questions :

| Question                                     | Ce qu'il faut établir                                                                                     |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Existe-t-il un **réel besoin utilisateur** ? | Un problème vécu par des utilisateurs, assez fort pour justifier l'achat d'un produit plus cher.          |
| Le projet a-t-il du **sens business** ?      | Un prix, un volume et une marge compatibles avec l'investissement.                                        |
| Est-il **faisable** ?                        | Techniquement (briques, intégration, sécurité) et opérationnellement (production, conformité, livraison). |

L'entreprise n'a pas de méthode claire pour initier un projet au-delà de l'analyse de marché. Le problème à
résoudre ici est donc double : **structurer la phase d'idéation et de conception**, et **fournir au board les
éléments d'une décision go/no-go**.

### Côté utilisateur

L'espace du problème se décrit **indépendamment de la solution** : il faut comprendre le problème avant de
développer des solutions, plutôt que le supposer [2]. Avant de parler de réfrigérateur connecté, quelles
difficultés vivent les foyers ? Nous retenons trois irritants :

- **le gaspillage** : des produits oubliés au fond du réfrigérateur et jetés une fois périmés. Le problème est
  réel et suivi par les pouvoirs publics, et les ménages en sont l'un des principaux contributeurs [7]. Reste
  à savoir si les foyers veulent le résoudre avec un appareil (H1) ;
- **la charge mentale des courses** : savoir ce qui reste, ce qu'il faut racheter, quoi cuisiner _(hypothèse
  d'équipe)_ ;
- **la peur de la panne** : perdre ses denrées après une panne ou une coupure sans s'en rendre compte
  _(hypothèse d'équipe)_.

### Question ouverte : d'où vient la valeur ?

La réunion du 25/11 a fait apparaître deux lectures de la proposition de valeur :

| Lecture                | Ce que le produit apporte                                          | Fonctions associées                                    |
| ---------------------- | ------------------------------------------------------------------ | ------------------------------------------------------ |
| **Confort**            | Moins de gaspillage, courses et repas plus simples                 | Alertes de péremption, liste de courses, recettes      |
| **Fiabilité/sécurité** | Un appareil qui protège les denrées et reste sûr, même sans réseau | Mode de secours, alertes de température, données sûres |

Le cadrage **ne tranche pas** : c'est le rôle de la recherche utilisateur (T08). Seul le mode de secours est
acquis, comme socle retenu par l'équipe (voir les [hypothèses](#-hypothèses-initiales)).

---

## 🧭 Hypothèses initiales

> ✍️ Antonin (T05) · décisions de la réunion du 25/11, sourcées le 29/11

Le sujet ne donne ni la taille de l'entreprise, ni le marché, ni l'organisation de la fabrication : sans
hypothèses communes, chacun estimerait sur une base différente. Les hypothèses et les contraintes sont donc
consignées dans les documents du projet [1], puis vérifiées à chaque jalon avant d'engager davantage de
ressources [3]. On distingue deux natures d'hypothèses :

- les **hypothèses de cadre** sont **décidées** pour que toute l'équipe travaille sur la même base ;
- les **hypothèses à tester** portent sur le besoin et le marché : le plan de recherche (T08) doit les
  confirmer ou les infirmer, et le go/no-go en dépend.

Toutes restent **révisables** ; chaque changement est tracé dans l'historique des commits.

### Hypothèses de cadre retenues

Validation : ✅ confirmée · ⏳ en attente de confirmation.

| Thème                  | Hypothèse retenue                                                                                                                                                                                                             | Pourquoi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Impacte                                                         | Validation                     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | ------------------------------ |
| Taille de l'entreprise | ETI d'électroménager : ≈ 1 500 salariés, ≈ 400 M€ de chiffre d'affaires, usines en Europe.                                                                                                                                    | Une ETI compte de 250 à 4 999 salariés pour un chiffre d'affaires d'au plus 1,5 Md€ [4] : cela correspond à la « taille moyenne » du sujet. Les valeurs précises sont un choix _(hypothèse d'équipe)_.                                                                                                                                                                                                                                                                                                             | Budget (T17), rôles (T13)                                       | Antonin ✅ · Xavier ✅ · TK ⏳ |
| Marché cible           | Particuliers : foyers de **2 à 4 personnes**, urbains, équipés d'un smartphone, **France d'abord**. Le critère économique est la **marge unitaire**, pas le volume.                                                           | Les foyers de 2 à 4 personnes représentent ≈ 56 % des ménages ; les personnes seules (38,5 %) sont écartées en première approche, à tester (H7) [5]. 9 personnes sur 10 ont un smartphone, la condition est peu restrictive [6]. France d'abord : langue, réseau de distribution et SAV existants _(hypothèse d'équipe)_ ; la réglementation est européenne, donc une extension à l'UE ne changerait pas le cadre réglementaire [9][12][13][14]. Cible urbaine et marge plutôt que volume : _hypothèses d'équipe_. | Recherche utilisateur (T08), prix (T16)                         | Antonin ✅ · Xavier ✅ · TK ⏳ |
| Fonctions clés         | **Socle retenu** : un mode de secours, le froid ne dépend jamais du réseau. Les **fonctions de confort** sont des hypothèses à tester. La **caméra intérieure est reportée**.                                            | La norme européenne de cybersécurité de l'IoT grand public **recommande** (disposition 5.9, formulée en « should ») que l'appareil reste opérationnel et fonctionnel localement sans réseau [8]. Le caractère obligatoire du socle est donc un **choix de l'équipe**, pas une exigence de la norme. Caméra : principes de minimisation et de protection dès la conception [9] ; risque aggravant, le contenu filmé peut révéler indirectement des données de santé ou des convictions religieuses, que la CJUE range parmi les données sensibles [11].                                                                                                             | Faisabilité (T08), ressources (T15), coût (T16)                 | Antonin ✅ · Xavier ✅ · TK ⏳ |
| Fabrication            | Hybride : réfrigérateur assemblé en interne, électronique sous-traitée, logiciel en interne ou par un prestataire. **Hébergement cloud** : dépense récurrente (opex), hébergeur sous-traitant au sens du RGPD.                | L'entreprise maîtrise le froid et l'assemblage, pas l'électronique embarquée ni le logiciel connecté _(hypothèse d'équipe, à étayer en T06)_. Tout sous-traitant qui traite des données pour le compte de l'entreprise doit être lié par un contrat (art. 28) [9].                                                                                                                                                                                                                                                 | Production (T12), ressources (T15), budget (T17), risques (T18) | Antonin ✅ · Xavier ✅ · TK ⏳ |
| Horizon                | Lancement ≈ **30 mois** après G0 : idéation et conception ≈ 9 mois, prototypage et évaluation de conformité ≈ 9 mois, industrialisation ≈ 9 mois, lancement ≈ 3 mois (précédé de 3 mois de préparation en parallèle de l'industrialisation, voir le Gantt), avec une **phase pilote** auprès d'un public restreint. | Aucune donnée publique fiable sur la durée de développement d'un électroménager connecté _(hypothèse d'équipe)_. Le pilote correspond à l'étape de test et de validation qui précède le lancement dans Stage-Gate [3]. Avec un lancement vers mi-2029, le produit sera soumis au CRA et au Data Act [13][14].                                                                                                                                                                                                      | Feuille de route (T09), Gantt (T10), budget (T17)               | Antonin ✅ · Xavier ✅ · TK ⏳ |

**Alternatives écartées le 25/11 (détail dans l'historique des commits) :**

- entreprise de ≈ 300 salariés
- fabrication entièrement sous-traitée à un fabricant (ODM)
- calendrier agressif de 18 mois.

### Hypothèses à tester

| #   | Hypothèse                                                                                                                                  | Pourquoi elle est incertaine                                                                                                                              | Étude qui la teste (T08)                        | Axe du go/no-go           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ------------------------- |
| H1  | Les foyers ciblés veulent réduire leur gaspillage et simplifier leurs courses.                                                             | Le gaspillage est réel [7], mais un irritant réel n'implique pas l'envie de le résoudre avec un appareil.                                                 | Recherche utilisateur                           | Besoin utilisateur        |
| H2  | La fiabilité (mode de secours, alertes) a de la valeur pour les particuliers.                                                              | **Non démontré** : les attaques évoquées en réunion visent des installations professionnelles. Le socle de cybersécurité est exigé par le RED et le CRA [12][13] ; la norme [8] recommande en plus le fonctionnement local. | Recherche utilisateur                           | Besoin utilisateur        |
| H3  | Les foyers acceptent de payer plus cher qu'un réfrigérateur classique de même gamme.                                                       | Le coût est l'un des principaux freins à l'adoption de la maison connectée [16].                                                                          | Étude de marché + recherche utilisateur         | Sens business             |
| H4  | Un prix qui dégage une marge unitaire positive reste compétitif face à l'offre existante.                                                  | Coût de revient de l'électronique et du cloud encore inconnu.                                                                                             | Analyse concurrentielle + étude de marché       | Sens business             |
| H5  | Les utilisateurs acceptent de confier leurs données (consommation, habitudes) s'ils gardent le contrôle et ont confiance dans la sécurité. | Le contrôle et la sécurité sont des freins identifiés à l'adoption de la maison connectée [16].                                                           | Recherche utilisateur + analyse d'impact RGPD   | Besoin, faisabilité opér. |
| H6  | Les briques (capteurs, connectivité, cloud) s'intègrent avec un mode de secours fiable.                                                    | L'intégration électronique et logiciel est nouvelle pour l'entreprise.                                                                                    | Faisabilité technique (test du mode de secours) | Faisabilité technique     |
| H7  | Les foyers de 2 à 4 personnes sont une cible plus intéressante que les personnes seules.                                                   | Les personnes seules sont le premier type de ménage (38,5 %) [5] ; leur exclusion repose sur la taille et le prix des appareils _(hypothèse d'équipe)_.   | Étude de marché + recherche utilisateur         | Sens business             |

---

## 🔲 Périmètre et hors périmètre

> ✍️ Xavier · proposition rédigée par Antonin à partir des pistes de Xavier, **à relire**

On distingue le périmètre de **notre mission** (ce que nous produisons) et celui du **produit** (ce que la V1
contiendrait si le projet était lancé). Le périmètre fait partie des objectifs que fixe la Charte du Projet
[1].

### Mission

| Dans le périmètre                                                                 | Hors périmètre                                                                        |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Cadrage, plan de recherche et feuille de route de l'idéation et de la conception  | **Réaliser** les études (enquêtes, entretiens, tests) : on les définit sans les mener |
| Plan de management de projet : planning, ressources, compétences, budget, risques | Conception détaillée du produit, prototype, développement logiciel                    |
| Communications interne et exécutive pour préparer la décision                     | La décision elle-même : elle appartient au board                                      |

### Produit V1

| Dans le périmètre                                                                      | Hors périmètre                                                            |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Réfrigérateur connecté pour les **particuliers**, vendu en **France**                  | Clients **entreprises** (restauration, commerces) : piste d'élargissement |
| **Mode de secours** : le froid fonctionne sans réseau ni application [8]               | Autres pays au lancement : Europe de l'Ouest dans un second temps         |
| Suivi de la température et de la consommation, alertes, application mobile             | **Caméra intérieure** : reportée (minimisation des données) [9][11]       |
| Fonctions de confort (péremption, liste de courses, recettes), **sous réserve de T08** | Services tiers intégrés (commande ou livraison de courses)                |
| Phase pilote auprès d'un public restreint avant le lancement général                   |                                                                           |

### Contraintes connues

| Contrainte                         | Ce qu'elle impose                                                                                                                                                                                                                                           | Date                                                              | Source                |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | --------------------- |
| Marquage CE (RED 2014/53/UE)       | Sécurité, compatibilité électromagnétique et usage du spectre radio ; exigences de cybersécurité pour les équipements connectés                                                                                                                             | Cybersécurité en application depuis août 2025, reprise par le CRA | [12]                  |
| Écoconception et étiquette énergie | Exigences d'efficacité énergétique et étiquetage spécifiques aux réfrigérateurs                                                                                                                                                                             | En vigueur                                                        | [15]                  |
| Cyber Resilience Act               | Sécurité des produits connectés sur tout leur cycle de vie, signalement des vulnérabilités ; la plupart des produits relèvent d'une **auto-évaluation** du fabricant                                                                                        | Signalement : 11/09/2026 · obligations principales : 11/12/2027   | [13]                  |
| Data Act                           | Produit conçu pour que l'utilisateur accède aux données qu'il génère (accès dès la conception)                                                                                                                                                              | Produits mis sur le marché à partir du 12/09/2026                 | [14]                  |
| RGPD                               | Minimisation et protection dès la conception, contrat avec l'hébergeur (art. 28), pas de données sensibles ; **AIPD très probablement obligatoire** (au moins 2 des 9 critères remplis : usage innovant, données très personnelles), à confirmer par le DPO | Avant la mise en service                                          | [9][10]               |
| Mode de secours                    | **Recommandation** de la norme [8], retenue comme règle de conception par l'équipe : aucune fonction connectée ne doit pouvoir empêcher le froid ; redémarrage propre après une coupure                                                                                                                                                          | Dès la conception                                                 | [8]                   |
| Horizon et économie                | Lancement ≈ 30 mois après G0 ; marge unitaire positive au prix visé                                                                                                                                                                                         | —                                                                 | _hypothèses d'équipe_ |

---

## 👥 Parties prenantes

> ✍️ Xavier · proposition rédigée par Antonin à partir des pistes de Xavier, **à relire**

Rôle **RACI** pour le dossier de cadrage et la décision go/no-go [18] : **R** réalise · **A** approuve et
répond du résultat (un seul par livrable) · **C** consulté · **I** informé. PM² utilise une variante, RCmSCI,
qui ajoute un rôle « support » [1]. La liste elle-même est propre au projet _(hypothèse d'équipe)_.

| Partie prenante                         | Rôle dans le projet                                                                                            | Intérêt / attente                                  | Influence | RACI |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | --------- | ---- |
| Board (conseil de direction)            | Décide du go/no-go et du financement                                                                           | Retour sur investissement, risque maîtrisé         | Forte     | A    |
| Direction générale (sponsor)            | Porte le projet devant le board, arbitre les priorités                                                         | Relancer la croissance sans fragiliser l'existant  | Forte     | C    |
| Équipe projet (chef de projet et cœur)  | Cadre, planifie et rédige le dossier                                                                           | Objectifs clairs, ressources et décisions à temps  | Moyenne   | R    |
| R&D froid                               | Conçoit le réfrigérateur et le mode de secours                                                                 | Intégration propre de l'électronique               | Moyenne   | C    |
| Équipe logiciel / prestataire           | Développe l'application et le cloud                                                                            | Exigences stables, choix techniques                | Moyenne   | C    |
| Sous-traitant électronique              | Fournit capteurs et connectivité                                                                               | Volumes et délais prévisibles                      | Moyenne   | C    |
| Hébergeur cloud                         | Héberge les données et les services                                                                            | Contrat clair, sous-traitance RGPD [9]             | Faible    | I    |
| Achats                                  | Sélectionne les fournisseurs, négocie                                                                          | Coûts, délais, sécurité d'approvisionnement        | Moyenne   | C    |
| Usine / production                      | Industrialise et assemble                                                                                      | Produit fabricable sans tout réorganiser           | Moyenne   | C    |
| Qualité et conformité                   | Prépare l'évaluation de conformité CE avec un laboratoire d'essais, et un organisme notifié si requis [12][13] | Exigences connues tôt, essais planifiés            | Forte     | C    |
| DPO / juridique                         | Conformité RGPD, AIPD, contrats [9][10]                                                                        | Protection des données dès la conception           | Forte     | C    |
| Marketing                               | Positionnement, prix, lancement                                                                                | Une proposition de valeur claire et différenciante | Moyenne   | C    |
| Distributeurs (enseignes, e-commerce)   | Vendent le produit                                                                                             | Marge, argumentaire de vente, peu de retours       | Moyenne   | C    |
| SAV                                     | Dépanne et accompagne les clients                                                                              | Produit fiable, diagnostic à distance              | Faible    | I    |
| Autorités (marché unique, CNIL)         | Fixent et contrôlent les règles de mise sur le marché et de protection des données                             | Conformité                                         | Forte     | C    |
| Utilisateurs finaux et testeurs pilotes | Achètent et utilisent ; testent pendant le pilote                                                              | Utilité réelle, prix, fiabilité, vie privée        | Moyenne   | C    |

### Grille pouvoir / intérêt

Outil standard de l'analyse des parties prenantes [18] :

|                    | **Intérêt faible**                    | **Intérêt fort**                                                                                                  |
| ------------------ | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Pouvoir fort**   | **Satisfaire** : autorités (CE, CNIL) | **Gérer de près** : board, direction générale, qualité-conformité, DPO                                            |
| **Pouvoir faible** | **Surveiller** : hébergeur cloud, SAV | **Informer** : équipe projet, R&D, logiciel, sous-traitant, achats, usine, marketing, distributeurs, utilisateurs |

Cette grille sert de point de départ aux communications (T22 interne, T23 exécutive) et à la liste des rôles
(T13).

---

## 🚦 Critères du go/no-go

> ✍️ Antonin · règle validée le 25/11, complétée le 29/11 · seuils **provisoires** à calibrer après la veille
> (T06)

### Qui décide, quand, sur quoi

Le go/no-go est une décision **du board**, prise à un jalon précis, sur un dossier remis à l'avance. Dans PM²,
chaque phase se termine par un point de contrôle où le comité de pilotage approuve le passage à la suivante ;
si l'Étude d'Opportunité ou la Charte du Projet n'est pas approuvée, le projet est clôturé. L'Étude
d'Opportunité est réexaminée aux étapes critiques pour vérifier que le projet doit être poursuivi [1]. Chaque
jalon est un point de décision go/kill et d'allocation des ressources [3].

Notre dossier sera remis le 13/12, mais les critères ci-dessous se mesurent avec les **résultats des études**,
qui seront menées plus tard. Nous proposons donc plusieurs points de décision (**proposition à valider**,
détaillés dans la [feuille de route](03-feuille-de-route.md) et repris dans le Gantt T10) :

| Jalon  | Quand                                    | Décision                                                                         |
| ------ | ---------------------------------------- | -------------------------------------------------------------------------------- |
| **G0** | Remise de ce dossier au board            | Financer la phase d'idéation et de conception, dont les études de T08            |
| PC1    | Fin de la découverte (≈ M4)              | Point de contrôle : le besoin est-il confirmé ? Poursuivre, compléter ou arrêter |
| **G1** | Fin de la conception (≈ M9)              | **Go/no-go produit** sur les 4 axes ci-dessous                                   |
| **G2** | Fin du prototypage (≈ mois 18)           | Conformité démontrée (essais, dossier technique) : passage à l'industrialisation |
| **G3** | Fin de la phase pilote (critères en T10) | Passage au lancement général                                                     |

### Critères par axe

Les critères portent à la fois sur la maturité du projet et sur sa valeur [3]. Chaque axe a un **seuil de go**
et un **plancher de no-go** ; ce découpage en deux niveaux est notre construction _(hypothèse d'équipe)_.

| Axe                        | Indicateur                                                                                         | Seuil de go (provisoire)                                                                                                                             | Plancher de no-go                                    | Étude (T08)                   |
| -------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------------------------- |
| Besoin utilisateur         | **Consentement à payer** le surcoût visé, mesuré par une méthode incitative plutôt que déclarative | Une majorité (**> 50 %**, _hypothèse d'équipe_) accepte le surcoût, après correction du biais hypothétique (≈ 21 % de surestimation en moyenne) [17] | Aucun consentement à payer le surcoût                | Recherche utilisateur         |
| Sens business              | Valeur actuelle nette et délai de retour sur investissement ; marge unitaire au prix visé          | **VAN positive** et ROI dans l'horizon, chiffrés en T17 [1][3]                                                                                       | Marge unitaire nulle ou négative                     | Étude de marché + concurrence |
| Faisabilité technique      | Disponibilité des briques ; **test du mode de secours** ; maîtrise des données                     | Briques disponibles ; appareil fonctionnel localement sans réseau et redémarrage propre après coupure (recommandation 5.9 de [8], retenue par l'équipe) ; données personnelles maîtrisées          | Verrou technique ou faille de sécurité sans solution | Faisabilité technique         |
| Faisabilité opérationnelle | Conformité au marquage CE, au CRA, au Data Act et au RGPD (dont l'AIPD)                            | Conformité démontrable avant la fin du prototypage (≈ mois 18, _hypothèse d'équipe_) [10][12][13][14][15]                                            | Exigence impossible à satisfaire dans les délais     | Faisabilité technique + T12   |

### Règle de décision

Validée le 25/11, complétée le 29/11 avec les issues de Stage-Gate (Go, Kill, Hold, Recycle) [3] :

| Décision                    | Quand                                                               |
| --------------------------- | ------------------------------------------------------------------- |
| **Go**                      | Les quatre axes atteignent leur seuil                               |
| **No-go**                   | Un seul axe est sous son plancher                                   |
| **Reporter / retravailler** | Les données ne permettent pas de juger un axe : on complète l'étude |
| **Go conditionnel**         | Les autres cas, avec un plan d'atténuation _(hypothèse d'équipe)_   |

---

## 📚 Sources

Consultées le 29/11/2026 et vérifiées par l'équipe. Toutes les sources citées sont en accès libre. Les numéros
sont ceux du [registre des sources](../sources/README.md).

**Méthode de projet**

1. Commission européenne, Centre d'excellence en gestion de projets (CoEPM²), _Méthodologie de Gestion de
   Projet PM², Guide 3.1_, Office des publications de l'Union européenne, 2025, licence CC BY 4.0, doi
   10.2799/3054356. Sections utilisées : 3.2.6 (points de contrôle), 4.12 (RAM), 5.3 (Étude d'Opportunité),
   5.4 (Charte du Projet), 5.5 (point de contrôle RfP), 6.2 (Manuel du Projet).
   [op.europa.eu](https://op.europa.eu/en/publication-detail/-/publication/97cc2f12-c648-11ee-95d9-01aa75ed71a1/language-fr)
   · [copie locale](../sources/pm2-guide-3.1-fr.pdf)
2. Design Council, _Framework for Innovation (Double Diamond)_, en ligne.
   [designcouncil.org.uk](https://www.designcouncil.org.uk/our-resources/framework-for-innovation/)
3. R. G. Cooper, Stage-Gate International, _The Stage-Gate Model: An Overview_, en ligne.
   [stage-gate.com](https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/)

**Données sur l'entreprise et le marché**

4. INSEE, _Définition : entreprise de taille intermédiaire (ETI)_, 2020.
   [insee.fr](https://www.insee.fr/fr/metadonnees/definition/c2034)
5. INSEE, _Ménages selon la taille en 2022_, recensement 2022, publié en 2025.
   [insee.fr](https://www.insee.fr/fr/statistiques/2012714)
6. Crédoc pour l'Arcep, l'Arcom, le CGE et l'ANCT, _Baromètre du numérique, édition 2025_, 2025.
   [arcep.fr](https://www.arcep.fr/cartes-et-donnees/nos-publications-chiffrees/barometre-du-numerique/le-barometre-du-numerique-edition-2025.html)
7. Ministère de la Transition écologique, _Gaspillage alimentaire_, mis à jour en 2026.
   [ecologie.gouv.fr](https://www.ecologie.gouv.fr/politiques-publiques/gaspillage-alimentaire)

**Normes et réglementation**

8. ETSI, _EN 303 645 V3.1.3 — Cyber Security for Consumer Internet of Things: Baseline Requirements_,
   disposition 5.9, 2024.
   [etsi.org](https://www.etsi.org/deliver/etsi_en/303600_303699/303645/03.01.03_60/en_303645v030103p.pdf)
9. Union européenne, _Règlement (UE) 2016/679 (RGPD)_, art. 5, 9, 25, 28 et 35, texte publié par la
   CNIL, 2016. [cnil.fr](https://www.cnil.fr/fr/reglement-europeen-protection-donnees)
10. CNIL, _Ce qu'il faut savoir sur l'analyse d'impact relative à la protection des données (AIPD)_, en ligne.
    [cnil.fr](https://www.cnil.fr/fr/ce-quil-faut-savoir-sur-lanalyse-dimpact-relative-la-protection-des-donnees-dpia)
11. Cour de justice de l'UE, _Arrêt C-184/20, OT c. Vyriausioji tarnybinės etikos komisija_, communiqué de
    presse, 1er août 2022.
    [curia.europa.eu](https://curia.europa.eu/jcms/upload/docs/application/pdf/2022-08/cp220133fr.pdf)
12. Commission européenne (DG GROW), _Radio Equipment Directive (RED)_, en ligne.
    [single-market-economy.ec.europa.eu](https://single-market-economy.ec.europa.eu/sectors/electrical-and-electronic-engineering-industries-eei/radio-equipment-directive-red_en)
13. Commission européenne, _Cyber Resilience Act_ et _CRA conformity assessment_, en ligne.
    [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act) ·
    [conformité](https://digital-strategy.ec.europa.eu/en/policies/cra-conformity-assessment)
14. Commission européenne, _Data Act_, en ligne ; Competition and Consumer Protection Commission (Irlande),
    _EU Data Act_, 2026.
    [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/data-act) ·
    [ccpc.ie](https://www.ccpc.ie/enforcement-and-regulation/data-regulation/eu-data-act)
15. Commission européenne, _Règlement (UE) 2019/2019 (écoconception des appareils de réfrigération)_ et
    _Règlement délégué (UE) 2019/2016 (étiquetage énergétique)_, 2019.
    [eur-lex.europa.eu](https://eur-lex.europa.eu/eli/reg/2019/2019/oj) ·
    [eur-lex.europa.eu](https://eur-lex.europa.eu/eli/reg_del/2019/2016/oj)

**Études sur les utilisateurs**

16. N. Balta-Ozkan, R. Davidson, M. Bicket et L. Whitmarsh, « Social barriers to the adoption of smart homes
    », _Energy Policy_, vol. 63, p. 363-374, 2013.
    [researchportal.bath.ac.uk](https://researchportal.bath.ac.uk/en/publications/social-barriers-to-the-adoption-of-smart-homes/)
17. K. M. Schmidt et T. H. A. Bijmolt, « Accurately measuring willingness to pay for consumer goods: a
    meta-analysis of the hypothetical bias », _Journal of the Academy of Marketing Science_, vol. 48, p.
    499-518, 2020. [link.springer.com](https://link.springer.com/article/10.1007/s11747-019-00666-6)

**Parties prenantes**

18. A. Oguz, _Project Management_, 2e édition, chapitre 5 « Stakeholder Management », Cleveland State
    University (manuel libre), en ligne.
    [pressbooks.ulib.csuohio.edu](https://pressbooks.ulib.csuohio.edu/projectmanagement2ndedition/chapter/5-2-stakeholder-analysis/)

---

## 🔜 Questions ouvertes et suites

| Question ouverte                                                | Qui          | Où / quand                  |
| --------------------------------------------------------------- | ------------ | --------------------------- |
| Confirmer les 5 hypothèses de cadre (remplacer les ⏳)          | Xavier, TK   | relecture de la PR          |
| Valider les objectifs 01 à 04                                   | Tous         | relecture de la PR          |
| Relire et amender les sections périmètre et parties prenantes   | Xavier       | relecture de la PR          |
| Vérifier les sources sur la sécurité avant de les citer         | TK           | veille (T06)                |
| Étayer la fabrication hybride (pratiques des concurrents)       | TK           | veille (T06)                |
| Calibrer les seuils chiffrés du go/no-go                        | Antonin + TK | après T06                   |
| Fixer la durée et les critères de la phase pilote               | Antonin      | Gantt (T10)                 |
| Chiffrer le coût récurrent du cloud, la VAN et le ROI           | TK + Antonin | budget (T17)                |
| Trancher la proposition de valeur : confort ou fiabilité        | —            | recherche utilisateur (T08) |
### Mise à jour de la veille réglementaire et technique

La veille ajoute quatre références officielles au registre : écoconception et étiquette énergie des réfrigérateurs
[23][26], cybersécurité des objets connectés grand public [24], et enjeux de confidentialité des objets connectés
[25]. Ces références deviennent des contraintes à vérifier dans les études T08 et dans le futur PMP ; elles ne
constituent pas encore une preuve de faisabilité ou de conformité du produit.
## Hypothèse de marché à vérifier

> **Hypothèse provisoire — T06/T08 :** les foyers urbains de 2 à 4 personnes équipés d'un smartphone pourraient
> constituer le premier segment à interroger, car les fonctions de suivi des stocks et d'alertes semblent y avoir
> une utilité potentielle. Cette formulation n'est pas une conclusion de marché : elle doit être testée par des
> entretiens et comparée à d'autres segments, notamment les personnes seules et les familles nombreuses.
