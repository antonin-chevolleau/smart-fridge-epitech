# ⚠️ Registre des risques

> **Statut** : 📝 version de travail (T18, T19), proposition rédigée par Antonin, **à relire par Xavier**. Les
> notes de probabilité et d'impact sont des estimations d'équipe, à réviser à chaque point de décision.

Ce registre liste les 6 risques majeurs du projet, dont les 3 risques de marché (adoption, prix, concurrence).
Chaque risque a une probabilité, un impact, une atténuation et les documents qu'il touche. Les renvois `[n]`
pointent vers le [registre des sources](../sources/README.md). Un choix sans source est marqué _(hypothèse
d'équipe)_.

## 📏 Échelle

Probabilité (P) et impact (I) sont notés de 1 à 3 : **1** faible · **2** moyen · **3** fort. La criticité est
**P × I**. À partir de **6**, le risque est suivi à chaque point de décision (PC1, G1, G2, G3) _(hypothèse
d'équipe)_.

## 📋 Registre

| #   | Risque                                                                     | P   | I   | Crit. | Atténuation                                                                                                   | Documents touchés                       | Porteur (rôle)    |
| --- | -------------------------------------------------------------------------- | --- | --- | ----- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------- | ----------------- |
| R1  | **Adoption** : les foyers ne veulent pas d'un appareil pour réduire le gaspillage ou simplifier les courses (H1, H2, H5) | 2   | 3   | **6** | Recherche utilisateur avant tout investissement lourd ; point de contrôle PC1 qui permet d'arrêter ; fonctions de confort ajoutées seulement si l'étude les confirme | Plan de recherche, Gantt (PC1), budget  | Produit et UX     |
| R2  | **Prix** : le surcoût visé n'est pas accepté, ou la marge unitaire devient nulle (H3, H4)  | 3   | 3   | **9** | Consentement à payer mesuré par une méthode incitative, le déclaratif surestimant d'environ 21 % [17] ; seuil de go > 50 % et plancher de no-go sur la marge ; coût de revient suivi dès la conception | Budget, cadrage (critères), communication exécutive | Marketing         |
| R3  | **Concurrence** : l'offre existante est déjà proche, moins chère, ou copie notre différence (H4) | 2   | 2   | **4** | Analyse concurrentielle dès E2 ; différenciation sur le mode de secours et la maîtrise des données ; arrêt possible à PC1 | Plan de recherche, cadrage              | Marketing         |
| R4  | **Conformité** : exigences RED, CRA, Data Act ou RGPD non tenues à temps, essais en retard [9][12][13][14] | 2   | 3   | **6** | Sécurité et protection des données traitées pendant le prototypage ; essais planifiés avant G2 ; AIPD faite avec le DPO [10] ; laboratoire d'essais réservé tôt | Gantt (phase 3), budget, ressources     | Protection des données (DPO) |
| R5  | **Approvisionnement** : un composant de l'électronique sous-traitée est indisponible ou en retard _(hypothèse d'équipe)_ | 2   | 3   | **6** | Au moins deux fournisseurs qualifiés ; contrat avec délais et pénalités ; stock partiel constitué avant G3 | Gantt (phase 4), budget, ressources     | Industrialisation |
| R6  | **Sécurité en service** : une panne réseau ou une faille met le froid en danger ou expose des données [8][9] | 1   | 3   | **3** | Mode de secours retenu comme socle (recommandé par la norme [8]) : le froid fonctionne sans réseau ; démonstrateur testé en E5 ; mises à jour de sécurité planifiées après le lancement [13] | Plan de recherche (étude 4), Gantt, budget | Connectivité      |

## 🎲 Imprévu simulé

Le sujet demande de montrer comment le planning s'adapte à un imprévu. Nous prenons R5 comme scénario :

| Élément            | Contenu                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| **Événement**      | Le composant de connectivité n'est plus livré pendant 3 mois, en phase d'industrialisation _(hypothèse d'équipe)_ |
| **Impact délai**   | Décalage de 3 mois de la présérie, donc du pilote et du lancement                                |
| **Impact coût**    | Équipe immobilisée : 5 à 7 personnes × 3 mois × 8 200 à 8 600 € ≈ 120 à 180 k€, couverts par la réserve du [budget](08-budget.md)       |
| **Réponse**        | Basculer sur le second fournisseur, puis utiliser le stock partiel pour la phase pilote ; décision par le comité de pilotage |
| **Traces**         | Le [Gantt](05-gantt/README.md) gagne une ligne « stock partiel avant G3 » ; le budget garde une réserve de 10 % |

## 🔁 Suivi

Un risque est revu à chaque jalon. Si sa probabilité ou son impact change, on met à jour ce registre, puis le
Gantt, le budget et les ressources qu'il touche. Chaque changement est lisible dans l'historique des commits.

## 📚 Sources

Numéros du [registre des sources](../sources/README.md) :

- [8] ETSI, _EN 303 645 V3.1.3_ (mode de secours)
- [9] Union européenne, _RGPD_
- [10] CNIL, _Analyse d'impact relative à la protection des données (AIPD)_
- [12] Commission européenne, _Radio Equipment Directive (RED)_
- [13] Commission européenne, _Cyber Resilience Act_
- [14] Commission européenne ; CCPC, _Data Act_
- [17] K. M. Schmidt et T. H. A. Bijmolt, _Accurately measuring willingness to pay_, 2020
