# Publication des articles prix d'un projet IA et choix d'un cabinet IA, 10 novembre 2026

JD valide les deux textes et leur publication : « Les deux articles sont validés, go pour publication. » Les corps et la signature proposés à sa relecture sont conservés à l'identique. `draft` passe à `false` ; la date de publication est le 10 novembre 2026.

## Préparation vérifiée

- FR : [Ce qui fait le prix d'un projet IA (sans grille tarifaire)](https://nodina.com/fr/blog/prix-projet-ia/).
- EN : [How to evaluate an AI consulting firm: the questions to ask before you sign](https://nodina.com/en/blog/how-to-evaluate-ai-consulting-firm/).
- Registre préparé : 28 pages localisées et huit articles. Les index du Journal et le lien de langue de l'article français sur le choix d'une agence sont actualisés.
- Node 24.19.0 : `npm run check` réussi, **57 tests** et audit des **28 pages**. Une revue indépendante en lecture seule ne relève aucun défaut bloquant.
- Le contrôleur connaît désormais la paire agence FR/EN et l'article prix FR seul. Les tests conservent le cas anglais non traduit et vérifient la nouvelle réciprocité ; aucune assertion supprimée pour masquer un échec.
- Paquet public isolé construit par `python3 tools/build-release.py --production --node <Node24>` ; 126 fichiers. Les images Open Graph générées sont relues sans débordement visible. Les empreintes des textes approuvés sont inchangées.
- Les pages HTML hors blog et le Worker sont identiques à la version publique précédente. Contact et Analytics conservent leur configuration.
- Version active relue avant publication : `c8cbbe25-2d1d-4c2b-a7db-0b9a2783a726`, conservée pour retour arrière.

Publication directe par la procédure Cloudflare du projet, comme les 28 octobre et 5 novembre : envoi par `wrangler versions upload --config wrangler.production.json --keep-vars`, puis activation de la version exacte à 100 %. Aucun `wrangler deploy`, changement de route ou DNS, commit, push ou PR dans cette opération. Les bilans hebdomadaires préexistants sont préservés.

## Résultats externes

- Version Cloudflare `13311038-bdc5-44bd-a9fa-585850a2c35e`, activée à **100 %**, relue dans les déploiements de `nodina-production` après activation le 10 novembre 2026 à 16:14:19 UTC.
- Vérification publique le **10 novembre à 17:14:35 Europe/Paris** (16:14:35 UTC) : **16 ressources HTTP 200**, octets identiques au paquet validé. Deux nouveaux articles, article français sur l'agence, deux index du Journal, sitemap, RSS, robots, fichiers llms, exports Markdown, images Open Graph, home FR et Contact EN.
- Auteur, dates, URL canoniques, indexabilité, cinq FAQ FR et quatre FAQ EN visibles et structurées vérifiés. La paire agence FR/EN est réciproque ; le prix FR reste sans pendant anglais annoncé.
- Sitemap : **28 URL**. Flux RSS : **huit articles**, avec les deux nouveaux liens. Aucune indexation effective n'est déduite de ces contrôles.
- Version précédente conservée : `c8cbbe25-2d1d-4c2b-a7db-0b9a2783a726`.

## Indexation

Les URL brutes à remettre à JD pour **Google Search Console → Inspection de l'URL → Demander une indexation**, séparément :

https://nodina.com/fr/blog/prix-projet-ia/

https://nodina.com/en/blog/how-to-evaluate-ai-consulting-firm/

IndexNow : les deux nouvelles URL uniquement ont été soumises après vérification publique. **HTTP 200 pour FR à 16:15:47 UTC et pour EN à 16:15:48 UTC**, le 10 novembre. Cela prouve la réception, pas l'indexation. Le fichier public de propriété a été relu et comparé au jeton local sans affichage de sa valeur ; le client Python a reçu 403, la lecture avec curl a réussi en 200. Aucun secret d'authentification transmis. La demande manuelle Google reste à confirmer.

Commandes de référence prêtes à copier depuis la racine du dépôt, **déjà exécutées dans cette opération** :

```bash
curl -s -o /dev/null -w "%{http_code}\n" "https://api.indexnow.org/indexnow?url=https://nodina.com/fr/blog/prix-projet-ia/&key=$(cat tools/forms/production/.local/indexnow-key.txt)"
curl -s -o /dev/null -w "%{http_code}\n" "https://api.indexnow.org/indexnow?url=https://nodina.com/en/blog/how-to-evaluate-ai-consulting-firm/&key=$(cat tools/forms/production/.local/indexnow-key.txt)"
```

## Relais LinkedIn programmés par JD

Le 10 novembre 2026, JD confirme dans ce chat : « C’est fait, les deux posts sont programmés pour les 17 et 19 novembre à 8 h, heure de Paris. » Il a réalisé la programmation manuellement sur la page NODINA, après préparation des textes ci-dessous. Aucune action LinkedIn par l'agent.

| Relais | Date confirmée | Heure | Statut |
|---|---|---|---|
| FR, prix d'un projet IA | Mardi 17 novembre 2026 | 08:00 Europe/Paris (CET, UTC+1) | Programmé par JD |
| EN, choix d'un cabinet de conseil IA | Jeudi 19 novembre 2026 | 08:00 Europe/Paris (CET, UTC+1) | Programmé par JD |

Source : confirmation explicite de JD ; aucune vérification indépendante de la file LinkedIn ni publication effective de ces relais n'est revendiquée. Cette confirmation ne renseigne pas l'état du relais AI-native engineer précédemment prévu pour le 12 novembre.

Texte français prêt à copier :

```text
Combien coûte un projet IA ?
Pour comparer des devis, séparez la construction, l'exploitation et le travail qui restera à vos équipes.
Données, intégrations et critères de réception : voici ce qui fait varier le budget.
https://nodina.com/fr/blog/prix-projet-ia/
```

Texte anglais prêt à copier :

```text
How do you choose an AI consulting firm?
Start with the people assigned to your problem, evidence of relevant delivery, and the conditions for accepting and taking over the work.
These are the questions to ask before comparing prices.
https://nodina.com/en/blog/how-to-evaluate-ai-consulting-firm/
```

Les consignes de programmation ont été remises avec les textes : attendre l'aperçu du lien et utiliser l'image de partage générée par l'article, sans image distincte ni hashtag ajouté. Les créneaux des 17 et 19 novembre ne restent plus en attente de confirmation.

Les preuves techniques sont conservées dans `tools/forms/production/.local/` : accord `posts-approval-20261110.json`, empreintes `posts-artifact-20261110.json`, journaux `publication-check-20261110.log` et `publication-build-20261110.log`, envoi et activation `posts-upload-20261110.log` et `posts-deploy-20261110.log`, relecture `posts-deployments-20261110.log`, vérification publique `posts-publication-health-20261110.json` et réception `posts-indexnow-20261110.json`. Aucun secret dans ce rapport.
