# import/ — mise à jour des données tarifaires

Outils locaux (jamais en CI) de mise à jour des données du simulateur :
grilles tarifaires des fournisseurs, calendriers Tempo/EJP, Zenflex et Éclair,
prix spot EPEX FR. Point d'entrée recommandé : `node update-all.mjs`
(voir « Mise à jour globale » ci-dessous), qui orchestre les cinq scripts.

Les prix doivent être accessibles publiquement depuis le site du fournisseur. Pour les grilles PDF, `update.mjs` suit les `price_url` des définitions tarifaires du dépôt.

1. Il télécharge la grille (requête conditionnelle + comparaison SHA-256 avec `manifest.json`),
2. Si elle a changé, il extrait le texte du PDF (pdfjs-dist) et parse les prix,
3. Il actualise les prix et `lastUpdate` dans `scripts/tarifs/**`, ainsi que `price_url` pour les sources à découverte automatique.
4. Il met à jour `manifest.json` et la section « Derniers tarifs » du README racine.

**La revue humaine reste obligatoire** : relire `git diff scripts/tarifs`, régénérer les goldens, puis commit.

### Sources spécifiques

Pour les grilles dont le fournisseur publie un nouveau lien à chaque édition, notamment Mint et Octopus, vérifier le lien dans le catalogue et actualiser `price_url` avant l’import.

La grille Fixe Sereine de Primeo contient son tableau TTC sous forme d’image. L’import vérifie l’empreinte du PDF avant d’appliquer les prix transcrits. [Document contractuel Primeo](https://particuliers.primeo-energie.fr/wp-content/uploads/GT-FD_Offre-Fixe-Sereine.pdf)

L’import de mylight150 retrouve le catalogue officiel et contrôle son empreinte SHA-256. Les pages 3 et 4 de l’édition d’octobre 2026 sont en images. Les montants vérifiés sont transcrits dans le parseur. Une nouvelle édition est signalée avant toute modification des tarifs. [Catalogue tarifaire mylight150](https://www.mylight150.com/pages-legales/conditions-generales)

Pour Frank Énergie, l’import contrôle les abonnements et les quatre plages d’acheminement des options CU4 et MU4, puis ajoute les frais de fourniture, l’accise et la TVA. Le calculateur ajoute le cours horaire EPEX France. Le tableau Enedis fait l’objet d’un contrôle d’empreinte, et l’accise doit être revue à la fin de sa période de validité le 31 janvier 2027. [Fiche Frank Énergie](https://cdn.sanity.io/files/8navd656/production-fr/7186cef7994ce2ba46c482cdd338ad25cb095dee.pdf) · [TURPE Enedis](https://www.enedis.fr/media/4717/download) · [Fiscalité de l’électricité](https://www.impots.gouv.fr/sites/default/files/formulaires/2040-tic-sd/2026/2040-tic-sd_5322.pdf)

`node eclair-update.mjs` actualise l’historique des jours Éclair d’Heures Eco+. L’import global l’exécute également. Pour une année close dont l’archive comporte moins de vingt jours, le simulateur utilise les jours explicitement publiés et la période où aucun jour Éclair ne peut survenir. Il écarte du classement les mois incomplets. [Historique TotalEnergies](https://www.totalenergies.fr/particuliers/electricite/offres-d-electricite/offre-heures-eco-plus-electricite/historique-jours-eclair)

## Installation

```powershell
cd import
npm ci        # pdfjs-dist pour les PDF
```

Node ≥ 22 requis (comme les tests du repo).

## Usage

```powershell
node update.mjs                     # run complet : check + download + parse + patch
node update.mjs --check-only        # détection réseau seule, ne touche à rien
node update.mjs --dry-run           # tout le pipeline sauf l'écriture
node update.mjs --force             # re-parse même si le SHA-256 n'a pas changé
node update.mjs --offline           # réutilise les PDFs du cache/ (dev, sans réseau)
node update.mjs --provider edf      # limite à un fournisseur
node update.mjs --tarif "EDF - Tempo"
npm run status                      # offres actives, tarifs, fournisseurs et souscriptions désactivées
npm test                            # tests unitaires + snapshots des parsers (sans réseau)
```

Workflow après un run qui a modifié des fichiers :

```powershell
git diff scripts/tarifs             # revue des valeurs
$env:UPDATE_GOLDEN='1'; node --test "tests/**/*.test.mjs"; $env:UPDATE_GOLDEN=$null   # depuis la racine
git diff tests/golden               # revue des snapshots de simulation
```

## Supprimer un tarif ou un fournisseur

Depuis le dossier `import/`, choisissez le nom exact de l’offre, le slug de sa page ou le nom du dossier fournisseur sous `scripts/tarifs/`.

```powershell
node remove.mjs --tarif "EDF - Tempo"          # aperçu pour une offre
node remove.mjs --tarif edf-tempo --apply      # appliquer la suppression
node remove.mjs --provider edf                 # aperçu de toutes les offres EDF
node remove.mjs --provider edf --apply         # supprimer le fournisseur et ses offres
```

L’aperçu est le mode par défaut. `--dry-run` le sélectionne explicitement. Les mêmes options sont disponibles via `npm run remove "--" …` sous PowerShell.

La commande retire les définitions sélectionnées, leurs fiches HTML, leurs archives dans `tarifs/historique/`, leurs tests dédiés et leurs entrées dans les snapshots de simulation. Elle actualise aussi le manifeste des scripts, le catalogue du simulateur, la liste des offres sur l’accueil et le sitemap.

Si plusieurs offres partagent un fichier JavaScript, une grille PDF, un calendrier ou les prix spot, la ressource est conservée tant qu’une offre l’utilise. Les fichiers de test de la grille suivent la même règle. Seules les offres encore suivies figurent dans le snapshot du parseur. Les fichiers de cache sont nettoyés lorsque leur nom permet de les rattacher à la grille retirée.

Le retrait de la dernière offre d’un fournisseur supprime aussi son parseur, son test d’import et les anciennes grilles identifiées dans `import/manifest.json`. Les tests propres à une offre se placent dans `tests/tarifs/<slug>.test.mjs` depuis la racine. Ceux d’un parseur se placent dans `import/tests/<fournisseur>.test.mjs`.

### Repérer les retraits en fin d’import

`update.mjs` et `update-all.mjs` affichent le nom de chaque offre concernée, le motif, le lien à consulter et sa commande `remove.mjs --tarif <slug> --apply`. Omettez `--apply` pour prévisualiser les fichiers concernés.

Le bilan signale les fermetures mentionnées dans les grilles prises en charge (option EJP d’EDF et offres Enercoop identifiées). Pour Plenitude, il compare la fin de la période de souscription à la date du jour en France. Une période expirée invite à rechercher l’édition suivante de la grille.

L’import synchronise le champ facultatif `subscriptionRule` de chaque tarif concerné, y compris pour les échéances futures. Après `npm run gen`, les résultats et les fiches affichent les fermetures documentées à la date de consultation, en heure de Paris. Un lien manquant ou un retrait à confirmer reste un signal de maintenance.

Une grille en HTTP 404 ou 410, un lien de grille absent d’un catalogue analysé ou une offre introuvable dans le résultat du parseur apparaissent parmi les retraits à confirmer. Les pannes réseau et les erreurs de lecture restent dans le rapport d’import. En mode `--offline`, les constats portent sur les PDF en cache. En mode `--check-only`, seules les vérifications réseau et de catalogue sont effectuées.

## Mise à jour globale (update-all.mjs)

La dernière ligne de `update-all.mjs` donne le nombre d’offres actives, le nombre total de tarifs et le nombre de fournisseurs du catalogue, même avec `--only`. Chaque fiche compte pour un tarif. Les options Base et HP/HC d’une offre comptent donc chacune une fois. Chaque fournisseur compte une fois, même si toutes ses offres sont fermées à la souscription.

Depuis `import/`, `npm run status` affiche le même bilan et liste les fiches à souscription désactivée avec leur motif. Cette commande fonctionne hors ligne. Elle utilise le lien de souscription de chaque fiche et les conditions relevées dans la dernière grille lue par l’importeur. Une fiche est inactive si son lien est vide, si le fournisseur a signalé sa fermeture ou si sa période de souscription a expiré à la date du jour en France. Un retrait à confirmer reste un avertissement.

Orchestrateur des cinq scripts (tempo, zenflex, eclair, spot, tarifs) : lancement
en sous-processus **parallèles** (APIs distinctes), sortie de chaque script
bufferisée et affichée à sa complétion, puis synthèse finale (statut, durée,
avertissements notables : `INTERVENTION MANUELLE REQUISE`, `PARSER MANQUANT`,
erreurs réseau/parsing, entrée à ajouter dans `scripts/tarifs-manifest.js` à la
bascule d'année spot) et rappel goldens consolidé. Code de sortie : 0 si tout
OK, 1 sinon.

```powershell
node update-all.mjs                    # run complet des 5 scripts
node update-all.mjs --dry-run          # tout le pipeline sauf l'écriture
node update-all.mjs --check-only       # tarifs en --check-only, les autres en --dry-run
node update-all.mjs --only spot,tarifs # limite aux scripts listés (tempo, zenflex, eclair, spot, tarifs)
node update-all.mjs --full             # tempo/zenflex/spot : ré-import complet de l'historique
node update-all.mjs --force            # tarifs : re-parse même si SHA-256 inchangé
node update-all.mjs --sequential       # l'un après l'autre (défaut : parallèle)
node update-all.mjs --goldens          # enchaîne la régénération des goldens si tout est OK
npm run update-all "--" --dry-run      # équivalent via npm (PowerShell avale un -- nu, d'où les guillemets)
```

Matrice de forwarding des flags :

| Flag | tempo | zenflex | eclair | spot | tarifs (`update.mjs`) |
|---|---|---|---|---|---|
| `--dry-run` | `--dry-run` | `--dry-run` | `--dry-run` | `--dry-run` | `--dry-run` |
| `--full` | `--full` | `--full` | — | `--full` | — |
| `--force` | — | — | — | — | `--force` |
| `--check-only` | `--dry-run` | `--dry-run` | `--dry-run` | `--dry-run` | `--check-only` |

Les flags de ciblage fin (`--from`/`--to`, `--option TEMPO|EJP`, `--provider`,
`--tarif`) ne sont pas forwardés : lancer le script individuel dans ce cas.
La revue humaine reste la même qu'avec les scripts individuels : relire
`git diff scripts/tarifs scripts/tarifs-lib`, régénérer les goldens
(automatisable avec `--goldens`), relire `git diff tests/golden`, puis commit.
À la fin de **chaque** run, l'orchestrateur régénère aussi les pages du site
(équivalent de `npm run gen`, voir ci-dessous) : y compris si un script a
échoué (les autres ont pu écrire) ou si rien n'a changé (une modification
manuelle d'un tarif est ainsi rattrapée). Relire
`git diff index.html tarifs sitemap.xml`. En `--dry-run` / `--check-only`, les
pages sont seulement vérifiées (équivalent de `npm run gen:check`, informatif :
n'affecte pas le code de sortie).

## Pages du site générées (npm run gen)

Deux générateurs produisent du HTML statique à partir des `defineTarif` ;
leur sortie est **committée** (site sans build) et ne dépend que des données :

- `tools/gen-tarifs-section.mjs` : section « Tarifs suivis » d'`index.html`
  (entre `<!-- TARIFS-LIST:BEGIN/END -->`), avec un lien « Détails de l'offre [nom de l'offre] » par tarif.
- `tools/gen-tarif-pages.mjs` : une page standardisée par tarif,
  `tarifs/<slug>.html` (slug dérivé du `name`, cf. `scripts/utils/tarifMeta.js`) :
  date de la grille, lien vers l'offre (`subscription_url`) et vers la grille
  officielle (`price_url`, « (PDF) » si le registre reconnaît une grille PDF), abonnement par
  puissance, prix du kWh (un tableau par groupe de puissances quand il y a des
  `priceOverrides`), heures creuses, règle des types de jour (formule pour les
  tarifs spot). Chaque fiche propose des liens vers les autres offres du même
  fournisseur lorsqu'il y en a. Le générateur met aussi à jour `sitemap.xml` entre `<!-- TARIF-PAGES:BEGIN/END -->`
  et supprime les pages générées dont le tarif a disparu.

```powershell
npm run gen          # régénère la section, les pages et le sitemap
npm run gen:check    # exit 1 si quelque chose est à régénérer (aussi vérifié par npm test)
```

À relancer après toute modification d'un tarif (prix, `lastUpdate`, URL, ajout
ou renommage) faite hors de `update-all.mjs`. Un tarif doit être déclaré dans `scripts/tarifs-manifest.js` pour avoir sa page
(le générateur charge la vraie librairie `defineTarif` pour la table `display`
et les calendriers). L'avertissement « grille de plus de 6 mois » est calculé
dans le navigateur (`scripts/tarif-page.js`), pas au moment de la génération.

## Statuts du rapport

| Statut | Sens |
|---|---|
| `A JOUR` | 304 ou SHA-256 identique au dernier PDF réconcilié |
| `MODIFIE` | valeurs mises à jour dans les fichiers tarifs (détail affiché) |
| `GRILLE CHANGEE, VALEURS IDENTIQUES` | PDF ré-édité sans changement de prix (réconcilié) |
| `INTERVENTION MANUELLE REQUISE` | divergence **structurelle** : kVA ou type de jour ajouté/supprimé, `priceOverrides` présents d'un seul côté. L'outil ne patche jamais la structure : éditer le fichier tarif à la main, puis relancer |
| `SOURCE NON GEREE` | Le registre ne reconnaît pas l’URL de la grille ou son fournisseur. Vérification manuelle. |
| `PARSER MANQUANT` | PDF téléchargé, changement détecté et module du fournisseur absent |
| `VALEUR INTROUVABLE (patch refuse)` | le littéral attendu n'est plus dans le fichier : rien n'est écrit |
| `ERREUR RESEAU` / `ERREUR PARSING` | à investiguer (URL morte ? mise en page changée ?) |

Le SHA-256 du manifest n'est mis à jour **que** lorsqu'une grille est réconciliée (patch appliqué ou valeurs identiques) : une grille en intervention manuelle re-signale à chaque run tant que le fichier tarif n'a pas été adapté.

## Garde-fous

- Remplacement textuel ancré : un nombre n'est remplacé que si sa valeur actuelle est celle attendue ; tout-ou-rien par fichier.
- Revalidation VM : chaque fichier patché est rechargé avec la vraie factory `defineTarif` (zéro erreur exigée) et chaque valeur est relue avant écriture.
- `lastUpdate` prend la date lue dans le PDF (« Applicable au … ») quand elle existe, sinon la date du jour.
- Les puissances kVA listées par le PDF mais absentes du repo sont ignorées (TotalEnergies liste 3 à 36 kVA, le repo n'en modélise qu'un sous-ensemble). L'inverse (kVA du repo absent du PDF) bloque en manuel.

## Architecture

```
update-all.mjs        orchestrateur : lance les 5 scripts en parallèle et synthétise (voir « Mise à jour globale »)
update.mjs            grilles tarifaires des fournisseurs (voir « Usage » ci-dessus)
spot-update.mjs       mise à jour des prix spot EPEX FR (voir « Prix spot » ci-dessous)
tempo-update.mjs      mise à jour des calendriers Tempo/EJP (voir « Calendriers Tempo / EJP » ci-dessous)
zenflex-update.mjs    mise à jour du calendrier des jours de sobriété Zenflex (voir « Calendrier Zenflex » ci-dessous)
eclair-update.mjs     mise à jour des jours Éclair de TotalEnergies
manifest.json         état persistant par URL { sha256, etag, lastChecked, lastApplied } — committé
lib/
  tarif-defs.mjs      énumère les defineTarif via node:vm (comme tests/helpers/legacyLoader.mjs) ;
                      loadBuiltTarifs : abonnements construits par la vraie lib (scripts du manifeste)
  site-gen.mjs        aides des générateurs HTML : fournisseurs, formats FR, écriture idempotente
  registry.mjs        URL -> fournisseur/parser ; URLs HTML non gérées
  download.mjs        fetch conditionnel + SHA-256 + cache/ (gitignoré)
  pdf-text.mjs        extraction pdfjs-dist -> items positionnés + reconstruction de lignes/cellules
  table.mjs           détection des tableaux kVA, cellules fusionnées (partition contiguë), buildOffer
  fr-numbers.mjs      nombres français ("19,27", chiffres éclatés "2 1 , 80"), €/kWh -> centimes
  dates.mjs           dates françaises ("1er février 2026", "1 juil. 2026", "12/06/2026", mots éclatés)
  reconcile.mjs       diff parser <-> repo : changements de valeurs vs divergences structurelles
  spot-data.mjs       logique pure des prix spot : jours locaux Paris, normalisation DST, sérialisation
  tempo-data.mjs      logique pure des calendriers Tempo/EJP : mapping statuts API, fusion, sérialisation
  zenflex-data.mjs    logique pure du calendrier Zenflex : config + parsing de l'API OPM (le reste vient de tempo-data.mjs)
  patch-tarif.mjs     remplacement ciblé dans les littéraux defineTarif (multi-blocs par fichier)
  revalidate.mjs      rechargement VM avec la vraie lib tarifs avant écriture
  readme.mjs          section « Derniers tarifs » du README racine
parsers/<fournisseur>.mjs   un module par fournisseur : parse(doc, url) -> { gridDate, offers }
fixtures/<fournisseur>/     <slug>.json (items extraits), .txt (lisible), .expected.json (snapshot)
tools/
  dump-text.mjs       télécharge les PDFs et régénère les fixtures json+txt
  try-parser.mjs      exécute un parser sur ses fixtures et affiche la réconciliation avec le repo
  gen-expected.mjs    régénère les snapshots .expected.json
  gen-tarifs-section.mjs  section « Tarifs suivis » d'index.html (voir « Pages du site générées »)
  gen-tarif-pages.mjs     pages tarifs/<slug>.html + sitemap.xml
tests/                node --test : fr-numbers, patch-tarif, parsers, site-gen (hermétiques, sans réseau ;
                      site-gen vérifie aussi que les pages committées sont à jour)
```

Contrat parser : les clés de `offers` sont exactement les `name` des `defineTarif` ; prix kWh en **centimes TTC**, abonnements en **€ TTC/mois** ; `priceOverrides` émis quand le PDF différencie certaines puissances (la valeur de référence est celle de la plus grande puissance).

## Prix spot (spot-update.mjs)

Les tarifs spot (Sobry) consomment les prix EPEX FR Day-Ahead committés dans
`scripts/tarifs-lib/spot/epex-fr-<année>.js`. Mise à jour manuelle depuis
l'API [energy-charts.info](https://api.energy-charts.info) (données
Bundesnetzagentur | SMARD.de, CC BY 4.0) :

```powershell
node spot-update.mjs                # incrémental : reprend après la dernière date connue
node spot-update.mjs --dry-run      # sans écriture
node spot-update.mjs --full         # ré-importe tout depuis 2023-01-01
node spot-update.mjs --from 2026-01-01 --to 2026-01-31   # fenêtre explicite
```

Particularités : prix en EUR/MWh bruts (le moteur convertit), jours locaux
Europe/Paris normalisés à 24 valeurs (pas horaire) ou 96 (quart-horaire,
depuis le 2025-10-01), jours DST comblés/moyennés sur l'heure 02, jours
incomplets côté API **omis** (le simulateur les marque en erreur pour les
tarifs spot uniquement — c'est le cas du 2025-09-30, jour de la bascule de
granularité, publié tout à `null` par SMARD). À la bascule d'année, ajouter
le nouveau fichier dans `scripts/tarifs-manifest.js` (le script le
signale). Logique pure testée dans `tests/spot-data.test.mjs`.

## Calendriers Tempo / EJP (tempo-update.mjs)

Les jours rouges/blancs Tempo (`scripts/tarifs-lib/calendars/tempo-edf.js`) et
les jours de pointe EJP (`ejp-edf.js`) sont mis à jour depuis l'API officielle
EDF `api-commerce.edf.fr` (celle du site particulier.edf.fr) :

```powershell
node tempo-update.mjs                # incrémental : reprend après la dernière date spéciale connue
node tempo-update.mjs --dry-run      # sans écriture (rapport +ajoutés/-retirés)
node tempo-update.mjs --full         # ré-importe tout l'historique depuis 2020-11-01
node tempo-update.mjs --option TEMPO # un seul calendrier (TEMPO ou EJP)
node tempo-update.mjs --from 2026-01-01 --to 2026-01-31   # fenêtre explicite
```

Particularités : l'API exige deux en-têtes (`application-origine-controlee:
site_RC`, `situation-usage: Jours Effacement`), sinon 400 ; plage limitée à
un an par requête (le script tranche par année) ; les statuts par défaut
(`TEMPO_BLEU`, `NON_EJP`, `HORS_PERIODE_EJP`) et `NON_DEFINI` (jours futurs
pas encore annoncés — la couleur du lendemain tombe vers 11h) ne sont pas
stockés : les calendriers ne listent que les jours spéciaux. Tout statut
inconnu fait échouer le run. Le fichier est re-sérialisé entièrement
(revalidation VM avant écriture, comme le reste du dossier).

Chaque import Tempo synchronise les listes de jours blancs et rouges du contrat
`EDF - Tempo` dans `tests/golden/contracts-edf.json`, même si le calendrier
local est déjà à jour. L’option `--dry-run` affiche les changements prévus.
Relire `git diff scripts/tarifs-lib/calendars tests/golden/contracts-edf.json`,
puis lancer les tests. Si une correction historique change la couleur d’un jour
ou un montant attendu sur le CSV d’exemple, vérifier cet écart avant de
régénérer les références de simulation.

Le premier import (2026-07) a été fait en `--full` : il a purgé les erreurs des listes
historiques saisies à la main (16 dates Tempo mistypées « 2020 », doublons,
saison EJP 2025-2026 manquante). Logique pure testée dans
`tests/tempo-data.test.mjs`.

## Calendrier Zenflex (zenflex-update.mjs)

Les jours de sobriété Zen Week-End Flex
(`scripts/tarifs-lib/calendars/zenflex-sobriete.js`) sont mis à jour depuis
l'API OPM d'EDF `particulier.edf.fr/services/rest/opm/getOPMStatut` (aucun
en-tête particulier requis) :

```powershell
node zenflex-update.mjs              # incrémental : reprend après la dernière date connue
node zenflex-update.mjs --dry-run    # sans écriture (rapport +ajoutés/-retirés)
node zenflex-update.mjs --full       # ré-importe tout l'historique API depuis 2023-09-01
node zenflex-update.mjs --from 2026-01-01 --to 2026-01-31   # fenêtre explicite
```

Particularités : l'API se requête **une date à la fois**
(`?dateRelevant=AAAA-MM-JJ`) et répond `{ couleurJourJ, couleurJourJ1 }`
(statut du jour demandé et du lendemain — le script ne requête donc qu'une
date sur deux). Seul `ZENF_PM` (sobriété) est stocké ; `RAS`, `NON_DETERMINE`
(futur / hors saison), `ZENF_BONIF` (jours bonifiés d'hiver) et `ZENF_BONUS`
(jours bonus d'été) sont ignorés — ces deux derniers ne sont pas pricés par
le tarif du repo —, tout autre statut fait échouer le run.
**L'historique API commence à la saison 2023-2024** (les jours de sobriété
connus de 2020-2022 répondent `RAS`) : contrairement à Tempo/EJP, `--full` ne
remplace que la fenêtre re-fetchée et préserve toujours les jours antérieurs
au 2023-09-01 (saisie manuelle d'origine, y compris ses dates douteuses
« 2020/01/xx », invérifiables via l'API). Même workflow qu'au-dessus après un
run : `git diff scripts/tarifs-lib/calendars` puis goldens. Logique pure
testée dans `tests/zenflex-data.test.mjs`.

## Quand une grille change de mise en page

Le parser échoue bruyamment (`ERREUR PARSING`, nombre de tableaux/colonnes inattendu) — il ne patche jamais silencieusement faux. Marche à suivre :

```powershell
node tools/dump-text.mjs --provider <fournisseur>   # re-télécharge et régénère les fixtures
# inspecter fixtures/<fournisseur>/<slug>.txt, adapter parsers/<fournisseur>.mjs
node tools/try-parser.mjs <fournisseur>             # itérer jusqu'à cohérence
node tools/gen-expected.mjs                         # re-snapshotter, relire le diff
npm test
```

## Particularités des fournisseurs

- **Dyneff** publie les PDF Base et HP/HC sur les pages [Contrat+ Électricité](https://www.dyneff-elec-gaz.fr/offres/contrat-electricite/) et [Contrat+ Électricité Verte](https://www.dyneff-elec-gaz.fr/offres/contrat-electricite-verte/). L’import suit la date d’émission imprimée dans le PDF. Si elle est future, le statut `GRILLE A VENIR` indique la date à partir de laquelle le prochain import en ligne pourra appliquer les prix, en heure de Paris. Les prix et le lien de la grille en cours restent inchangés jusque-là.
- **Alterna** redirige ses trois URL de grille vers des PDF. `node update.mjs --provider alterna` lit la page TTC de chaque document. Les grilles France et Locale couvrent chacune les options Base et Heures Creuses. La grille Heures Super Creuses distingue trois prix du kWh pour chacune des deux saisons.
- **Enercoop** publie ses grilles sur la [page des annexes tarifaires](https://www.faq.enercoop.fr/hc/fr/articles/360024967152-Annexes-tarifaires). `node update.mjs --provider enercoop` retrouve le PDF particuliers et actualise le lien des offres lors d’un changement de pièce jointe. Il importe les montants TTC de 1 à 36 kVA pour les quatre offres et l’option Jours de pointe. L’ancienne grille 2 saisons HP/HC est fermée à la souscription depuis le 4 juin 2025. Le [calendrier des jours de pointe](../scripts/tarifs-lib/calendars/enercoop-pointe.js) se met à jour à la main. Après une modification, `npm run gen` actualise les dates affichées sur la fiche de l’offre.
- Pour **Engie Elec Référence 3 ans**, l’import additionne les abonnements annuels TTC de fourniture et d’acheminement, puis divise par douze. Le kWh inclut la fourniture, l’acheminement (CU en Base, MUDT en HP/HC) et les obligations au prix de souscription. La fiche indique un mois, enregistré au premier du mois.
- Pour **Sobry SoFlex**, l’import lit la grille résidentielle CU4 et les moyennes saisonnières du TURPE publiées dans le mémo de calcul du kWh. Il ajoute la CTA à l’abonnement TTC. Son assiette utilise les composantes fixes du barème Enedis en vigueur au 1er août 2026. Ces coefficients doivent être révisés au prochain changement de barème. [Grille TURPE 7 Enedis, pages 17 à 19](https://www.enedis.fr/media/4717/download).
- **Octopus** : l'URL du PDF change à chaque nouvelle grille (ex. `...-aout-26-base.pdf`), la `price_url` du repo pointe donc toujours vers l'ancienne et le changement n'est pas détecté. Mise à jour : remplacer `price_url` dans `scripts/tarifs/octopus/*.js` (liens sur la page de l'offre), puis relancer `node update.mjs --provider octopus`. Le parser reconnaît l'offre au titre de la page 1 (« Offre d’électricité - OctoSaisons / Eco fixe Base / Eco-fixe HPHC »), pas au nom de fichier : il n'y a rien à modifier dans le parser tant que la mise en page reste la même.
- Les nouvelles puissances proposées par un fournisseur (ex. un kVA ajouté au PDF) ne sont pas signalées si le repo ne les modélise pas.
