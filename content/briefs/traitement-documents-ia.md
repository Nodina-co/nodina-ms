# Brief FR #4 : traitement de documents, OCR ou LLM

Préparé le 17 novembre 2026 à la demande de JD (« Go ») pour relecture avant publication. Cluster F04, ordre de la file inchangé. Le pendant anglais reste EN #6 (LLM or OCR for invoices and contracts), à rédiger séparément.

- Requête principale : **traitement de documents IA**.
- Secondaires : traitement intelligent des documents (IDP), extraction de données factures IA, IA traitement factures, OCR IA, OCR et IA, IA analyse de document, analyse de contrats IA, coût de traitement d'une facture, obligation facture électronique PME.
- Intention : aider un responsable financier, achats ou opérations à choisir une méthode d'extraction et à placer le contrôle humain avant de consulter un prestataire.
- Justification : [keywords.csv](../../research/keywords.csv) et [cluster F04](../../research/clusters.md), recherche du 26 octobre 2026. Aucun volume de recherche mesuré. La SERP de tête tire vers le grand public (« IA analyse PDF gratuit ») : formulations B2B visées, sans chercher cette intention.
- Format : guide de 1 200 à 1 800 mots, FAQ comprise. Définition de l'IDP et réponse dans les 60 premiers mots, tableau OCR/LLM, schéma du point de contrôle, exemple hypothétique.
- Titre : « Factures et documents : OCR ou LLM, et où mettre le contrôle humain » (titre de travail du plan).
- Slug : `traitement-documents-ia`, proche de la requête principale. Écart volontaire avec la cible `automatiser-traitement-factures-llm` de keywords.csv : l'article couvre aussi contrats, bons de livraison et formulaires. À valider par JD.
- Clé : `document-extraction`, réservée pour EN #6.
- Questions : différence OCR/IA, quelle IA lit un PDF, vérification des données extraites, effet de la facture électronique, coût de traitement d'une facture, définition d'un document traité.

## Angle

Partir du document et du coût d'une erreur, pas de la technologie. L'OCR, le LLM et l'IDP sont définis en une phrase chacun ; l'IDP est la chaîne complète (classer, extraire, valider, intégrer). Le contrôle humain est présenté comme un aiguillage : règles métier, source de chaque valeur, seuils réglés sur ses propres documents, file d'exceptions et échantillonnage.

Point différenciant : la réforme de la facturation électronique fait arriver une partie des factures sous forme structurée. Avant de construire une extraction de factures, examiner la composition des flux (fournisseurs français par taille, fournisseurs étrangers, documents qui ne sont pas des factures). Cohérent avec la promesse approuvée « si un outil du marché fait déjà le travail, nous vous le disons ». Le calendrier est lié, pas transformé en avis fiscal.

Exemple hypothétique d'un service achats industriel : le premier périmètre se déplace des factures vers les bons de livraison. Aucun client, volume, taux d'erreur ou gain inventé. Le système OCR/RAG audit-comptabilité mentionné dans `decisions.md` n'est pas cité : sa publication n'est pas autorisée.

## Sources primaires consultées le 17 novembre 2026

1. [impots.gouv.fr, « Je découvre la facturation électronique »](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique), publiée le 16 octobre 2024, modifiée le 26 mai 2026 : réception obligatoire pour toutes les entreprises au 1er septembre 2026 ; émission au 1er septembre 2026 pour les grandes entreprises et ETI, au 1er septembre 2027 pour les petites et micro-entreprises ; champ limité aux entreprises établies en France et assujetties à la TVA ; formats UBL, CII ou mixte ; transmission par plateforme agréée ; PDF ordinaire non conforme. C266. La page economie.gouv.fr a refusé l'accès automatisé (HTTP 403) et n'est pas citée.
2. [Microsoft Learn, Transparency note for Document Intelligence](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/document-intelligence/transparency-note), métadonnées de mise à jour du 19 octobre 2026 : valeur de confiance par mot et par paire clé-valeur ; pilote ou preuve de concept représentatif du cas d'usage pour estimer les seuils ; humain dans la boucle pour les scénarios à fort enjeu. Le seuil d'exemple de 0,80 n'est pas repris. Documentation d'un fournisseur, pas une norme ni une recommandation de produit. C267.

Aucune statistique externe. Les règles de validation (totaux, référentiel fournisseurs, doublons, rapprochement commande, IBAN) et l'absence de probabilité fiable par champ pour un LLM sont des recommandations éditoriales de l'auteur, à valider par JD comme telles.

## Assertions NODINA et liens

Uniquement des formulations approuvées de l'offre Systems (`content/site/offers.fr.json`) : cas « Vos documents traités pour vous » (informations extraites, vérifiées et transmises à vos outils métier) ; livrables « Un plan cadré » (dont « Si un outil du marché fait déjà le travail, nous vous le disons »), « Une solution construite et testée » et « Une prise en main qui tient » (C249). Aucun délai, prix, taux d'automatisation ou maintenance par défaut ajouté.

- Auteur proposé à la relecture : Jean-David Collard (C228).
- Liens : `/fr/solutions-ia-sur-mesure/`, `/fr/blog/prix-projet-ia/`, `/fr/contact/?offer=systems`.
- CTA : « Quel flux documentaire voulez-vous traiter en premier ? » vers le formulaire Systems.
- Cinq FAQ dans le front matter, affichées et balisées `FAQPage` par le gabarit.

## État

JD a validé le texte, la signature et la publication le 17 novembre 2026 : « Go pour publication sur le site. je me charge des publications LinkedIn ». Slug `traitement-documents-ia` conservé. Corps approuvé inchangé ; seule une espace insécable remplace l'espace avant les deux-points du titre, pour l'image de partage. `draft: false`, publication effective le 17 novembre. Version Cloudflare `b5236de6-ff2d-4b1b-9f9f-2708e36d1505` à 100 %, page, export Markdown et image vérifiés en HTTP 200 et identiques au paquet ; IndexNow reçu en HTTP 200, indexation non confirmée. Demande d'indexation Google Search Console faite par JD, confirmée le 17 novembre ; indexation non confirmée. Relais LinkedIn programmé par JD lui-même, confirmation du 17 novembre : mardi 24 novembre 2026 à 08:00 Europe/Paris (CET, UTC+1) ; aucune action de l'agent. [Rapport de publication](../../reports/posts-publication-20261117.md).

Contrôles initiaux du brouillon, avant l'accord :

environ 1 740 mots avec FAQ, réponse initiale de 59 mots, cinq FAQ, aucun tiret cadratin ou demi-cadratin ni formule proscrite par la règle 11 du plan.
