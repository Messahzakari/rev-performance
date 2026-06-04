# REV PERFORMANCE — Template Premium Garage Automobile

Template HTML/CSS/JS haut de gamme pour garage automobile, préparation moteur ou tuning. Scrollytelling immersif, design sombre et moderne, prêt à personnaliser.

---

## 🗂️ Structure des fichiers

```
rev-performance/
├── index.html          — Structure HTML complète
├── style.css           — Tous les styles (variables CSS faciles à modifier)
├── script.js           — GSAP + Slider + Modal + EmailJS
├── fond-moteur.jpg     — Image de fond du hero (à remplacer)
├── moteur-footer.jpg   — Image colonne footer gauche (à remplacer)
└── moteur.mp4          — Vidéo scrollytelling (à remplacer)
```

---

## ⚡ Démarrage rapide

1. Copier vos assets (`fond-moteur.jpg`, `moteur-footer.jpg`, `moteur.mp4`) dans le dossier.
2. Ouvrir `index.html` avec **Live Server** (VS Code) ou tout serveur local.
3. Personnaliser les variables CSS et les textes (voir sections ci-dessous).

> ⚠️ La vidéo ne se lance pas en `file://` sur certains navigateurs. Utiliser un serveur local.

---

## 🎨 Personnalisation — Couleurs & Fonts

Toutes les variables se trouvent au début de `style.css` dans `:root` :

```css
:root {
    --color-accent:  #0066ff;   /* Couleur principale — changer ici */
    --color-bg:      #0b0b0b;   /* Fond général */
    --color-surface: #111111;   /* Surfaces cards/footer */
    --font-display:  'Barlow Condensed', sans-serif;
    --font-body:     'Barlow', sans-serif;
}
```

---

## ✏️ Personnalisation — Textes & Contenu

| Élément | Localisation |
|---|---|
| Nom du garage | `index.html` → `.intro-title`, `.brand-name`, `<title>` |
| Accroche hero | `index.html` → `.intro-sub` |
| Textes scrollytelling | `index.html` → `.card__title` + `.card__text` |
| Services & tarifs | `index.html` → `.service-card` |
| Avis clients | `index.html` → `.review-card` |
| Bio footer | `index.html` → `.bio-text` |
| Copyright | `index.html` → `.footer-copy` |

---

## 📧 Configuration EmailJS (formulaire de rendez-vous)

1. Créer un compte sur [emailjs.com](https://www.emailjs.com) (gratuit jusqu'à 200 emails/mois).
2. Créer un **Service** (Gmail, Outlook, etc.) → copier le `Service ID`.
3. Créer un **Template** → copier le `Template ID`.
4. Récupérer votre **Public Key** dans Account > API Keys.
5. Renseigner dans `script.js` :

```js
const CONFIG = {
    emailjs: {
        publicKey:  "votre_public_key",
        serviceId:  "votre_service_id",
        templateId: "votre_template_id",
    },
    ...
};
```

**Variables disponibles dans le template EmailJS :**
- `{{user_lastname}}` — Nom
- `{{user_firstname}}` — Prénom
- `{{user_phone}}` — Téléphone
- `{{user_email}}` — Email
- `{{user_vehicle}}` — Véhicule

---

## 🎬 Remplacement des assets

| Fichier | Recommandations |
|---|---|
| `fond-moteur.jpg` | Min. 1920×1080px, format paysage, sujet centré |
| `moteur-footer.jpg` | Min. 800×1000px, format portrait ou carré |
| `moteur.mp4` | H.264, 1080p, 10-30 sec en boucle, < 8 MB |

---

## 🚀 Déploiement

### Netlify (recommandé, gratuit)
1. Glisser-déposer le dossier sur [netlify.com/drop](https://app.netlify.com/drop)
2. URL de démo générée instantanément

### Vercel
```bash
npm i -g vercel
vercel --prod
```

### GitHub Pages
Pousser sur un repo public → Settings > Pages > Deploy from branch `main`.

---

## 📦 Dépendances (CDN — aucune installation)

| Librairie | Version | Usage |
|---|---|---|
| GSAP | 3.12.2 | Animations scroll + zoom vidéo |
| ScrollTrigger | 3.12.2 | Déclenchement au scroll |
| EmailJS Browser | 3 | Envoi formulaire sans backend |
| Google Fonts | — | Barlow Condensed + Barlow |

---

## 📐 Compatibilité

- ✅ Chrome, Firefox, Safari, Edge (dernières versions)
- ✅ iOS Safari 14+ (background-attachment: scroll sur mobile)
- ✅ Responsive : mobile, tablette, desktop, large desktop

---

## 📄 Licence

Usage commercial autorisé. Merci de retirer la mention `Template by [Your Name]` uniquement si vous avez acheté la licence extended.
