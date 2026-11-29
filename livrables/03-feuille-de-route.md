# 🗺️ Feuille de route de l'idéation et de la conception

> **Statut** : 📝 version de travail (T09), à relire par l'équipe. Elle renvoie aux 4 études du plan de
> recherche (T08), qui n'est pas encore rédigé.

Cette feuille de route couvre la phase d'**idéation et de conception**, entre la remise du dossier au board
(**G0**) et le go/no-go produit (**G1**), soit ≈ 9 mois _(hypothèse d'équipe, voir le
[cadrage](01-cadrage.md))_. Pour chaque étape, elle décrit **quoi** faire, **pourquoi** et ce que l'étape
produit, **avec quels outils et méthodes**, et **dans quel ordre**. Elle définit l'approche, pas les
résultats.

Elle s'appuie sur quatre références :

- le **Double Diamond** : comprendre et définir le problème, puis développer et tester des solutions [2] ;
- les phases de **découverte** et d'**alpha** des services publics britanniques : comprendre le problème avant
  de construire, puis tester des prototypes [19][20] ;
- les **gates** de Stage-Gate : des points de décision go/kill sur la valeur et la maturité du projet [3] ;
- les **points de contrôle** de PM² : un examen à la fin de chaque phase avant de passer à la suivante [1].

Les renvois `[n]` pointent vers le [registre des sources](../sources/README.md). Un choix sans source sérieuse
est marqué _(hypothèse d'équipe)_.

## 📖 Sommaire

- [Vue d'ensemble](#-vue-densemble)
- [Les étapes](#-les-étapes)
- [Ce qu'il faut valider en premier](#-ce-quil-faut-valider-en-premier)
- [Itérations et décisions](#-itérations-et-décisions)
- [Sources](#-sources)

---

## 🧭 Vue d'ensemble

```mermaid
flowchart LR
    G0{{"G0 · M0<br/>Remise du dossier"}} --> E1["E1 · Préparation<br/>M0 → M1"]
    E1 --> E2["E2 · Découverte<br/>M1 → M4"]
    E2 --> PC1{"PC1 · ≈ M4<br/>Besoin confirmé ?"}
    PC1 -- "à compléter" --> E2
    PC1 -- "non" --> STOP(["Arrêt"])
    PC1 -- "oui" --> E3["E3 · Définition<br/>M4 → M5"]
    E3 -- "besoin mal compris" --> E2
    E3 --> E4["E4 · Idéation et conception<br/>M5 → M7"]
    E4 --> E5["E5 · Test du concept<br/>M7 → M9"]
    E5 -- "concept à revoir" --> E4
    E5 --> G1{{"G1 · ≈ M9<br/>Go/no-go produit"}}
    G1 -- "no-go" --> STOP
    G1 -- "go" --> PROTO(["Prototypage → G2 (≈ M18)"])
```

| Étape                       | M0  | M1  | M2  | M3  | M4  | M5  | M6  | M7  | M8  | M9  |
| --------------------------- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1 · Préparation des études | ■   |     |     |     |     |     |     |     |     |     |
| E2 · Découverte             |     | ■   | ■   | ■   |     |     |     |     |     |     |
| E3 · Définition             |     |     |     |     | ■   |     |     |     |     |     |
| E4 · Idéation et conception |     |     |     |     |     | ■   | ■   |     |     |     |
| E5 · Test du concept        |     |     |     |     |     |     |     | ■   | ■   |     |
| Jalons                      | G0  |     |     |     | PC1 |     |     |     |     | G1  |

Les durées sont une _hypothèse d'équipe_ : aucune source ne donne ce découpage pour un électroménager
connecté. Le Gantt (T10) les reprend et les ajuste.

---

## 🧩 Les étapes

### E1 · Préparation des études (M0 → M1)

| Point                    | Contenu                                                                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Quoi**                 | Constituer l'équipe des études, détailler le plan de recherche (T08), recruter les participants, préparer leur information et leur consentement |
| **Pourquoi et produit**  | Les études démarrent toutes ensemble en E2 et doivent porter sur la cible du cadrage. **Produit** : plan détaillé, panels recrutés, calendrier  |
| **Outils et méthodes**   | Plan de recherche (T08) ; données personnelles des participants traitées selon le RGPD [9]                                                      |
| **Ordre et dépendances** | Après G0 (financement accordé). Prérequis de E2                                                                                                 |

**À clarifier** : qui mène les études (équipe interne ou prestataire) ? Combien de participants par étude ?

### E2 · Découverte (M1 → M4)

| Point                    | Contenu                                                                                                                                                                                                                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Quoi**                 | Mener en parallèle les 4 études du plan de recherche : recherche utilisateur, étude de marché, analyse concurrentielle, faisabilité technique et réglementaire                                                                                                                             |
| **Pourquoi et produit**  | Avant de construire, il faut comprendre le problème à résoudre [19] et le comprendre plutôt que le supposer [2]. **Produit** : statut de chaque hypothèse H1 à H7 (confirmée, infirmée, à compléter), synthèse des résultats                                                               |
| **Outils et méthodes**   | Entretiens approfondis [21] ; observation à domicile, dans l'environnement réel des foyers [21] ; analyse des résultats [21] ; revue des textes applicables (RGPD, CRA, Data Act) [9][13][14]. Questionnaires et méthodes de marché : détaillés et sourcés dans le plan de recherche (T08) |
| **Ordre et dépendances** | Après E1. Les 4 études avancent en parallèle ; la faisabilité technique reste au niveau des briques, car les fonctions ne sont pas encore choisies                                                                                                                                         |

**À clarifier** : la valeur vient-elle du confort ou de la fiabilité ? Les personnes seules sont-elles une
cible (H7) ? Un verrou réglementaire bloque-t-il une fonction ?

**Point de contrôle PC1 (≈ M4)** : le besoin utilisateur dépasse-t-il le plancher fixé dans le cadrage ? La
découverte se termine par la décision de poursuivre ou non, et s'arrêter n'est pas un échec [19]. Issues :
poursuivre, compléter la découverte, ou arrêter. Le point de contrôle est examiné par le comité de pilotage
avant de passer à l'étape suivante [1] _(composition du comité : proposition à valider, direction générale et
chef de projet)_.

### E3 · Définition (M4 → M5)

| Point                    | Contenu                                                                                                                                                                                            |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Quoi**                 | Trancher la proposition de valeur, décrire les profils d'utilisateurs, formuler les exigences de haut niveau et le périmètre de la V1                                                              |
| **Pourquoi et produit**  | Les résultats de la découverte permettent de redéfinir le problème [2]. **Produit** : énoncé du problème, personas utilisateurs, liste des exigences, fonctions retenues pour la V1                |
| **Outils et méthodes**   | Analyse et partage des résultats de recherche [21] ; personas qui décrivent des groupes d'utilisateurs aux besoins similaires [21] ; priorisation des fonctions (MoSCoW, comme dans `planning.md`) |
| **Ordre et dépendances** | Après PC1. Prérequis de E4 : on ne conçoit qu'une fois les fonctions choisies                                                                                                                      |

**À clarifier** : quelles fonctions de confort entrent dans la V1 ? Quel surcoût viser ?

### E4 · Idéation et conception du concept (M5 → M7)

| Point                    | Contenu                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Quoi**                 | Imaginer plusieurs concepts, en retenir un, concevoir son architecture fonctionnelle et technique, maquetter l'application, estimer le coût de revient                                                                                                                                                                                                  |
| **Pourquoi et produit**  | Le second losange explore plusieurs réponses au problème défini [2]. Le coût de revient est indispensable au critère économique du go/no-go. **Produit** : concept retenu, architecture, maquettes, coût de revient estimé                                                                                                                              |
| **Outils et méthodes**   | Ateliers d'idéation _(hypothèse d'équipe sur le format)_ ; prototypes pour explorer et comparer les solutions [22] ; architecture qui garde le froid sans réseau [8] ; protection des données dès la conception [9] ; exigences du CRA et du Data Act intégrées dès la conception [13][14] ; chiffrage avec les achats et le sous-traitant électronique |
| **Ordre et dépendances** | Après E3. La faisabilité technique détaillée (H6) se joue ici, sur les fonctions retenues                                                                                                                                                                                                                                                               |

**À clarifier** : quels composants sous-traiter ? Quelle part de logiciel en interne ? Quelles données
collecter et pourquoi ?

### E5 · Test du concept (M7 → M9)

| Point                    | Contenu                                                                                                                                                                                                                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Quoi**                 | Tester le concept auprès d'utilisateurs, démontrer le mode de secours, mesurer le consentement à payer, réaliser l'AIPD, mettre à jour l'Étude d'Opportunité                                                                                                                                                        |
| **Pourquoi et produit**  | Les solutions se testent à petite échelle avant d'engager le développement [2], sur un prototype suffisant pour décider [20]. **Produit** : dossier G1 couvrant les 4 axes du go/no-go                                                                                                                              |
| **Outils et méthodes**   | Tests d'utilisabilité sur les maquettes [21][22] ; démonstrateur du mode de secours (fonctionnement local sans réseau, redémarrage après coupure) [8] ; consentement à payer mesuré par une méthode incitative, le déclaratif surestimant d'environ 21 % [17] ; AIPD [10] ; Étude d'Opportunité avec VAN et ROI [1] |
| **Ordre et dépendances** | Après E4. Le chiffrage économique final dépend du coût de revient de E4 et du consentement à payer mesuré ici                                                                                                                                                                                                       |

**À clarifier** : le concept tient-il les 4 axes ? Quels risques restent à atténuer pour un go conditionnel ?

**G1 (≈ M9)** : le board décide du go/no-go produit sur les 4 axes du cadrage. Comme à chaque gate, la
décision porte sur la valeur et la maturité du projet [3] ; l'Étude d'Opportunité est réexaminée pour vérifier
que le projet doit être poursuivi [1].

---

## ✅ Ce qu'il faut valider en premier

Principe : les hypothèses les plus risquées se testent en premier [20]. L'ordre suit les dépendances entre
hypothèses.

| Ordre | À valider                                                  | Pourquoi à ce moment                                                                                       | Quand            |
| ----- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------- |
| 1     | **Le besoin et la proposition de valeur** (H1, H2, H3, H7) | Si le besoin est faux, tout le reste est inutile : il faut comprendre le problème avant de construire [19] | E2, PC1          |
| 2     | **Les verrous réglementaires**                             | Peu coûteux à vérifier, mais bloquants : données sensibles, CRA, Data Act, AIPD [9][13][14]                | E2, en parallèle |
| 3     | **La faisabilité technique** (H6)                          | Elle dépend des fonctions retenues en E3                                                                   | E4               |
| 4     | **Le prix et la marge** (H4)                               | Ils dépendent du concept, de son coût et du consentement à payer mesuré                                    | E4, E5           |

---

## 🔁 Itérations et décisions

La démarche n'est pas linéaire : on peut revenir en arrière et itérer [2], ou reprendre une phase quand les
résultats ne suffisent pas à décider [19][20].

| Retour possible | Quand                                              | Qui décide                                 |
| --------------- | -------------------------------------------------- | ------------------------------------------ |
| PC1 → E2        | Les résultats ne permettent pas de juger le besoin | Comité de pilotage [1]                     |
| E3 → E2         | La définition révèle un besoin mal compris         | Chef de projet, avec le comité de pilotage |
| E5 → E4         | Le test invalide une partie du concept             | Chef de projet, avec le comité de pilotage |
| G1 → arrêt      | Un axe est sous son plancher (règle du cadrage)    | Board                                      |

Chaque retour décale G1 ; le Gantt (T10) prévoit la marge correspondante _(hypothèse d'équipe)_.

---

## 📚 Sources

Consultées le 29/11/2026. Les numéros sont ceux du [registre des sources](../sources/README.md) : la
numérotation a donc des trous.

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

**Normes et réglementation**

8. ETSI, _EN 303 645 V3.1.3 — Cyber Security for Consumer Internet of Things: Baseline Requirements_,
   disposition 5.9, 2024.
   [etsi.org](https://www.etsi.org/deliver/etsi_en/303600_303699/303645/03.01.03_60/en_303645v030103p.pdf)
9. Union européenne, _Règlement (UE) 2016/679 (RGPD)_, art. 5, 9, 25, 28 et 35, texte publié par la
   CNIL, 2016. [cnil.fr](https://www.cnil.fr/fr/reglement-europeen-protection-donnees)
10. CNIL, _Ce qu'il faut savoir sur l'analyse d'impact relative à la protection des données (AIPD)_, en ligne.
    [cnil.fr](https://www.cnil.fr/fr/ce-quil-faut-savoir-sur-lanalyse-dimpact-relative-la-protection-des-donnees-dpia)
11. Commission européenne, _Cyber Resilience Act_ et _CRA conformity assessment_, en ligne.
    [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act) ·
    [conformité](https://digital-strategy.ec.europa.eu/en/policies/cra-conformity-assessment)
12. Commission européenne, _Data Act_, en ligne ; Competition and Consumer Protection Commission (Irlande),
    _EU Data Act_, 2026.
    [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/data-act) ·
    [ccpc.ie](https://www.ccpc.ie/enforcement-and-regulation/data-regulation/eu-data-act)

**Études sur les utilisateurs**

17. K. M. Schmidt et T. H. A. Bijmolt, « Accurately measuring willingness to pay for consumer goods: a
    meta-analysis of the hypothetical bias », _Journal of the Academy of Marketing Science_, vol. 48, p.
    499-518, 2020. [link.springer.com](https://link.springer.com/article/10.1007/s11747-019-00666-6)

**Démarche de conception (GOV.UK Service Manual)**

19. GOV.UK (Government Digital Service), _How the discovery phase works_, en ligne.
    [gov.uk](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works)
20. GOV.UK (Government Digital Service), _How the alpha phase works_, en ligne.
    [gov.uk](https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works)
21. GOV.UK (Government Digital Service), méthodes de recherche utilisateur, en ligne :
    [besoins des utilisateurs](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) ·
    [entretiens approfondis](https://www.gov.uk/service-manual/user-research/using-in-depth-interviews) ·
    [observation](https://www.gov.uk/service-manual/user-research/contextual-research-and-observation) ·
    [tests d'utilisabilité](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing)
    · [analyse](https://www.gov.uk/service-manual/user-research/analyse-a-research-session) ·
    [partage des résultats](https://www.gov.uk/service-manual/user-research/sharing-user-research-findings)
22. GOV.UK (Government Digital Service), _Making prototypes_, en ligne.
    [gov.uk](https://www.gov.uk/service-manual/design/making-prototypes)
