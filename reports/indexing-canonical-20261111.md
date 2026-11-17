# Indexation des offres et canonique de l'accueil, 11 novembre 2026

JD autorise les demandes d'indexation des quatre pages d'offres FR/EN et la correction de la canonique entre la racine et `/en/`, en conservant le fonctionnement bilingue.

## Demandes Google acceptées

Dans la propriété Search Console `sc-domain:nodina.com`, chaque demande affiche « Indexing requested » et la confirmation d'ajout à la file d'exploration prioritaire :

| URL | Résultat le 11 novembre |
|---|---|
| https://nodina.com/fr/solutions-ia-sur-mesure/ | Demande acceptée |
| https://nodina.com/en/custom-ai-solutions/ | Demande acceptée |
| https://nodina.com/fr/equipes-ai-native/ | Demande acceptée |
| https://nodina.com/en/ai-native-teams/ | Demande acceptée |

Cette réception ne prouve pas l'indexation effective. Aucune demande répétée pour ces quatre URL pendant cette opération.

## Correction publiée

Google choisissait `https://nodina.com/` comme canonique de l'accueil anglais, malgré la déclaration `https://nodina.com/en/`. La racine répondait en 302.

Le Worker répond désormais en **301** vers `/fr/` si le navigateur préfère le français, et `/en/` dans les autres cas. Le choix des langues et leurs pondérations sont conservés. `Vary: Accept-Language` et `Cache-Control: no-store` empêchent la mise en cache du choix de langue. Les paramètres des liens sont conservés. Une visite directe d'une URL FR ou EN ne redirige pas vers la langue du navigateur.

Les pages FR et EN gardent leurs canoniques propres, leur sitemap et leurs liens de langue. Aucun traitement distinct selon l'identité du robot n'est ajouté. Le serveur de prévisualisation réutilise la même fonction de redirection.

Une redirection permanente renforce le signal en faveur de l'URL de destination ; le choix final reste celui de Google après exploration. [Documentation Google](https://developers.google.com/search/docs/crawling-indexing/301-redirects).

## Vérification et déploiement

- Node **24.22.1**, `npm run check` réussi : compilation, **59 tests**, audit des **28 pages**.
- Avant correction, les deux tests du statut permanent échouent avec `302 !== 301`. Après correction, les tests passent. Couverture : GET/HEAD, pondération FR/EN, langue absente ou non prise en charge, absence de cache, paramètres de campagne et accès direct aux six URL d'accueil/offres.
- Les **126 fichiers du paquet public sont inchangés**. Avant et après activation, **122 ressources publiques** répondent en 200 avec les mêmes octets que le paquet ; les 28 pages HTML conservent leurs canoniques et leur indexabilité. Le vrai 404 reste fonctionnel.
- **10 contrôles HTTP de la racine**, GET/HEAD et cinq préférences de langue, confirment les destinations, les paramètres, `Vary` et `no-store`. Le statut passe de 302 avant publication à 301 après.
- Envoi par `wrangler versions upload --config wrangler.production.json --keep-vars`, sans nouveau fichier statique à envoyer, puis activation de la version exacte à 100 %. Aucun changement de route ni de DNS.
- Version active confirmée : **`4e334f2e-2eec-4641-87bd-24da791d615c`**, activation le **11 novembre 2026 à 22:09:34 Europe/Paris** (21:09:34 UTC).
- Version précédente conservée pour retour arrière : **`13311038-bdc5-44bd-a9fa-585850a2c35e`**.
- Contrôle public après déploiement terminé à **22:10:01 Europe/Paris** : aucune anomalie parmi les ressources, redirections et le contrôle 404.

Après ces contrôles, « VALIDATE FIX » est lancé dans le rapport du doublon `/en/`. Search Console confirme **« Validation started — Started: 11/11/26 »**. La validation est en cours ; aucune disparition immédiate de l'alerte ni réindexation achevée n'est revendiquée.

## Preuves et état du dépôt

Journaux et contrôles dans `tools/forms/production/.local/` : `canonical-check-20261111.log`, `canonical-assets-20261111.json`, `canonical-health-before-20261111.json`, `canonical-health-after-20261111.json`, `canonical-predeploy-20261111.json`, `canonical-upload-20261111.log`, `canonical-deploy-20261111.log` et `canonical-deployments-20261111.json`.

Quatre captures des demandes acceptées dans le dossier de visualisation de ce chat : `indexing-offer-ia-fr.jpg`, `indexing-offer-ia-en.jpg`, `indexing-offer-teams-fr.jpg` et `indexing-offer-teams-en.jpg`.

Les modifications préexistantes de contenu, de blog et de publication sont conservées. Cette opération ajoute uniquement la correction du Worker, son alignement en prévisualisation, les tests et ce rapport. Aucun commit, push ou PR n'est effectué, conformément à la procédure de publication directe déjà utilisée sur ce dépôt.
