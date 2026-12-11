# 👤 Profils et compétences

> **Statut** : 📝 version de travail (T13, T14), rédigée les 09 et 10/12/2026 à partir du Gantt V1. Elle donne
> la liste des rôles du projet, les corrections à apporter au Gantt et une fiche persona par rôle.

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

| Rôle                              | Entrées du Gantt regroupées      | Lignes du Gantt V1            | Lignes ajoutées par les corrections                               |
| --------------------------------- | -------------------------------- | ----------------------------- | ----------------------------------------------------------------- |
| Chef de projet                    | Chef de projet                   | 2.1, 6.1 à 6.6                | —                                                                 |
| Conception                        | R&D                              | 2.2, 2.5, 2.6, 3.2            | 4.1, 4.3                                                          |
| Connectivité                      | Logiciel, Sécurité               | 2.5, 3.3, 3.4                 | 6.8 (nouvelle)                                                    |
| Protection des données (DPO)      | DPO                              | 2.6, 3.6                      | 2.4, 2.5, 3.3, 3.5, 5.2, contrat avec l'hébergeur (nouvelle)      |
| Industrialisation                 | Achats, Production, Qualité, SAV | 3.1, 3.7, 4.1 à 4.5, 4.7, 5.2 | montée en cadence (nouvelle), contrat avec l'hébergeur (nouvelle) |
| Produit et expérience utilisateur | Produit, UX                      | 2.4, 2.6, 3.5, 5.2            | 2.2                                                               |
| Marketing                         | Études, Marketing, Commercial    | 2.2, 4.6, 5.1, 5.4, 6.7       | 2.6                                                               |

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

| #   | Ligne                          | Correction proposée                                                                                                                                                                                | Raison                                                                                                                                                                                                                                                                                                                                                         |
| --- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 6.3                            | « Dossier de décision et communication **au comité de pilotage** pour PC1 »                                                                                                                        | C'est le comité de pilotage qui décide en PC1 (2.3), pas le Board.                                                                                                                                                                                                                                                                                             |
| 2   | 4.1, 4.3                       | Ajouter R&D en second rôle                                                                                                                                                                         | 4.1 : passage de relais entre la conception et la production. 4.3 : corriger les défauts que révèle la présérie. La conception pour la fabrication (DFM) associe concepteurs, production, qualité et achats pour réduire coûts et défauts [23].                                                                                                                |
| 3   | 3.4 ; nouvelle ligne 6.8       | Renommer 3.4 « Sécurité du produit : exigences du CRA ». Créer 6.8 « Gestion des vulnérabilités (CRA), se poursuit après le lancement », rôle Sécurité, du 04/10/2027 (début de 3.4) au 03/07/2029 | La gestion des vulnérabilités ne s'arrête pas à la fin du prototypage : le CRA l'impose pendant toute la période d'assistance du produit [13]. Dans le Gantt, « en continu » s'arrête à la fin du projet.                                                                                                                                                      |
| 4   | 2.4, 2.5, 3.3, 3.5, 5.2        | Ajouter DPO en second rôle                                                                                                                                                                         | Protection des données dès la conception (RGPD, art. 25) [9] : le DPO intervient à chaque étape où un traitement de données est décidé ou commence (exigences, architecture, application et cloud, tests avec des utilisateurs, pilote).                                                                                                                       |
| 5   | nouvelle ligne en phase 5      | « Montée en cadence et constitution des stocks », rôle Production, de la fin de 4.7 jusqu'au lancement général (5.4)                                                                               | La présérie ne produit que quelques appareils pour valider la ligne, pas le stock d'un lancement national. La montée en cadence est le passage progressif d'une production réduite au rythme de série [24]. Voir ci-dessous.                                                                                                                                   |
| 6   | 2.2                            | Ajouter UX en second rôle                                                                                                                                                                          | L'étude des utilisateurs relève de la recherche utilisateur [21]. En 2.4, l'UX rédige les personas et les exigences : si elle n'a pas participé aux études de 2.2, elle travaille à partir de comptes rendus et une partie des observations se perd.                                                                                                           |
| 7   | 2.6                            | Ajouter Études en second rôle                                                                                                                                                                      | La mesure du consentement à payer est une étude de marché, qui sert à fixer le prix [17].                                                                                                                                                                                                                                                                      |
| 8   | 2.6, 6.4                       | Retirer « VAN » de 2.6 ; renommer 6.4 « Dossier de décision pour G1 (dont calcul de la VAN) »                                                                                                      | Le chef de projet calcule la VAN avec l'appui de la direction financière, à partir des résultats des autres rôles (coûts, consentement à payer), et la présente au Board pour G1. Le Board décide, il ne calcule pas.                                                                                                                                          |
| 9   | 3.6 ; nouvelle ligne après 3.6 | Renommer 3.6 « AIPD finale » (rôle DPO). Créer « Contrat avec l'hébergeur (RGPD art. 28) », rôles Achats, DPO, aux mêmes dates que 3.6                                                             | Le contrat lie l'entreprise, responsable du traitement, à l'hébergeur, son sous-traitant (art. 28) : les Achats le négocient, comme pour tout fournisseur. Le DPO conseille et vérifie qu'il contient les clauses obligatoires, il ne le négocie pas (art. 39) [9]. Une seule ligne ne permettait pas d'indiquer le rôle principal de chacune des deux tâches. |

**Précision sur la correction 5.** Avant G3, on produit **un tiers à la moitié du stock**, sur décision du
comité de pilotage ; la production complète reprend après G3 _(hypothèse d'équipe)_. Ce choix limite la
perte si la phase pilote révèle un problème matériel ou logiciel, sans retarder le lancement ni le
marketing. La décision est portée par une instance, et non laissée à la production seule.

## 🪪 Fiches personas

Une fiche par rôle, au même format : profil type, moment où le rôle intervient, responsabilités principales,
compétences clés, état d'esprit attendu et contribution au projet. Les prénoms sont fictifs ; les profils
types (formation, expérience) sont des _hypothèses d'équipe_, à confirmer lors de l'estimation des
ressources (T15) et des salaires (T16). Les lignes du Gantt tiennent compte des corrections proposées
ci-dessus.

| #   | Persona | Rôle                              | Phases     |
| --- | ------- | --------------------------------- | ---------- |
| 1   | Hélène  | Chef de projet                    | 2 à 6      |
| 2   | Karim   | Conception                        | 2, 3, 4    |
| 3   | Thomas  | Connectivité                      | 2, 3, 6    |
| 4   | Nadia   | Protection des données (DPO)      | 2, 3, 5    |
| 5   | Marc    | Industrialisation                 | 3, 4, 5    |
| 6   | Léa     | Produit et expérience utilisateur | 2, 3, 5    |
| 7   | Julien  | Marketing                         | 2, 4, 5, 6 |

<div style="page-break-after: always;"></div>

### 1 · Hélène, cheffe de projet (chef de projet)

**Profil type** : Ingénieure ou diplômée d'école de commerce, plus de 10 ans de gestion de projets de produits grand public, formée à une méthode de projet (PM²) _(hypothèse d'équipe)_

**Intervient** : Pendant tout le projet (M0 → M30) · lignes 2.1, 6.1 à 6.6

**Responsabilités principales**

- Préparer les études de la Découverte (2.1) et lancer l'équipe projet (6.2).
- Piloter le projet : planning, budget, risques, réunions du comité de pilotage (6.1).
- Préparer les dossiers de décision de PC1, G1, G2 et G3 (6.3 à 6.6), dont le calcul de la VAN pour G1,
  avec l'appui de la direction financière.
- Coordonner les six autres rôles, arbitrer ce qui relève de sa délégation et faire remonter le reste aux
  instances de décision.

**Compétences clés**

- Méthode de projet par étapes et jalons de décision [1].
- Pilotage budgétaire (dépenses ponctuelles et récurrentes, VAN) et gestion des risques.
- Animation d'une équipe pluridisciplinaire ; écrits clairs pour une direction.

**État d'esprit** : neutre entre les rôles ; préfère annoncer un problème tôt plutôt que le découvrir à un
jalon ; ne décide pas à la place du Board ou du comité de pilotage.

**Contribution au projet** : chaque jalon est franchi avec un dossier complet et à jour (Gantt, registre
des risques, budget), ce qui permet au Board de continuer à investir ou d'arrêter en connaissance de
cause.

<div style="page-break-after: always;"></div>

### 2 · Karim, responsable conception (R&D)

**Profil type** : Ingénieur en thermique ou en électronique, expérience du froid domestique et du prototypage _(hypothèse d'équipe)_

**Intervient** : Idéation, prototypage, industrialisation (M1 → M26) · lignes 2.2, 2.5, 2.6, 3.2, 4.1, 4.3

**Responsabilités principales**

- Mener l'étude de faisabilité technique de la Découverte (2.2).
- Concevoir l'architecture du produit et estimer son coût (2.5), puis tester le concept, dont le mode de
  secours (2.6).
- Réaliser le prototype fonctionnel : froid, électronique, mode de secours (3.2).
- Passer le relais à la production (4.1) et corriger les défauts que révèle la présérie (4.3).

**Compétences clés**

- Froid et thermique, électronique embarquée, conception assistée par ordinateur.
- Prototypage et essais.
- Conception pour la fabrication (DFM), avec la production, la qualité et les achats [23].

**État d'esprit** : pense à la fabrication dès les premiers croquis ; tient pour non négociable que le
froid fonctionne sans connexion.

**Contribution au projet** : un prototype qui démontre le positionnement « connecté, mais sûr » (le froid
ne dépend jamais d'Internet), base des décisions G1 et G2.

<div style="page-break-after: always;"></div>

### 3 · Thomas, responsable connectivité (logiciel, sécurité)

**Profil type** : Ingénieur logiciel spécialisé dans les objets connectés, formé à la cybersécurité _(hypothèse d'équipe)_

**Intervient** : Idéation, prototypage, puis jusqu'à la fin du projet (M5 → M30) · lignes 2.5, 3.3, 3.4, 6.8

**Responsabilités principales**

- Concevoir l'architecture logicielle et la connexion du produit (2.5).
- Développer l'application mobile et le cloud en version prototype (3.3).
- Traduire les exigences du Cyber Resilience Act en choix techniques : sécurité dès la conception, mises à
  jour de sécurité (3.4) [13].
- Gérer les vulnérabilités pendant tout le projet et préparer leur suivi après le lancement (6.8) [13].
- Fournir au DPO les éléments techniques de l'AIPD et du contrat avec l'hébergeur.

**Compétences clés**

- Développement embarqué, mobile et cloud.
- Sécurité : chiffrement, authentification, mises à jour à distance, gestion des vulnérabilités.
- Connaissance du CRA ; collecte limitée aux données nécessaires, dès la conception.

**État d'esprit** : considère la sécurité comme un travail continu, pas comme une étape ; vérifie que le
produit reste sûr quand la connexion tombe.

**Contribution au projet** : une partie connectée conforme au CRA, qui rend crédible la promesse de
sécurité du produit face aux cyberattaques récentes contre les équipements connectés.

<div style="page-break-after: always;"></div>

### 4 · Nadia, déléguée à la protection des données (DPO)

**Profil type** : Juriste du numérique ou profil technique formé au RGPD, certifiée DPO _(hypothèse d'équipe)_

**Intervient** : Idéation, prototypage, phase pilote · lignes 2.4, 2.5, 2.6, 3.3, 3.5, 3.6, contrat avec l'hébergeur, 5.2

**Responsabilités principales**

- Informer et conseiller l'équipe sur ses obligations, et contrôler le respect du RGPD (art. 39) [9].
- Veiller à la protection des données dès la conception : exigences (2.4), architecture (2.5), application
  et cloud (3.3) (art. 25) [9].
- Conseiller sur l'analyse d'impact (AIPD) et en vérifier l'exécution (2.6, 3.6).
- Vérifier que le contrat avec l'hébergeur contient les clauses obligatoires (art. 28) [9].
- Vérifier l'information et le consentement des participants aux tests (3.5) et à la phase pilote (5.2).
- Être le point de contact de la CNIL.

**Compétences clés**

- RGPD : principes (art. 5), données sensibles (art. 9), sous-traitance (art. 28), AIPD (art. 35).
- Culture technique suffisante pour dialoguer avec la Connectivité.
- Pédagogie : expliquer une règle et sa raison à des non-juristes.

**État d'esprit** : indépendante (art. 38) [9] ; intervient tôt pour conseiller plutôt que tard pour
bloquer ; sur la sécurité du produit au sens du CRA et sur la déclaration UE de conformité, elle est
consultée mais ne réalise pas.

**Contribution au projet** : un produit qui collecte le moins de données possible et sait le justifier ;
le volet conformité des dossiers G1 et G2.

<div style="page-break-after: always;"></div>

### 5 · Marc, responsable industrialisation (achats, production, qualité, SAV)

**Profil type** : Ingénieur en génie industriel, expérience de l'électroménager _(hypothèse d'équipe)_

**Intervient** : Prototypage, industrialisation, lancement (M9 → M30) · lignes 3.1, contrat avec l'hébergeur, 3.7, 4.1 à 4.5, 4.7, 5.2, montée en cadence

**Responsabilités principales**

- Choisir les fournisseurs électroniques (3.1), puis négocier les contrats et l'approvisionnement de série
  (4.2).
- Négocier le contrat avec l'hébergeur du cloud, vérifié par le DPO.
- Mener les essais de conformité (équipements radio, écoconception, étiquette énergie) et constituer le
  dossier technique (3.7).
- Mettre en place l'outillage et la ligne d'assemblage (4.1), valider la présérie (4.3, 4.7) et établir la
  déclaration UE de conformité (4.4).
- Préparer le SAV et former les techniciens (4.5), puis assurer le SAV de la phase pilote (5.2).
- Organiser la montée en cadence et la constitution des stocks avant le lancement général [24].

**Compétences clés**

- Méthodes industrielles, achats, logistique.
- Qualité et marquage CE.
- Conception pour la fabrication (DFM) [23] et montée en cadence [24].

**État d'esprit** : anticipe les délais des fournisseurs ; refuse de lancer la série tant que la présérie
n'est pas validée.

**Contribution au projet** : un produit fabriqué en série, conforme et réparable, en quantité suffisante
pour le lancement.

<div style="page-break-after: always;"></div>

### 6 · Léa, responsable produit et expérience utilisateur (produit, UX)

**Profil type** : Responsable produit avec une expérience de la recherche utilisateur _(hypothèse d'équipe)_

**Intervient** : Idéation, prototypage, phase pilote · lignes 2.2, 2.4, 2.6, 3.5, 5.2

**Responsabilités principales**

- Participer à l'étude des utilisateurs de la Découverte (2.2).
- Définir la proposition de valeur, les personas des clients et les exigences du produit (2.4).
- Tester le concept (2.6), puis le prototype avec des utilisateurs (3.5).
- Suivre l'usage pendant la phase pilote et proposer ses critères de réussite (5.2).

**Compétences clés**

- Recherche utilisateur : entretiens, observation [21].
- Tests d'utilisabilité ; conception de l'interface de l'écran et de l'application (parcours, maquettes).
- Rédaction et priorisation des exigences.

**État d'esprit** : part des besoins observés, pas des idées de l'équipe ; porte la voix des
utilisateurs, y compris ceux qui sont peu à l'aise avec le numérique.

**Contribution au projet** : le critère « besoin » du go/no-go repose sur des observations, et le produit
lancé répond à ce besoin.

<div style="page-break-after: always;"></div>

### 7 · Julien, responsable marketing et commercial (études, marketing, commercial)

**Profil type** : Responsable marketing de produits grand public, expérience de la distribution en grandes enseignes _(hypothèse d'équipe)_

**Intervient** : Idéation, industrialisation, lancement (M1 → M30) · lignes 2.2, 2.6, 4.6, 5.1, 5.4, 6.7

**Responsabilités principales**

- Mener les études de marché et de concurrence de la Découverte (2.2).
- Mesurer le consentement à payer pour fixer le prix (2.6) [17].
- Négocier les accords de distribution et la logistique (4.6).
- Construire le plan marketing (5.1), puis conduire le lancement général (5.4) et sa communication (6.7).

**Compétences clés**

- Études de marché quantitatives et fixation du prix.
- Relations avec les distributeurs.
- Marketing numérique et relations presse.

**État d'esprit** : chiffre avant d'affirmer ; ne promet que ce que le produit tient et n'annonce rien
avant la décision G3.

**Contribution au projet** : les chiffres de marché et de prix du critère économique du go/no-go, puis la
mise du produit entre les mains des clients.

## 📚 Sources

Consultées le 09/12/2026. Les numéros sont ceux du [registre des sources](../sources/README.md) : la
numérotation a donc des trous.

**Méthode de projet**

1. Commission européenne, Centre d'excellence en gestion de projets (CoEPM²), _Méthodologie de Gestion de
   Projet PM², Guide 3.1_, Office des publications de l'Union européenne, 2025, licence CC BY 4.0.
   [op.europa.eu](https://op.europa.eu/en/publication-detail/-/publication/97cc2f12-c648-11ee-95d9-01aa75ed71a1/language-fr)
   · [copie locale](../sources/pm2-guide-3.1-fr.pdf)

**Normes et réglementation**

9. Union européenne, _Règlement (UE) 2016/679 (RGPD)_, art. 5, 9, 25, 28, 35, 38 et 39, texte publié par la CNIL, 2016.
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
