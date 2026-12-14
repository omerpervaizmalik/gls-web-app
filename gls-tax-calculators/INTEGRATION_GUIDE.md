# Antigravity-to-Antigravity Integration Guide (`getlegalsolution.com`)

This folder (`gls-tax-calculators/`) is a **complete, self-contained, bilingual (English + Urdu Nastaliq) drop-in module** containing **49 verified Pakistani tax, corporate, property, utility bill, labor, and daily-life calculators** organized cleanly into **4 Top-Level Portal Tabs**.

---

## Copy-Paste Prompt for Antigravity on Your Website Laptop

Copy `gls-tax-calculators/` into your `getlegalsolution.com` repository root on your production laptop and give Antigravity this exact prompt:

> **Prompt:**
> "I have added the `gls-tax-calculators/` folder to this repository. Read `gls-tax-calculators/INTEGRATION_GUIDE.md`, `gls-tax-calculators/CATALOG.json`, `gls-tax-calculators/engines/urdu-labels.js`, and `gls-tax-calculators/engines/reference-guides.js`. Inspect our existing website's framework, routing, header/footer layout, typography, and brand colors. Integrate all **49 calculators** organized cleanly into **4 Top-Level Portal Tabs** (matching `portalTabs` in `CATALOG.json` — **never** show internal Phase/Group labels):
> 1. **Tax, Corporate & Legal (23 tools)** — Income Tax (6-yr archive 2021–27), Corporate/Sales/WHT (31-section FA 2026 card), SECP/IPO, Customs/PTA, Labor/HR/Pension, Wirasat/Court Fee/Zakat.
> 2. **Property & Construction (8 tools)** — Property Transfer 236C/236K (2025–27), Property CGT, Punjab e-Stamp & Rent Agreement, Annual Excise Tax, Land Units, Plot Area/Dimensions, House Construction/Grey Structure Cost, Brick/Cement Wall.
> 3. **Utility Bills & Solar (5 tools)** — Sec 235 Electricity Tax Cert, Domestic Electricity (12 DISCOs), Commercial A-2 (+4% Further Tax), SNGPL/SSGC Gas, Solar Net Metering vs Net Billing.
> 4. **Daily Life, Docs & Money (13 tools)** — Vehicle Token/231B, Car On-Road/Bike Reg, Motorway Toll & Traffic Challans, Fuel Cost, **Domicile Fee & Legal Procedure (Rule 23 — Punjab/ICT/KP/Karachi)**, NADRA/MOFA/HEC/Police, e-Passport/NADRA ID/Driving Licence, International Visa Fees, Gold/Silver/Tola/Maund, Pakistan IBAN Generator + JazzCash/Easypaisa, Pakistan CPI Inflation (1990–2026), Islamic Hijri/Desi Calendar, PKR Amount in English & Urdu Words.
> **CRITICAL REQUIREMENTS:** (1) Every page and tab MUST render **bilingual English + Urdu Nastaliq (`Noto Nastaliq Urdu`, `dir="rtl"`, `line-height: 2.15`)**. (2) Style **ALL buttons, portal tabs, category pills, calculator tabs, CTA links, and related cards** in the **Apple / Opal Glassmorphism (Liquid Glass)** button style defined in `ui/styles.css` (`backdrop-filter: blur(16px) saturate(175%)`, pearl/opal gradient fill, luminous top specular highlight `::before`, soft glass inset shadow, and hover lift). (3) Load **Lineicons v5.3** (`https://cdn.lineicons.com/5.3/lineicons.min.css`) and/or our offline inline SVG line icon library (`engines/icons.js`). (4) Attach each tool's **Rate Card table, Historical Data, Step-by-Step Rules/Instructions, Bilingual FAQs, Legal Citations**, AND a clickable **"Related Calculators · متعلقہ کیلکولیٹرز"** card grid at the bottom (using `RELATED_CALCULATORS` from `engines/reference-guides.js`), plus a Get Legal Solution consultation CTA. Run `node --test gls-tax-calculators/tests/engines.test.js` and our production build to verify."

---

## Bilingual Urdu Nastaliq Requirement (Applies to ALL 49 Calculators)

1. Load **Noto Nastaliq Urdu** in your global `<head>` or font config:
   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com" />
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
   <link href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap" rel="stylesheet" />
   ```
2. Apply CSS rule for all Urdu Nastaliq elements:
   ```css
   .ur-nastaliq {
     font-family: 'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', 'Alvi Nastaleeq', serif;
     direction: rtl;
     line-height: 2.15;
   }
   ```
3. All 31 Urdu titles, subtitles, group headings, CTA labels, and disclaimers are pre-authored in `engines/urdu-labels.js` (`URDU_UI_STRINGS`) and mirrored in `CATALOG.json`.

---

## Complete Folder Map (31 Calculators)

- **Phase 1 (8):** `salary.js`, `business.js`, `property.js`, `withholding.js`, `sales-tax.js`, `super-tax.js`, `freelancer.js`
- **Phase 2 (5):** `secp.js`, `trademark.js`, `property-cgt.js`, `rental.js`, `pta-phone.js`
- **Phase 3 (2):** `phase3-customs-vehicle.js` (Customs Duty, Vehicle Token & Sec 231B/234)
- **Group A (5):** `group-a-tax-extended.js` (Non-Filer Impact, PSX Shares CGT, Third Schedule Depreciation, Punjab Professional Tax, Daraz & Shopkeepers 1%)
- **Group B (4):** `group-b-property-legal.js` (Punjab e-Stamp & Rent Agreement, Annual Property Tax, Land Units 225/250/272.25, NADRA Succession / MOFA Apostille / HEC / Police Fees)
- **Group C (3):** `group-c-labor-hr.js` (Gratuity & Final Settlement, EOBI 5%+1% & Overtime, Govt Pension & Commutation)
- **Group D (4):** `group-d-legal-edge.js` (PKR Amount in English & Urdu Words, Islamic Inheritance Wirasat, Civil Court Fee Act 1870, Zakat Nisab)
- **Data (`data/*.json`):** 16 structured statutory JSON tables (update annually each July after the Federal Budget).
- **Offline Preview (`ui/demo.html` + `ui/bundle.js`):** Double-click ready in Chrome/Edge with all 31 calculators in English + Urdu Nastaliq.
