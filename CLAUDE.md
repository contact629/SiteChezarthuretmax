# CLAUDE.md — ChezArthurEtMax · Site vitrine

Référence complète pour toutes modifications futures. Lire en entier avant toute intervention.

---

## 1. Contexte projet

**Marque** : ChezArthurEtMax (chezarthuretmax.fr)
**Activité** : Location de logements pour jeunes actifs autour de Metz
**Projet phare** : Résidence de Giraumont — 22 bis Avenue Sainte Barbe, 54150 Giraumont — 25 logements rénovés à neuf en 2025
**Activité secondaire** : Autres logements dans le secteur de Metz (Metz Centre, Borny, Montigny-lès-Metz, Woippy, Sarreguemines)

**Propriétaires** :
- Arthur Comisso — Président AM Group, Coordinateur CPTS, Associé C3S, enseignant Université de Lorraine
- Maxime Lallo — Associé AM Group, responsable conduite de travaux

**Contacts** :
- Email : contact@chezarthuretmax.fr
- Téléphone : 06 46 02 64 64
- Google Maps résidence : https://www.google.com/maps/place/Résidence+chez+Arthur+et+Max/@49.1692761,5.9115249,17z (coordonnées exactes : 49.1692726, 5.9140998)
- LeBonCoin (annonces + tarifs) : https://www.leboncoin.fr/profile/6f00ecd4-9ae6-4d46-b668-b39fc6f7e5be/offers

**Règle absolue** : Les prix ne figurent JAMAIS sur le site. Toutes les références tarifaires redirigent vers LeBonCoin (URL ci-dessus).

---

## 2. Structure des fichiers

```
residence-giraumont/
├── index.html                  ← Page unique (single-page)
├── css/
│   └── style.css               ← Toute la mise en forme, zéro framework
├── js/
│   └── main.js                 ← Vanilla JS, zéro dépendance
├── assets/
│   └── images/
│       ├── logo.png            ← Logo transparent, typo noire (⚠ pas d'accents dans le nom)
│       ├── arthur.jpg          ← Photo Arthur Comisso
│       ├── max.jpg             ← Photo Maxime Lallo
│       ├── arthur-max.jpg      ← Photo duo (section équipe)
│       ├── logement-1.JPG      ← Photo carte F1
│       ├── logements-3.JPG     ← Photo carte F2
│       ├── logement-2.JPG      ← Non utilisé (disponible)
│       └── logements-4.JPG     ← Non utilisé (disponible)
└── CLAUDE.md                   ← Ce fichier
```

**Règle noms de fichiers** : Ne jamais utiliser d'espaces ni de caractères accentués dans les noms de fichiers assets (è, à, é…). Le navigateur ne les résout pas correctement en local. Toujours nommer en ASCII pur (ex: `logo.png`, `photo-salon.jpg`).

---

## 3. Stack technique

- **HTML5 / CSS3 / Vanilla JS** — zéro dépendance externe, zéro framework
- **Police** : Outfit (Google Fonts) — weights 300, 400, 500, 600, 700, 800
- **Compatibilité** : navigateurs modernes, mobile-first

Ne jamais introduire jQuery, Bootstrap, Tailwind, ou toute autre librairie JS/CSS externe.

---

## 4. Palette de couleurs

| Variable CSS   | Valeur    | Usage                        |
|----------------|-----------|------------------------------|
| `--accent`     | `#D1BB9B` | Boutons primaires, accents   |
| `--cream`      | `#F5F2EA` | Fond principal du site       |
| `--navy`       | `#2E4057` | Textes, titres, navbar       |
| `--sage`       | `#A7B9A8` | Touches végétales (feedback) |
| `--pearl`      | `#DADADA` | Bordures, séparateurs        |
| `--white`      | `#FFFFFF` | Fonds de sections alternées  |

Hover `--accent` : `#c4a984` (légèrement plus sombre).
Ne jamais introduire d'autres couleurs sans accord explicite.

---

## 5. Variables CSS clés (style.css)

```css
--container: 1200px;       /* Largeur max contenu */
--pad-section: 108px 0;    /* Padding vertical sections */
--pad-h: 36px;             /* Padding horizontal container */
--r-sm: 8px;               /* Arrondi petit */
--r-md: 16px;              /* Arrondi moyen (cards) */
--r-lg: 28px;              /* Arrondi large (encarts) */
--ease: 300ms cubic-bezier(.4,0,.2,1);  /* Transition standard */
```

---

## 6. Sections — ordre et IDs

| Ordre | ID                  | Classe principale      | Fond       |
|-------|---------------------|------------------------|------------|
| 1     | `#hero`             | `.hero`                | `--cream`  |
| 2     | `#stats`            | `.stats`               | `--navy`   |
| 3     | `#concept`          | `.concept`             | `--cream`  |
| 4     | `#logements`        | `.logements`           | `--white`  |
| —     | `#autres-logements` | `.autres-logements`    | `--white`  |
| 5     | `#equipe`           | `.equipe`              | `--white`  |
| 6     | `#localisation`     | `.localisation`        | `--white`  |
| 7     | `#contact`          | `.contact`             | `--cream`  |

La navbar contient des liens vers : `#hero`, `#logements`, `#equipe`, `#autres-logements`, `#contact`.

---

## 7. Composants CSS importants

### Boutons
```css
.btn-primary   /* Fond accent, texte navy */
.btn-secondary /* Transparent, bordure navy */
.btn-outline   /* Transparent, bordure pearl */
.btn-full      /* width: 100% */
```

### Logo navbar
```css
.logo-img { height: 140px; width: auto; object-fit: contain; }
```
Logo : `assets/images/logo.png` — fond transparent, typo noire.
En navbar (fond clair) : affiché tel quel.
En footer (fond navy) : `filter: brightness(0) invert(1)` pour rendre la typo blanche.

### Scroll reveal
Ajouter la classe `.reveal` sur tout élément à animer à l'entrée dans le viewport. Le JS IntersectionObserver gère automatiquement le stagger entre enfants d'un même parent.

### Compteurs animés
```html
<span class="stat-number" data-target="25">0</span>   <!-- anime 0→25 -->
<span class="stat-number stat-text">∞</span>          <!-- pas d'animation -->
```
Ajouter `.stat-text` pour les valeurs non numériques (symboles, texte court).

### Photos profil (bulles circulaires)
```css
.profile-avatar--photo { width: 168px; height: 168px; border-radius: 50%; }
.avatar-img { object-fit: cover; object-position: center 15%; }
.avatar-ring { inset: -6px; border: 2px solid var(--accent); }
```
`object-position: center 15%` cadre le visage (ajuster si une photo est mal centrée).

### Cards logements
- `.logement-card` — carte standard
- `.logement-card--featured` — carte mise en avant (badge "Le plus spacieux")
- `.logements-grid--2col` — grille 2 colonnes
- `.price-lbc-link` — lien LeBonCoin en remplacement du prix

### Encart tarifs
`.loyer-encart` — bloc informatif qui explique pourquoi les tarifs sont sur LeBonCoin.

### Services inclus
`.services-inclus` > `.services-inclus-grid` > `.service-tag-item` — grille des 5 services (Laverie, Fitness, Parking, Pique-nique, WiFi).

### Pôles localisation
`.poles-grid` > `.pole-card` — 3 cartes (Metz, Thionville, Luxembourg).

### Contact simplifié
`.contact-simple` — centré, bouton mailto + coordonnées. Pas de formulaire.

---

## 8. JavaScript (main.js)

Modules IIFE autonomes, dans l'ordre :

| # | Fonction           | Description |
|---|--------------------|-------------|
| 1 | `initNavbar()`     | Classe `.scrolled` sur `#navbar` après 16px de scroll |
| 2 | `initBurger()`     | Menu mobile : toggle `.open`, aria-expanded, fermeture Escape |
| 3 | `initReveal()`     | IntersectionObserver scroll reveal, stagger 90ms/enfant (max 450ms) |
| 4 | `initCounters()`   | Compteurs animés (ease-out cubic, 1600ms) |
| 5 | `initFilter()`     | Filtre logements par type (`.filter-btn`, `.logement-card`) — présent dans le JS mais boutons non affichés dans le HTML actuel |
| 6 | `initSlider()`     | Slider témoignages — présent dans le JS, section HTML supprimée (sans effet) |
| 7 | `initActiveNav()`  | Lien nav actif au scroll (threshold 0.35) |
| 8 | `initForm()`       | Formulaire contact — présent dans le JS, formulaire HTML supprimé (sans effet) |

Le code JS des fonctions 5, 6, 8 est inactif (les éléments DOM qu'elles ciblent n'existent plus dans le HTML). Ne pas les supprimer sans raison — ils ne causent aucun bug.

---

## 9. Règles de wording (importantes)

- **Jamais de prix sur le site** — toujours rediriger vers LeBonCoin
- **"Salle d'eau moderne"** — jamais "douche à l'italienne"
- **"Espace renforcement musculaire"** — jamais "salle de sport" ou "fitness" seul
- **"Places dans l'enceinte du bâtiment"** — pour le parking (pas "parking souterrain")
- **Distances Giraumont** :
  - Metz : env. 20 min
  - Thionville : env. 30 min (une demi-heure)
  - Nancy : env. 1h
  - Luxembourg : env. 45 min
- **"Un emménagement sans compromis"** — pas "poser les valises"
- Le site s'adresse aux **jeunes actifs et frontaliers** (pas étudiants en priorité)

---

## 10. Informations logements

### Résidence Giraumont
- 25 logements, entièrement rénovés en 2025
- **Type F1** : Studio fonctionnel et lumineux
  - Photo : `assets/images/logement-1.JPG`
  - Équipements : kitchenette (plaques, frigo, rangements), salle d'eau moderne, parquet
- **Type F2** : Studio spacieux et moderne ("Le plus spacieux")
  - Photo : `assets/images/logements-3.JPG`
  - Équipements : kitchenette complète, salle d'eau moderne, parquet, plus d'espace de vie
- Services communs inclus (tous) : Laverie, Espace renforcement musculaire, Parking, Espace pique-nique, WiFi fibre

### Autres logements
Secteurs : Metz Centre, Borny, Montigny-lès-Metz, Woippy, Sarreguemines

---

## 11. Responsive — breakpoints

```css
@media (max-width: 1024px)  /* Tablette large */
@media (max-width: 768px)   /* Tablette / mobile landscape */
@media (max-width: 480px)   /* Mobile portrait */
```

Principaux changements responsive :
- Navbar : burger menu mobile sous 768px
- Hero title : `clamp()` pour scaling fluide
- Grilles (concept, logements, services) : 1 colonne sous 768px
- Profils : 1 colonne sous 768px

---

## 12. Tâches en suspens

- [ ] **Règlement intérieur** : Fichier Word à convertir en PDF, nommer `reglement-interieur.pdf`, placer dans `docs/`. Ajouter lien dans footer et section contact.
- [ ] **Mise en ligne** : Déploiement à faire (hébergement non défini à ce jour).
- [ ] **Images non utilisées** : `logement-2.JPG` et `logements-4.JPG` disponibles dans assets — peuvent être ajoutées à la galerie ou aux autres logements.
- [ ] **Mentions légales / CGU** : Liens présents dans le footer mais pages non créées.

---

## 13. Ce qui a déjà été essayé et abandonné

- **Formulaire de contact complet** → remplacé par bouton mailto (le formulaire n'envoyait rien sans backend)
- **Section Témoignages** → supprimée (pas d'avis disponibles pour le moment)
- **Carte profil horizontale** (photo à gauche, texte à droite) → abandonnée car trop grande visuellement, remplacée par bulles circulaires 168px
- **Filtre logements** (boutons Type 1 / Type 2 / Tous) → retiré du HTML (trop peu de types)
- **Prix affichés directement** → remplacés par liens LeBonCoin
