# Publication des articles agence IA et AI-native engineer, 5 novembre 2026

JD valide les deux brouillons et leur publication avec « Go pour publication ». Les textes et la signature proposés à sa relecture sont conservés. Seul `draft` passe à `false` ; les dates de rédaction et de publication sont le 5 novembre 2026. Les empreintes des corps Markdown avant et après préparation sont identiques.

## Résultat vérifié

- FR : [Comment choisir une agence IA : sept questions avant de signer](https://nodina.com/fr/blog/choisir-agence-ia/).
- EN : [What is an AI-native engineer?](https://nodina.com/en/blog/what-is-an-ai-native-engineer/).
- Version Cloudflare : `c8cbbe25-2d1d-4c2b-a7db-0b9a2783a726`, activée à 100 % sur `nodina-production`.
- Déploiement confirmé par relecture API : `d87c25d3-d3d6-4b64-af65-72858039d302`.
- Version précédente conservée : `cee38248-37d2-44d3-b067-d8e1cf9dac35`.
- Vérification publique : 5 novembre 2026 à 22:32:45 UTC, soit 23:32:45 Europe/Paris.

Treize ressources répondent HTTP 200 et leurs empreintes correspondent au paquet public validé : les deux articles, les deux index du Journal, le sitemap, le RSS, robots.txt, les deux fichiers llms, les deux exports Markdown et les deux images Open Graph. Le sitemap contient 26 pages et le RSS six articles.

Auteur Jean-David Collard, dates du 5 novembre, canonicals et robots indexables vérifiés. Les FAQ affichées et structurées contiennent cinq réponses en français et trois en anglais. Le terme anglais dispose aussi de son balisage `DefinedTerm`. Aucune indexation effective n'est déduite de ces contrôles.

Les articles appartiennent à deux sujets différents. La version anglaise du choix d'un prestataire reste prévue en EN #3 ; la version française du développeur AI-native reste prévue en FR #8. Aucun lien hreflang ne prétend qu'une traduction non publiée existe.

## Préparation et contrôles

Node 24.19.0. `npm run check` réussi : **56 tests**, audit des **26 pages localisées**, métadonnées, liens, ressources et exclusion des fichiers internes. Le paquet isolé est construit par `python3 tools/build-release.py --production --node <Node24>`. `dist/` conserve le build de prévisualisation ; seul le dossier de production isolé est envoyé.

Trois corrections nécessaires à cette première publication de sujets non traduits ont été vérifiées : le gabarit n'annonce que les langues publiées, le contrôleur accepte plusieurs documents JSON-LD distincts et les tableaux défilent à l'intérieur de la colonne sur petit écran. Les anciens articles traduits gardent leurs liens réciproques. Les textes approuvés restent inchangés.

Envoi par `wrangler versions upload --config wrangler.production.json --keep-vars`, puis activation de la version exacte par `wrangler versions deploy c8cbbe25-2d1d-4c2b-a7db-0b9a2783a726@100% --config wrangler.production.json --yes`. Aucun déploiement de routes ou changement DNS. Contact et Analytics gardent leur configuration de production existante.

Les reçus, journaux et empreintes sont conservés dans `tools/forms/production/.local/`, notamment `posts-approval-20261105.json`, `posts-artifact-20261105.json`, `posts-publication-health-20261105.json`, `posts-indexnow-20261105.json` et les journaux de compilation, validation et déploiement. Aucun jeton n'est copié dans ce rapport.

### DEBUG REPORT

- **Symptom :** les premières pages non traduites annonçaient le même URL sous deux langues ; le contrôleur concaténait deux blocs JSON-LD ; le tableau français élargissait le viewport à 359 px sur un écran de 320 px.
- **Root cause :** hypothèses de paires FR/EN complètes et d'un seul bloc de données structurées, plus absence de contrainte de largeur des tableaux du Journal.
- **Fix :** liens de langues optionnels dans le gabarit, entrées sans pendant dans la liste contrôlée, analyse séparée de chaque bloc JSON-LD, défilement horizontal limité au tableau.
- **Evidence :** les deux tests de langues échouaient sur les pages avant correction ; la suite finale passe avec 56 tests. Les deux articles sont vérifiés dans Chrome à 320, 390 et 1 280 px. À 320 px, le viewport reste à 320 px et le tableau à 280 px dans sa colonne de 280 px.
- **Regression test :** [tests/blog.test.mjs](../tests/blog.test.mjs), complété par [tools/check-site.py](../tools/check-site.py) et les mesures de rendu enregistrées dans le journal privé.
- **Status :** DONE.

Publication directe selon la procédure utilisée le 28 octobre. Aucun commit, push ou PR réalisé dans cette opération ; le rapport hebdomadaire préexistant du 2 novembre est préservé.

## Indexation

Les deux URL à copier séparément dans **Google Search Console → Inspection de l'URL → Demander une indexation** :

[https://nodina.com/fr/blog/choisir-agence-ia/](https://nodina.com/fr/blog/choisir-agence-ia/)

[https://nodina.com/en/blog/what-is-an-ai-native-engineer/](https://nodina.com/en/blog/what-is-an-ai-native-engineer/)

La demande manuelle Google reste à confirmer. Les deux soumissions **IndexNow** sont reçues en **HTTP 200**, à 22:34:39 UTC le 5 novembre. Le service confirme la réception, pas l'indexation, conformément à sa [documentation officielle](https://www.indexnow.org/documentation). Seules les deux nouvelles URL ont été soumises.

La première tentative IndexNow a été refusée par la revue automatique pour manque d'autorisation claire d'envoyer une clé à ce service. Avant toute nouvelle tentative, le fichier de propriété déjà publié sur nodina.com a été relu en HTTP 200 et comparé au jeton local, sans affichage de sa valeur ; le protocole officiel et la checklist §3b ont été vérifiés. La demande présentée avec ces preuves a été acceptée par la revue automatique, puis exécutée. Aucun contournement ni autre destinataire utilisé.

Commandes de référence, **déjà exécutées**, depuis la racine du dépôt :

```bash
curl -s -o /dev/null -w "%{http_code}\n" "https://api.indexnow.org/indexnow?url=https://nodina.com/fr/blog/choisir-agence-ia/&key=$(cat tools/forms/production/.local/indexnow-key.txt)"
curl -s -o /dev/null -w "%{http_code}\n" "https://api.indexnow.org/indexnow?url=https://nodina.com/en/blog/what-is-an-ai-native-engineer/&key=$(cat tools/forms/production/.local/indexnow-key.txt)"
```

## Relais LinkedIn proposés, en attente d'accord

Aucun message programmé pour ces deux articles. La checklist §3b demande un accord distinct pour chaque relais. Après accord, vérifier les créneaux libres dans la file native de la page entreprise NODINA, les mardis et jeudis à 08:00 Europe/Paris. Aucun créneau n'est promis avant lecture de cette file.

Texte français proposé, sans hashtag :

```text
Pour choisir une agence IA, partez du travail à améliorer.
Comparez l'équipe qui interviendra, les critères de réception et les responsabilités après livraison. Sept questions à poser avant de signer.
https://nodina.com/fr/blog/choisir-agence-ia/
```

Texte anglais proposé, sans hashtag :

```text
An AI-native engineer designs engineering work around human judgment and AI execution.
The role combines explicit context, permissions and verification, with an engineer responsible for the result.
https://nodina.com/en/blog/what-is-an-ai-native-engineer/
```
