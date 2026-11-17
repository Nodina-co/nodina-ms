---
title: "Factures et documents : OCR ou LLM, et où mettre le contrôle humain"
description: "OCR, IDP ou LLM : choisir une méthode d'extraction selon vos documents, placer le contrôle humain et tenir compte de la facture électronique."
date: "2026-11-17"
topic: "Conseil IA"
locale: "fr"
slug: "traitement-documents-ia"
key: "document-extraction"
draft: false
author: "Jean-David Collard"
faq:
  - question: "Quelle est la différence entre l'OCR et l'IA pour lire un document ?"
    answer: "L'OCR transforme l'image d'une page en texte sans comprendre ce qu'il lit ; des gabarits lui indiquent où trouver chaque information. Un LLM interprète le texte et renvoie directement les champs demandés, même quand la mise en page varie."
  - question: "Quelle IA peut analyser un document PDF ?"
    answer: "De nombreux outils savent extraire le texte d'un PDF. En entreprise, le choix dépend surtout de vos documents, des contrôles nécessaires, de l'intégration dans vos logiciels et de l'usage que le fournisseur fait de vos données. Testez sur un échantillon représentatif de vos propres documents."
  - question: "Comment vérifier les données extraites par une IA ?"
    answer: "Combinez des règles métier (totaux cohérents, fournisseur connu, absence de doublon, rapprochement avec la commande), une source pour chaque valeur extraite, des seuils de confiance réglés sur vos documents et une file d'exceptions traitée par une personne. Relisez aussi un échantillon des documents validés automatiquement pour repérer une dégradation."
  - question: "La facturation électronique rend-elle l'OCR des factures inutile ?"
    answer: "Pour les factures entre entreprises établies en France et assujetties à la TVA, les données arrivent structurées par une plateforme agréée, au rythme de l'obligation d'émission de chaque fournisseur : 1er septembre 2026 pour les grandes entreprises et les ETI, 1er septembre 2027 pour les PME et micro-entreprises. Les factures de fournisseurs étrangers et les documents qui ne sont pas des factures restent à traiter autrement."
  - question: "Combien coûte le traitement d'une facture ?"
    answer: "Mesurez-le sur votre processus : temps passé par facture, exceptions et reprises comprises, multiplié par le coût horaire retenu, plus les outils dédiés. Comparez ensuite avec le coût d'un document accepté dans votre logiciel, contrôle humain compris."
---

Le traitement de documents par IA, souvent appelé IDP (traitement intelligent des documents), consiste à lire un document, en extraire les informations utiles, les vérifier puis les transmettre au logiciel qui s'en sert. Un OCR à gabarits convient aux documents stables, un LLM aux mises en page variées. Le contrôle humain se place là où une erreur coûte cher.

La question arrive souvent sous la forme « quelle IA peut lire nos PDF ? ». Beaucoup d'outils savent aujourd'hui en extraire du texte. Ce qui sépare une démonstration d'un traitement en service se joue après la lecture : la règle qui repère un total incohérent, la personne qui tranche un cas douteux, l'écriture dans l'ERP et la trace qu'on retrouvera le jour où quelqu'un conteste un paiement.

## OCR, IDP, LLM : de quoi parle-t-on ?

L'OCR (reconnaissance optique de caractères) transforme l'image d'une page en texte. À lui seul, il ne sait pas qu'un nombre est un montant TTC ou qu'une date est une échéance. Pour obtenir des champs, on lui associe des gabarits : des zones et des règles qui indiquent où chercher chaque information sur un modèle de document donné.

Un LLM (grand modèle de langage) lit le texte, et parfois directement l'image, puis renvoie les champs demandés dans une structure définie à l'avance. Il n'a pas besoin d'un gabarit par fournisseur, ce qui le rend utile quand les mises en page changent souvent. En contrepartie, il peut produire une valeur plausible qui ne figure nulle part dans le document.

L'IDP désigne la chaîne complète : classer le document, extraire, valider, intégrer. L'OCR et le LLM sont des briques de cette chaîne. Un même système peut d'ailleurs combiner les deux, l'OCR fournissant le texte et la position de chaque mot, le LLM l'interprétation.

## OCR ou LLM : comment choisir selon vos documents ?

| Critère | OCR avec gabarits | LLM |
|---|---|---|
| Documents adaptés | Formulaires et modèles stables, peu de formats différents | Mises en page variées, textes rédigés comme les contrats ou les courriers |
| Nouveau format | Un gabarit à créer ou à ajuster | Souvent absorbé sans configuration, à vérifier sur des cas réels |
| Erreur typique | Caractère mal lu, zone décalée | Valeur plausible absente du document, champ mal attribué |
| Indication de confiance | Valeur par mot ou par champ, selon les outils | Pas de probabilité fiable par champ par défaut ; contrôles à construire |
| Coût principal | Mise en place et entretien des gabarits | Usage facturé selon le volume et la taille des documents |
| Traçabilité | Position de chaque valeur sur la page | À exiger : la source de chaque champ extrait |

Si vos documents viennent d'une poignée de modèles stables, un OCR à gabarits peut suffire, et son comportement est plus facile à expliquer. Si chaque fournisseur a sa mise en page, ou si l'information se trouve dans une phrase plutôt que dans une case (une clause de résiliation, une condition de pénalité), le LLM devient intéressant. Dans les deux cas, c'est le coût d'une erreur qui décide de la quantité de contrôle, pas la technologie retenue.

## La facture électronique change-t-elle la donne ?

Oui, pour une partie des factures. Depuis le 1er septembre 2026, toutes les entreprises doivent pouvoir recevoir des factures électroniques, et les grandes entreprises et ETI doivent émettre les leurs sous ce format. Les PME et micro-entreprises ont jusqu'au 1er septembre 2027 pour émettre électroniquement, selon la [page de présentation de la réforme sur impots.gouv.fr](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique) (modifiée le 26 mai 2026, consultée le 17 novembre 2026).

Une facture électronique au sens de la réforme n'est pas un PDF envoyé par mail. Elle respecte un format structuré (UBL, CII ou format mixte associant des données structurées et une image) et transite par une plateforme agréée. Ses données arrivent donc déjà lisibles par vos logiciels : il n'y a plus de page à lire, seulement des champs à intégrer et à contrôler.

Avant de lancer un projet d'extraction de factures, regardez la composition de vos flux. Les factures de vos fournisseurs établis en France et assujettis à la TVA basculent au rythme de leur propre obligation d'émission. Celles des fournisseurs établis à l'étranger ne relèvent pas de cette obligation et peuvent continuer d'arriver sous des formes variées. Les documents qui ne sont pas des factures (bons de livraison, contrats, devis, attestations) restent hors du champ de la réforme. Un système d'extraction de factures peut rester utile pendant la transition, à condition d'être dimensionné pour un volume de PDF appelé à diminuer. Ce passage décrit un calendrier, pas un avis fiscal.

## Où placer le contrôle humain ?

Le contrôle humain n'est pas une relecture de tout ce que la machine produit, sinon le gain disparaît. C'est un aiguillage : chaque document passe des contrôles automatiques, et seuls ceux qui échouent, ou que le hasard désigne, arrivent devant une personne.

### Des règles de validation métier

Les contrôles les plus fiables ne dépendent pas de l'IA. Sur une facture, le total hors taxes plus la TVA doit donner le total TTC, le fournisseur doit exister dans votre référentiel, le numéro de facture ne doit pas avoir déjà été saisi pour lui, la commande citée doit exister et les quantités doivent correspondre à ce qui a été reçu. Un IBAN différent de celui que vous connaissez part toujours en revue humaine, quelle que soit la confiance de l'extraction.

### Une source pour chaque valeur

Exigez que chaque champ extrait renvoie à l'endroit du document d'où il vient : une page, une zone, un extrait de texte. Le système peut alors vérifier que la valeur figure bien dans le texte reconnu, et la personne qui contrôle voit la source à côté du champ au lieu de chercher dans le PDF. C'est la parade la plus directe contre une valeur inventée par un LLM.

### Des seuils de confiance réglés sur vos documents

Quand l'outil fournit un score de confiance, il sert à décider ce qui passe sans revue, et se règle sur vos propres documents. La [note de transparence de Microsoft sur Document Intelligence](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/document-intelligence/transparency-note), consultée le 17 novembre 2026, recommande de mener un pilote représentatif de son cas d'usage avant de fixer ces seuils, et de garder une personne dans la boucle pour les usages à fort enjeu. Un LLM ne fournit pas par défaut de probabilité fiable champ par champ ; lui demander s'il est sûr de sa réponse ne remplace pas les deux contrôles précédents.

### Une file d'exceptions et un échantillonnage

Les documents écartés arrivent dans une file, avec la valeur proposée, sa source et la raison du blocage. La correction apportée est enregistrée et rejoint le jeu de cas qui servira à évaluer chaque nouvelle version. Un échantillon de documents validés automatiquement est aussi relu à intervalle régulier, parce qu'un nouveau modèle de facture chez un fournisseur peut dégrader l'extraction sans qu'aucune règle ne bloque.

## À quoi ressemble un document traité ?

Un document est traité quand ses données sont acceptées dans le logiciel cible (ERP, outil comptable, gestion documentaire) et qu'on peut retrouver, pour chacune, le document source, la valeur extraite, les contrôles passés et, le cas échéant, la personne qui a validé. Sans cette trace, une écriture contestée devient une enquête. L'intégration compte autant que la lecture : doublons, reprise après une coupure de connexion, champs obligatoires du logiciel cible.

C'est aussi l'unité à suivre pour le coût : un document accepté, pas une page lue. Notre article sur [ce qui fait le prix d'un projet IA](/fr/blog/prix-projet-ia/) détaille ce calcul.

## Exemple hypothétique : un service achats en 2026

Imaginons une entreprise industrielle qui reçoit des factures de fournisseurs français et étrangers, ainsi que des bons de livraison scannés à l'entrepôt. Son premier réflexe est de chercher un outil d'extraction de factures.

En regardant ses flux, elle constate que ses principaux fournisseurs français sont de grandes entreprises ou des ETI, qui émettent déjà leurs factures électroniques par une plateforme agréée. Restent les factures de petits fournisseurs jusqu'en 2027, celles des fournisseurs étrangers et surtout les bons de livraison, qu'un magasinier ressaisit pour les rapprocher des commandes.

Le premier périmètre porte donc sur les bons de livraison : extraction des références et des quantités, vérification que chaque valeur figure dans le texte reconnu, rapprochement automatique avec la commande et file d'exceptions pour les écarts. La facture structurée arrive ensuite par la plateforme et se rapproche d'un bon de livraison déjà saisi. Cet exemple est hypothétique ; il ne décrit aucun client ni résultat NODINA.

## Ce que NODINA construit

Notre offre de [solutions IA sur mesure](/fr/solutions-ia-sur-mesure/) couvre ce type de traitement : des informations extraites, vérifiées et transmises à vos outils métier. Le cadrage part du processus, des données concernées et des critères de réussite ; si un outil du marché fait déjà le travail, nous vous le disons. La solution est construite et évaluée sur vos cas réels, puis livrée avec déploiement, documentation et formation. L'exploitation et la maintenance sont convenues dans la proposition.

Quel flux documentaire voulez-vous traiter en premier ? [Décrivez vos documents, leurs volumes et ce qu'ils deviennent ensuite](/fr/contact/?offer=systems).
