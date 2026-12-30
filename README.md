# Portfolio

Site portfolio de designs de sites (templates) pour présentation client.

## Structure

- `index.html` — page d'accueil du portfolio : présentation, carrousel de templates, services, formulaire de contact (envoi d'e-mail via Web3Forms)
- `creation-site-internet.html` — page SEO « Création de site internet » avec templates et formulaire de contact
- `templates/corporate.html` — template vitrine d'entreprise (Novafin)
- `templates/studio.html` — template portfolio créatif sombre (Atelier Nord)
- `templates/shop.html` — template boutique en ligne (Maison Lumen)
- `templates/restaurant.html` — template site restaurant (Le Jardin)
- `templates/pizzeria.html` — template site pizzeria
- `templates/commerce.html` — template commerce / épicerie
- `templates/multiservices.html` — template entreprise multiservices / artisan
- `templates/services-domicile.html` — template services à domicile
- `assets/css/style.css` — styles du portfolio
- `assets/css/templates-base.css` — base CSS partagée par les 8 templates et styles communs factorisés
- `assets/css/templates/` — styles spécifiques de chaque template
- `assets/css/fonts.css` — déclaration des polices auto-hébergées
- `assets/fonts/` — fichiers WOFF2 des polices
- `assets/js/main.js` — interactions (menu mobile, carrousel, animations, modale et formulaire avec protection anti-abus)
- `assets/js/shop.js` — interactions du template boutique
- `sitemap.xml` — sitemap SEO
- `robots.txt` — directives pour les robots

Chaque page de template charge la base partagée, les polices locales puis complète avec ses styles spécifiques.

Pour voir le site en local : ouvrir `index.html` dans un navigateur.
