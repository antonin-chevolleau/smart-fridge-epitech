# Réfrigérateurs connectés depuis 2024 : usages, durabilité et opportunités pour Smartfridge

**Périmètre.** Revue documentaire effectuée le 11 décembre 2026, centrée sur les usages domestiques et collectifs d’un réfrigérateur instrumenté (capteurs, inventaire, application, alertes), avec priorité aux sources publiques, académiques et associatives. Les sources commerciales servent à identifier des fonctionnalités, pas à démontrer leur impact. Les constats ci-dessous distinguent les mesures observées des hypothèses de conception.

## Synthèse exécutive

- Le problème est réel : Eurostat estime à environ **58 millions de tonnes** le gaspillage alimentaire dans l’UE en 2024, dont **31 Mt dans les ménages** (54 %). En France, le SDES rapporte environ **10,0 Mt**, soit **145 kg/habitant**, mais ces chiffres incluent les parties non comestibles et ne mesurent pas ce qu’un frigo connecté pourrait éviter.
- Les fonctions les plus crédibles pour réduire le gaspillage sont la visibilité du contenu, la date d’ouverture, le rappel “à consommer bientôt”, l’organisation FIFO et la mesure de température. **Aucune source examinée ne permet d’attribuer un pourcentage de réduction à un réfrigérateur connecté domestique complet depuis 2024.** Les publications récentes sont surtout des prototypes, études de conception ou études sur des outils voisins.
- La consommation électrique dépend d’abord du volume, de l’isolation, du compresseur, de la classe énergétique et de l’usage. La connectivité ajoute probablement une faible charge, mais caméras, écran et électronique augmentent le coût matériel et la complexité. Il faut donc comparer des kWh/an mesurés, pas supposer qu’un modèle “smart” est plus efficace.
- Les obstacles d’adoption sont nets : prix, bénéfice mal compris, vie privée, cybersécurité, dépendance au Wi-Fi, obsolescence logicielle et réparations plus complexes. Une enquête NEEA 2024 auprès de consommateurs américains trouve 56 % “trop cher”, 30 % vie privée, 30 % cybersécurité et 28 % absence de bénéfice pertinent parmi les personnes peu intéressées par les appareils connectés.
- Pour un projet scolaire, le meilleur rapport valeur/risque est un **module amovible et local** sur un frigo existant : température + inventaire volontaire + dates + tableau de bord simple, sans caméra ni cloud par défaut. L’impact doit être évalué par un protocole avant/après ou A/B avec pesée des déchets, kWh et taux d’usage.

## 1. Bénéfices et limites par dimension

### 1.1 Gaspillage alimentaire

**Évidence mesurée.** Eurostat (données 2024) attribue 31 Mt de déchets alimentaires aux ménages de l’UE. Le SDES estime 10 Mt en France en 2024. L’ADEME rappelle dans une communication grand public que les ménages français jettent environ 25 kg d’aliments consommables par personne et par an, dont 7 kg encore emballés ; cette valeur n’est pas directement comparable au total Eurostat, car définitions et périmètres diffèrent.

**Ce que la technologie peut raisonnablement viser.** Une liste d’inventaire fiable, une alerte de température, un rappel des produits proches de la date, une vue “à manger d’abord” et des recettes basées sur les restes peuvent réduire l’oubli et améliorer la planification. Ce sont des mécanismes plausibles, pas des résultats établis.

**Résultats récents et limites.** Une étude de co-conception publiée à CHI 2024, menée avec la communauté FoodSharing Stockholm entre 2022 et 2023, met en avant la gestion de l’équité, du nettoyage, de la maintenance et du lien communautaire ; elle ne mesure pas une baisse causale du gaspillage. Une étude japonaise publiée en 2024 a testé des outils de soutien (organiseurs, photos et application de gestion) avec une pesée du gaspillage, mais elle ne prouve pas qu’un réfrigérateur connecté complet produit le même effet. À l’inverse, une étude observationnelle/économétrique sur des ménages ruraux chinois (données 2004–2009, publiée en 2025) associe l’usage d’un réfrigérateur à **+24,35 %** de gaspillage et **+29,29 %** de perte calorique ; ce résultat porte sur la possession/utilisation d’un réfrigérateur, pas sur la connectivité, et sa généralisation à la France est incertaine. Il rappelle qu’une meilleure conservation peut aussi encourager le stockage excessif et l’oubli.

**Conclusion.** Ne pas annoncer “Smartfridge réduit le gaspillage”. Annoncer “Smartfridge teste si des rappels et une meilleure visibilité réduisent le gaspillage dans ce contexte”.

### 1.2 Énergie et sécurité alimentaire

La Commission européenne indique que l’étiquette énergie des réfrigérateurs affiche la consommation annuelle en kWh et renvoie à EPREL pour les détails des modèles. La mesure pertinente pour le projet est donc un wattmètre sur 7 à 14 jours, corrigé si possible par température ambiante et fréquence d’ouverture. Comparer un frigo connecté à un frigo témoin de volume et de classe comparables.

Les alertes de température sont un bénéfice de sécurité potentiellement important : l’Anses recommande une zone froide entre **0 et 4 °C**. Une alerte après panne, porte restée ouverte ou dépassement prolongé est plus défendable qu’une promesse de “meilleure conservation” non mesurée. Attention : une sonde mal placée mesure l’air local, pas nécessairement la température des aliments.

**Incertitude énergie.** Les sources examinées ne fournissent pas de mesure indépendante et généralisable isolant la consommation de la connectivité, de l’écran ou de la caméra. Le gain éventuel par diminution du gaspillage doit être comparé à l’énergie grise du matériel et à l’électricité consommée pendant toute sa durée de vie.

### 1.3 Commodité, accessibilité et inclusion

Fonctions utiles : consultation à distance, liste de courses, rappels, historique de température, interface à gros caractères, contraste élevé, navigation clavier/boutons, notifications visuelles et sonores configurables, et fonctionnement local sans compte obligatoire. Pour une personne malvoyante, une synthèse vocale ou un retour sonore peut aider ; pour une personne sourde, les alertes visuelles/vibratoires sont nécessaires. Pour une personne ayant des difficultés motrices ou cognitives, réduire le nombre d’étapes est plus important que l’ajout d’un écran.

**Évidence.** La recherche consultée depuis 2024 documente surtout les opportunités et tensions de conception ; elle ne fournit pas de test robuste d’accessibilité d’un produit grand public précis. L’accessibilité est donc une exigence de conception à tester avec des utilisateurs, non un bénéfice présumé de la connectivité.

### 1.4 Adoption, confiance et cybersécurité

Le rapport NEEA 2024 sur les produits connectés (enquête et entretiens, États-Unis) donne des ordres de grandeur utiles : parmi les répondants peu intéressés, 56 % citent le prix, 30 % la confidentialité, 30 % la cybersécurité, 28 % l’absence de bénéfice adapté, 25 % le refus de donner le contrôle aux fournisseurs d’énergie, 20 % une compréhension insuffisante, et 12 % la nécessité d’être technophile. Les entretiens citent aussi les pannes Wi-Fi, la reconnexion, l’obsolescence et le coût de réparation.

Ces pourcentages ne sont pas une estimation française de marché et ne démontrent pas le comportement d’élèves. Ils identifient cependant des risques à tester dans le projet : consentement, minimisation des données, authentification, mises à jour, mode dégradé et récupération après coupure réseau.

### 1.5 Coût total, réparation et cycle de vie

Le coût total doit inclure : achat du frigo, capteurs/ordinateur/boîtier, installation, abonnement éventuel, Wi-Fi, électricité, consommables, remplacement des capteurs, maintenance logicielle, support, réparation et fin de vie. Aucune source indépendante examinée ne donne un coût total comparable et stable pour “un réfrigérateur connecté” en France depuis 2024 ; les prix dépendent fortement du modèle et du fait que l’on équipe un frigo existant.

Dans l’UE, le règlement d’écoconception 2019/2024 impose notamment la disponibilité de pièces (capteurs, cartes électroniques, logiciel/firmware, joints, poignées, bacs, etc.) pendant des durées minimales pouvant atteindre 8 ans après la mise sur le marché du dernier exemplaire, et un remplacement sans dommage permanent pour certaines pièces. Cela améliore la réparabilité réglementaire des appareils concernés, mais ne garantit ni prix abordable, ni disponibilité d’une API, ni maintien du service cloud.

Le risque spécifique du “smart” est la dissociation entre durée de vie physique et durée de vie logicielle : un frigo peut encore refroidir mais perdre inventaire, notifications ou application si le fabricant arrête le serveur. Un module local et standardisé réduit ce verrouillage et facilite le réemploi sur un autre frigo.

## 2. Tableau de preuve et d’incertitude

| Sujet | Ce qui est établi | Ce qui reste à démontrer pour Smartfridge |
|---|---|---|
| Gaspillage | Les ménages sont la principale source du gaspillage UE en masse ; France : ~10 Mt en 2024 | Réduction causale due aux rappels/inventaire |
| Température | Anses : zone froide 0–4 °C | Exactitude de la sonde, temps d’alerte, aliments réellement sauvés |
| Énergie | L’étiquette UE donne les kWh/an ; EPREL fournit les données modèles | Surconsommation du module connecté et bilan cycle de vie |
| Commodité | Fonctions disponibles dans les prototypes et produits | Usage réel durable, taux de consultation, charge de saisie |
| Accessibilité | Besoin de multimodalité et de simplicité identifié par conception | Test avec handicaps et publics âgés |
| Adoption | Prix, vie privée, sécurité, obsolescence sont des barrières mesurées dans NEEA | Transposition France/école et consentement des utilisateurs |
| Réparation | Pièces et réparabilité encadrées par règlement UE | Coût réel, documentation, réparabilité du module étudiant |
| Environnement | Le gaspillage évitable a un coût environnemental ; l’électronique a aussi un impact | Bilan comparatif frigo témoin + module sur toute la durée de vie |

## 3. Recommandations prioritaires pour le projet scolaire

### Priorité 1 — Construire un MVP sobre et mesurable

1. Utiliser un réfrigérateur existant et un module externe amovible.
2. Mesurer température, ouverture de porte et éventuellement poids sur une étagère ; éviter la caméra au premier prototype.
3. Stocker localement, sans compte ni cloud par défaut ; exporter des données anonymisées pour l’évaluation.
4. Fournir trois vues seulement : “à consommer bientôt”, “température”, “historique/déchets”.
5. Prévoir un mode manuel : scan code-barres ou saisie rapide, correction facile, suppression et partage explicite.

### Priorité 2 — Évaluer l’impact plutôt que les fonctionnalités

Protocole minimal sur 4 à 8 semaines : phase de référence puis phase avec Smartfridge, même foyer/groupe si possible ; peser séparément aliments comestibles et non comestibles ; noter cause du jet (oubli, date, mauvaise conservation, reste) ; mesurer kWh et disponibilité du système ; journaliser les alertes et leur action. Indicateurs : grammes de gaspillage comestible par personne et par semaine, taux d’alertes consultées, faux positifs, température hors 0–4 °C, kWh/jour, temps de saisie, pannes et satisfaction. Un groupe témoin ou une alternance hebdomadaire renforcerait l’inférence, sans prétendre à une preuve clinique.

### Priorité 3 — Concevoir pour l’inclusion et la confiance

Tester avec au moins trois profils : utilisateur régulier, utilisateur peu technophile et personne avec besoin d’accessibilité. Ajouter gros texte/contraste, icônes non seules, son/vibration configurables, français clair et bouton “acquitter”. Documenter les données collectées, leur durée de conservation et le comportement en cas de panne réseau.

### Priorité 4 — Documenter le coût et la fin de vie

Publier une nomenclature, le coût d’achat et d’entretien, les pièces remplaçables, la consommation mesurée, le temps de réparation et le scénario de réemploi. Favoriser des composants standards et un logiciel libre/local. Comparer le module à une solution non connectée (étiquette papier + rappel) afin d’estimer le bénéfice marginal réel.

### Priorité 5 — Définir un critère d’arrêt

Arrêter ou simplifier les fonctions si, après la période de test, la saisie est trop lourde, les alertes sont ignorées, le gaspillage ne baisse pas, ou l’énergie et le coût augmentent sans bénéfice mesurable. Une solution papier bien utilisée peut être préférable à une architecture connectée sous-utilisée.

## 4. Sources consultées

1. Eurostat, *Food waste and food waste prevention — estimates*, données 2024, page consultée le 11/12/2026 : https://ec.europa.eu/eurostat/statistics-explained/index.php?redirect=no&stable=0&title=Food_waste_and_food_waste_prevention_-_estimates
2. SDES, *Déchets et gaspillage alimentaires en France en 2024*, 2026, consulté le 11/12/2026 : https://www.statistiques.developpement-durable.gouv.fr/dechets-et-gaspillage-alimentaires-en-france-en-2024-le-gaspillage-domicile-toujours-preponderant
3. ADEME, communication *Consomag : Comment limiter le gaspillage alimentaire ?*, 18/11/2024 : https://www.youtube.com/watch?v=msWMjS20_Pjg
4. Anses, *Comment garantir l’hygiène des aliments dans son réfrigérateur ?*, 11/12/2020, consulté le 11/12/2026 : https://www.anses.fr/fr/article/comment-garantir-lhygiene-aliments-son-refrigerateur
5. Commission européenne, *Fridges and freezers*, page énergie/EPREL, consultée le 11/12/2026 : https://energy-efficient-products.ec.europa.eu/product-list/fridges-and-freezers_en
6. Union européenne, règlement (UE) 2019/2024, écoconception des appareils de réfrigération, 01/10/2019, exigences applicables consultées le 11/12/2026 : https://eur-lex.europa.eu/eli/reg/2019/2024/oj/eng
7. Northwest Energy Efficiency Alliance, *Connected Consumer Products Market Research Report*, 2024, rapport PDF consulté le 11/12/2026 : https://neea.org/wp-content/uploads/2025/03/Connected-Consumer-Products-Report.pdf
8. Alolayan et al., *Reframing the “Smart” Fridge: Configurable Technology for Activist Food-Sharing Communities*, CHI Nordic 2024, publié le 13/10/2024 : https://doi.org/10.1145/3679318.3685344
9. J-STAGE, *The Effectiveness of Intervention Measures Using Support Tools to Reduce Household Food Waste*, publié le 09/12/2024 : https://www.jstage.jst.go.jp/article/jsmcwm/35/0/35_71/_article/-char/en
10. Zhao, Min, Wang & Yu, *Unintended effect of refrigerator usage on household food waste: Evidence from rural China*, Resources, Conservation & Recycling 219, 2025 : https://doi.org/10.1016/j.resconrec.2025.108274
11. UK Department for Business and Trade, *Safety of Smart Domestic Appliances*, rapport, 2023, section cybersécurité consultée le 11/12/2026 : https://assets.publishing.service.gov.uk/media/63ff346a8fa8f527f310d4c5/safety-of-smart-domestic-appliances-part-2.pdf

## Limites de la recherche

Recherche web ciblée, non revue systématique exhaustive. Les études trouvées portent souvent sur des prototypes, des outils de gestion alimentaire ou des communautés spécifiques, et non sur des réfrigérateurs connectés grand public en France. Les résultats NEEA sont américains ; l’étude chinoise concerne des données anciennes et la connectivité n’est pas la variable étudiée. Les prix et services cloud changent rapidement et n’ont pas été chiffrés sans modèle précis. **Aucun résultat trouvé ne justifie une promesse générale de réduction du gaspillage, d’économie d’énergie ou de durée de vie accrue.**
