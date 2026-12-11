# Rapport de recherche — technologie et cybersécurité des réfrigérateurs connectés

**Date de rédaction : 11 décembre 2026**  
**Périmètre :** produits et publications disponibles depuis 2024, avec rappel des incidents antérieurs seulement lorsqu’ils éclairent un risque actuel.  
**Niveau de preuve :** A = norme, organisme public, article académique ou documentation primaire vérifiable ; B = déclaration constructeur ; C = source secondaire ou démonstration non généralisable. Les fonctionnalités commerciales sont distinguées des promesses marketing.

## Synthèse exécutive

Depuis 2024, le socle technique dominant est : capteurs de température/porte/énergie, caméra interne ou identification visuelle, écran et application mobile, Wi‑Fi vers un cloud constructeur. Samsung documente explicitement une caméra interne qui reconnaît certains aliments lors de l’entrée ou de la sortie et un écran Family Hub contrôlant SmartThings ; ces capacités sont confirmées pour certains modèles, pas pour toute la gamme. [Samsung FAQ](https://www.samsung.com/us/home-appliances/faq/faq-refrigerator/) (consultée le 11/12/2026, B) ; [Samsung Newsroom, 2024](https://news.samsung.com/global/samsung-unveils-new-refrigerator-lineup-equipped-with-screens-and-enhanced-ai-vision-inside-feature) (12/01/2025 affiché par la page, B).

Pour un Smartfridge scolaire, la meilleure architecture est hybride et sobre : capteurs locaux + traitement local de base + synchronisation optionnelle, sans dépendance au cloud pour le refroidissement. La caméra doit être désactivable et limitée aux événements d’inventaire. L’inventaire doit accepter une correction manuelle, car la vision échoue avec occlusions, orientations variables, emballages inconnus et produits non emballés. Une étude 2024 décrit précisément ces limites et compare vision, codes-barres, RFID et autres capteurs. [Frontiers in AI, 2024](https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2024.1442948/full) (2024, A).

Le principal risque n’est pas seulement la confidentialité : une mise à jour défectueuse ou une compromission cloud peut affecter une fonction physique critique. Le refroidissement doit donc rester sûr et fonctionnel hors ligne, avec une mise à jour signée, atomique et réversible. ETSI EN 303 645 v3.1.3 (2024-09) cite explicitement les réfrigérateurs dans son champ et impose une base de sécurité et de protection des données pour l’IoT grand public. [ETSI EN 303 645](https://www.etsi.org/deliver/etsi_en/303600_303699/303645/03.01.03_60/en_303645v030103p.pdf) (24/09/2024, A).

## 1. Technologies observées

### Capteurs physiques

Capteurs minimaux : température air/compartiment, humidité éventuelle, état de porte, courant/énergie, et éventuellement poids ou présence sur étagère. Ces capteurs sont suffisamment simples pour être échantillonnés localement et historisés sans envoyer de données brutes au cloud. Les constructeurs annoncent aussi des réglages de température et le suivi énergétique ; Samsung documente SmartThings Energy et des zones à température réglable, mais ne publie pas toujours les capteurs, fréquences ou modèles de données. [Samsung Newsroom](https://news.samsung.com/global/samsung-unveils-new-refrigerator-lineup-equipped-with-screens-and-enhanced-ai-vision-inside-feature) (2025, B).

**Leçon d’implémentation :** séparer la boucle de sûreté thermique (microcontrôleur local, seuils et alarmes) de la télémétrie applicative. Le cloud ne doit jamais être requis pour maintenir une température sûre.

### Caméras et vision par ordinateur

Samsung confirme une caméra interne et une reconnaissance de certains aliments sur certains réfrigérateurs ; le constructeur présente aussi la détection de dates d’expiration et les recommandations de recettes. Ce sont des capacités de produit, mais la couverture exacte des aliments, la précision, le lieu du traitement et la conservation des images ne sont pas établis par la page commerciale. [Samsung FAQ](https://www.samsung.com/us/home-appliances/faq/faq-refrigerator/) (consultée le 11/12/2026, B).

La littérature 2024 confirme que l’occlusion, l’orientation et la manipulation changent fortement le problème de reconnaissance. Elle indique que les approches combinent vision, codes-barres, RFID et capteurs ; cela ne prouve pas une précision industrielle pour un réfrigérateur domestique. [Frontiers in AI](https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2024.1442948/full) (2024, A).

**Recommandation :** commencer par détection de présence + photo locale à la fermeture de porte, avec modèle compact et liste de classes limitée. Enregistrer seulement des vecteurs/événements et une vignette temporaire ; supprimer l’image après validation. Prévoir une interface “confirmer / corriger / ignorer”.

### RFID, codes-barres et poids

RFID permet une identité persistante et fonctionne mieux que la vision pour des bacs ou produits étiquetés, mais suppose des tags, une antenne et une gestion des collisions ; le rayon, le métal et les liquides compliquent le déploiement. Les codes-barres sont bon marché mais nécessitent une présentation lisible. Les capteurs de poids simplifient les consommables en vrac, au prix d’une calibration et d’une ambiguïté entre produits.

**Choix conseillé :** codes-barres/QR pour l’identification volontaire, poids pour les contenants connus, caméra seulement comme aide et non comme autorité unique. RFID est à réserver à une démonstration ou à des bacs instrumentés. Les affirmations de précision RFID ou vision trouvées dans des prototypes académiques ne sont pas généralisables à une cuisine réelle (A pour la méthode, incertain pour le rendement terrain).

### IA et traitement

Deux modèles existent : inférence locale (confidentialité, latence, fonctionnement hors ligne) et analyse cloud (modèles plus lourds, mises à jour centralisées, mais images et métadonnées sortent du domicile). Les pages constructeurs consultées ne permettent pas de confirmer où l’inférence commerciale s’exécute. Ne pas présenter “AI” comme preuve d’autonomie ou de précision.

### Connectivité et intégration

Le modèle commercial courant est Wi‑Fi + application mobile + cloud propriétaire ; Samsung positionne Family Hub comme un hub SmartThings pour d’autres appareils. [Samsung 2024 update](https://news.samsung.com/us/samsung-most-intelligent-fridge-getting-smarter-family-hub-2024-update/) (2024, B).

L’interopérabilité réelle doit être vérifiée produit par produit. Matter est pertinent pour la domotique, mais une compatibilité d’écosystème ne signifie pas que l’inventaire, les images ou les fonctions métier du réfrigérateur sont exposés par un modèle de données standard. La version Matter 1.4 a élargi les appareils et la gestion énergétique, mais la source consultée ici est secondaire ; **compatibilité du prototype à vérifier dans la liste officielle CSA avant choix**. [Matter overview](https://csa-iot.org/all-solutions/matter/) (page officielle à consulter ; statut produit non vérifié dans cette recherche).

**Architecture recommandée :** MQTT local ou HTTPS local pour les événements, API REST documentée pour l’application, export JSON/CSV, et adaptateur optionnel vers Home Assistant/Matter. Ne pas coupler la logique métier à SmartThings, ThinQ ou une API propriétaire.

## 2. Données, cloud et vie privée

Données sensibles potentielles : images de l’intérieur, habitudes alimentaires, horaires d’absence, composition du foyer, identifiants de compte, localisation du domicile et historique de consommation. Le rapport Samsung ne permet pas de confirmer une politique uniforme de conservation ou de traitement pour toutes les références.

Appliquer la minimisation : traitement local par défaut, caméra désactivée par défaut, chiffrement en transit et au repos, séparation identité/inventaire, rétention courte, export et suppression utilisateur, journal d’accès. Les permissions de l’application doivent distinguer lecture d’inventaire, écriture de seuils et commande de fonctions physiques.

## 3. Cybersécurité et incidents

ETSI EN 303 645 v3.1.3 (24/09/2024) couvre explicitement les appareils connectés dont les réfrigérateurs. Ses principes à traduire dans le projet sont : absence de mots de passe universels, gestion des vulnérabilités, mises à jour sûres, communication sécurisée, limitation des interfaces, protection des données, résilience et transparence. [ETSI press release](https://www.etsi.org/newsroom/press-releases/2457-etsi-releases-new-guidelines-to-enhance-cyber-security-for-consumer-iot-devices/) (31/10/2024, A).

NIST IR 8259A fournit un socle de capacités : identification d’actifs, protection des données, contrôle d’accès logique, mise à jour logicielle et état de cybersécurité ; NIST précise que le socle doit être adapté au produit et au cycle de vie. [NIST IR 8259A](https://csrc.nist.gov/pubs/ir/8259/a/final) (29/05/2020, A) ; [NIST FAQ](https://www.nist.gov/itl/applied-cybersecurity/nist-cybersecurity-iot-program/faqs) (consultée le 11/12/2026, A).

Le Cyber Resilience Act (règlement UE 2024/2847) est entré en vigueur le 10/12/2024 ; les obligations principales s’appliquent à partir du 11/12/2027 et le régime de notification commence le 11/09/2026 selon la Commission européenne. Pour un projet étudiant, cela constitue une grille de conception, pas une conclusion juridique sur sa mise sur le marché. [Commission européenne — CRA](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act) (consultée le 11/12/2026, A).

Un incident récent rapporté par la presse en 2026 décrit une mise à jour Samsung ayant rendu certains réfrigérateurs inutilisables ou non-refroidissants en Corée du Sud ; les articles consultés rapportent l’événement mais je n’ai pas trouvé, dans cette recherche, de bulletin constructeur primaire détaillant la cause et l’étendue. **Niveau C, à ne pas traiter comme incident techniquement confirmé sans source Samsung.** [Tom’s Hardware](https://www.tomshardware.com/service-providers/samsungs-disastrous-firmware-update-bricks-refrigerators-ahead-of-south-korean-holiday) (2026, C) ; [TechRadar](https://www.techradar.com/home/smart-home/the-problem-with-smart-appliances-some-of-samsungs-ai-fridges-have-shut-down-and-lost-their-cool-after-a-bad-update-was-accidentally-pushed-to-them) (2026, C).

Je n’ai pas identifié dans les sources primaires consultées un CVE 2024–2026 attribué sans ambiguïté à un réfrigérateur grand public précis. Cela signifie “non trouvé dans cette recherche”, pas “absence de vulnérabilité”. Les anciens cas de réfrigérateurs Samsung ne suffisent pas à caractériser les modèles actuels.

## 4. Architecture cible pour Smartfridge

1. **Nœud local sécurisé :** microcontrôleur ou SBC séparant contrôle thermique et application. Identifiant unique, secrets distincts par appareil, stockage chiffré.
2. **Capteurs :** température redondante si possible, porte, énergie ; caméra optionnelle ; lecteur QR/barcode ; poids pour un ou deux bacs.
3. **Bus local :** messages typés avec unités, horodatage, compteur et qualité de mesure. Authentifier chaque nœud ; aucun port d’administration exposé sur Internet.
4. **Moteur d’inventaire :** règle de confiance (scan manuel > poids calibré > vision), corrections utilisateur et journal des décisions. Les modèles IA ne commandent jamais seuls le compresseur.
5. **Application :** compte local ou authentification forte, rôles séparés, affichage de la source et de la confiance (“vu par caméra”, “scan”, “estimé”).
6. **Cloud optionnel :** relais sortant uniquement, minimisé, chiffré ; aucun accès entrant direct ; possibilité de fonctionnement complet hors ligne.
7. **Mises à jour :** image signée, vérification de chaîne de confiance, double partition ou rollback, fenêtre de maintenance, validation de température après redémarrage et mécanisme de retour sûr.
8. **Observabilité :** journal local non sensible, événements d’authentification, changement de configuration, redémarrage, échec de mise à jour ; alerte si température ou comportement réseau est anormal.

## 5. Plan de vérification et tests

- Mesurer précision et faux positifs de la vision sur emballages, occlusions, lumière et produits inconnus ; rapporter une matrice de confusion, pas seulement une démo.
- Tester perte Wi‑Fi, panne cloud, horloge incorrecte, redémarrage pendant mise à jour et capteur bloqué ; le froid doit rester sûr.
- Vérifier que les images ne quittent pas le réseau local en mode privé, avec capture réseau et inspection des journaux.
- Tester contrôle d’accès : utilisateur lecture seule, administrateur, appareil non enrôlé, rejeu d’un message et changement de firmware.
- Produire une SBOM, verrouiller les dépendances, documenter la procédure de correctif et une durée de support.
- Pour toute revendication Matter ou intégration fournisseur, vérifier la certification et la documentation de l’API officielle du modèle exact ; statut non vérifié ici.

## Sources principales et limites

- ETSI EN 303 645 v3.1.3, 24/09/2024 — [PDF officiel](https://www.etsi.org/deliver/etsi_en/303600_303699/303645/03.01.03_60/en_303645v030103p.pdf) — A.
- Commission européenne, Cyber Resilience Act — [page officielle](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act) — A, dates d’application vérifiées le 11/12/2026.
- NIST IR 8259A — [publication](https://csrc.nist.gov/pubs/ir/8259/a/final) — A.
- Samsung, AI Vision / Family Hub — [FAQ](https://www.samsung.com/us/home-appliances/faq/faq-refrigerator/) ; [Newsroom](https://news.samsung.com/global/samsung-unveils-new-refrigerator-lineup-equipped-with-screens-and-enhanced-ai-vision-inside-feature) — B.
- Frontiers in Artificial Intelligence, “Robust deep-learning based refrigerator food recognition”, 2024 — [article](https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2024.1442948/full) — A.

**Incertitudes résiduelles :** les fournisseurs publient peu de détails sur modèles de caméra, entraînement, stockage, fréquence de mise à jour, taux d’erreur et APIs privées ; les promesses “AI” ne doivent donc pas être converties en exigences sans test sur le modèle exact. Aucune question bloquante ne nécessite `NEEDS_CONTEXT` pour ce rapport.
