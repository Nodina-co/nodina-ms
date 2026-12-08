# PLAN — pages de lancement NODINA

Les textes et la structure FR/EN, puis le lancement public, sont approuvés par JD le 9 octobre 2026. Les seize pages sont **published**, sur nodina.com, avec leur date réelle de publication. Contact Production version 2 est public ; GA4 est actif après consentement, avec une première vue confirmée dans Realtime. [Activation](../reports/ga4-activation-20261009.md). [Bascule et vérifications](../reports/public-launch-20261009.md).

**Révision du 9 octobre, non publiée :** la home FR/EN est en relecture (`reviewPending`), avec quatre pages d’offre en brouillon. Les dates d’accord des homes ci-dessous concernent la version publique précédente. La compilation du candidat public est bloquée tant que la révision n’est pas validée. [Dossier de préparation](../reports/offers-restructure-20261009.md).

**Images Open Graph (26 octobre 2026) :** chaque page et chaque article reçoit une image 1200 × 630 générée par `tools/og/build-og.mjs` (gabarit « Statement » sur fond anthracite : logo, libellé bleu ciel, titre de la page, sous-titre et pied réglé). Le script s’exécute au début de `npm run build` et de `build-release.py` ; les fichiers sont dans `public/assets/og/` et `check-site.py` refuse une page sans image. Un nouvel article n’a rien à faire de plus : son titre, sa description et son thème (front matter) alimentent l’image. Ne pas créer d’image à la main.

**Référence active au 26 octobre 2026 :** le code et le plan machine comprennent le Journal FR/EN et son premier article traduit. Après retrait des deux catalogues, le build de cette révision compte vingt-deux pages localisées. Les paragraphes et le tableau du lancement ci-dessous conservent leur historique ; la révision des profils reste préparée localement, non déployée.

Source machine : [publication.json](publication.json). `preview` conserve les bandeaux et noindex ; `release-candidate` reste noindex. `production` exige l’accord de lancement, des pages published datées et l’accès public Contact enregistré.

| Page | Langue | Chemin canonique | État | Texte/structure validés | Modifiée | Publiée |
|---|---|---|---|---|---|---|
| home | fr | /fr/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| vetting | fr | /fr/selection-des-talents/ | published | 2026-10-26 | 2026-10-26 | 2026-10-09 |
| profiles | fr | /fr/profils/ | hidden (version locale) | 2026-10-09 | 2026-10-26 | 2026-10-09 |
| manifesto | fr | /fr/manifeste/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| contact | fr | /fr/contact/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| privacy | fr | /fr/confidentialite/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| cookies | fr | /fr/cookies/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| legal | fr | /fr/mentions-legales/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| home | en | /en/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| vetting | en | /en/vetting/ | published | 2026-10-26 | 2026-10-26 | 2026-10-09 |
| profiles | en | /en/engineers/ | hidden (local version) | 2026-10-09 | 2026-10-26 | 2026-10-09 |
| manifesto | en | /en/manifesto/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| contact | en | /en/contact/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| privacy | en | /en/privacy/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| cookies | en | /en/cookies/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| legal | en | /en/legal-notice/ | published | 2026-10-09 | 2026-10-09 | 2026-10-09 |
| systems | fr | /fr/solutions-ia-sur-mesure/ | draft | À valider | 2026-10-09 | — |
| teams | fr | /fr/equipes-ai-native/ | draft | À valider | 2026-10-09 | — |
| systems | en | /en/custom-ai-solutions/ | draft | À valider | 2026-10-09 | — |
| teams | en | /en/ai-native-teams/ | draft | À valider | 2026-10-09 | — |

## Révision des profils — 26 octobre 2026

Quatre profils réels anonymisés validés par JD sont intégrés à la sélection FR/EN, sans portraits ni statuts de disponibilité. Les deux routes du catalogue sont exclues du build et de la liste active de publication, avec leur historique dans `hiddenPages`. Leurs liens sont retirés. Changements locaux, non déployés, repris sur `origin/main` (`4b7e524`, blog inclus) ; les textes, couleurs, logos et redirections de langue de cette base sont conservés.

## Plan éditorial restant

**Publication du 17 novembre 2026 :** JD valide [FR #4, traitement de documents, OCR ou LLM](blog/fr/traitement-documents-ia.md) et [EN #4, what drives the cost of an AI project](blog/en/what-drives-ai-project-cost.md), avec leurs [briefs FR](briefs/traitement-documents-ia.md) et [EN](briefs/what-drives-ai-project-cost.md) : « Go pour publication sur le site. je me charge des publications LinkedIn ». Textes approuvés conservés (espace insécable ajoutée avant les deux-points du titre FR), `draft: false`, publication datée du 17 novembre. Version Cloudflare `b5236de6-ff2d-4b1b-9f9f-2708e36d1505` vérifiée à 100 %, 21 ressources HTTP 200 et identiques au paquet validé, 60 tests et audit des 30 pages réussis ; dix articles dans le RSS. La paire `ai-project-cost` (prix FR, coût EN) est réciproque. IndexNow reçu en HTTP 200 pour chaque URL, indexation non confirmée ; demande d'indexation Google Search Console faite par JD pour les deux URL, confirmée le 17 novembre. Relais LinkedIn programmés par JD lui-même pour les 24 et 26 novembre 2026, confirmation reçue le 17 novembre ; FR le mardi 24 et EN le jeudi 26, à 08:00 Europe/Paris (CET, UTC+1), attribution et heure confirmées par JD. Statut programmé ; publication effective à venir. [Compte rendu](../reports/posts-publication-20261117.md). Sources reliées à C266–C269 ainsi qu'à C249, C265 et C228. Prochains sujets non rédigés : FR #5 (hébergement d'un LLM et données) et EN #5 (staff augmentation, outsourcing ou équipe intégrée).

**Publication du 10 novembre 2026 :** JD valide [FR #3, prix d'un projet IA](blog/fr/prix-projet-ia.md) et [EN #3, choix d'un cabinet de conseil IA](blog/en/how-to-evaluate-ai-consulting-firm.md), avec leurs [briefs FR](briefs/prix-projet-ia.md) et [EN](briefs/how-to-evaluate-ai-consulting-firm.md). Textes approuvés conservés, `draft: false`, publication datée du 10 novembre. Version Cloudflare `13311038-bdc5-44bd-a9fa-585850a2c35e` vérifiée à 100 %, 16 ressources HTTP 200 et identiques au paquet validé, 57 tests et audit des 28 pages réussis ; huit articles dans le RSS. IndexNow reçu en HTTP 200 pour chaque URL, indexation non confirmée ; Google Search Console à demander manuellement. Relais LinkedIn programmés manuellement par JD sur la page NODINA, confirmation reçue le 10 novembre : mardi 17 novembre 2026 pour FR et jeudi 19 novembre 2026 pour EN, à 08:00 Europe/Paris (CET, UTC+1). Statut programmé ; publication effective à venir. [Compte rendu](../reports/posts-publication-20261110.md#relais-linkedin-programmés-par-jd). Sources reliées à C261–C265 ainsi qu'à C249 et C228. Prochains sujets non rédigés : FR #4 (documents, OCR ou LLM) et EN #4 (coût d'un projet IA).

**Publication du 5 novembre 2026 :** JD a validé les textes et demandé la publication de [FR #2, comment choisir une agence IA](blog/fr/choisir-agence-ia.md) et [EN #2, what is an AI-native engineer?](blog/en/what-is-an-ai-native-engineer.md). Les deux articles sont publiés avec leurs textes approuvés inchangés, auteur, FAQ et images Open Graph. Version Cloudflare `c8cbbe25-2d1d-4c2b-a7db-0b9a2783a726` à 100 %, HTTP 200 et empreintes publiques vérifiés ; six articles dans le RSS. IndexNow reçu en HTTP 200 pour chaque URL, indexation non confirmée ; Google Search Console à demander manuellement. Relais LinkedIn en attente d'accord. [Compte rendu et textes de relais proposés](../reports/posts-publication-20261105.md). Prochains sujets non rédigés : FR #3 (prix d'un projet IA) et EN #3 (choisir un cabinet de conseil IA). Les pendants de ces nouveaux articles restent prévus respectivement en EN #3 et FR #8.

**Publication du 28 octobre 2026 :** JD a relu et approuvé les deux articles #1, puis demandé leur mise en production : [FR, POC IA et production](blog/fr/poc-ia-production.md) et [EN, AI pilots and production](blog/en/why-ai-pilots-never-reach-production.md). Les deux sont publiés, datés du 28 octobre, présents dans le Journal, le sitemap et le flux RSS, avec auteur nommé et FAQ structurées. Version Cloudflare `cee38248-37d2-44d3-b067-d8e1cf9dac35`, HTTP 200 vérifiés. [Compte rendu](../reports/posts-publication-20261028.md).

Ce lancement ne termine pas les phases de recherche, clusters, requêtes et briefs PROMETHEUS. Le code repris de `main` comprend désormais le Journal et un premier article en français et en anglais ; le build de publication les inclut dans le flux RSS. Aucun guide supplémentaire n’est ajouté par cette révision. Les documents internes ne sont pas publiés.

Le [guide de reprise](../reports/prometheus-operating-guide-20261009.md) propose le suivi des semaines du 12 octobre au 8 novembre : première collecte, recherche/revue de plan, briefs et maquettes, puis lecture à 28 jours. Ce suivi de reprise est remplacé par le plan éditorial approuvé ci-dessous ; aucune date de publication n’est fixée à l’avance. [Clôture du lancement et réserves](../SUMMARY.md).

**Recherche Phase 3 (26 octobre 2026) :** la recherche mots-clés et requêtes IA, FR et EN, est faite ([rapport](../research/research-report.md), [clusters](../research/clusters.md), [keywords.csv](../research/keywords.csv)). Un [plan éditorial](editorial-plan.md) avec deux files indépendantes (FR, EN) en découle ; il est **approuvé le 26 octobre 2026** et devient le calendrier éditorial actif (sujets et ordre fixés ; chaque article passe par un brief et la relecture de JD avant publication). Les volumes de recherche restent inconnus (aucune donnée Search Console encore, aucun outil payant) ; les priorités reposent sur la présence en autocomplétion, les SERP observées et les citations des assistants.

## Retour arrière

GitHub Pages a été dépublié par JD. L’archive ancienne ne suffit pas à restaurer cet hébergement ; voir le [rapport de lancement](../reports/public-launch-20261009.md).

## Articles publiés le 28 octobre 2026

| Page | Langue | Chemin canonique | État | Texte/structure validés | Modifiée | Publiée |
|---|---|---|---|---|---|---|
| post | fr | /fr/blog/poc-ia-production/ | published | 2026-10-28 | 2026-10-28 | 2026-10-28 |
| post | en | /en/blog/why-ai-pilots-never-reach-production/ | published | 2026-10-28 | 2026-10-28 | 2026-10-28 |

## Articles publiés le 5 novembre 2026

| Page | Langue | Chemin canonique | État | Texte/structure validés | Modifiée | Publiée |
|---|---|---|---|---|---|---|
| post | fr | /fr/blog/choisir-agence-ia/ | published | 2026-11-05 | 2026-11-05 | 2026-11-05 |
| post | en | /en/blog/what-is-an-ai-native-engineer/ | published | 2026-11-05 | 2026-11-05 | 2026-11-05 |

## Articles publiés le 10 novembre 2026

| Page | Langue | Chemin canonique | État | Texte/structure validés | Modifiée | Publiée |
|---|---|---|---|---|---|---|
| post | fr | /fr/blog/prix-projet-ia/ | published | 2026-11-10 | 2026-11-10 | 2026-11-10 |
| post | en | /en/blog/how-to-evaluate-ai-consulting-firm/ | published | 2026-11-10 | 2026-11-10 | 2026-11-10 |

## Articles publiés le 17 novembre 2026

| Page | Langue | Chemin canonique | État | Texte/structure validés | Modifiée | Publiée |
|---|---|---|---|---|---|---|
| post | fr | /fr/blog/traitement-documents-ia/ | published | 2026-11-17 | 2026-11-17 | 2026-11-17 |
| post | en | /en/blog/what-drives-ai-project-cost/ | published | 2026-11-17 | 2026-11-17 | 2026-11-17 |

## Articles publiés le 25 novembre 2026

[Compte rendu de publication](../reports/posts-publication-20261125.md)

| Page | Langue | Chemin canonique | État | Texte/structure validés | Modifiée | Publiée |
|---|---|---|---|---|---|---|
| post | fr | /fr/blog/integrer-llm-entreprise-donnees/ | published | 2026-11-25 | 2026-11-25 | 2026-11-25 |
| post | en | /en/blog/staff-augmentation-vs-outsourcing-vs-embedded-team/ | published | 2026-11-25 | 2026-11-25 | 2026-11-25 |

## Articles publiés le 1er décembre 2026

[Compte rendu de publication](../reports/posts-publication-20261201.md)

| Page | Langue | Chemin canonique | État | Texte/structure validés | Modifiée | Publiée |
|---|---|---|---|---|---|---|
| post | fr | /fr/blog/regie-esn-equipe-integree/ | published | 2026-12-01 | 2026-12-01 | 2026-12-01 |
| post | en | /en/blog/llm-vs-ocr-document-extraction/ | published | 2026-12-01 | 2026-12-01 | 2026-12-01 |

## Articles publiés le 8 décembre 2026

[Compte rendu de publication](../reports/posts-publication-20261208.md)

| Page | Langue | Chemin canonique | État | Texte/structure validés | Modifiée | Publiée |
|---|---|---|---|---|---|---|
| post | fr | /fr/blog/agent-ia-entreprise-quand/ | published | 2026-12-08 | 2026-12-08 | 2026-12-08 |
| post | en | /en/blog/enterprise-rag-what-it-takes/ | published | 2026-12-08 | 2026-12-08 | 2026-12-08 |
