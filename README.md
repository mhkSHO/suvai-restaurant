# SUVAI — Site Vitrine du Restaurant Indien

Site web vitrine complet, moderne, élégant et responsive conçu pour le restaurant indien **SUVAI** (**SAS SUVAI**), situé à Tremblay-en-France.

> **Adresse :** 32 avenue Pasteur, 93290 Tremblay-en-France  
> **Téléphone :** [01 48 65 67 80](tel:+33148656780)  
> **Itinéraire :** [Ouvrir dans Google Maps](https://www.google.com/maps/search/?api=1&query=32+avenue+Pasteur+93290+Tremblay-en-France)

---

## Aperçu des fonctionnalités

- **Design chaleureux et sobre** : palette sombre élégante (`#14110F`, `#1F1A17`, `#332A24`) relevée par un accent doré/safran (`#D97706`) et les polices *Playfair Display* (titres) & *Inter* (texte).
- **Navigation fluide & responsive** : barre fixe en haut de page avec défilement doux (`scroll-behavior: smooth`), marge de défilement (`scroll-margin-top: 80px`) et menu burger mobile en JavaScript.
- **Section Accueil** : bannière plein écran avec appels à l'action vers la carte et la réservation.
- **Section Le Restaurant** : présentation authentique de la maison et 3 atouts clés (*Cuisine faite maison*, *Épices authentiques*, *Sur place & à emporter*).
- **La Carte interactive** : filtre en JavaScript sur 5 catégories (*Tous*, *Entrées*, *Plats*, *Naans & Accompagnements*, *Desserts & Boissons*) présentant 14 plats emblématiques avec descriptions et tarifs en euros.
- **Infos Pratiques & Accès** : présentation en 2 colonnes avec horaires d'ouverture, coordonnées complètes, numéro cliquable et bouton d'itinéraire Google Maps.
- **Contact & Demande de réservation** : formulaire validé 100 % côté navigateur sans rechargement de page, avec bandeau d'erreur explicite et bandeau vert de confirmation.
- **Mentions légales** : fenêtre modale accessible ouverte depuis le pied de page (fermeture par bouton, clic extérieur ou touche `Échap`).

---

## Choix techniques & compatibilité HTTPS

Le site est volontairement léger, autonome et facile à maintenir à la main :

- **HTML5, CSS3 et JavaScript pur (Vanilla JS)** — aucun framework, aucun bundler, aucun package npm, aucun backend requis.
- **100 % compatible HTTPS** :
  - Toutes les ressources externes (Google Fonts, lien Google Maps) utilisent uniquement `https://`.
  - Tous les chemins internes sont relatifs (`./style.css`, `./script.js`).
  - Présence de la directive `<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">`.
- **Code lisible et commenté en français** dans chaque fichier.

---

## Structure du projet

```text
suvai-restaurant/
├── index.html   # Structure HTML5 complète des sections et de la modale mentions légales
├── style.css    # Styles CSS3, variables de palette, responsive desktop/mobile
├── script.js    # Menu burger, filtres de la carte, validation du formulaire et modale
└── README.md    # Documentation du projet
```

---

## Utilisation & Déploiement

### Ouvrir en local
Double-cliquez simplement sur `index.html` pour l'ouvrir dans votre navigateur, ou servez le dossier via n'importe quel serveur HTTP statique.

### Déployer gratuitement en HTTPS (GitHub Pages)
1. Rendez-vous dans **Settings → Pages** de ce dépôt GitHub.
2. Sous **Build and deployment**, sélectionnez **Deploy from a branch**.
3. Choisissez la branche `main` et le dossier `/ (root)`, puis cliquez sur **Save**.
4. Le site sera automatiquement accessible en HTTPS en quelques instants.

*(Fonctionne également par simple glisser-déposer sur **Netlify**, **Cloudflare Pages** ou tout hébergeur web classique.)*

---

## Personnalisation rapide

- **Modifier les horaires, le téléphone ou les mentions légales** : éditer les sections `#infos` et `#legal-modal` dans `index.html`.
- **Ajouter ou modifier un plat** : dupliquer un bloc `<article class="card menu-item" data-category="...">` dans la section `#carte` de `index.html` (catégories disponibles : `entrees`, `plats`, `naans`, `desserts`).
- **Ajuster les couleurs** : modifier les variables CSS en haut de `style.css` (`:root`).

---

© 2026 **SAS SUVAI** — 32 avenue Pasteur, 93290 Tremblay-en-France.
