# Portfolio

Site portfolio de designs de sites (templates) pour présentation client.

## Structure

- `index.html` — page d'accueil du portfolio : présentation, carrousel de templates, services, formulaire de contact (envoi d'e-mail via Web3Forms)
- `creation-site-internet-bastia.html` — page SEO locale « Création de site internet à Bastia » avec templates et formulaire de contact
- `templates/corporate.html` — template vitrine d'entreprise (Novafin)
- `templates/studio.html` — template portfolio créatif sombre (Atelier Nord)
- `templates/shop.html` — template boutique en ligne (Maison Lumen)
- `templates/restaurant.html` — template site restaurant (Le Jardin)
- `assets/css/style.css` — styles du portfolio
- `assets/css/templates-base.css` — base CSS partagée par les 4 templates (reset, composants communs)
- `assets/js/main.js` — interactions (menu mobile, carrousel à flèches, animations au scroll)

Chaque page de template charge la base partagée puis ne contient que ses styles spécifiques.

Pour voir le site en local : ouvrir `index.html` dans un navigateur.
