# Publication des articles traitement de documents et coût d'un projet IA, 17 novembre 2026

JD valide les deux textes et leur publication : « Go pour publication sur le site. je me charge des publications LinkedIn ». Les corps et la signature proposés à sa relecture sont conservés. `draft` passe à `false` ; la date de publication est le 17 novembre 2026. Les deux points laissés ouverts dans les briefs sont tranchés par cet accord tel quel : slug FR `traitement-documents-ia` conservé, aucune phrase ajoutée sur le modèle de tarification de NODINA.

Seule modification après relecture : l'espace avant les deux-points du titre FR devient une espace insécable. Le texte est identique ; l'image de partage ne commence plus une ligne par « : ».

## Préparation vérifiée

- FR : [Factures et documents : OCR ou LLM, et où mettre le contrôle humain](https://nodina.com/fr/blog/traitement-documents-ia/).
- EN : [What drives the cost of an AI project](https://nodina.com/en/blog/what-drives-ai-project-cost/).
- Registre : 30 pages localisées et dix articles. Index du Journal et article FR sur le prix actualisés (`modifiedOn` du 17 novembre) ; la paire `ai-project-cost` devient réciproque.
- Node 24.19.0 officiel, téléchargé et vérifié par somme SHA-256 (aucun Node 24 n'était installé sur le poste) : `npm run check` réussi, **60 tests** et audit des **30 pages**. Le contrôleur connaît la nouvelle paire prix FR/EN et l'article FR documents seul ; un test vérifie la réciprocité de la paire prix ; le cas « article non traduit » porte désormais sur l'article documents FR. Aucune assertion supprimée.
- Paquet public isolé par `python3 tools/build-release.py --production --node <Node24>` : 132 fichiers, 30 URL dans le sitemap, dix articles dans le RSS. Images Open Graph des deux articles relues sans débordement.
- Par rapport au paquet précédent : six fichiers ajoutés (deux articles, leurs exports Markdown, deux images), douze modifiés (navigation précédent/suivant et alternates des articles prix FR et cabinet EN, index du Journal, RSS, sitemap, fichiers llms). Aucune autre page HTML modifiée.
- Version active relue avant publication : `4e334f2e-2eec-4641-87bd-24da791d615c` (correction de redirection du 11 novembre), conservée pour retour arrière.

Publication par la procédure Cloudflare du projet : `wrangler versions upload --config wrangler.production.json --keep-vars`, puis activation de la version exacte à 100 %. Aucun `wrangler deploy`, `triggers deploy`, changement de route ou DNS, commit, push ou PR.

## Résultats externes

- Version Cloudflare `b5236de6-ff2d-4b1b-9f9f-2708e36d1505`, 18 assets nouveaux ou modifiés envoyés, activée à **100 %** le 17 novembre 2026 à 20:41:25 UTC et relue dans la liste des déploiements de `nodina-production`.
- Vérification publique le **17 novembre à 21:41:53 Europe/Paris** : **21 ressources HTTP 200**, octets identiques au paquet validé. Deux nouveaux articles, leurs exports Markdown et images, articles prix FR et cabinet EN, deux index du Journal et leurs exports, RSS, sitemap, robots, fichiers llms, home FR et Contact EN.
- Racine : redirection 301 vers `/fr/` ou `/en/` selon la langue du navigateur, `Vary: Accept-Language`, inchangée.
- Auteur (schéma `Person` relié), dates publiées et modifiées, URL canoniques, indexabilité, cinq FAQ FR et six FAQ EN structurées vérifiés dans le paquet. Alternates : FR documents seul ; prix FR et coût EN réciproques. Aucune indexation effective n'est déduite de ces contrôles.
- Le sélecteur de langue visible renvoie vers l'index du Journal de l'autre langue, comme sur les paires déjà publiées ; l'appariement passe par les alternates `hreflang`.

## Indexation

Les URL brutes à remettre à JD pour **Google Search Console → Inspection de l'URL → Demander une indexation**, séparément :

https://nodina.com/fr/blog/traitement-documents-ia/

https://nodina.com/en/blog/what-drives-ai-project-cost/

Google Search Console : le 17 novembre, JD confirme dans ce chat avoir fait la demande d'indexation des deux URL (« et aussi fait l'indexation sur Google »). Demande manuelle confirmée par JD, sans vérification indépendante ; elle ne prouve pas l'indexation effective.

IndexNow : les deux nouvelles URL uniquement, après vérification publique. **HTTP 200 pour FR à 20:42:10 UTC et pour EN à 20:42:11 UTC**, le 17 novembre. Réception, pas indexation. Le fichier public de propriété a été comparé au jeton local sans affichage de sa valeur.

Commandes de référence, **déjà exécutées dans cette opération** :

```bash
curl -s -o /dev/null -w "%{http_code}\n" "https://api.indexnow.org/indexnow?url=https://nodina.com/fr/blog/traitement-documents-ia/&key=$(cat tools/forms/production/.local/indexnow-key.txt)"
curl -s -o /dev/null -w "%{http_code}\n" "https://api.indexnow.org/indexnow?url=https://nodina.com/en/blog/what-drives-ai-project-cost/&key=$(cat tools/forms/production/.local/indexnow-key.txt)"
```

## LinkedIn, pris en charge par JD

JD indique qu'il se charge lui-même des relais LinkedIn de ces deux articles. Aucune action LinkedIn par l'agent. Selon la règle du plan (mardi et jeudi 08:00 Europe/Paris, deux créneaux par semaine), les 17 et 19 novembre étant occupés, les premiers créneaux libres étaient le mardi 24 et le jeudi 26 novembre 2026.

Le 17 novembre, JD confirme dans ce chat : « j'ai planifier les posts pour le 24 et 26 novembre sur LinkedIn ». Il confirme ensuite l'attribution et l'heure (« oui je confirme ») : FR le mardi 24 novembre et EN le jeudi 26 novembre 2026, à 08:00 Europe/Paris (CET, UTC+1). Statut programmé ; aucune vérification indépendante de la file LinkedIn ni publication effective revendiquée.

Textes proposés, prêts à copier :

```text
Faut-il un OCR ou un LLM pour traiter vos factures et documents ?
Un OCR à gabarits convient aux documents stables, un LLM aux mises en page variées. Le contrôle humain se place là où une erreur coûte cher.
Et avec la facture électronique, une partie de vos factures arrive déjà structurée.
https://nodina.com/fr/blog/traitement-documents-ia/
```

```text
How much does an AI project cost?
It depends less on the model than on the work being automated, the state of your data, the integrations and the quality bar for acceptance.
Here is how to budget build and run separately, and compare quotes on the same scope.
https://nodina.com/en/blog/what-drives-ai-project-cost/
```

Attendre l'aperçu du lien et utiliser l'image de partage générée par l'article, sans image distincte.

Les preuves techniques sont conservées dans `tools/forms/production/.local/` : accord `posts-approval-20261117.json`, empreintes `posts-artifact-20261117.json`, journaux `publication-check-20261117.log` et `publication-build-20261117.log`, état préalable `posts-predeploy-20261117.log`, envoi et activation `posts-upload-20261117.log` et `posts-deploy-20261117.log`, relecture `posts-deployments-20261117.log`, vérification publique `posts-publication-health-20261117.json` et réception `posts-indexnow-20261117.json`. Aucun secret dans ce rapport.
