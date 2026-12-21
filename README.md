# lbn-consulting.com — site de Djamel Labani

Site vitrine bilingue (FR par défaut, EN sur `/en/`), 100 % statique.
Il présente Djamel Labani, LBN Consulting et Le Berceau de Location, et la formation « L'IA, les bases. Sans le jargon. » sur [`/formation/`](src/pages/formation.astro) (page en français uniquement).

- **Stack** : [Astro 7](https://astro.build) + Tailwind CSS 4 + TypeScript, animations en CSS natif (+ un peu de JS progressif), `prefers-reduced-motion` respecté.
- **Hébergement** : GitHub Pages, déploiement automatique par GitHub Actions à chaque push sur `main`.
- **Design** : direction « Système » (grille suisse, précision technique) choisie parmi les trois propositions de [`design-directions/index.html`](design-directions/index.html).

## Démarrer

```bash
npm install
npm run dev        # http://localhost:4321/
npm run build      # génère dist/
npm run preview    # sert dist/ en local
npx astro check    # vérification TypeScript / Astro
```

Node 22.12 ou plus récent est requis (`engines` dans `package.json`).


## Modifier le contenu

Tout le texte vit dans des fichiers séparés, jamais dans les composants.

| Quoi | Où |
|---|---|
| Textes de la page (FR) | [`src/content/site/fr.json`](src/content/site/fr.json) |
| Textes de la page (EN) | [`src/content/site/en.json`](src/content/site/en.json) |
| Mentions légales (FR) | [`src/content/legal/fr.md`](src/content/legal/fr.md) |
| Legal notice (EN) | [`src/content/legal/en.md`](src/content/legal/en.md) |
| Page Formation (FR uniquement) | [`src/content/formation/fr.json`](src/content/formation/fr.json) |

Les deux JSON ont exactement la même structure, validée au build par le schéma de
[`src/content.config.ts`](src/content.config.ts) : une clé manquante ou un type incorrect fait échouer `npm run build` avec un message explicite.

Quelques repères :

- `nav.items` définit **l'ordre, les ancres et la numérotation** des sections (`01` à `06`). Les `id` doivent rester identiques entre FR et EN uniquement s'ils servent de lien externe ; sinon chaque langue peut avoir ses propres ancres (c'est le cas : `#a-propos` / `#about`).
- `hero.symptoms` attend exactement 4 entrées (ce sont les quatre mots soulignés du hero).
- `expertise.items[].links` liste les `id` des cartes reliées par les connecteurs (survol sur desktop).
- `expertise.items[].icon` prend une valeur parmi celles d'[`src/components/Icon.astro`](src/components/Icon.astro) (`compass`, `map`, `search`, `layers`, `gauge`, `users`…). Pour ajouter une icône, ajoutez son tracé SVG dans ce fichier.
- `journey.items[].current: true` affiche le marqueur « en cours » (carré jaune acide).
- Les liens internes s'écrivent sans préfixe (`/mentions-legales/`) : le préfixe de déploiement est ajouté automatiquement.

## Page Formation (`/formation/`)

Tout le texte est dans [`src/content/formation/fr.json`](src/content/formation/fr.json), validé au build par le schéma `formation` de [`src/content.config.ts`](src/content.config.ts). Dans les textes, `**gras**` et `==surligné==` sont interprétés.

- **Fiche PDF** : [`public/formation/fiche-formation-ia-dirigeants-tpe-lille.pdf`](public/formation/fiche-formation-ia-dirigeants-tpe-lille.pdf). Remplacez le fichier en gardant le même nom ; les boutons « Télécharger la fiche » (page Formation et accueil) pointent dessus.
- **Support de la formation** : [`public/formation/support/`](public/formation/support/). Un PDF par version du support, daté (`formation-ia-les-bases-support-AAAA-MM-JJ.pdf`), servi sur `https://lbn-consulting.com/formation/support/…`. Il n'est lié depuis aucune page : le lien part aux participants dans le mail du lendemain (J+1). Avant d'ajouter un support, retirez les prénoms des participants.
- **Sessions** : `sessions.list`. Vide, la page affiche « Les prochaines dates arrivent très bientôt ». Chaque session :
  ```json
  {
    "id": "2027-01-21-lille",
    "start": "2027-01-21T13:30:00+01:00",
    "end": "2027-01-21T17:30:00+01:00",
    "venue": "Nom du lieu",
    "city": "Lille",
    "address": "facultatif",
    "postalCode": "facultatif",
    "taken": 3,
    "status": "ouverte",
    "soloHref": "lien de paiement Stripe solo",
    "duoHref": "lien de paiement Stripe duo"
  }
  ```
  `status` vaut `ouverte`, `complete` ou `annulee` (une session annulée ou passée n'est pas affichée). Les 5 cases de places, l'état (« Encore 2 places », « Dernière place », « Complète ») et le balisage schema.org `EducationEvent` sont calculés à partir de `taken`. Le bouton duo se désactive automatiquement quand il reste une place. Un lien Stripe vide affiche le bouton grisé.
- **Mise à jour des places** : le site reste statique. n8n écrit les sessions dans ce fichier (depuis Notion) puis relance la construction à chaque changement (session ouverte ou modifiée, paiement, session complète ou annulée). La page est à jour 1 à 2 minutes après chaque inscription ; c'est Stripe qui empêche de vendre une place en trop (liens désactivés à 5 inscrits).
- **Formulaire de demande intra** : `intra.form.action` reçoit l'adresse du webhook n8n (workflow « LBN Formation · Demande intra du site → Notion »). Le webhook crée la demande dans Notion puis renvoie le visiteur sur [`/formation/demande-envoyee/`](src/pages/formation/demande-envoyee.astro) (textes : `intra.form.sent`, page non indexée). Un champ caché `site_web` sert de piège à robots. Vide, le formulaire s'affiche mais le bouton reste grisé, avec un lien vers la prise de rendez-vous.
- Le lien « Formation » du menu est l'entrée `formation` de `nav.items` ; la section d'accueil correspondante est `training` dans les JSON du site.

## Ajouter ou changer les photos

Le site affiche une seule photo, dans le hero : le fichier présent dans **`src/assets/portraits/`** (un seul fichier, carré ou 4:5, 2000 px de côté suffisent). Gardez un nom de fichier descriptif, il apparaît dans l'URL des images et compte pour le référencement, par exemple `djamel-labani-coach-produit-agile-lille.jpg`.

Formats acceptés : `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`. Au build, Astro génère automatiquement les variantes AVIF et WebP aux tailles responsives (360 à 1080 px), avec un JPG de secours. Si le fichier est absent, un placeholder élégant s'affiche à la place.

Pourquoi `src/assets/` et pas `public/` ? Les fichiers de `public/` sont copiés tels quels, sans optimisation. Pour tenir les objectifs Lighthouse (formats modernes, tailles adaptées), les images doivent passer par `src/assets/`.

Le texte alternatif se modifie dans `a11y.portraitAlt` (FR et EN).

## CV téléchargeable

Le CV est servi depuis [`public/cv/djamel-labani-cv-coach-produit-agile-lille.pdf`](public/cv/djamel-labani-cv-coach-produit-agile-lille.pdf). Pour le mettre à jour, remplacez ce fichier en gardant le même nom : les boutons « Télécharger mon CV » (section Parcours) et « CV (PDF) » (pied de page) pointent dessus, et le visiteur le reçoit sous le nom `CV-Djamel-Labani.pdf`. Les libellés se modifient dans `journey.ctaCv` et `footer.cv` des JSON.

## Image de partage (Open Graph)

Générée au build pour chaque langue : `/og/fr.png` et `/og/en.png` (1200 × 630), à partir de `meta.ogTitle`, `meta.ogSubtitle` et `meta.ogTagline`. Le rendu est fait par [`src/pages/og/[lang].png.ts`](src/pages/og/[lang].png.ts) avec les polices TTF de `src/assets/fonts/`.

## Déploiement

Le workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) construit et publie le site à chaque push sur `main`.

### Prérequis GitHub

1. Dans le dépôt : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
2. GitHub Pages n'est disponible sur un dépôt **privé** qu'avec un plan payant (Pro/Team). Sur un compte gratuit, le dépôt doit être **public**.

### Étape 1 : URL github.io (mode de secours)

Mode 1 du bloc `env` du workflow. Le site est alors publié sur `https://djamelpf.github.io/lbn-consulting/`. Par défaut, `npm run dev` et `npm run build` ciblent le domaine personnalisé.

### Étape 2 : brancher www.lbn-consulting.com (mode actif)

Fait le 6 octobre 2026 : DNS configuré chez OVH, workflow en mode 2.

1. **DNS**, chez le registrar du domaine :
   - `www` → enregistrement **CNAME** vers `djamelpf.github.io.`
   - domaine nu `lbn-consulting.com` → enregistrements **A** vers les IP GitHub Pages :
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
     (et, si proposé, **AAAA** : `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`).
2. Dans `.github/workflows/deploy.yml`, bloc `env`, remplacez le mode 1 par le mode 2 :
   ```yaml
   SITE_URL: https://www.lbn-consulting.com
   BASE_PATH: /
   CUSTOM_DOMAIN: www.lbn-consulting.com
   ```
   Le workflow écrit alors le fichier `CNAME` dans le build (une copie prête à l'emploi se trouve dans [`deploy/CNAME`](deploy/CNAME)).
3. Poussez sur `main`. Puis dans **Settings → Pages**, vérifiez que le domaine `www.lbn-consulting.com` est bien renseigné et cochez **Enforce HTTPS** une fois le certificat émis (quelques minutes à quelques heures après la propagation DNS).
4. Le domaine nu redirige automatiquement vers `www` dès que les enregistrements A sont en place.

Pour développer en local avec les mêmes réglages que la production :

```bash
SITE_URL=https://www.lbn-consulting.com BASE_PATH=/ npm run dev
```

## Qualité

- Accessibilité WCAG AA : contrastes mesurés (cobalt sur fond clair 6,3:1, texte 17:1 ; équivalents en sombre), focus visibles, navigation clavier, `aria-current` sur la section active, textes alternatifs, cibles tactiles ≥ 44 px.
- Clair / sombre selon la préférence système (`prefers-color-scheme`), sans bouton.
- `prefers-reduced-motion` : toutes les animations sont désactivées, l'état final s'affiche directement.
- SEO : balises meta, Open Graph et Twitter Card, `hreflang` FR/EN/x-default, `sitemap-index.xml`, `robots.txt`, données structurées schema.org `Person` + `Organization`.
- Pas de cookie ; mesure d'audience Umami auto-hébergée, aucun autre script externe.

## Arborescence

```
src/
├── content/            # tout le texte (JSON + Markdown)
├── content.config.ts   # schéma de validation du contenu
├── assets/portraits/   # vos photos
├── assets/fonts/       # TTF utilisées pour l'image Open Graph
├── components/         # header, footer, sections…
├── layouts/Base.astro  # <head>, SEO, polices, JSON-LD
├── pages/              # routes : /, /en/, /formation/, /mentions-legales/, /en/legal-notice/, /og/*.png
├── scripts/site.ts     # enrichissements JS (reveal, compteurs, connecteurs, menu)
└── styles/global.css   # tokens de design, Tailwind, animations
```

## Mesure d'audience (Umami)

Le site est mesuré, sans cookie, par l'Umami auto-hébergé sur Render (service `lbdl-umami`, partagé avec Le Berceau de Location). Tableau de bord : <https://stats.lbn-consulting.com>. L'identifiant du site et l'adresse du script sont dans [`src/lib/site.ts`](src/lib/site.ts) ; un `umamiWebsiteId` vide désactive tout. Seuls les domaines de `umamiDomains` sont comptés (jamais `localhost`).

Événements de réservation, du plus tiède au plus chaud :

| Événement | Quand | Détails |
|---|---|---|
| `formation-click` | clic vers la page Formation depuis l'accueil | `location` |
| `formation-pdf` | téléchargement de la fiche | `location` |
| `formation-dates-click` | clic sur « Voir les prochaines dates » | `location` |
| `formation-dates-view` | la liste des dates et tarifs passe au milieu de l'écran | |
| `formation-book` | clic sur un bouton de réservation, départ vers Stripe | `offer` (solo, duo), `session`, `location` |
| `formation-intra-start` | premier champ rempli du formulaire intra | |
| `formation-intra-submit` | envoi du formulaire intra (jamais son contenu) | |

Une demande intra arrivée jusqu'au bout se lit aussi dans les vues de `/formation/demande-envoyee/`. Le paiement lui-même se passe chez Stripe et n'est pas mesuré ici.

Pour un clic, ajoutez `data-umami-event="nom"` (et `data-umami-event-xxx` pour un détail) ; pour l'affichage d'un bloc, `data-track-view="nom"` ; pour un formulaire, `data-track-form="nom"`. Si vous changez ce qui est mesuré, mettez à jour la section « Données personnelles et cookies » des mentions légales.

## Référencement (SEO)

Cibles principales : « coach produit Lille », « coach agile Lille », « product manager freelance Lille », « consultant agile Lille » et leurs équivalents anglais.

- **Textes** : les titres, descriptions, mots-clés et zones desservies sont dans `meta` de chaque JSON (`title`, `description`, `jobTitle`, `keywords`, `areaServed`). Gardez le titre sous 60 caractères et la description sous 160.
- **H1** : la ligne de mots-clés (`hero.eyebrow`) et le nom forment ensemble le titre principal de la page.
- **FAQ** : la section `faq` répond aux questions que les gens tapent dans Google ; ajoutez-en si de nouvelles questions reviennent.
- **Données structurées** (schema.org) générées dans `src/components/HomePage.astro` : `WebSite`, `ProfilePage`, `Person`, `ProfessionalService` (LBN Consulting, avec adresse, coordonnées GPS, zone desservie et services), `FAQPage`, et `BreadcrumbList` sur les mentions légales. La page Formation (`src/pages/formation.astro`) génère `Course`, un `EducationEvent` par session ouverte (dates, lieu, places restantes, prix HT), `FAQPage` et `BreadcrumbList`. Cible : « formation IA TPE Lille ».
- **Technique** : `sitemap-index.xml` avec `lastmod` et `hreflang`, `robots.txt`, balises `canonical`/`hreflang`, meta `robots`, géolocalisation (`geo.*`), favicons (`favicon.ico`, PNG, `site.webmanifest`), page 404 en `noindex`.
- **Indexation** : propriété Google Search Console sur `https://www.lbn-consulting.com/` (fichier de vérification dans `public/`), sitemap soumis ; IndexNow (Bing, Yandex) avec la clé du fichier `public/<clé>.txt`.

Pour annoncer une mise à jour à Bing et Yandex après un déploiement :

```bash
KEY=$(basename public/*.txt .txt); curl -s -X POST https://api.indexnow.org/indexnow -H 'Content-Type: application/json' -d "{\"host\":\"www.lbn-consulting.com\",\"key\":\"$KEY\",\"urlList\":[\"https://www.lbn-consulting.com/\",\"https://www.lbn-consulting.com/en/\",\"https://www.lbn-consulting.com/formation/\"]}"
```
