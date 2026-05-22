# 🌿 Herbal Luxe — PWA Storefront Template

A fully functional **Progressive Web App** e-commerce storefront for a herbal beauty brand.  
Built with pure HTML, CSS & JavaScript — no frameworks, no build step.

---
 
## ⚙️ Before Going Live
 
### 1. ⚠️ Add Your WhatsApp Number — REQUIRED
> **Orders will NOT be received until this is done.**
 
Open `cart.html` and go to **line 227**. Find:
```js
const shopPhone = '91XXXXXXXXXX';
```
Replace `91XXXXXXXXXX` with your WhatsApp number in this exact format:
- **No `+` sign**
- **No spaces**
- **Country code first**

### 2. Swap the Brand Name
Search and replace `Herbal Luxe` in both HTML files with your brand name.
 
### 3. Add Real Product Images
Product cards currently use CSS colour gradients as placeholders.  
To add real photos, replace each `<div class="pimg ...">` with:
```html
<img src="your-photo.jpg" alt="Product Name" style="width:100%;height:180px;object-fit:cover;">
```

---

## 🗂️ Files

| File | Description |
|---|---|
| `index.html` | Main shop — products, search, category filter, dark mode |
| `cart.html` | Bag & checkout — cart, tally, WhatsApp order |
| `manifest.json` | PWA manifest — installable on Android & iOS |
| `sw.js` | Service worker — offline support |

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
