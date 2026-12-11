# Smartfridge — Argumentaire pour le GO

## Décision proposée au comité

**Autoriser à G0 une première tranche d’études jusqu’à PC1, vers M4.** L’équipe aurait pour mandat de mesurer la valeur d’usage et le surcoût acceptable, de chiffrer une variante sur une plateforme frigorifique existante et d’identifier les contraintes qui peuvent bloquer le projet. Le comité déciderait à PC1 de poursuivre la conception, de compléter les études ou de clôturer le projet. G1 resterait la décision d’autoriser le prototypage industriel. [Cadrage du projet](../livrables/01-cadrage.md) · [Feuille de route](../livrables/03-feuille-de-route.md)

## Pourquoi investir dans la découverte

**Le segment mérite d’être étudié.** En France, les ventes de réfrigérateurs étaient à −0,8 % en valeur en 2025, tandis que le Gifam indique +17 % en valeur pour les appareils de froid intelligents. Les deux périmètres diffèrent et le second chiffre ne renseigne ni le volume accessible à l’entreprise ni la part du prix attribuable à la connectivité. Ce signal justifie de mesurer la demande par format, gamme de prix et canal, auprès de personnes qui prévoient de remplacer leur appareil. [Bilan Gifam et NielsenIQ-GfK](https://www.gifam.fr/2026/02/12/bilan-2025-de-lelectromenager-linnovation-principal-moteur-de-croissance/)

**Deux usages méritent des tests distincts.** Les alertes porte et température répondent à des événements précis et demandent peu de saisie. Elles peuvent cependant être trop rares pour justifier une prime, ou devenir gênantes si elles se déclenchent à tort. La gestion des dates et des restes peut être utile chaque semaine, à condition que l’inventaire reste à jour dans un foyer où plusieurs personnes rangent et consomment les produits. Haier et Siemens proposent déjà une partie de ces fonctions. La différenciation à tester est la simplicité d’usage, la fiabilité des alertes et la possibilité d’utiliser les fonctions essentielles localement. [Haier hOn](https://www.haier-europe.com/fr_FR/pages/connecte-refrigerateurs) · [Siemens Home Connect](https://www.home-connect.com/fr/fr/aide-assistance/avantages/guide-des-cas-d-usage/siemens/refrigerateur)

**La valeur peut être testée avant de figer le produit.** Un essai japonais auprès de 119 foyers a observé des baisses de gaspillage avec plusieurs outils d’organisation, dont des solutions physiques. Les essais de terrain présentés ensuite à la plateforme européenne ont produit des résultats variables selon les sites. Comparer un repère physique « à consommer d’abord », des rappels sur téléphone et une variante associant capteurs et rappels permettrait d’estimer la contribution propre de la connectivité. Une sonde amovible sur un appareil existant peut servir à la démonstration prévue en conception. Le produit envisagé dans le sujet reste un réfrigérateur domestique destiné à la France. [Étude de Seta et coll.](https://doi.org/10.14912/jsmcwm.35.0_71) · [Plateforme européenne sur le gaspillage](https://food.ec.europa.eu/document/download/320702d3-b31b-4094-bbc1-febc8a916878_en?filename=fw_eu-platform_20260324_sub-cfwp_sum.pdf#page=4)

## Ce que les études doivent démontrer

| Axe du cadrage | Étude et preuve attendue |
| --- | --- |
| Besoin utilisateur, H1, H2 et H5 | Observer les courses, le rangement et les oublis dans plusieurs foyers. Comparer les solutions avec des périodes de mesure comparables. Suivre la fréquence d’usage après les premières semaines, le temps de saisie, les faux positifs, les actions après alerte et les grammes d’aliments comestibles jetés par personne et par semaine. Tester aussi ce que les foyers acceptent de partager. |
| Marché et concurrence, H3, H4 et H7 | Comparer des appareils de volume, format et classe énergétique comparables. Mesurer un choix avec conséquence réelle lorsque c’est praticable, entre un appareil classique et la variante à plusieurs prix. Conserver les foyers de 2 à 4 personnes comme cible de départ et inclure des personnes seules comme groupe de comparaison. Suivre les abandons et l’incertitude de la mesure. |
| Faisabilité technique, H6 | Prévoir un démonstrateur où le maintien du froid est indépendant de la couche connectée. Tester la perte de Wi-Fi, l’indisponibilité du service distant et le redémarrage après coupure. Vérifier la détection des alertes, le délai de reprise et la lisibilité de l’état hors ligne. |
| Faisabilité opérationnelle, H5 et H6 | Établir dès la découverte les exigences de conformité, les preuves à produire et les responsables. Vérifier la capacité du SAV et du fournisseur électronique à tenir la durée de support. Budgéter les mises à jour, les essais, le traitement des incidents et la maintenance du service. |

Le seuil de consentement à payer du cadrage est provisoire. La surestimation moyenne d’environ 21 % observée dans la méta-analyse de Schmidt et Bijmolt concerne les montants hypothétiques. Elle ne s’applique pas comme une décote uniforme au pourcentage d’acheteurs. La mesure doit partir du surcoût compatible avec le modèle économique, en précisant l’échantillon et le canal de vente. [Cadrage du projet](../livrables/01-cadrage.md#critères-par-axe) · [Schmidt et Bijmolt](https://doi.org/10.1007/s11747-019-00666-6)

## Économie du projet

La comparaison financière se fait avec la trajectoire de l’appareil classique. Pour les ventes qui auraient été réalisées par la gamme existante, seul le gain de marge par appareil compte. Il faut déduire du prix net fabricant le surcoût de l’électronique, de l’assemblage, des retours et du support variable. Les coûts fixes comprennent notamment les essais, l’intégration, la maintenance logicielle et les coûts fixes du service. Le canal de distribution doit pouvoir absorber le volume nécessaire au délai de retour et à la valeur actuelle nette (VAN) visés.

**À titre d’illustration**, 1 M€ de coûts fixes ramenés à la date d’évaluation, des ventes constantes sur cinq ans payées en fin d’année et un taux d’actualisation de 8 % donnent environ **8 350 appareils par an à 30 € de marge supplémentaire**, ou **16 700 à 15 €**. Le calcul suppose des ventes dès l’année 1 et une contribution unitaire après coûts variables. Un démarrage plus tardif ou des coûts de support supplémentaires relèvent le seuil. Les valeurs illustrent la sensibilité et ne constituent ni un budget ni une prévision. T17 doit chiffrer un scénario central et un scénario défavorable avec des hypothèses de distribution documentées.

## Gantt révisé — scénario GO

M0 correspond à janvier 2027 selon la V1. L’autorisation à G0 couvre E1 et E2. Les étapes suivantes restent provisionnelles et sont financées par tranche. Dans le classeur éditable, les barres suivent les mois saisis et les prédécesseurs sont indiqués en texte. [Gantt GO éditable](gantt-go.xlsx) · [Gantt de référence](../livrables/05-gantt/README.md)

| Fenêtre | Travaux et ordre de passage | Décision ou livrable |
| --- | --- | --- |
| G0 puis M0–M1 | E1. Finaliser T08, choisir les responsables, fixer l’enveloppe et le protocole. | Plan d’études et budget de découverte validés avant le recrutement. |
| M1–M4 | E2. Mener en parallèle les études utilisateurs, marché, concurrence et faisabilité. En parallèle, demander des ordres de grandeur aux fournisseurs et préparer les exigences d’essais. | **PC1 à M4**. Besoin crédible et fenêtre prix/coûts plausible. Poursuivre, compléter sur un délai borné ou arrêter. |
| M4–M7 | E3–E4 après PC1. Choisir la proposition de valeur, préparer les maquettes, estimer le coût complet, analyser les données et définir les essais hors ligne. | Concept et plan de validation. |
| M7–M9 | E5. Tester le concept et le prix, démontrer le mode de secours, confirmer la stratégie de conformité et établir la VAN. | **G1 à M9**. Autoriser le prototypage industriel si les critères sont atteints. |
| M9–M18 | Intégration du prototype, logiciel et sécurité en parallèle. Préparer tôt les essais et prévoir une fenêtre de correction et de contre-essais. | **G2 à M18**. Conformité démontrée et décision d’industrialiser. |
| M18–M27 | Industrialisation, fournisseurs, outillage et présérie. Préparer distribution, communication et SAV à partir de M24 selon les engagements autorisés. | Présérie et support opérationnel prêts à M27. |
| M27–M30 | Pilote M27–M29, revue des alertes, de la continuité du froid et des incidents, puis ouverture commerciale selon la décision. | **G3 à M29**, lancement visé à M30. |

La V1 ne réserve pas de marge explicite. Pour T20, réserver une fenêtre de revue et de retest à l’intérieur de M7–M9 et une fenêtre de contre-essais avant G2. Si ces fenêtres ne tiennent pas avec les ressources et les délais des fournisseurs, décaler les décisions dépendantes. La présérie précède le pilote. La préparation commerciale peut avancer en parallèle de l’industrialisation, avec les engagements fermes subordonnés aux décisions.

## Conditions de poursuite

À PC1, poursuivre si un usage récurrent ou un besoin de surveillance suffisamment important est observable, si un segment précise le prix de référence et si aucun obstacle majeur ne rend l’essai inutile. À G1, exiger un choix d’achat crédible au prix visé, une VAN positive selon les hypothèses retenues, une démonstration du fonctionnement hors ligne et une trajectoire de conformité finançable jusqu’à G2. Le support logiciel et le traitement des vulnérabilités doivent être chiffrés sur la période applicable au produit. [Cyber Resilience Act](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act) · [Data Act expliqué](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)

En l’état, l’argumentaire soutient le **GO des études**. Le projet peut encore s’arrêter à PC1 ou être reporté à G1. Voir aussi l’[argumentaire NO-GO](argumentaire-no-go.md).
