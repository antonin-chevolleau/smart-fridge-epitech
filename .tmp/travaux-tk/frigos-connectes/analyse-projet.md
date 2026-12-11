# Analyse avancée du projet Smartfridge

Date : 11/12/2026  
Périmètre : audit du dépôt et recherche documentaire sur les réfrigérateurs connectés, avec priorité aux sources disponibles depuis 2024.

## 1. Diagnostic du dépôt

### Positionnement actuel

Le dépôt décrit correctement une mission de cadrage et de décision **go/no-go** pour une entreprise d'électroménager. Il ne contient pas encore un produit à développer ni une base de code applicative : les artefacts sont des documents Markdown, des PDF, des tableurs et des exports de Gantt.

### Forces

- Le problème de décision est clair : besoin utilisateur, sens business, faisabilité technique.
- Le cadrage contient déjà des hypothèses testables, des parties prenantes, un périmètre et des critères de décision.
- Le mode de secours — le froid reste autonome sans réseau — est une excellente contrainte de sécurité et de continuité.
- La caméra intérieure a été repoussée : cela réduit le coût, la surface d'attaque et les risques RGPD au stade initial.
- La feuille de route couvre déjà la recherche utilisateur, la faisabilité, la conformité, le pilote et les jalons.
- Le registre de sources contient de bonnes références réglementaires et méthodologiques : RGPD, RED, CRA, Data Act, écoconception, ETSI et méthodes de recherche utilisateur.

### Gaps bloquants ou importants

| Priorité | Constat | Conséquence | Action recommandée |
|---|---|---|---|
| Bloquant | `livrables/02-plan-de-recherche.md` n'existe pas alors que T08 est le document qui doit tester les hypothèses | Les décisions du cadrage restent non démontrées | Produire T08 avec quatre études : marché, utilisateurs, concurrence, faisabilité technique |
| Bloquant | T06 est encore en cours et la veille n'est pas reliée à une matrice faits/hypothèses | Les prix, capacités et risques concurrents peuvent rester impressionnistes | Ajouter au registre les sources lues, datées et une ligne de conclusion par source |
| Important | Aucun test utilisateur, mesure de gaspillage, mesure d'énergie ou test de fiabilité n'est encore défini avec un protocole complet | Impossible de promettre une réduction du gaspillage ou une économie d'énergie | Définir un protocole de référence puis un pilote avec indicateurs avant/après |
| Important | Les livrables PMP, personas, ressources, budget et risques sont encore à faire | Le go/no-go ne pourra pas comparer valeur, coût, capacité et exposition | Ne pas attendre la fin du prototype : chiffrer un MVP et ses risques dès la phase de cadrage |
| Important | Le dépôt présente des statuts divergents entre README, planning et livrables | Risque de soutenance incohérente | Faire une passe de synchronisation des statuts après chaque PR |
| Important | Le périmètre mélange parfois appareil complet, services cloud et module connecté | Les coûts, obligations et critères de succès ne sont pas comparables | Comparer explicitement trois options : appareil intégré, module amovible, service logiciel sur équipement existant |

## 2. Résultats de la recherche avancée

### Marché et concurrence

Le marché du froid domestique européen est sous pression ; les données disponibles indiquent une baisse des volumes, tandis que la connectivité sert surtout de levier de montée en gamme. Les offres observées se répartissent ainsi :

- Samsung : premium, écran Family Hub/AI Home et reconnaissance partielle d'aliments sur certains modèles.
- LG : premium, ThinQ et InstaView ; voir l'intérieur n'est pas équivalent à un inventaire automatique.
- Bosch/Siemens : Home Connect, alertes, réglages, diagnostic et intégration plus sobres.
- Haier/Candy : écosystème hOn, gestion et alertes à des niveaux de prix plus larges.

Le point commun est important pour Smartfridge : la fonctionnalité « connectée » ne garantit ni inventaire exhaustif, ni interopérabilité, ni maintien du cloud, ni preuve de réduction du gaspillage. Les prix catalogue observés sont variables ; ils doivent être comparés par modèle exact, classe énergétique, volume, accessoires et durée de support.

### Valeur utilisateur démontrable

Les bénéfices les plus défendables sont :

1. alerte de température, porte ouverte et coupure ;
2. consultation de l'état à distance ;
3. liste de produits et dates, avec confirmation manuelle ;
4. vue « à consommer bientôt » et aide à la planification ;
5. diagnostic et historique simples.

En revanche, la recherche ne permet pas de promettre un pourcentage général de réduction du gaspillage ou d'économie d'énergie attribuable à un frigo connecté. Le projet doit parler d'une **hypothèse à tester**, pas d'un bénéfice acquis.

### Architecture recommandée

Pour réduire le risque, le MVP devrait séparer :

- une boucle locale de sûreté thermique, capable de maintenir le froid et les alarmes sans Internet ;
- une télémétrie locale pour température, porte et énergie ;
- une interface de consultation et d'inventaire ;
- une synchronisation optionnelle, avec export des données et suppression possible ;
- un inventaire assisté par scan ou photo avec validation humaine, avant toute reconnaissance exhaustive.

La caméra doit être une option tardive, désactivable, limitée aux événements utiles, avec traitement local ou suppression rapide des images. L'architecture doit prévoir des mises à jour signées, un retour arrière, des rôles d'accès, une journalisation et une SBOM.

### Risques réglementaires et cyber

Le produit doit être conçu dès le départ pour le RGPD, le Cyber Resilience Act, le Data Act, la RED si une fonction radio est intégrée, l'écoconception et l'étiquetage énergétique. Le Data Act rend particulièrement importante la question de l'accès et de la portabilité des données produites par le produit connecté.

Le risque à traiter n'est pas seulement le vol de données : une compromission ou une mise à jour défectueuse ne doit jamais pouvoir supprimer les alarmes ou mettre le froid dans un état dangereux. L'accès distant doit être désactivable, non exposé directement sur Internet, protégé par des comptes individuels et limité aux fonctions nécessaires.

## 3. Décision de conception proposée

### Option à retenir pour la suite

**Option B — plateforme connectée modulaire intégrée à un appareil physique, avec un MVP proche d'un module local.**

Cette option conserve la cohérence avec l'entreprise d'électroménager tout en évitant de financer immédiatement un écran, une caméra et un cloud propriétaire. Elle permet de tester la valeur sur un appareil existant, puis d'intégrer les composants validés dans une future gamme.

### MVP à tester

- sonde de température vérifiée et alerte hors plage ;
- capteur de porte ;
- journal local des événements ;
- interface mobile/web simple ;
- inventaire manuel assisté par code-barres ou saisie rapide ;
- dates d'ouverture et de consommation ;
- mode dégradé sans Internet ;
- export et suppression des données ;
- tableau de bord des kWh et du gaspillage mesuré.

À exclure du premier prototype : écran intégré, reconnaissance automatique complète, commande de courses, recommandations opaques et dépendance obligatoire à un compte cloud.

## 4. Protocole de validation recommandé

Sur 4 à 8 semaines, avec une phase de référence puis une phase équipée :

| Axe | Mesure | Critère à fixer avant le test |
|---|---|---|
| Gaspillage | grammes d'aliments comestibles jetés/personne/semaine, cause du jet | baisse par rapport à la référence ou résultat non concluant |
| Température | temps hors plage, délai d'alerte, actions effectuées | aucune perte de froid imputable au système |
| Usage | taux d'alertes consultées, temps de saisie, inventaire encore à jour après 7 jours | usage régulier sans charge excessive |
| Énergie | kWh/jour, volume, classe et température ambiante | aucun surcoût non justifié par un bénéfice mesuré |
| Fiabilité | pertes réseau, redémarrages, capteurs muets, mise à jour interrompue | fonctionnement sûr en mode dégradé |
| Confiance | compréhension du consentement, demandes de suppression, incidents | aucune donnée non nécessaire, suppression réellement vérifiée |

Un résultat nul est utile : il doit conduire à simplifier ou arrêter la fonctionnalité plutôt qu'à l'ajouter au produit par inertie.

## 5. Plan d'action pour les livrables

1. **T06 — Veille** : intégrer les trois rapports de recherche et sélectionner au moins dix sources vérifiées dans `sources/README.md`.
2. **T08 — Plan de recherche** : transformer les hypothèses H1 à H7 en questions, méthode, échantillon, indicateurs, seuils et livrable attendu.
3. **T07 — Cadrage** : remplacer les formulations trop affirmatives par « hypothèse à tester » lorsqu'aucune preuve causale n'existe.
4. **T13–T15 — PMP** : ajouter les rôles produit, embarqué, cloud, sécurité, conformité, UX et support ; inclure les compétences de mise à jour et de réponse aux incidents.
5. **T16–T18 — Coût et risques** : chiffrer séparément appareil, électronique, cloud, support, certification, maintenance et fin de vie ; ajouter les risques de verrouillage fournisseur, faux inventaire et arrêt du cloud.
6. **T20 — Gantt V2** : placer l'étude utilisateur, la menace cyber et le test hors ligne avant le choix caméra/cloud ; conserver les gates G1/G2/G3.
7. **T21–T23 — PMP et communications** : préparer une décision exécutive avec trois scénarios et une recommandation conditionnée aux résultats du pilote.

## 6. Sources de recherche principales

- [Commission européenne — Cyber Resilience Act](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act)
- [Commission européenne — Data Act expliqué](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)
- [ETSI EN 303 645 v3.1.3](https://www.etsi.org/deliver/etsi_en/303600_303699/303645/03.01.03_60/en_303645v030103p.pdf)
- [Samsung Newsroom France — gamme 2025](https://news.samsung.com/fr/gamme_refrigerateurs_2025)
- [APPLiA Home Appliance Monitor 2025](https://monitor2025.applia-europe.eu/files/pdf/applia-home-appliance-monitor-2025.pdf)
- [ADEME — consommation des appareils ménagers](https://agirpourlatransition.ademe.fr/particuliers/economiser/energie/consommation-appareils-menagers)
- [Eurostat — food waste estimates](https://ec.europa.eu/eurostat/statistics-explained/index.php?redirect=no&stable=0&title=Food_waste_and_food_waste_prevention_-_estimates)
- [Frontiers in AI — food recognition, 2024](https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2024.1442948/full)
- [NIST IR 8259A — IoT device cybersecurity capabilities](https://csrc.nist.gov/pubs/ir/8259/a/final)

Les rapports détaillés des sous-recherches sont dans le même dossier : `agent-market-report.md`, `agent-tech-report.md` et `agent-usecases-report.md`.
