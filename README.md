# Turbo Auto Service 🚗 — توربو لخدمة السيارات
**Honest Service, Unmatched Quality**

Facebook: https://www.facebook.com/Turbo.Auto.Service.22

A simple, fast online store that customers can install on their phone like an app (a "PWA").
Customers browse parts, add them to the cart and place an order. **They pay cash on delivery.**
Every order is sent to **your WhatsApp** with all the details: items, total, name, phone and address.

No server, no database and no monthly fees. It's just files you can host for free.

---

## ✏️ How to change things (no coding needed)

You only ever need to edit **3 files**. You can do it right on GitHub.com: open the file, click the ✏️ pencil, edit, then click **Commit changes**.

### 1. `js/config.js`: your store settings
| Setting | What it does |
|---|---|
| `whatsapp` | **Your WhatsApp number. Change this first!** Digits only, with the country code and no leading 0. Example: `201001234567` |
| `facebook` | Your Facebook page link (shown at the bottom of the store) |
| `defaultLanguage` | `"ar"` = opens in Arabic, `"en"` = English, `"auto"` = follows the phone's language |
| `currency` | e.g. `{ en: "EGP", ar: "ج.م" }` |
| `deliveryFee` | Delivery price |
| `freeDeliveryOver` | Free delivery for orders above this amount (`0` turns it off) |
| `cities` | The cities you deliver to, in both languages |
| `carBrands` | Car brands shown in "Shop by car" |

### 2. `js/products.js`: your products
Copy an existing product line and change it. Example:
```js
{ id: "p21", name: "Wiper Blades (Pair)", nameAr: "مساحات (زوج)", category: "accessories", price: 300, brand: "Bosch", fits: ["All"], stock: 20,
  description: "Clear, streak-free wiping.", descriptionAr: "مسح نظيف بدون خطوط." },
```
- `nameAr` / `descriptionAr` are the Arabic texts (if you leave them out, the English text is shown)
- `id` must be unique (p21, p22, …)
- `oldPrice` (optional) shows a red discount badge
- `stock: 0` shows "Out of stock"
- `fits: ["All"]` means it fits every car
- **Photos:** upload pictures into an `images` folder, then add `image: "images/wipers.jpg"`. Without a photo, the product gets a nice colored icon.

### 3. `js/i18n.js`: the app's words (English + Arabic)
Every button and sentence in the app, in both languages. Change any wording you like.

### 🖼️ Logo & icons
- `images/logo.png`: the logo at the top and bottom of the store
- `icons/icon-192.png` and `icons/icon-512.png`: the app icon on the phone's home screen

> After editing, open `sw.js` and raise the version number, e.g. `turbo-v2` → `turbo-v3`, so phones load the new version.

---

## 🌍 Put it online for free (GitHub Pages)

1. On GitHub, open your **turbo** repo, then go to **Settings → Pages**.
2. Under **Branch**, choose the branch that has these files and the `/ (root)` folder, then click **Save**.
3. Wait 1–2 minutes. Your store will be live at `https://<your-username>.github.io/turbo/`
4. Share that link! On a phone, customers can tap **"Install app"** (Android) or **Share → Add to Home Screen** (iPhone).

---

## 🛒 How an order works

1. The customer adds parts to the cart and taps **Checkout**.
2. They fill in their name, phone, city and address. Payment is **Cash on delivery**.
3. They tap **Place order**. WhatsApp opens with the full order ready to send to you.
4. You call or message them to confirm, deliver the parts, and collect the cash. 💵

Customers can switch between **العربية** and **English** at any time with the button at the top.
Customers can see their past orders in the **Orders** tab.

---

## 🧪 Try it on your computer
Open a terminal in this folder and run:
```
python3 -m http.server 8000
```
Then visit http://localhost:8000
