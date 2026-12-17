/**
 * Statutory Reference Guides, Historical Tax Rate Cards, Finance Act Diffs & Bilingual FAQs.
 * Mirrors `data/reference-guides.json` for zero-config browser & framework imports.
 */

export const RELATED_CALCULATORS = {
  salary: ['net2gross', 'business', 'nonfiler', 'gratuity', 'eobi', 'electax'],
  net2gross: ['salary', 'business', 'gratuity', 'eobi', 'freelancer', 'nonfiler'],
  business: ['salary', 'wht', 'gst', 'supertax', 'depreciation', 'proftax'],
  nonfiler: ['property', 'vehicle', 'caronroad', 'wht', 'electax', 'domelec'],
  rental: ['property', 'stampduty', 'annualproptax', 'wht', 'propertycgt', 'business'],
  wht: ['business', 'nonfiler', 'gst', 'property', 'freelancer', 'electax'],
  gst: ['wht', 'commelec', 'ecommerce', 'business', 'customs', 'secp'],
  supertax: ['business', 'wht', 'depreciation', 'sharescgt', 'secp', 'gst'],
  freelancer: ['wht', 'salary', 'business', 'secp', 'ibanwallet', 'trademark'],
  sharescgt: ['propertycgt', 'nonfiler', 'wht', 'zakat', 'inflation', 'business'],
  depreciation: ['business', 'supertax', 'secp', 'gst', 'wht', 'proftax'],
  proftax: ['business', 'secp', 'stampduty', 'annualproptax', 'eobi', 'gst'],
  ecommerce: ['gst', 'wht', 'business', 'freelancer', 'secp', 'trademark'],
  secp: ['trademark', 'business', 'proftax', 'gst', 'wht', 'eobi'],
  trademark: ['secp', 'business', 'ecommerce', 'attestation', 'stampduty', 'courtfee'],
  pta: ['customs', 'nonfiler', 'passportid', 'visafee', 'wht', 'caronroad'],
  customs: ['pta', 'gst', 'wht', 'business', 'caronroad', 'secp'],
  gratuity: ['eobi', 'salary', 'net2gross', 'pension', 'amountwords', 'courtfee'],
  eobi: ['gratuity', 'salary', 'business', 'secp', 'pension', 'proftax'],
  pension: ['gratuity', 'salary', 'eobi', 'zakat', 'inflation', 'wirasat'],
  wirasat: ['attestation', 'property', 'stampduty', 'courtfee', 'zakat', 'domicile'],
  courtfee: ['stampduty', 'wirasat', 'property', 'attestation', 'amountwords', 'gratuity'],
  zakat: ['goldsilver', 'wirasat', 'sharescgt', 'inflation', 'salary', 'amountwords'],
  property: ['propertycgt', 'stampduty', 'annualproptax', 'landunits', 'nonfiler', 'rental'],
  propertycgt: ['property', 'stampduty', 'rental', 'nonfiler', 'landunits', 'wirasat'],
  stampduty: ['punjabuipt', 'property', 'rental', 'domicile', 'courtfee', 'attestation'],
  punjabuipt: ['annualproptax', 'property', 'stampduty', 'landunits', 'plotarea', 'rental'],
  annualproptax: ['punjabuipt', 'property', 'rental', 'stampduty', 'landunits', 'plotarea'],
  landunits: ['plotarea', 'construction', 'brickwall', 'property', 'stampduty', 'annualproptax'],
  plotarea: ['landunits', 'construction', 'brickwall', 'property', 'stampduty', 'annualproptax'],
  construction: ['brickwall', 'plotarea', 'landunits', 'property', 'stampduty', 'inflation'],
  brickwall: ['construction', 'plotarea', 'landunits', 'property', 'stampduty', 'amountwords'],
  electax: ['domelec', 'commelec', 'nonfiler', 'wht', 'salary', 'business'],
  domelec: ['electax', 'commelec', 'solar', 'gasbill', 'nonfiler', 'inflation'],
  commelec: ['electax', 'gst', 'domelec', 'solar', 'business', 'proftax'],
  gasbill: ['domelec', 'commelec', 'solar', 'electax', 'inflation', 'fuelcost'],
  solar: ['domelec', 'commelec', 'electax', 'gasbill', 'construction', 'inflation'],
  vehicle: ['caronroad', 'tollchallan', 'fuelcost', 'nonfiler', 'passportid', 'wht'],
  caronroad: ['vehicle', 'nonfiler', 'tollchallan', 'fuelcost', 'customs', 'wht'],
  tollchallan: ['fuelcost', 'vehicle', 'caronroad', 'passportid', 'courtfee', 'domicile'],
  fuelcost: ['tollchallan', 'vehicle', 'caronroad', 'inflation', 'domelec', 'gasbill'],
  domicile: ['passportid', 'attestation', 'stampduty', 'wirasat', 'visafee', 'tollchallan'],
  attestation: ['domicile', 'passportid', 'visafee', 'wirasat', 'stampduty', 'trademark'],
  passportid: ['domicile', 'visafee', 'attestation', 'pta', 'tollchallan', 'stampduty'],
  visafee: ['passportid', 'attestation', 'domicile', 'pta', 'fuelcost', 'inflation'],
  goldsilver: ['zakat', 'wirasat', 'inflation', 'amountwords', 'sharescgt', 'calendar'],
  ibanwallet: ['freelancer', 'amountwords', 'wht', 'nonfiler', 'ecommerce', 'business'],
  inflation: ['salary', 'property', 'goldsilver', 'zakat', 'fuelcost', 'construction'],
  calendar: ['zakat', 'wirasat', 'goldsilver', 'amountwords', 'pension', 'inflation'],
  amountwords: ['stampduty', 'property', 'courtfee', 'ibanwallet', 'zakat', 'wirasat']
};

export const REFERENCE_GUIDES = {
  sources: [
    'Income Tax Ordinance, 2001 (First Schedule Part I–IV & Tenth Schedule)',
    'Finance Acts 2021, 2022, 2023, 2024, 2025 & 2026',
    'FBR Withholding Tax Rate Card (updated 30 June 2026)',
    'Sales Tax Act 1990 & Provincial Revenue Acts (PRA, SRB, KPRA, BRA)',
    'Companies Act 2017 (Seventh Schedule — SECP eZfile)',
    'Punjab Stamp Act, Court Fees Act 1870 & Standing Orders Ordinance'
  ],
  guides: {
    salary: {
      lawCitation: 'Income Tax Ordinance 2001 — First Schedule, Part I, Division I, Clause (1A) & Section 4AB',
      whatChangedEn: [
        'FY 2026-27 (Finance Act 2026): Salaried 9% surcharge above Rs. 10M completely abolished; expanded from 6 to 8 slabs (35% now starts only above Rs. 7M).',
        'FY 2025-26 (Finance Act 2025): Entry slab (Rs. 600k–1.2M) cut from 5% to 1%; surcharge lowered from 10% to 9%.',
        'FY 2024-25 (Finance Act 2024): Introduced 10% Sec 4AB surcharge above Rs. 10M.',
        'FY 2021-22 to 2023-24: No surcharge (12 slabs in 2021-22, 7 in 2022-23, 6 in 2023-24).'
      ],
      whatChangedUr: [
        'مالی سال 2026-27 (فنانس ایکٹ 2026): 1 کروڑ سے زائد تنخواہ پر 9% سرچارج مکمل ختم؛ سلیبز 6 سے بڑھا کر 8 کر دیے گئے اور 35% ریٹ اب صرف 70 لاکھ سے اوپر لگے گا۔',
        'مالی سال 2025-26: ابتدائی سلیب (6 سے 12 لاکھ) کا ریٹ 5% سے کم کر کے 1% اور سرچارج 10% سے 9% کیا گیا۔',
        'مالی سال 2024-25: 1 کروڑ سے زائد آمدن پر 10% سرچارج نافذ کیا گیا تھا، جبکہ 2021-22 تا 2023-24 کوئی سرچارج نہیں تھا۔'
      ],
      faqs: [
        {
          qEn: 'When do salaried tax slabs apply instead of business slabs?',
          qUr: 'تنخواہ دار (Salaried) سلیبز کب لاگو ہوتے ہیں؟',
          aEn: 'Only when salary exceeds 75% of total annual taxable income. At 75% or less, Business/Non-Salaried slabs apply to the entire income.',
          aUr: 'جب آپ کی تنخواہ کل سالانہ قابلِ ٹیکس آمدن کے 75% سے زیادہ ہو۔ اگر تنخواہ 75% یا اس سے کم ہو تو پوری آمدن پر بزنس سلیبز لاگو ہوتے ہیں۔'
        },
        {
          qEn: 'Why are 6 historical tax years (2021-22 to 2026-27) included?',
          qUr: 'پرانے 6 سالوں (2021-22 تا 2026-27) کے سلیبز کیوں شامل ہیں؟',
          aEn: 'Essential for late or revised FBR returns, salary arrears, employer tax certificates, and FBR audit notices.',
          aUr: 'پرانے یا ترمیم شدہ ایف بی آر ریٹرن فائل کرنے، بقایا جات (Arrears) اور ایف بی آر آڈٹ نوٹسز کے جواب کے لیے پرانے سالوں کا درست حساب ضروری ہوتا ہے۔'
        }
      ]
    },
    business: {
      lawCitation: 'Income Tax Ordinance 2001 — First Schedule, Part I, Division I, Clause (1), Sec 4AB & Sec 113',
      whatChangedEn: [
        'FY 2025-26 & 2026-27 slabs are identical: 0% up to Rs. 600k, scaling up to 45% above Rs. 5.6M (capped at 40% for Professional Firm AOPs like law/CA firms).',
        'Section 4AB 10% Surcharge above Rs. 10M still applies to Business Individuals & AOPs in FY 2026-27.',
        'Section 113 Minimum Turnover Tax (1.25% general) applies when turnover >= Rs. 100M (excess carries forward up to 3 years).'
      ],
      whatChangedUr: [
        'کاروباری افراد اور اے او پی کے لیے 2025-26 اور 2026-27 کے سلیبز یکساں ہیں (زیادہ سے زیادہ 45%، لیکن وکلاء اور سی اے کی پروفیشنل فرمز کے لیے 40% کیپ)۔',
        '1 کروڑ سے زائد کاروباری آمدن پر 10% سرچارج 2026-27 میں بھی برقرار ہے۔',
        '10 کروڑ یا زائد سالانہ ٹرن اوور پر سیکشن 113 کے تحت 1.25% کم از کم ٹرن اوور ٹیکس لاگو ہوتا ہے۔'
      ],
      faqs: [
        {
          qEn: 'Do partners pay tax again on AOP profit share?',
          qUr: 'کیا پارٹنرشپ (AOP) کے منافع پر پارٹنرز کو دوبارہ ٹیکس دینا پڑتا ہے؟',
          aEn: 'No — under Section 92, once the AOP pays tax, partners’ share is exempt (unless turnover >= Rs. 300M without audited financials).',
          aUr: 'نہیں — سیکشن 92 کے تحت جب اے او پی اپنا ٹیکس ادا کر دے تو پارٹنرز کا حصہ دوبارہ ٹیکس سے مستثنیٰ ہے۔'
        }
      ]
    },
    punjabuipt: {
      lawCitation: 'Punjab Urban Immovable Property Tax Act, 1958 (amended via Punjab Finance Act 2024/2025 — DC Valuation Capital Slabs)',
      whatChangedEn: [
        'Punjab shifted Urban Immovable Property Tax (UIPT) from old Annual Rental Value (ARV) tables to DC Valuation Table (Capital Value) slabs across all 38 districts.',
        'Residential Exemption: Residential properties with Total DC Value up to Rs. 5,000,000 are 100% exempt (0%). Commercial properties have no Rs. 5M exemption (0.07% applies).',
        'DC Value Slabs: Rs. 5M–10M = 0.07% (0.0007), Rs. 10M–25M = 0.08% (0.0008), Above Rs. 25M = 0.09% (0.0009).',
        'Special Valuation Multipliers: Star Hotels are assessed at 3× DC value, Non-Star Hotels at 2× DC value, Guest Houses/Motels at 1×, and Graveyards are 100% exempt.',
        'Marla Standard: Lahore uses 225 Sq.Ft./Marla while other Punjab districts use 272.25 Sq.Ft./Marla for Ground Floor covered vs. open area split.'
      ],
      whatChangedUr: [
        'پنجاب حکومت نے اربن امووایبل پراپرٹی ٹیکس (UIPT) کو پرانے کرایہ سسٹم سے تبدیل کر کے تمام 38 اضلاع میں ڈی سی ریٹ (کیپیٹل ویلیو) سلیبز پر منتقل کر دیا ہے۔',
        'رہائشی چھوٹ: 50 لاکھ روپے تک کی کل ڈی سی ویلیو والی رہائشی جائیدادیں ٹیکس سے مکمل مستثنیٰ (0%) ہیں، جبکہ کمرشل پراپرٹی پر کم از کم 0.07% لاگو ہوتا ہے۔',
        'ٹیکس سلیبز: 50 لاکھ تا 1 کروڑ = 0.07%، 1 کروڑ تا 2.5 کروڑ = 0.08%، اور 2.5 کروڑ سے زائد پر 0.09% سالانہ ٹیکس لاگو ہوتا ہے۔',
        'خصوصی ریٹس: اسٹار ہوٹل پر 3 گنا اور نان اسٹار ہوٹل پر 2 گنا ویلیوایشن ملٹی پلائر لگتا ہے جبکہ قبرستان مکمل مستثنیٰ ہیں۔'
      ],
      faqs: [
        {
          qEn: 'How are mixed Residential + Commercial buildings (e.g. Ground Floor Shop + 1st Floor House) taxed?',
          qUr: 'مخلوط عمارت (گراؤنڈ فلور دکان اور اوپر گھر) پر پراپرٹی ٹیکس کیسے نکلتا ہے؟',
          aEn: 'Ground Floor portions carry the DC land value plus their structure value, while upper floors/basements carry structure value only. The tax rate slab is determined by Total Property Value and applied to both Residential and Commercial portions.',
          aUr: 'گراؤنڈ فلور کے حصے میں زمین اور تعمیر دونوں کی قیمت شامل ہوتی ہے جبکہ اوپری منزلوں یا بیسمنٹ میں صرف تعمیراتی قیمت شامل ہوتی ہے۔ ٹیکس سلیب کل پراپرٹی ویلیو کے مطابق طے ہوتا ہے۔'
        },
        {
          qEn: 'Where do I get my area’s DC Land Rate and Structure Rate?',
          qUr: 'اپنے علاقے کا ڈی سی لینڈ ریٹ اور اسٹرکچر ریٹ کہاں سے ملے گا؟',
          aEn: 'Check the latest District Collector (DC) Valuation Table notified by the Punjab Board of Revenue (e-Stamping / PLRA portal) for your Mouza/Block and enter the per-Marla land rate and per-Sq.Ft. structure rate here.',
          aUr: 'پنجاب بورڈ آف ریونیو (ای اسٹامپنگ پورٹل) کے تازہ ترین ڈی سی ویلیوایشن ٹیبل سے اپنے موضع/بلاک کا فی مرلہ لینڈ ریٹ اور فی مربع فٹ اسٹرکچر ریٹ دیکھ کر یہاں درج کریں۔'
        }
      ]
    },
    property: {
      lawCitation: 'Income Tax Ordinance 2001 — Sections 236K, 236C, 68, 7E (Omitted FA 2026) & Provincial Stamp Acts',
      whatChangedEn: [
        'FY 2026-27 (Finance Act 2026): Flattened Filer rates to 1.25% (236K) & 2.75% (236C), replacing 2025-26 progressive filer slabs (1.5%–2.5% / 4.5%–5.5%).',
        'Late-Filer tier removed; Section 7E (1% deemed rental income tax) OMITTED from Tax Year 2027; FED abolished in 2025-26.',
        'Valuation Rule: 236K/236C use max(Deed Price, FBR Sec 68 Value); Stamp Duty/CVT use max(Deed Price, DC Value).',
        'Overseas Pakistanis (NICOP/POC, <183 days in Pakistan) qualify for Filer rates via FBR portal verification.'
      ],
      whatChangedUr: [
        'فنانس ایکٹ 2026 میں فائلر کے لیے 236K (خریدار) فلیٹ 1.25% اور 236C (فروخت کنندہ) فلیٹ 2.75% کر دیا گیا ہے، اور لیٹ فائلر کیٹیگری ختم ہو گئی ہے۔',
        'سیکشن 7E (1% فرضی کرایہ ٹیکس) ٹیکس سال 2027 سے ختم اور FED پہلے ہی 2025-26 میں ختم ہو چکا ہے۔',
        'اوورسیز پاکستانی (NICOP/POC ہولڈرز جن کا قیام 183 دن سے کم ہو) فائلر ریٹ کے حقدار ہیں۔'
      ],
      faqs: [
        {
          qEn: 'How much did Finance Act 2026 reduce Filer property transfer taxes vs 2025-26?',
          qUr: '2026-27 میں 2025-26 کے مقابلے میں فائلر پراپرٹی ٹیکس کتنا کم ہوا؟',
          aEn: 'Buyer 236K dropped from 1.5%–2.5% down to flat 1.25%, and Seller 236C dropped from 4.5%–5.5% down to flat 2.75%.',
          aUr: 'خریدار کا 236K ٹیکس 1.5%–2.5% سے کم ہو کر فلیٹ 1.25%، اور فروخت کنندہ کا 236C ٹیکس 4.5%–5.5% سے کم ہو کر فلیٹ 2.75% ہو گیا ہے۔'
        }
      ]
    },
    wht: {
      lawCitation: 'Income Tax Ordinance 2001 — Sections 149, 153, 154, 154A, 154B, 155, 231AB, 233, 235, 236 & Tenth Schedule',
      whatChangedEn: [
        'Finance Act 2026 added a dedicated 15% ATL / 30% Non-ATL rate for Independent Professionals (lawyers, doctors, CAs, architects, software developers).',
        'General services reduced from 15% to 14% (ATL); listed services increased to 7% (ATL).',
        'PSEB IT export 0.25% final tax rate under Section 154A extended through Tax Year 2029.',
        'Tenth Schedule Rule 1 doubles (+100%) most non-ATL rates (+200% for Sec 231B vehicles).'
      ],
      whatChangedUr: [
        'فنانس ایکٹ 2026 میں آزاد پروفیشنلز (وکلاء، ڈاکٹرز، سی اے، آرکیٹیکٹس، سافٹ ویئر ڈویلپرز) کے لیے 15% فائلر اور 30% نان فائلر کی الگ کیٹیگری شامل کی گئی ہے۔',
        'عام سروسز کا ریٹ 15% سے کم ہو کر 14% جبکہ لسٹڈ سروسز کا 7% کر دیا گیا؛ پی ایس ای بی 0.25% ریٹ ٹیکس سال 2029 تک بڑھا دیا گیا ہے۔'
      ],
      faqs: [
        {
          qEn: 'What is the difference between Minimum, Final, and Adjustable WHT?',
          qUr: 'Minimum، Final اور Adjustable ودہولڈنگ ٹیکس میں کیا فرق ہے؟',
          aEn: 'Adjustable tax adjusts/refunds in your annual return; Minimum tax sets a non-refundable floor; Final tax discharges full liability on that stream.',
          aUr: 'Adjustable ٹیکس ریٹرن میں ایڈجسٹ یا ریفنڈ ہو سکتا ہے؛ Minimum ٹیکس کم از کم واجب الادا ہوتا ہے؛ Final ٹیکس اس آمدن پر حتمی ٹیکس ہوتا ہے۔'
        }
      ]
    },
    electax: {
      lawCitation: 'Income Tax Ordinance 2001 — Section 235, Section 235(4) & Tenth Schedule Rule 10',
      whatChangedEn: [
        'Company Consumers: 100% of Section 235 tax deducted on electricity bills is Adjustable against corporate tax.',
        'Individual / AOP (Commercial & Industrial): Monthly bill <= Rs. 30,000 = Minimum (non-refundable); > Rs. 30,000/month = Adjustable.',
        'Domestic Consumers: ATL Filers are 100% exempt; Non-Filers pay 7.5% on monthly bills >= Rs. 25,000.',
        'How to Retrieve Certificate: Open your DISCO portal (LESCO/IESCO/MEPCO/GEPCO/FESCO/PESCO/KE), select Tax Deduction Certificate, enter your 14-digit Reference Number (13-digit Account No. for KE), and download the Jul–Jun PDF for FBR IRIS (Helpline: 118).'
      ],
      whatChangedUr: [
        'کمپنی صارفین: بجلی کے بل پر کٹنے والا سیکشن 235 ٹیکس 100% ایڈجسٹ ایبل (Adjustable) ہوتا ہے۔',
        'انڈویجول / اے او پی (کمرشل و انڈسٹریل): ماہانہ 30,000 روپے تک کے بل پر سیکشن 235 منیمم، جبکہ 30,000 سے زائد بل پر ایڈجسٹ ایبل ہے۔',
        'گھریلو صارفین: ایکٹیو فائلر (ATL) مکمل مستثنیٰ ہیں؛ نان فائلر پر 25,000 یا زائد بل پر 7.5% انکم ٹیکس لاگو ہوتا ہے۔',
        'سرٹیفکیٹ حاصل کرنے کا طریقہ: اپنی بجلی کمپنی کے آفیشل پورٹل پر 14 ہندسوں کا ریفرنس نمبر درج کر کے جولائی تا جون کا سالانہ ٹیکس سرٹیفکیٹ ڈاؤن لوڈ کریں (ہیلپ لائن: 118)۔'
      ],
      faqs: [
        {
          qEn: 'Can a tenant claim Section 235 tax if the meter is in the landlord’s name?',
          qUr: 'اگر بجلی کا میٹر مالک مکان کے نام ہو تو کیا کرایہ دار سیکشن 235 ٹیکس کلیم کر سکتا ہے؟',
          aEn: 'Only if the tenant provides proof of actual payment (registered lease + paid bills) or updates their CNIC/NTN as occupier with the DISCO.',
          aUr: 'صرف اس صورت میں جب کرایہ دار باقاعدہ کرایہ نامے اور بل کی ادائیگی کے ثبوت فراہم کرے یا ڈسکو ریکارڈ میں اپنا CNIC/NTN بطور صارف اپڈیٹ کروائے۔'
        },
        {
          qEn: 'Does Commercial Section 235 tax stop if I become an ATL Filer?',
          qUr: 'کیا فائلر بننے سے کمرشل بجلی بل پر سیکشن 235 ٹیکس ختم ہو جاتا ہے؟',
          aEn: 'No — under Tenth Schedule Rule 10, Commercial & Industrial Sec 235 applies equally to Filers and Non-Filers, but Filers adjust it in their FBR return.',
          aUr: 'نہیں — کمرشل اور انڈسٹریل بل پر سیکشن 235 فائلر اور نان فائلر دونوں پر لاگو ہوتا ہے، لیکن فائلر اسے اپنے سالانہ ریٹرن میں ایڈجسٹ کر سکتے ہیں۔'
        }
      ]
    },
    domelec: {
      lawCitation: 'NEPRA National Uniform Tariff S.R.O. 279(I)/2026 & ITO 2001 Section 235',
      whatChangedEn: [
        'All 12 DISCOs (LESCO, IESCO, MEPCO, GEPCO, FESCO, PESCO, HESCO, SEPCO, QESCO, HAZECO, TESCO & K-Electric) share the identical NEPRA National Uniform Tariff.',
        'PTV Television Fee (Rs. 35/month) was abolished in July 2025.',
        'Protected Category Rule: Requires <= 200 units/month for 6 consecutive months; crossing 200 units once shifts you to Unprotected for 6 months.',
        'Surcharges & Taxes: FC Surcharge (Rs. 3.23 unprotected / Rs. 0.43 protected), QTA (Rs. 1.1948), FPA/FFCA (Rs. 2.86), 1.5% Electricity Duty, 18% GST, and 7.5% Non-Filer Sec 235 (>= Rs. 25,000).',
        'Duplicate Bill Check: Enter your 14-digit Reference Number on your DISCO/PITC portal (13-digit Account No. for KE; Helpline: 118).'
      ],
      whatChangedUr: [
        'پاکستان کی تمام 12 بجلی کمپنیوں (لیسكو، میپکو، آئیسکو، کے الیکٹرک وغیرہ) کا بنیادی نیپرا ٹیرف 100% یکساں ہے۔',
        'پی ٹی وی (TV) فیس جولائی 2025 سے مکمل ختم کر دی گئی ہے۔',
        'پروٹیکٹڈ کیٹیگری: مسلسل 6 ماہ تک 200 یا اس سے کم یونٹس استعمال کرنے پر ملتی ہے؛ ایک ماہ بھی 200 سے زیادہ یونٹ ہونے پر صارف 6 ماہ کے لیے اَن پروٹیکٹڈ ہو جاتا ہے۔',
        'ڈپلیکیٹ بل چیک کرنے کے لیے اپنی ڈسکو/PITC ویب سائٹ پر 14 ہندسوں کا ریفرنس نمبر درج کریں (ہیلپ لائن: 118)۔'
      ],
      faqs: [
        {
          qEn: 'How much is the Late Payment Surcharge (LPS)?',
          qUr: 'مقررہ تاریخ کے بعد بل جمع کروانے پر کتنا سرچارج لگتا ہے؟',
          aEn: '5% within 3 days after due date, and 10% after 3 days (on electricity charges excluding FPA and government taxes).',
          aUr: 'مقررہ تاریخ کے 3 دن کے اندر 5% اور 3 دن کے بعد 10% لیٹ پیمنٹ سرچارج لگتا ہے (ایف پی اے اور حکومتی ٹیکسوں کے بغیر بنیادی بل پر)۔'
        }
      ]
    },
    commelec: {
      lawCitation: 'NEPRA Commercial A-2 Uniform Tariff, Sales Tax Act 1990 s.3(1A) & ITO 2001 Section 235',
      whatChangedEn: [
        'Below 5 kW (A-2a): Flat Rs. 37.44/unit + Rs. 1,000 fixed charge per connection.',
        '5 kW & Above (A-2b/c): Peak Rs. 43.82 / Off-Peak Rs. 35.15 (or Single-rate Rs. 39.76) + Fixed Charge Rs. 1,250/kW on max(25% sanctioned load, MDI).',
        '4% Further Tax Penalty: Commercial meters without Sales Tax Registration (STRN) incur an extra 4% Further Tax every month.',
        'Mandatory Section 235 Income Tax: Rs. 0 (<=500), 10% (501–20,000), Rs. 1,950 + 12% (>20,000).'
      ],
      whatChangedUr: [
        '5 کلو واٹ سے کم لوڈ پر فلیٹ 37.44 روپے فی یونٹ + 1,000 روپے فکسڈ چارج؛ 5 کلو واٹ یا زائد پر پیک (43.82) / آف پیک (35.15) اور 1,250 روپے فی کلو واٹ فکسڈ چارج۔',
        'اگر کاروبار سیلز ٹیکس (STRN) میں رجسٹرڈ نہ ہو تو ہر ماہ 18% جی ایس ٹی کے علاوہ 4% مزید (Further) ٹیکس لگتا ہے۔',
        'کمرشل بل پر 20,000 روپے سے اوپر 1,950 روپے + 12% سیکشن 235 انکم ٹیکس لازمی کٹتا ہے۔'
      ],
      faqs: [
        {
          qEn: 'How can a business eliminate the 4% Further Tax on its commercial electricity bill?',
          qUr: 'دکان یا دفتر بجلی کے بل پر لگنے والے 4% مزید ٹیکس کو کیسے ختم کروا سکتا ہے؟',
          aEn: 'Register for FBR Sales Tax (STRN) and submit your STRN certificate to the local DISCO revenue office to update the meter master record.',
          aUr: 'ایف بی آر سے سیلز ٹیکس رجسٹریشن (STRN) حاصل کر کے اس کی کاپی اپنی بجلی کمپنی (DISCO) کے ریونیو آفس میں جمع کروائیں۔'
        }
      ]
    },
    gasbill: {
      lawCitation: 'OGRA Notified Natural Gas Domestic Tariff (SNGPL & SSGC) & Sales Tax Act 1990',
      whatChangedEn: [
        'MMBTU Formula: MMBTU = (hm3 × 100 ÷ 28.17385) × GCV ÷ 1,000.',
        'Protected Category: Applies when Nov–Feb winter average is <= 0.9 hm3/month (Fixed charge Rs. 600 vs Rs. 1,500 / Rs. 3,000 Non-Protected).',
        'Pro-Rata Scaling: Slab limits, Fixed Charges, and Meter Rent (Rs. 40) scale proportionally by billing days (days ÷ 30).',
        '1-Slab Benefit & Rounding: Applies up to 4 hm3 (above 4 hm3 all volume bills at Rs. 4,200/MMBTU). Adds 18% GST, rounds to Rs. 10, +10% after due date.',
        'Duplicate Bill & Helpline: Use your Consumer/Account Number on SNGPL or SSGC official web portals (Helpline: 1199).'
      ],
      whatChangedUr: [
        'گیس یونٹ فارمولہ: hm3 اور GCV سے MMBTU نکال کر اوگرا کے سلیب ریٹ لاگو کیے جاتے ہیں۔',
        'پروٹیکٹڈ صارفین (سردیوں کی اوسط 0.9 hm3 یا کم) پر فکسڈ چارج 600 روپے، جبکہ نان پروٹیکٹڈ پر 1,500 روپے (1.5 hm3 تک) یا 3,000 روپے لاگو ہوتا ہے۔',
        'میٹر کرایہ 40 روپے، جی ایس ٹی 18% اور مقررہ تاریخ کے بعد 10% لیٹ سرچارج لگتا ہے (SNGPL / SSGC ہیلپ لائن: 1199)۔'
      ],
      faqs: [
        {
          qEn: 'Why does a gas bill spike sharply above 4 hm3?',
          qUr: '4 hm3 سے زیادہ گیس استعمال کرنے پر بل اچانک اتنا زیادہ کیوں ہو جاتا ہے؟',
          aEn: 'Above 4 hm3, the 1-slab-back benefit is lost and the entire usage is billed at Rs. 4,200/MMBTU plus Rs. 3,000 fixed charge and 18% GST.',
          aUr: '4 hm3 سے تجاوز کرنے پر پچھلے سلیب کی رعایت ختم ہو جاتی ہے اور پوری کھپت پر 4,200 روپے فی MMBTU، 3,000 روپے فکسڈ چارجز اور 18% جی ایس ٹی لگتا ہے۔'
        }
      ]
    },
    solar: {
      lawCitation: 'NEPRA Prosumer Regulations 2026 (9 Feb 2026 — Net Billing) & S.R.O. 547(I)/2026 (Legacy Net Metering)',
      whatChangedEn: [
        'Net Billing (New Connections from 9 Feb 2026): Imports billed at Peak (Rs. 46.85) & Off-Peak (Rs. 34.53); solar exports credited separately at buyback rate (~Rs. 10/unit).',
        'Legacy Net Metering (S.R.O. 547(I)/2026): Exports offset Off-Peak 1:1 first, then Peak; net surplus credits at ~Rs. 26/unit.',
        'Fixed Load Charges: Rs. 675/kW applied on 50% of sanctioned load regardless of exports.',
        'Green Meter Steps: Install via an AEDB-certified vendor, submit net-metering/net-billing application to your DISCO, and sign the Distributed Generation Agreement.'
      ],
      whatChangedUr: [
        'نیٹ بلنگ (9 فروری 2026 سے نئے کنکشنز): درآمدی یونٹس پورے پیک (46.85) اور آف پیک (34.53) ریٹ پر چارج ہوتے ہیں جبکہ ایکسپورٹ یونٹس کا الگ بائی بیک کریڈٹ (~10 روپے فی یونٹ) ملتا ہے۔',
        'پرانا نیٹ میٹرنگ (S.R.O. 547(I)/2026 کے تحت محفوظ معاہدے): ایکسپورٹ یونٹس پہلے آف پیک اور پھر پیک امپورٹ یونٹس سے 1:1 منہا ہوتے ہیں اور اضافی یونٹس پر ~26 روپے کریڈٹ ملتا ہے۔',
        'گرین میٹر لگوانے کے لیے AEDB سرٹیفائیڈ وینڈر کے ذریعے اپنی ڈسکو میں درخواست اور ایگریمنٹ جمع کروایا جاتا ہے۔'
      ],
      faqs: [
        {
          qEn: 'Are existing Net Metering users moved onto the Feb 2026 Net Billing regime?',
          qUr: 'کیا پرانے سولر نیٹ میٹرنگ صارفین پر بھی فروری 2026 کا نیا نیٹ بلنگ نظام لاگو ہو گا؟',
          aEn: 'Existing licensed contracts stay protected under S.R.O. 547(I)/2026 until expiry; new connections from 9 Feb 2026 use Net Billing.',
          aUr: 'پرانے لائسنس یافتہ معاہدے S.R.O. 547(I)/2026 کے تحت اپنی موجودہ مدت مکمل ہونے تک محفوظ ہیں، جبکہ 9 فروری 2026 کے بعد نئی درخواستوں پر نیٹ بلنگ لاگو ہے۔'
        }
      ]
    },
    construction: {
      lawCitation: 'Lahore / Islamabad Market Construction Rates (2026) & DHA / LDA Building Bylaws',
      whatChangedEn: [
        '2026 Grey Structure Rate: Rs. 2,800 – Rs. 4,200/sq ft (covers excavation, foundation, Grade-60 steel, brickwork, lintel, RCC slab, plaster & basic conduits).',
        '2026 Complete Turnkey Rate: Rs. 6,500 – Rs. 10,200+/sq ft depending on local vs imported tiles, kitchen woodwork, and sanitary fixtures.',
        'DHA & Gated Society Margin: Projects in DHA/Bahria typically run 5–8% higher due to strict bylaws and material entry schedules.'
      ],
      whatChangedUr: [
        '2026 گرے اسٹرکچر ریٹ: 2,800 سے 4,200 روپے فی مربع فٹ (کھدائی، بنیاد، گریڈ 60 سریا، چنائی، لینٹر، پلستر اور پائپنگ شامل)۔',
        '2026 مکمل ٹرن کی ریٹ: 6,500 سے 10,200+ روپے فی مربع فٹ (ٹائلز، لکڑی اور سینٹری معیار کے مطابق)۔',
        'ٹھیکیدار سے معاہدہ کرتے وقت ہمیشہ تحریری BOQ (Bill of Quantities) اور مرحلہ وار ادائیگی کا قانونی معاہدہ کروائیں۔'
      ],
      faqs: [
        {
          qEn: 'Is construction cost calculated on plot area or covered area?',
          qUr: 'تعمیر کی لاگت پلاٹ کے رقبے پر نکلتی ہے یا کورڈ ایریا پر؟',
          aEn: 'Always on total covered area across all floors (e.g., a 5 Marla double-storey house has ~1,950 sq ft covered area on a 1,125 sq ft plot).',
          aUr: 'ہمیشہ تمام منزلوں کے مجموعی کورڈ ایریا پر نکلتی ہے (مثلاً 5 مرلہ ڈبل اسٹوری گھر کا کورڈ ایریا تقریباً 1,950 مربع فٹ ہوتا ہے)۔'
        }
      ]
    },
    passportid: {
      lawCitation: 'DGIP Ministry of Interior Mandatory e-Passport Tariff (2026), NADRA Pak-ID & Punjab Traffic Police',
      whatChangedEn: [
        'Mandatory e-Passport Transition: DGIP completely discontinued legacy Machine Readable Passports (MRP) for fresh ordinary applications.',
        'Ordinary e-Passport Fees (Normal / Urgent): 36-Page 5-Yr Rs. 9,000 / 15,000; 36-Page 10-Yr Rs. 13,500 / 22,500; 72-Page 5-Yr Rs. 16,500 / 27,000; 72-Page 10-Yr Rs. 24,750 / 40,500.',
        'NADRA Smart CNIC: Normal Rs. 750 (~31 days), Urgent Rs. 1,500 (~23 days), Executive Rs. 2,500 (~9 days); FRC Rs. 1,000 (single) / Rs. 2,000 (both); B-Form Rs. 50 / Rs. 500.'
      ],
      whatChangedUr: [
        'پاکستان میں نئے پاسپورٹ کے لیے ای پاسپورٹ (e-Passport) لازمی کر دیا گیا ہے: 36 صفحات 5 سال نارمل 9,000 اور ارجنٹ 15,000 روپے۔',
        'نادرا سمارٹ شناختی کارڈ: نارمل 750، ارجنٹ 1,500 اور ایگزیکٹو 2,500 روپے؛ FRC ایک ہزار (سنگل) یا دو ہزار (دونوں کیٹیگریز)۔',
        'درخواست آن لائن Pak-ID ایپ اور پاسپورٹ فیس آسان ایپ کے ذریعے ادا کی جا سکتی ہے۔'
      ],
      faqs: [
        {
          qEn: 'How much is Smart NICOP for Overseas Pakistanis?',
          qUr: 'اوورسیز پاکستانیز کے لیے سمارٹ NICOP کی فیس کتنی ہے؟',
          aEn: 'Zone A (US/UK/EU/CA/AU): $39 Normal, $57 Urgent, $75 Executive. Zone B (Gulf/Middle East): $20 Normal, $30 Urgent, $40 Executive.',
          aUr: 'زون A (امریکہ/برطانیہ/یورپ/کینیڈا): 39$ نارمل، 57$ ارجنٹ، 75$ ایگزیکٹو؛ زون B (خلیجی ممالک): 20$، 30$، 40$۔'
        }
      ]
    },
    tollchallan: {
      lawCitation: 'National Highway Authority (NHA) 2026 Motorway Tariff & Punjab Provincial Motor Vehicles Ordinance',
      whatChangedEn: [
        'M-2 (Lahore – Islamabad Full Length): Car Rs. 1,430 (Return Rs. 2,860), Wagon Rs. 2,390, Coaster Rs. 3,350, Bus Rs. 4,770, Truck Rs. 6,210, Articulated Trailer Rs. 7,980.',
        'M-Tag Requirement: Vehicles without M-Tag face higher cash-lane surcharges or restricted entry on M-1 and M-2.',
        'Punjab E-Challan: Verify via PSCA e-Challan portal using vehicle registration number and owner CNIC.'
      ],
      whatChangedUr: [
        'M-2 لاہور تا اسلام آباد یک طرفہ ٹول: کار 1,430 روپے (واپسی سمیت 2,860)، ویگن 2,390، کوسٹر 3,350، بس 4,770 اور ٹرک 6,210 روپے۔',
        'موٹر وے پر ایم ٹیگ (M-Tag) کے بغیر کیش لین پر اضافی چارجز یا داخلے پر پابندی ہو سکتی ہے۔'
      ],
      faqs: [
        {
          qEn: 'Does M-2 toll depend on entry and exit interchanges?',
          qUr: 'کیا M-2 ٹول انٹرچینج کے فاصلے کے حساب سے کم یا زیادہ ہوتا ہے؟',
          aEn: 'Yes — the Rs. 1,430 car rate is for the full 375 km Lahore–Islamabad journey; intermediate exits charge proportionally by distance.',
          aUr: 'جی ہاں — 1,430 روپے کار کا مکمل لاہور تا اسلام آباد ریٹ ہے؛ درمیانی انٹرچینجز پر فاصلے کے مطابق کم ٹول چارج ہوتا ہے۔'
        }
      ]
    },
    inflation: {
      lawCitation: 'Pakistan Bureau of Statistics (PBS) Historical Annual Consumer Price Index (CPI 1990–2026)',
      whatChangedEn: [
        'Covers 36 years of Pakistan PKR purchasing power (1990 to 2026) using PBS CPI series.',
        'Useful for legal damages valuation, long-term rent/lease escalation clauses, and historical property/salary comparisons.'
      ],
      whatChangedUr: [
        'پاکستان ادارہ شماریات (PBS) کے 1990 سے 2026 تک کے 36 سالہ CPI انڈیکس پر مبنی۔',
        'قانونی معاہدوں، کرایہ بڑھانے کی شقوں، اور پرانی پراپرٹی یا تنخواہ کی آج کی حقیقی قدر معلوم کرنے کے لیے انتہائی مفید۔'
      ],
      faqs: [
        {
          qEn: 'How is historical purchasing power calculated?',
          qUr: 'پرانی رقم کی آج کی قیمت کیسے نکالی جاتی ہے؟',
          aEn: 'Formula: Equivalent Value = Original Amount × (CPI of Target Year ÷ CPI of Starting Year).',
          aUr: 'فارمولہ: آج کی رقم = پرانی رقم × (موجودہ سال کا CPI ÷ پرانے سال کا CPI)۔'
        }
      ]
    },
    domicile: {
      lawCitation: 'Pakistan Citizenship Rules 1952 (Rule 23 — Form P & Form P-I), Punjab e-Khidmat Markaz, ICT Administration, KP RTPS & Commissioner Karachi',
      whatChangedEn: [
        'Governing Law (Rule 23, Pakistan Citizenship Rules 1952): Requires at least 1 year of ordinary residence in the district with intent to reside permanently. Applied on Form P with sworn affidavit; issued on Form P-I.',
        'Punjab Procedure (Rs. 200): Prepare originals/copies (CNIC or B-Form + parent CNIC, residence proof, sworn affidavit on e-Stamp paper). Apply in person at district e-Khidmat Markaz; Rs. 200 DC challan is paid online during application.',
        'Islamabad / ICT Procedure (Rs. 200, ~7 days): CNIC must be >= 1 year old + >= 1-year-old ICT residence proof (allotment letter, registry, lease + owner CNIC, or UC certificate) + utility bill + NOC if CNIC has a second address elsewhere. Appear in person at ICT Citizen Facilitation Centre.',
        'Khyber Pakhtunkhwa Procedure (Rs. 220, 5–7 working days): Deposit Rs. 200 at National Bank (NBP) + Rs. 20 application form. Submit attested form, affidavit, 2 photos, matric certificate & parents’ CNICs at DC Office; verified via Patwari and Police Station.',
        'Sindh / Karachi Procedure (Rs. 600, 3 working days): Apply and pay Rs. 600 at Commissioner Karachi Domicile/PRC counter (request an itemised receipt).',
        'Required Documents Checklist: Original CNIC (or B-Form + parents’ CNICs), permanent address/residence proof & utility bill, sworn affidavit on e-Stamp paper (Form P), 2 passport photos, educational certificate (Matric), and District NOC if changing districts / dual CNIC address.'
      ],
      whatChangedUr: [
        'قانونی بنیاد (پاکستان سٹیزن شپ رولز 1952، رول 23): ڈومیسائل کے لیے اس ضلع میں کم از کم 1 سال مستقل رہائش ضروری ہے؛ درخواست فارم P اور حلف نامے پر دی جاتی ہے اور سرٹیفکیٹ فارم P-I پر جاری ہوتا ہے۔',
        'پنجاب کا طریقہ کار (200 روپے): اصل شناختی کارڈ / بے فارم، والد کا شناختی کارڈ، رہائش کا ثبوت اور ای اسٹامپ حلف نامہ لے کر ضلعی ای خدمت مرکز (e-Khidmat Markaz) جائیں؛ 200 روپے سرکاری فیس آن لائن جمع ہوتی ہے۔',
        'اسلام آباد کا طریقہ کار (200 روپے، 7 دن): کم از کم 1 سال پرانا شناختی کارڈ اور 1 سال پرانا رہائشی ثبوت (الائٹمنٹ/رجسٹری/کرایہ نامہ مع مالک شناختی کارڈ + یوٹیلیٹی بل) اور اگر دوسرا پتہ کسی اور ضلع کا ہو تو NOC کے ساتھ ICT سٹیزن فیسلیٹیشن سینٹر میں خود پیش ہوں۔',
        'خیبرپختونخوا (220 روپے، 5 تا 7 ورکنگ دن): نیشنل بینک میں 200 روپے چالان + 20 روپے فارم؛ DC آفس میں 2 تصاویر، میٹرک سند اور والدین کے شناختی کارڈ جمع کروائیں—پٹواری اور تھانے کی تصدیق کے بعد جاری ہوتا ہے۔',
        'سندھ / کراچی (600 روپے، 3 ورکنگ دن): کمشنر کراچی ڈومیسائل/PRC کاؤنٹر پر 600 روپے جمع کروا کر باقاعدہ رسید حاصل کریں۔'
      ],
      faqs: [
        {
          qEn: 'What is the domicile fee in Punjab?',
          qUr: 'پنجاب میں ڈومیسائل کی سرکاری فیس کتنی ہے؟',
          aEn: 'Rs. 200 per certificate, paid online when applying at an e-Khidmat Markaz. Stamp paper for the affidavit (Rs. 300+), attestation, photos, and copies are extra.',
          aUr: 'پنجاب میں سرکاری فیس 200 روپے فی سرٹیفکیٹ ہے جو ای خدمت مرکز میں آن لائن ادا کی جاتی ہے۔ ای اسٹامپ حلف نامہ، تصدیق اور کاپیاں الگ ہیں۔'
        },
        {
          qEn: 'What is the domicile fee in Islamabad and how long does it take?',
          qUr: 'اسلام آباد ڈومیسائل کی فیس اور مدت کیا ہے؟',
          aEn: 'Rs. 200 at the ICT Citizen Facilitation Centre, taking about 7 days. You must appear in person with original documents and >=1-year-old CNIC/residence proof.',
          aUr: 'اسلام آباد میں 200 روپے فیس ہے اور تقریباً 7 دن لگتے ہیں؛ اصل دستاویزات اور کم از کم 1 سال پرانے شناختی کارڈ و رہائشی ثبوت کے ساتھ خود پیش ہونا لازم ہے۔'
        },
        {
          qEn: 'How much is the domicile fee in KP and Karachi (Sindh)?',
          qUr: 'خیبرپختونخوا اور کراچی میں ڈومیسائل فیس کتنی ہے؟',
          aEn: 'KP: Rs. 200 NBP challan + Rs. 20 form (5–7 working days). Karachi (Sindh): Rs. 600 total charges at Commissioner Karachi counter (3 working days).',
          aUr: 'خیبرپختونخوا میں 200 روپے NBP چالان + 20 روپے فارم (5 تا 7 دن)، جبکہ کراچی میں 600 روپے (3 ورکنگ دن) ہیں۔'
        },
        {
          qEn: 'How long must I live in a district to obtain its domicile?',
          qUr: 'کسی ضلع کا ڈومیسائل بنوانے کے لیے وہاں کتنی مدت رہائش ضروری ہے؟',
          aEn: 'At least 1 year under Rule 23 of the Pakistan Citizenship Rules 1952, with permanent intent, supported by 1-year-old CNIC address, registry, or rent agreement.',
          aUr: 'پاکستان سٹیزن شپ رولز 1952 کے رول 23 کے تحت مستقل رہائش کی نیت کے ساتھ کم از کم 1 سال رہائش اور اس کا تحریری ثبوت ضروری ہے۔'
        }
      ]
    }
  }
};
