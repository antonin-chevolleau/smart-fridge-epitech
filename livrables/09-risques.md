# Registre des risques

> **Statut** : 📝 version initiale (T18), à recalibrer après les études T08.

| ID | Risque | Probabilité | Impact | Réponse / atténuation | Propriétaire |
| --- | --- | --- | --- | --- | --- |
| R1 | Les foyers ne perçoivent pas assez de valeur pour justifier le surcoût | Moyenne | Élevé | Tester les irritants et la volonté de payer avant le prototype | Produit |
| R2 | Les alertes produisent trop de faux positifs et dégradent la confiance | Moyenne | Élevé | Prévoir un pilote, mesurer la précision et permettre une correction manuelle | Technique |
| R3 | Une panne réseau rend le froid ou les fonctions essentielles indisponibles | À calibrer | Critique | Maintenir le fonctionnement local du froid et limiter le cloud aux fonctions de confort | Technique |
| R4 | Une collecte excessive de données personnelles bloque l'adoption | Moyenne | Élevé | Minimiser les données, documenter les finalités et réaliser une analyse d'impact si nécessaire | DPO |
| R5 | Une vulnérabilité IoT apparaît après le lancement | Moyenne | Critique | Définir une période de support, un processus de mise à jour et un canal de signalement | Sécurité |
| R6 | Les exigences d'écoconception et d'étiquetage modifient le coût ou le calendrier | Moyenne | Élevé | Vérifier les exigences applicables dès le prototype et réserver une revue de conformité | Industrialisation |
| R7 | Le coût récurrent du cloud et du support dépasse la marge cible | Moyenne | Élevé | Séparer CAPEX/OPEX dans le budget et modéliser plusieurs niveaux d'usage | Finance |

## Règles de suivi

Chaque risque doit être réévalué à un jalon. Un risque critique non couvert empêche la recommandation de go, sauf
décision explicite du board. Les références ETSI [24], CNIL [25] et Commission européenne [23][26] alimentent les
risques R3 à R6, sans remplacer les vérifications techniques et juridiques du projet.

La probabilité initialement indiquée pour R3 était une estimation d'équipe, et non une mesure. Elle est remplacée
par « à calibrer » jusqu'à l'analyse d'architecture et aux essais de fonctionnement hors réseau. Le niveau d'impact
reste critique car le maintien d'un fonctionnement local est une exigence de conception à vérifier au regard du
référentiel IoT [24].
