# INFRANETIX SOLUTIONS — Official Website

> **High-Speed Internet Service Provider | Delhi NCR**  
> Broadband • Dedicated Leased Line • Enterprise Internet • CCTV • NOC Support

🌐 **Live Site:** [venerable-kangaroo-7c84c3.netlify.app](https://venerable-kangaroo-7c84c3.netlify.app)  
🔐 **Admin Panel:** [/admin/](https://venerable-kangaroo-7c84c3.netlify.app/admin/)

---

## 📁 Project Structure

```
d:\Infranetixsolution\
│
├── index.html              ← Home Page
├── broadband.html          ← Home Broadband
├── leased-line.html        ← Dedicated Leased Line
├── enterprise.html         ← Enterprise Solutions
├── services.html           ← All Additional Services (CCTV, NOC, Server, etc.)
├── cctv.html               ← CCTV Installation & Support (dedicated page)
├── about.html              ← About Us + Leadership Team
├── contact.html            ← Contact Us + Map
├── support.html            ← Customer Support + Ticket Form
├── quote.html              ← Request a Custom Quote
├── 404.html                ← Custom Error Page
├── sitemap.xml             ← SEO Sitemap
├── robots.txt              ← SEO Robots
├── netlify.toml            ← Netlify Config (headers, redirects)
│
├── admin/
│   ├── index.html          ← Admin Login + Password Reset
│   ├── dashboard.html      ← Admin Dashboard (all panels)
│   └── google-apps-script.js ← Google Sheets backend code
│
└── assets/
    ├── css/
    │   ├── style.css       ← Main stylesheet (navy/blue theme)
    │   └── logo.css        ← Logo styles
    ├── js/
    │   ├── main.js         ← Core JS (navbar, forms, animations)
    │   ├── chatbot.js      ← Floating chatbot (rule-based)
    │   └── sheets-config.js← Google Sheets integration config
    └── images/
        ├── logo.svg        ← Company logo (color)
        └── logo-white.svg  ← Company logo (white, for dark backgrounds)
```

---

## 🏢 Company Details

| Field | Detail |
|-------|--------|
| **Company** | INFRANETIX SOLUTIONS |
| **Business** | Internet Service Provider + IT Services |
| **Address** | H.No. 694, Ground Floor, Bijwasan, New Delhi – 110061 |
| **GSTIN** | 07APFPY5655K1Z5 |
| **Email** | info@infranetixsolution.in |

### Leadership
| Name | Role | Mobile |
|------|------|--------|
| Vijay Yadav | CEO | +91 94114 21971 |
| Mantu Kumar | MD | +91 79922 97991 |

### Website Designed By
| Name | Mobile | Email |
|------|--------|-------|
| Deenanath Yadav | +91 8960684405 | deenanathyadav106@gmail.com |

---

## 🔐 Admin Dashboard

**URL:** `/admin/`  
**Default Login:** `admin` / `infranetix@2024`  
**Change password:** Admin → Settings tab

### Dashboard Panels

| Panel | What it Shows |
|-------|--------------|
| 📊 Dashboard | Overview stats, recent requests |
| 🌐 Internet Enquiries | Broadband, Leased Line, Enterprise quotes |
| 📹 CCTV Requests | CCTV installation & service tickets |
| 🔧 Network / NOC Jobs | Server, NOC, cabling work requests |
| 🎫 Support Tickets | General complaints & support requests |
| 💰 Quotations | Enter custom prices per customer |
| 📡 Network Monitor | IP ping monitoring with CSV import |
| ⚙️ Settings | Google Sheets, password change |

### Admin Features
- ✅ View all customer requests (categorized)
- ✅ Update status per ticket
- ✅ Enter custom quotation per customer
- ✅ WhatsApp/Call customer directly from dashboard
- ✅ Export any panel to CSV
- ✅ Network device monitoring with ping simulation
- ✅ Import devices via CSV
- ✅ Password reset with security question

---

## 📧 Form Submissions — How Data Reaches Admin

All forms use **3-layer submission**:

```
Customer submits form
        ↓
1. localStorage (instant, works offline)
        ↓
2. FormSubmit.co → Email to deenanathyadav486@gmail.com
        ↓
3. Google Sheets (if configured in Settings)
```

### Forms That Send Email
| Form | Email Subject |
|------|--------------|
| Quote Form | `[INFRANETIX] New INTERNET/CCTV/NETWORK Request — REF-ID` |
| Support Ticket | `[INFRANETIX] New SUPPORT/CCTV/NETWORK Ticket — TKT-ID` |
| Contact Form | `[INFRANETIX] Contact Message — Subject` |
| CCTV Request | `[INFRANETIX] CCTV Request — CCTV-ID` |

### ⚠️ First-Time Activation
1. Deploy to Netlify
2. Submit any form once (test)
3. Check `deenanathyadav486@gmail.com` for FormSubmit confirmation
4. Click **"Confirm your submission"**
5. All forms are now active ✅

### Change Admin Email
Open each form file and change:
```javascript
const ADMIN_EMAIL = 'deenanathyadav486@gmail.com';
// Change to:
const ADMIN_EMAIL = 'info@infranetixsolution.in';
```
Files to update: `quote.html`, `support.html`, `contact.html`, `cctv.html`

---

## 🤖 Chatbot

Rule-based floating chatbot (bottom-right corner).

**Menu Options:**
- 📶 New Broadband Connection
- 🔗 Dedicated Leased Line
- 🏢 Enterprise Internet
- 📹 CCTV Installation & Support
- 🛠️ Technical Support
- 📋 Request a Quote
- 📞 Contact Sales Team

**WhatsApp Integration:** Clicking WhatsApp shows a selector — customer chooses Vijay Yadav (CEO) or Mantu Kumar (MD).

**File:** `assets/js/chatbot.js`

---

## 📊 Google Sheets Setup (Optional — For Live Data)

For data from ALL customers to show in admin dashboard:

1. Go to [sheets.google.com](https://sheets.google.com) → Create **"INFRANETIX CRM"**
2. Extensions → Apps Script → Paste code from `admin/google-apps-script.js`
3. Deploy → Web App → Execute as: Me → Access: Anyone → Copy URL
4. Admin Dashboard → Settings → Paste URL → Save & Enable

Sheets created automatically:
- `Internet Enquiries`
- `CCTV Requests`
- `Network & NOC Jobs`
- `Support Tickets`
- `All Submissions`

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Pure HTML5, CSS3, JavaScript (ES6+) |
| Styling | Custom CSS with CSS Variables |
| Icons | Font Awesome 6.5 |
| Fonts | Google Fonts (Inter, Poppins) |
| Form Backend | FormSubmit.co (free, no server needed) |
| Data Storage | Browser localStorage (client-side) |
| Hosting | Netlify (free tier) |
| Domain | infranetixsolution.in (to be pointed) |

**No Node.js, no npm, no build step required.**  
Open `index.html` directly in browser — it works.

---

## 🌐 Pages Summary

| Page | URL | Purpose |
|------|-----|---------|
| Home | `/` | Hero, services, clients, CTA |
| Broadband | `/broadband.html` | Home internet plans info |
| Leased Line | `/leased-line.html` | Dedicated business internet |
| Enterprise | `/enterprise.html` | MPLS, SD-WAN, large scale |
| Services | `/services.html` | CCTV, NOC, Server, Cabling |
| CCTV | `/cctv.html` | CCTV installation + request form |
| About | `/about.html` | Company story + leadership |
| Contact | `/contact.html` | Contact form + map |
| Support | `/support.html` | Ticket form + troubleshooting |
| Quote | `/quote.html` | Custom quotation request |

---

## 🚀 Deploying to Netlify

1. Go to [netlify.com](https://netlify.com) → Login
2. Sites → Your site (`venerable-kangaroo-7c84c3`)
3. Deploys tab → Drag & drop `d:\Infranetixsolution` folder
4. Wait ~30 seconds → Live ✅

### Point Custom Domain (infranetixsolution.in)
1. Buy domain from GoDaddy / BigRock / Hostinger
2. Netlify → Site Settings → Domain Management → Add custom domain
3. Update DNS: Add CNAME record pointing to `venerable-kangaroo-7c84c3.netlify.app`

---

## 📱 Major Clients Featured

- **Zepto** — Dedicated Leased Line
- **Blinkit** — Enterprise Internet + NOC
- **Amazon** — Dedicated Leased Line
- **Flipkart** — Enterprise Internet + CCTV
- **Well-versed Health Pvt Ltd** — Leased Line + Server Installation
- **Z-tech Pvt Ltd** — NOC Support + Monitoring

---

## 🔄 Updating Phone Numbers / Email

All contact details are in every HTML file. Quick search:

```
Search: 7992297991    → Replace with new number
Search: 9411421971    → Vijay Yadav CEO number
Search: 7992297991    → Mantu Kumar MD number
Search: info@infranetixsolution.in → Company email
```

---

*© 2024 INFRANETIX SOLUTIONS. All Rights Reserved.*  
*Designed & Developed by Deenanath Yadav | +91 8960684405*
