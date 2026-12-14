# TK — Fiche de préparation à l'oral

Cette fiche résume uniquement les points attribués à TK. Elle sert à apprendre les idées et les chiffres importants,
pas à réciter mot pour mot.

## Mon périmètre

Je présente :

1. les risques de marché ;
2. l'écueil n°3 : une fiabilité encore non démontrée ;
3. l'écueil n°4 : le manque de prix publics fiables ;
4. les limites de notre travail.

## Message principal à retenir

> Notre projet ne prouve pas encore que le réfrigérateur connecté sera adopté, fiable ou rentable. Il structure les
> études nécessaires pour permettre au board de prendre une décision go/no-go avec moins d'incertitude.

## 1. Risques de marché

### Risque d'adoption

Les utilisateurs peuvent ne pas percevoir assez de valeur pour acheter un appareil plus cher. Le besoin doit donc  
être vérifié avant d'investir lourdement dans un prototype ou une industrialisation.

**Réponse prévue :** réaliser des entretiens, puis un questionnaire, afin de comparer les irritants, les fonctions
attendues et les profils de foyers. L'arrêt reste possible au point de contrôle PC1, vers le mois 4.

### Risque de prix

Le prix acceptable par les utilisateurs est incertain. Une personne peut déclarer qu'elle est intéressée sans être
prête à payer réellement. Notre plan prévoit donc de mesurer séparément l'intérêt, la valeur perçue et la volonté de
payer.

La volonté de payer déclarée peut être surestimée ; c'est pourquoi nous avons prévu une méthode de mesure prudente
et un seuil de décision. La source [17] du registre documente ce risque de biais hypothétique.

### Risque de concurrence

Le produit peut être concurrencé par :

- les réfrigérateurs classiques moins chers ;
- les applications mobiles de liste de courses ou de gestion des aliments ;
- les appareils connectés déjà proposés par des fabricants établis.

**Réponse prévue :** comparer les offres, les prix, les fonctions, les avis et les différenciateurs avant de fixer le
positionnement. Dans notre hypothèse actuelle, le mode de secours et la maîtrise des données peuvent différencier le
produit, mais cela reste à tester.

### Risque lié aux données personnelles

La collecte de données sur le contenu du foyer peut inquiéter les utilisateurs. Une caméra ou des fonctions trop
intrusives peuvent réduire l'adoption, même si elles améliorent la détection.

**Réponse prévue :** appliquer la minimisation des données, expliquer les finalités, limiter les fonctions intrusives
et vérifier les exigences RGPD avant toute validation produit. Voir les sources [9], [10], [11] et [25].

## 2. Écueil n°3 — fiabilité non démontrée

La fiabilité était présentée comme une proposition de valeur possible, mais nous n'avons pas encore de prototype ni
de résultat d'essai qui prouve que les fonctions fonctionnent correctement.

Les incertitudes concernent notamment :

- la reconnaissance des aliments ;
- la détection des dates et des stocks ;
- la pertinence des alertes ;
- le fonctionnement en cas de panne réseau ;
- les erreurs qui pourraient faire perdre la confiance de l'utilisateur.

**Ce qu'il faut dire :**

> Nous ne validons pas la fiabilité dans ce projet. Nous définissons comment elle devra être testée, avec un
> prototype, un pilote et des indicateurs de performance.

Le froid doit rester fonctionnel localement, même si les fonctions connectées ou le cloud sont indisponibles. Le
mode de secours est donc un socle de conception, pas une preuve que le produit est déjà fiable. Cette distinction
est importante dans le cadrage et dans la revue [8].

## 3. Écueil n°4 — peu de prix publics fiables

Les coûts détaillés d'un réfrigérateur connecté sont difficiles à établir : les fabricants publient rarement leurs
coûts internes et les prix en ligne ne sont pas toujours comparables à un coût industriel.

Nous avons donc distingué :

- le coût du travail, appuyé sur des données Eurostat [27] et des salaires de référence [29] ;
- les autres postes, qui restent des hypothèses d'équipe ;
- les lignes à confirmer par des devis fournisseurs, de laboratoire ou d'hébergement.

Le budget ne doit donc pas être présenté comme un devis. Il s'agit d'une fourchette de décision, avec une réserve et
des points de révision.

**Formulation à apprendre :**

> Nous avons sourcé ce qui était publiquement vérifiable. Pour le reste, nous avons utilisé des ordres de grandeur
> clairement marqués comme hypothèses, à remplacer par des devis avant un go industriel.

## 4. Limites du projet

À connaître précisément :

| Limite | Conséquence |
| --- | --- |
| Aucune étude utilisateur n'a encore été menée | Les risques d'adoption et de prix restent à confirmer |
| Aucun prototype fonctionnel n'a été testé | La fiabilité technique n'est pas démontrée |
| Les coûts hors travail sont des ordres de grandeur | Le budget n'est pas un devis ferme |
| Les hypothèses de cadre ne sont pas toutes confirmées par TK | Certaines décisions restent à relire collectivement |
| Les sources de cabinets ont été retirées | La veille est plus prudente, mais certaines données restent difficiles à obtenir |
| Le projet définit les études au lieu de les réaliser | La conclusion est une recommandation de méthode, pas une validation produit |

## Questions probables et réponses courtes

**Pourquoi recommander le projet si la fiabilité n'est pas démontrée ?**

Nous ne recommandons pas encore le lancement industriel. Nous recommandons de poursuivre les études qui permettront de
confirmer ou d'infirmer les hypothèses avant le go/no-go.

**Pourquoi utiliser des fourchettes de prix ?**

Parce que les prix publics couvrent mal les coûts industriels, de certification et de développement. Une fourchette
est plus honnête qu'un chiffre précis mais non vérifiable.

**Quel est le risque de marché le plus important ?**

L'adoption : si le problème n'est pas assez important pour les foyers, les fonctions et la technologie ne suffiront
pas à justifier le surcoût.

**Quelle est la prochaine étape pour TK ?**

Tester les hypothèses avec une recherche utilisateur, un benchmark concurrentiel et une analyse plus solide des coûts,
puis mettre à jour le registre des risques et la décision go/no-go.

## Sources et documents à relire

- [Document de revue](../../livrables/12-revue.md) : risques, écueils et limites.
- [Registre des risques](../../livrables/09-risques.md) : probabilité, impact et atténuation.
- [Plan de recherche](../../livrables/02-plan-de-recherche.md) : méthodes pour vérifier les hypothèses.
- [Document de cadrage](../../livrables/01-cadrage.md) : hypothèses, périmètre et critères go/no-go.
- Sources [8], [9], [10], [11], [17], [25], [27] et [29] dans le [registre des sources](../../sources/README.md).
