# Brief FR #3 : prix d'un projet IA

Préparé le 10 novembre 2026 à la demande de JD pour relecture avant publication. Cluster F09, ordre de la file inchangé. Le pendant anglais reste EN #4, à rédiger séparément.

- Requête principale : **combien coûte un projet IA**.
- Secondaires : prix développement IA, prix d'un chatbot, coûts cachés de l'IA générative, budget projet IA, ROI projet IA, cahier des charges projet IA.
- Intention : aider un responsable métier à préparer un budget et comparer des devis qui couvrent réellement le même travail.
- Justification : [keywords.csv](../../research/keywords.csv) et [cluster F09](../../research/clusters.md), recherche du 26 octobre 2026. Aucun volume de recherche mesuré.
- Format : guide de 1 200 à 1 800 mots, FAQ comprise. Définition et réponse dans les 60 premiers mots, tableau construction/exploitation, checklist de cadrage utilisable.
- Titre : « Ce qui fait le prix d'un projet IA (sans grille tarifaire) ».
- Slug : `prix-projet-ia` ; clé réservée pour EN #4 : `ai-project-cost`.
- Questions : quels facteurs de coût, prix du chatbot, construction ou fonctionnement, calcul du coût actuel, temps libéré ou économie réelle, contenu d'un devis, premier périmètre.

## Angle

Partir du travail à réaliser et de ses exceptions, sans fourchette arbitraire. Distinguer le prix facturé, le coût complet pour l'entreprise et le bénéfice espéré. Expliquer données, intégrations, critères de réception, usage, supervision et accompagnement. Présenter le coût par dossier effectivement traité comme une application éditoriale de l'économie unitaire, pas comme un benchmark.

Inclure un exemple hypothétique de recherche documentaire pour un service de maintenance. Aucun client, montant ou gain NODINA inventé. Les formules sont des cadres de calcul à renseigner avec les mesures du lecteur, pas des prévisions de rentabilité. Ne pas réduire le coût du travail au salaire ou promettre qu'un temps libéré devient une économie de trésorerie.

## Sources primaires consultées le 10 novembre 2026

1. [FinOps Foundation, Unit Economics](https://www.finops.org/framework/capabilities/unit-economics/) : distinguer unités techniques et résultats métier, choisir un dénominateur utile et documenter ses mesures. Passage sur les unités par transaction ou dossier, sans statistique reprise. C261.
2. [Anthropic, documentation des prix API](https://platform.claude.com/docs/en/about-claude/pricing) : facturation distincte des entrées, sorties, cache et de certains outils. Aucun tarif, modèle particulier ou classement de fournisseurs repris. Exemple d'une structure de facturation, sans généralisation à tous les services. C262.

Aucune statistique externe. Aucun chiffrage NODINA. Recommandations de budget et checklist rédigées pour l'article ; pas de certification, garantie économique ou conseil comptable attribué aux sources.

## Assertions NODINA et liens

Le modèle commercial est déjà approuvé : prix sur devis sans grille publique (`decisions.md`, décision du 27 septembre) ; proposition écrite avec périmètre, livrables, responsabilités et prix, sans participation ni frais de recrutement (`content/site/fr.json`, `contact_facts`). C265. Le cadrage et les livrables Systems viennent de C249, `home.steps` et `systems.deliverables` dans `content/site/offers.fr.json`. Ne pas ajouter de forfait, garantie de résultat, phase gratuite ou maintenance incluse par défaut.

- Auteur proposé à la relecture : Jean-David Collard, comme les articles précédents (C228).
- Liens : `/fr/solutions-ia-sur-mesure/`, `/fr/blog/premier-processus-a-automatiser/`, `/fr/blog/choisir-agence-ia/`, `/fr/contact/?offer=systems`.
- CTA : décrire le processus actuel, ses volumes et ses exceptions pour définir un premier périmètre.
- Cinq FAQ dans le front matter, affichées et balisées `FAQPage` par le gabarit. Auteur et dates utilisent le schéma existant.

## État

JD a validé le texte, la signature et la publication le 10 novembre 2026 : « Les deux articles sont validés, go pour publication. » `draft: false`, publication effective le 10 novembre. Les corps approuvés sont conservés à l'identique. Mise en ligne vérifiée, version Cloudflare `13311038-bdc5-44bd-a9fa-585850a2c35e` à 100 % ; IndexNow reçu en HTTP 200, indexation non confirmée. Google Search Console reste manuel. JD confirme le 10 novembre avoir programmé lui-même le relais sur la page LinkedIn NODINA pour le **mardi 17 novembre 2026 à 08:00 Europe/Paris (CET, UTC+1)** ; statut programmé, pas encore publié. Les prochains sujets non rédigés restent FR #4 (documents, OCR ou LLM) et EN #4 (coût d'un projet IA).

Contrôles initiaux du brouillon, avant l'accord de JD le 10 novembre : 1 693 mots avec FAQ, réponse initiale de 55 mots, cinq FAQ, liens internes valides et schéma de contenu accepté à la compilation. Article alors absent du build public, des index du Journal, du sitemap, du RSS et des fichiers llms ; aucune image OG de brouillon générée. Compilation réussie en réutilisant les 26 images existantes après un échec du Chrome local. 55 tests réussis dans le bac à sable, puis le test d'aperçu bloqué par `listen EPERM` réussi séparément avec l'accès au serveur local, soit 56 tests vérifiés. Audit des 26 pages existantes réussi. Cette vérification initiale ne constituait ni une relecture humaine ni une approbation de publication.

Préparation après accord : 57 tests et audit des 28 pages réussis ; paquet public isolé avec huit articles et images Open Graph régénérées. Revue indépendante sans défaut bloquant, texte approuvé inchangé. Vérification publique à 17:14:35 Europe/Paris : 16 ressources HTTP 200 et identiques au paquet, dont cet article, ses FAQ, son export Markdown et son image ; URL présentes dans le sitemap et le RSS. Reçus dans le [rapport de publication](../../reports/posts-publication-20261110.md).
