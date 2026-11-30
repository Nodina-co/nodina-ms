---
title: "Où héberger un LLM d’entreprise pour garder la maîtrise des données ?"
description: "API, cloud privé ou modèle sur site : suivez le trajet d’une requête, comparez les coûts d’exploitation et vérifiez les clauses sur vos données."
date: "2026-11-25"
topic: "Conseil IA"
locale: "fr"
slug: "integrer-llm-entreprise-donnees"
key: "llm-hosting-data"
draft: false
author: "Jean-David Collard"
faq:
  - question: "Faut-il installer le LLM en local pour utiliser des documents confidentiels ?"
    answer: "Commencez par établir qui est autorisé à accéder aux documents. Si leur contenu doit rester dans vos locaux, étudiez une chaîne locale complète, recherche documentaire et journaux compris. Si un hébergeur peut intervenir sous conditions, comparez aussi le cloud privé et vérifiez ses accès."
  - question: "Une API qui exclut l’entraînement conserve-t-elle les questions ?"
    answer: "Elle peut en conserver selon l’offre et les réglages. Demandez quelles données sont enregistrées pour l’historique, le diagnostic et l’assistance, qui les consulte et pendant combien de temps. Vérifiez la réponse pour la fonctionnalité que vos équipes utiliseront."
  - question: "Quel LLM choisir pour respecter le RGPD ?"
    answer: "Le choix dépend du traitement. Précisez l’usage, les données personnelles nécessaires, les destinataires et les durées de conservation. Faites examiner avec votre délégué à la protection des données la base légale, les rôles des parties et les transferts éventuels avant de choisir un service."
  - question: "Comment comparer le prix d’une API à celui d’un modèle hébergé ?"
    answer: "Rejouez les mêmes demandes, avec la même qualité exigée et des pointes de trafic représentatives. Rapportez la facture d’usage ou le coût de la capacité réservée, le temps d’exploitation et les corrections humaines au nombre de réponses acceptées."
---

Un grand modèle de langage (LLM) produit du texte à partir des informations qu’on lui transmet. Pour l’intégrer en entreprise, suivez d’abord le trajet d’une demande. Une API convient si un prestataire peut recevoir son contenu. Un cloud privé permet de réserver un environnement. L’hébergement sur site convient quand les données doivent rester dans vos locaux.

Prenez une question aussi ordinaire que « Quelle pièce remplace cette pompe ? ». Le modèle peut recevoir une référence de catalogue, le compte rendu d’une panne avec le nom d’un client, ou les deux. Le technicien voit la même zone de saisie. La personne qui autorise l’outil doit savoir lequel de ces contenus sera envoyé, à qui, et où il pourra encore être lu le lendemain.

## Où passe une question posée au modèle ?

Faites le trajet avec un utilisateur devant son écran. Quelles informations copie-t-il dans la zone de texte lorsqu’il est pressé ? L’application ajoute-t-elle automatiquement les messages précédents ou une fiche client ? Si le système consulte une base documentaire, relevez quels passages il joint à la question et comment il vérifie le droit du demandeur à les lire. Quelques lignes tirées d’un contrat peuvent être aussi confidentielles que le document entier.

Suivez ensuite la réponse. Elle peut rester dans le navigateur, rejoindre un ticket ou partir dans un rapport de diagnostic. Pour chaque copie, notez le service qui la reçoit, la personne qui peut la consulter et le moment prévu pour son effacement. Dessinez aussi le chemin suivi en cas d’erreur. C’est parfois en ouvrant un ticket d’assistance qu’une équipe découvre qu’elle a joint la conversation entière.

## API, cloud privé ou sur site, que change le choix d’hébergement ?

Une API est une interface par laquelle un logiciel en appelle un autre. Les trois architectures peuvent en utiliser une. Ici, « API » désigne le cas où le fournisseur exploite le modèle comme un service auquel vous envoyez des requêtes. « Cloud privé » désigne un environnement réservé à votre organisation chez un hébergeur, dans lequel tourne effectivement le modèle.

| Question de décision | API du fournisseur | Modèle en cloud privé | Modèle sur site |
|---|---|---|---|
| Qui reçoit le contenu ? | Le service reçoit la question et le contexte joints. | Le calcul a lieu dans l’environnement réservé. Recenser les accès d’administration et de support. | Le calcul a lieu sur vos machines. Vérifier les appels externes des autres composants. |
| Quel modèle peut-on utiliser ? | Ceux que le service propose, avec ses limites de taille et d’usage. | Ceux dont la licence et les besoins en mémoire conviennent à l’infrastructure louée. | Ceux que votre parc peut faire tourner au débit attendu. |
| Que faut-il budgéter ? | Les appels, les options et la supervision côté application. | La capacité louée, y compris les heures creuses selon le contrat, et le travail d’exploitation. | Le matériel, l’énergie, les mises à jour et le temps des personnes qui assurent la continuité. |

La CNIL invite à envisager en priorité le déploiement sur site lorsque le système doit recevoir des données personnelles ou stratégiques. Elle décrit aussi les conditions à examiner pour recourir à une infrastructure hébergée. Demandez à voir où tourne le modèle pendant une requête. Une interface installée dans votre cloud peut très bien transmettre toute la question à un service externe. [Questions-réponses de la CNIL, rubriques 5 et 6](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)

## Que vérifier dans le contrat d’une API ou d’un hébergeur ?

Lorsqu’un prestataire traite des données personnelles pour votre compte, l’accord de sous-traitance, souvent appelé *DPA* pour *data processing agreement*, encadre ce travail. Faites correspondre le document à la prestation achetée. Qui traite les demandes sur vos instructions ? Quels sous-traitants ultérieurs interviennent ? Comment serez-vous informé d’un changement ? Où le support peut-il accéder au contenu ? Le RGPD encadre la sous-traitance à l’article 28 et les transferts vers les pays tiers au chapitre V. [Texte du RGPD sur EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/fra)

Lisez séparément la clause sur l’entraînement. Si un fournisseur s’engage à exclure vos données de l’amélioration de ses modèles, cherchez les contenus couverts, y compris les fichiers joints et les retours envoyés avec le bouton d’évaluation. Demandez ensuite combien de temps une question demeure dans les journaux techniques. Ces deux questions peuvent avoir des réponses différentes. Conservez la référence de l’offre, la version des conditions et le réglage associé pour pouvoir les retrouver lors d’un changement de service.

Le règlement européen sur l’IA demande un examen lié à l’usage et au rôle de l’entreprise. Un outil de recherche dans un catalogue et un système destiné à classer des candidatures soulèvent des questions différentes. Certaines pratiques sont interdites, certains usages relèvent du haut risque et des obligations de transparence concernent notamment les interactions directes avec des personnes. Vérifiez les échéances propres au cas étudié. NODINA intervient comme partenaire technique sur l’architecture et l’intégration. Pour la qualification juridique, associez votre délégué à la protection des données et, au besoin, un cabinet d’avocats. [Usages et calendrier de la Commission européenne](https://digital-strategy.ec.europa.eu/fr/policies/regulatory-framework-ai)

## Exemple hypothétique du catalogue de pièces enrichi par une fiche d’intervention

Un distributeur veut aider ses techniciens à retrouver une pièce de remplacement. Pour un premier essai, l’application accepte une référence et une question courte, puis consulte des notices publiques. L’équipe peut tester une API avec des demandes fictives. Elle garde comme critère de réussite la présence de la bonne référence, de la bonne révision de la notice et du passage qui justifie le choix. Lorsque deux variantes de la pompe sont possibles, la réponse attendue est une demande de précision.

Une technicienne montre ensuite comment elle travaille réellement. Elle ouvre la fiche d’intervention parce que la pompe montée chez le client a été modifiée. Cette fiche contient le numéro de série, le nom du client et les coordonnées du responsable du site. Avant de changer d’hébergement, le distributeur peut modifier l’application pour extraire chez lui la référence et la révision, puis demander au technicien de les confirmer. Il peut refaire le test sur ces seuls champs. Si la qualité suffit, la fiche complète reste dans son outil d’origine.

Supposons au contraire que les annotations techniques soient indispensables et qu’un contrat client impose de conserver ces fiches dans les locaux. Pour ce flux, l’équipe peut évaluer un modèle local avec un moteur de recherche local. Elle vérifie aussi ce qui se passe une nuit de panne. Le technicien doit pouvoir rouvrir la notice d’origine et poursuivre son travail pendant que la personne d’astreinte remet le service en route. Ce scénario fournit un critère de recette et un poste de coût que la seule comparaison des modèles aurait laissés de côté.

## Comment décider avant d’ouvrir l’outil aux équipes ?

Faites traiter le même jeu de demandes aux options encore possibles. Incluez une référence absente, une notice périmée et deux utilisateurs ayant des droits différents. Demandez à un technicien de juger les réponses avec les notices sous les yeux. Notez aussi le temps qu’il passe à corriger une suggestion plausible. Une réponse qu’il doit reprendre entièrement compte dans le coût du service. [Ce qui fait le prix d’un projet IA](/fr/blog/prix-projet-ia/)

Enfin, envoyez une question fictive contenant un repère reconnaissable. Avec les administrateurs, recherchez ce repère dans l’historique, les traces applicatives et le dossier transmis au support. Pour les systèmes auxquels vous n’avez pas accès, demandez au prestataire la règle de conservation applicable. Consignez ce que vous avez pu observer et ce qui dépend de son engagement écrit. La personne qui autorise la mise en service peut alors décider précisément quelles données les équipes auront le droit de saisir.

Pour cadrer une [solution IA sur mesure](/fr/solutions-ia-sur-mesure/), une question suffit pour commencer. Quel document doit rester chez vous, et de quelle information le modèle a-t-il réellement besoin ? [Décrivez votre processus à partir d’un exemple fictif](/fr/contact/?offer=systems).
