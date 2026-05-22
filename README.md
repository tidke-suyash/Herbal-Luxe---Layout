# 🌿 Herbal Luxe — PWA Storefront Template

A fully functional **Progressive Web App** e-commerce storefront for a herbal beauty brand.  
Built with pure HTML, CSS & JavaScript — no frameworks, no build step.

**Live demo:** `https://<your-username>.github.io/<repo-name>/`

---

## 🗂️ Files

| File | Description |
|---|---|
| `index.html` | Main shop — products, search, category filter, dark mode |
| `cart.html` | Bag & checkout — cart, tally, WhatsApp order |
| `manifest.json` | PWA manifest — installable on Android & iOS |
| `sw.js` | Service worker — offline support |

---

## ⚙️ Before Going Live

### 1. Add Your WhatsApp Number
In `cart.html`, find:
```js
const shopPhone = '91XXXXXXXXXX';
```
Replace with your number in international format (no `+`, no spaces). E.g. `918007915331`

### 2. Swap the Brand Name
Search and replace `Herbal Luxe` in both HTML files with your brand name.

### 3. Add Real Product Images
Product cards currently use CSS colour gradients as placeholders.  
To add real photos, replace each `<div class="pimg ...">` with:
```html
<img src="your-photo.jpg" alt="Product Name" style="width:100%;height:180px;object-fit:cover;">
```

---

## 🚀 Deploy to GitHub Pages

1. Create a **public** repo on GitHub
2. Upload all 4 files (+ your images) to the root
3. **Settings → Pages → Source → Deploy from branch → main / root → Save**
4. Live in ~60 seconds ✅

---

## ✨ Features

- 🛍️ Product catalog with 6 categories
- 🔍 Instant search with live filtering
- 🗂️ Category chips with smooth scroll
- 🌙 Auto dark mode (6 PM–6 AM) + manual toggle
- 🛒 Cart with volume discount (10% off 5+ items)
- 💬 WhatsApp checkout with GPS location
- 📲 Installable PWA with offline support
- 📱 Fully responsive — mobile, tablet, desktop
