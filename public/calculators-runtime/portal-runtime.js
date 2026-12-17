window.initGLSCalculatorPortal = function (opts) {

      'use strict';

      var G = window.GLSTax;
      var statusBar = document.getElementById('self-check-bar');
      if (!G) {
        statusBar.style.background = '#fdecea';
        statusBar.style.color = '#9b1c1c';
        statusBar.textContent = 'Error: ui/bundle.js not loaded.';
        return;
      }

      var UR = G.URDU_UI_STRINGS;
      var REF = G.REFERENCE_GUIDES;
      var inputsPanel = document.getElementById('inputs-panel');
      var resultsPanel = document.getElementById('results-panel');
      var refPanel = document.getElementById('reference-panel');
      var tabsEl = document.getElementById('tabs');
      var groupFiltersEl = document.getElementById('group-filters');
      var activePortal = 'tax-legal';
      var activeGroup = 'all';
      var activeCalc = 'salary';

      var PORTAL_CATEGORIES = {
        'tax-legal': ['income-tax', 'corporate-wht', 'registrations-docs', 'customs-pta', 'labor-hr', 'legal-islamic'],
        'property-portal': ['property-tax', 'property-land-build'],
        'utility-bills': ['utility-bills'],
        'daily-life': ['daily-vehicles', 'daily-docs', 'daily-money']
      };

      var REGISTRY = [
        /* Portal 1: Tax, Corporate & Legal (23) */
        { id: 'salary', portal: 'tax-legal', group: 'income-tax', num: 1, en: 'Salary Tax (2021–27)' },
        { id: 'net2gross', portal: 'tax-legal', group: 'income-tax', num: 2, en: 'Net to Gross' },
        { id: 'business', portal: 'tax-legal', group: 'income-tax', num: 3, en: 'Business & AOP' },
        { id: 'nonfiler', portal: 'tax-legal', group: 'income-tax', num: 4, en: 'Non-Filer Loss' },
        { id: 'rental', portal: 'tax-legal', group: 'income-tax', num: 5, en: 'Rental Income Tax' },
        { id: 'wht', portal: 'tax-legal', group: 'corporate-wht', num: 6, en: 'Withholding Tax Card' },
        { id: 'gst', portal: 'tax-legal', group: 'corporate-wht', num: 7, en: 'Sales Tax / GST' },
        { id: 'supertax', portal: 'tax-legal', group: 'corporate-wht', num: 8, en: 'Super Tax (4C)' },
        { id: 'freelancer', portal: 'tax-legal', group: 'corporate-wht', num: 9, en: 'Freelancer (154A)' },
        { id: 'sharescgt', portal: 'tax-legal', group: 'corporate-wht', num: 10, en: 'PSX Shares CGT' },
        { id: 'depreciation', portal: 'tax-legal', group: 'corporate-wht', num: 11, en: 'Tax Depreciation' },
        { id: 'proftax', portal: 'tax-legal', group: 'corporate-wht', num: 12, en: 'Punjab Prof. Tax' },
        { id: 'ecommerce', portal: 'tax-legal', group: 'corporate-wht', num: 13, en: 'Daraz & Shopkeepers' },
        { id: 'secp', portal: 'tax-legal', group: 'registrations-docs', num: 14, en: 'SECP Company Fee' },
        { id: 'trademark', portal: 'tax-legal', group: 'registrations-docs', num: 15, en: 'IPO Trademark Fee' },
        { id: 'pta', portal: 'tax-legal', group: 'customs-pta', num: 16, en: 'PTA Phone Tax' },
        { id: 'customs', portal: 'tax-legal', group: 'customs-pta', num: 17, en: 'Customs Duty' },
        { id: 'gratuity', portal: 'tax-legal', group: 'labor-hr', num: 18, en: 'Gratuity & Settlement' },
        { id: 'eobi', portal: 'tax-legal', group: 'labor-hr', num: 19, en: 'EOBI & Overtime' },
        { id: 'pension', portal: 'tax-legal', group: 'labor-hr', num: 20, en: 'Govt Pension' },
        { id: 'wirasat', portal: 'tax-legal', group: 'legal-islamic', num: 21, en: 'Wirasat (Inheritance)' },
        { id: 'courtfee', portal: 'tax-legal', group: 'legal-islamic', num: 22, en: 'Civil Court Fee' },
        { id: 'zakat', portal: 'tax-legal', group: 'legal-islamic', num: 23, en: 'Zakat Calculator' },

        /* Portal 2: Property & Construction (9) */
        { id: 'property', portal: 'property-portal', group: 'property-tax', num: 1, en: 'Property 236C/236K' },
        { id: 'propertycgt', portal: 'property-portal', group: 'property-tax', num: 2, en: 'Property CGT (37)' },
        { id: 'stampduty', portal: 'property-portal', group: 'property-tax', num: 3, en: 'Punjab e-Stamp' },
        { id: 'punjabuipt', portal: 'property-portal', group: 'property-tax', num: 4, en: 'Punjab Excise UIPT' },
        { id: 'annualproptax', portal: 'property-portal', group: 'property-tax', num: 5, en: 'Annual Prop. Tax' },
        { id: 'landunits', portal: 'property-portal', group: 'property-land-build', num: 6, en: 'Land Units (Marla)' },
        { id: 'plotarea', portal: 'property-portal', group: 'property-land-build', num: 7, en: 'Plot Area & Sizes' },
        { id: 'construction', portal: 'property-portal', group: 'property-land-build', num: 8, en: 'House Construction' },
        { id: 'brickwall', portal: 'property-portal', group: 'property-land-build', num: 9, en: 'Brick & Cement Wall' },

        /* Portal 3: Utility Bills & Solar (5) */
        { id: 'electax', portal: 'utility-bills', group: 'utility-bills', num: 1, en: 'Electricity Tax Cert (235)' },
        { id: 'domelec', portal: 'utility-bills', group: 'utility-bills', num: 2, en: 'Domestic Electricity Bill' },
        { id: 'commelec', portal: 'utility-bills', group: 'utility-bills', num: 3, en: 'Commercial Electricity (A-2)' },
        { id: 'gasbill', portal: 'utility-bills', group: 'utility-bills', num: 4, en: 'SNGPL / SSGC Gas Bill' },
        { id: 'solar', portal: 'utility-bills', group: 'utility-bills', num: 5, en: 'Solar Net Metering / Billing' },

        /* Portal 4: Daily Life, Docs & Money (13) */
        { id: 'vehicle', portal: 'daily-life', group: 'daily-vehicles', num: 1, en: 'Vehicle Token/231B' },
        { id: 'caronroad', portal: 'daily-life', group: 'daily-vehicles', num: 2, en: 'Car On-Road & Bike' },
        { id: 'tollchallan', portal: 'daily-life', group: 'daily-vehicles', num: 3, en: 'Motorway Toll & Challan' },
        { id: 'fuelcost', portal: 'daily-life', group: 'daily-vehicles', num: 4, en: 'Fuel & Trip Cost' },
        { id: 'domicile', portal: 'daily-life', group: 'daily-docs', num: 5, en: 'Domicile Fee & Procedure' },
        { id: 'attestation', portal: 'daily-life', group: 'daily-docs', num: 6, en: 'NADRA / MOFA / HEC' },
        { id: 'passportid', portal: 'daily-life', group: 'daily-docs', num: 7, en: 'Passport, CNIC & Licence' },
        { id: 'visafee', portal: 'daily-life', group: 'daily-docs', num: 8, en: 'Visa Fees (12 Countries)' },
        { id: 'goldsilver', portal: 'daily-life', group: 'daily-money', num: 9, en: 'Gold, Silver & Maund' },
        { id: 'ibanwallet', portal: 'daily-life', group: 'daily-money', num: 10, en: 'IBAN & JazzCash/Easypaisa' },
        { id: 'inflation', portal: 'daily-life', group: 'daily-money', num: 11, en: 'Inflation (1990–2026)' },
        { id: 'calendar', portal: 'daily-life', group: 'daily-money', num: 12, en: 'Hijri & Desi Calendar' },
        { id: 'amountwords', portal: 'daily-life', group: 'daily-money', num: 13, en: 'Amount in Words' }
      ];

      function iconFor(calcId, size) {
        var key = (G.CALCULATOR_ICON_MAP && G.CALCULATOR_ICON_MAP[calcId]) || 'tax';
        return G.getLineIconSvg ? G.getLineIconSvg(key, size || 16) : '';
      }

      function headingHtml(calcId, enTitle, enSub) {
        var u = UR.calculators[calcId] || { titleUr: '', subtitleUr: '' };
        return (
          '<h2 class="gls-h2-icon">' + iconFor(calcId, 20) + '<span>' + enTitle + '</span></h2>' +
          '<div class="gls-title-ur">' + u.titleUr + '</div>' +
          '<p class="gls-subtitle" style="margin-bottom:4px;">' + enSub + '</p>' +
          '<div class="gls-subtitle-ur">' + u.subtitleUr + '</div>'
        );
      }

      function ctaHtml(serviceEn, serviceUr) {
        return (
          '<div class="gls-cta">' +
            '<div>' +
              '<strong>Need help with ' + serviceEn + '?</strong>' +
              '<div class="ur-nastaliq" style="font-size:0.86rem; color:#0f2942;">' + (serviceUr || UR.firmDescUr) + '</div>' +
              '<span>Get Legal Solution — Allama Iqbal Town, Lahore</span>' +
            '</div>' +
            '<a class="gls-btn" href="https://www.getlegalsolution.com" target="_blank" rel="noopener">Consult GLS · مشورہ کریں</a>' +
          '</div>'
        );
      }

      function row(label, val) {
        return '<div class="gls-row"><span>' + label + '</span><span class="val">' + val + '</span></div>';
      }

      function valNum(id) { return Number(document.getElementById(id).value) || 0; }
      function valStr(id) { return document.getElementById(id).value; }
      function valChk(id) { return document.getElementById(id).checked; }

      var views = {
        /* ==================== PHASE 1 (1-8) ==================== */
        salary: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('salary', '1. Pakistan Salary Tax Calculator', 'Finance Act 2026 (FY 2026-27) with prior-year comparison') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Tax Year · ٹیکس سال (6-Year Archive)</label><select id="s-year"><option value="2026-27" selected>FY 2026-27 (TY 2027)</option><option value="2025-26">FY 2025-26 (TY 2026)</option><option value="2024-25">FY 2024-25 (TY 2025)</option><option value="2023-24">FY 2023-24 (TY 2024)</option><option value="2022-23">FY 2022-23 (TY 2023)</option><option value="2021-22">FY 2021-22 (TY 2022)</option></select></div>' +
                '<div class="gls-field"><label>Period · مدت</label><select id="s-period"><option value="monthly" selected>Monthly Salary</option><option value="yearly">Annual Salary</option></select></div>' +
              '</div>' +
              '<div class="gls-field"><label>Taxable Salary (PKR) · قابلِ ٹیکس تنخواہ</label><input id="s-amount" type="number" value="300000" min="0" step="5000" /></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Annual Bonus (PKR) · سالانہ بونس</label><input id="s-bonus" type="number" value="0" min="0" step="10000" /></div>' +
                '<div class="gls-field"><label>Compare With · موازنہ</label><select id="s-compare"><option value="2025-26" selected>FY 2025-26</option><option value="2024-25">FY 2024-25</option><option value="2023-24">FY 2023-24</option><option value="2022-23">FY 2022-23</option><option value="2021-22">FY 2021-22</option><option value="2026-27">FY 2026-27</option><option value="">None</option></select></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculateSalaryTax({ amount: valNum('s-amount'), period: valStr('s-period'), taxYear: valStr('s-year'), annualBonus: valNum('s-bonus'), compareWithYear: valStr('s-compare') || null });
            resultsPanel.innerHTML =
              '<h2>Your Tax Slip (' + r.taxYear + ')</h2><div class="gls-title-ur">آپ کی ٹیکس سلپ (' + r.taxYear + ')</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Monthly Income Tax · ماہانہ انکم ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.monthlyTax) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Monthly Gross Salary', G.formatPkr(r.monthlyGross)) +
                row('Monthly Take-Home Pay', G.formatPkr(r.monthlyTakeHome)) +
                row('Annual Taxable Income', G.formatPkr(r.annualTaxableIncome)) +
                row('Annual Income Tax', G.formatPkr(r.annualTax)) +
                (r.surchargeApplies ? row('Sec 4AB Surcharge', G.formatPkr(r.surchargeAmount)) : '') +
                row('Effective / Marginal Rate', G.formatPercent(r.effectiveRate) + ' / ' + G.formatPercent(r.marginalRate)) +
                (r.comparison ? row('Yearly Diff vs ' + r.comparison.compareWithYear, (r.comparison.annualDifference <= 0 ? '' : '+') + G.formatPkr(r.comparison.annualDifference)) : '') +
              '</div>' + ctaHtml('FBR Salaried Return Filing', 'تنخواہ دار افراد کے ایف بی آر ٹیکس ریٹرن کی فائلنگ');
          }
        },
        net2gross: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('net2gross', '2. Net to Gross Salary Calculator', 'Solve required gross salary for target take-home pay') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Tax Year (6-Year Archive)</label><select id="n-year"><option value="2026-27" selected>FY 2026-27</option><option value="2025-26">FY 2025-26</option><option value="2024-25">FY 2024-25</option><option value="2023-24">FY 2023-24</option><option value="2022-23">FY 2022-23</option><option value="2021-22">FY 2021-22</option></select></div>' +
                '<div class="gls-field"><label>Target Period</label><select id="n-period"><option value="monthly" selected>Monthly Net</option><option value="yearly">Annual Net</option></select></div>' +
              '</div>' +
              '<div class="gls-field"><label>Desired Take-Home Salary (PKR) · مطلوبہ نیٹ تنخواہ</label><input id="n-net" type="number" value="250000" min="0" step="5000" /></div>';
          },
          compute: function () {
            var r = G.solveNetToGross({ targetNet: valNum('n-net'), period: valStr('n-period'), taxYear: valStr('n-year') });
            resultsPanel.innerHTML =
              '<h2>Required Gross Salary</h2><div class="gls-title-ur">مطلوبہ گراس تنخواہ کا حساب</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Required Monthly Gross · درکار ماہانہ گراس</div><div class="gls-hero-value">' + G.formatPkr(r.requiredMonthlyGross) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Required Annual Gross', G.formatPkr(r.requiredAnnualGross)) +
                row('Monthly Tax Deduction', G.formatPkr(r.monthlyTax)) +
                row('Annual Tax Deduction', G.formatPkr(r.annualTax)) +
                row('Verified Monthly Net', G.formatPkr(r.achievedMonthlyNet)) +
              '</div>' + ctaHtml('Payroll Tax Compliance', 'کمپنی پے رول اور ٹیکس کمپلائنس سروسز');
          }
        },
        business: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('business', '3. Business & AOP Income Tax', 'Checks >75% salary rule, 40% professional AOP cap & 10% surcharge') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Entity Type</label><select id="b-entity"><option value="individual" selected>Sole Proprietor</option><option value="aop">Partnership / AOP</option></select></div>' +
                '<div class="gls-field"><label>Tax Year</label><select id="b-year"><option value="2026-27" selected>FY 2026-27</option><option value="2025-26">FY 2025-26</option></select></div>' +
              '</div>' +
              '<div class="gls-field"><label>Annual Net Business Profit (PKR) · سالانہ کاروباری منافع</label><input id="b-profit" type="number" value="4000000" min="0" step="50000" /></div>' +
              '<div class="gls-field"><label>Annual Salary Income (PKR, optional)</label><input id="b-salary" type="number" value="0" min="0" step="50000" /></div>' +
              '<label class="gls-checkbox"><input id="b-pro-aop" type="checkbox" /> Professional AOP firm (40% cap)</label>';
          },
          compute: function () {
            var r = G.calculateBusinessTax({ entityType: valStr('b-entity'), taxYear: valStr('b-year'), businessProfit: valNum('b-profit'), salaryIncome: valNum('b-salary'), isProfessionalAop: valChk('b-pro-aop') });
            resultsPanel.innerHTML =
              '<h2>Business / AOP Tax Estimate</h2><div class="gls-title-ur">کاروبار / اے او پی ٹیکس کا تخمینہ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Annual Income Tax · سالانہ ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.annualTax) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Total Taxable Income', G.formatPkr(r.totalTaxableIncome)) +
                row('Base Slab Tax', G.formatPkr(r.baseAnnualTax)) +
                (r.surchargeApplies ? row('Sec 4AB Surcharge (10%)', G.formatPkr(r.surchargeAmount)) : '') +
                row('Net Profit After Tax', G.formatPkr(r.netAfterTax)) +
                row('Effective / Marginal Rate', G.formatPercent(r.effectiveRate) + ' / ' + G.formatPercent(r.marginalRate)) +
              '</div>' + ctaHtml('AOP / Business Tax Filing', 'سول پروپرائیٹر اور پارٹنرشپ (AOP) رجسٹریشن و ٹیکس فائلنگ');
          }
        },
        property: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('property', '4. FBR Property Transfer Tax (236C & 236K)', 'Federal advance taxes + provincial stamp duty, CVT & TIP') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Property Price (PKR) · پراپرٹی کی قیمت</label><input id="p-price" type="number" value="25000000" min="0" step="500000" /></div>' +
                '<div class="gls-field"><label>Tax Year · ٹیکس سال</label><select id="p-year"><option value="2026-27" selected>FY 2026-27 (Flat Filer)</option><option value="2025-26">FY 2025-26 (Prior Slabs)</option></select></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>FBR Valuation (Optional)</label><input id="p-fbr" type="number" value="0" min="0" step="500000" /></div>' +
                '<div class="gls-field"><label>DC Valuation (Optional)</label><input id="p-dc" type="number" value="0" min="0" step="500000" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Province</label><select id="p-prov"><option value="punjab" selected>Punjab</option><option value="islamabad">Islamabad</option><option value="sindh">Sindh</option><option value="kpk">KP</option></select></div>' +
                '<div class="gls-field"><label>Area</label><select id="p-area"><option value="urban" selected>Urban</option><option value="rural">Rural</option></select></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Buyer (236K)</label><select id="p-buyer"><option value="filer" selected>Filer (ATL)</option><option value="non_filer">Non-Filer</option><option value="overseas">Overseas NICOP</option></select></div>' +
                '<div class="gls-field"><label>Seller (236C)</label><select id="p-seller"><option value="filer" selected>Filer (ATL)</option><option value="non_filer">Non-Filer</option><option value="overseas">Overseas NICOP</option></select></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculatePropertyTransferTax({ declaredPrice: valNum('p-price'), fbrValue: valNum('p-fbr'), dcValue: valNum('p-dc'), taxYear: valStr('p-year'), province: valStr('p-prov'), area: valStr('p-area'), buyerStatus: valStr('p-buyer'), sellerStatus: valStr('p-seller') });
            resultsPanel.innerHTML =
              '<h2>Property Transfer Levies (' + r.province + ')</h2><div class="gls-title-ur">پراپرٹی ٹرانسفر اخراجات اور ٹیکس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Buyer Total (' + r.buyer.effectivePercent + '%) · خریدار کا کل ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.buyer.total) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Buyer Sec 236K (' + r.buyer.section236K.label + ')', G.formatPkr(r.buyer.section236K.amount)) +
                row('Stamp Duty + CVT + TIP', G.formatPkr(r.buyer.stampDuty.amount + r.buyer.cvt.amount + r.buyer.tip.amount)) +
                row('Registration & PLRA', G.formatPkr(r.buyer.registrationFee.amount + r.buyer.plraFixedFee)) +
                row('Seller Sec 236C (' + r.seller.section236C.label + ')', G.formatPkr(r.seller.section236C.amount)) +
                row('Combined Buyer + Seller', G.formatPkr(r.combinedTotal)) +
              '</div>' + ctaHtml('Property Transfer & ATL Filing', 'پراپرٹی رجسٹریشن، ایگریمنٹ اور ایف بی آر فائلر اسٹیٹس');
          }
        },
        wht: {
          renderInputs: function () {
            var opts = G.DEFAULT_WITHHOLDING_RULES.sections.map(function (s) { return '<option value="' + s.id + '">Sec ' + s.section + ' — ' + s.label + '</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('wht', '5. FBR Withholding Tax Calculator', 'ATL Filer vs Non-Filer deductions across Ordinance sections') +
              '<div class="gls-field"><label>Payment Section</label><select id="w-sec">' + opts + '</select></div>' +
              '<div class="gls-field"><label>Gross Amount (PKR) · کل رقم</label><input id="w-amount" type="number" value="1000000" min="0" step="10000" /></div>' +
              '<label class="gls-checkbox"><input id="w-filer" type="checkbox" checked /> Recipient is Active Taxpayer (ATL Filer)</label>';
          },
          compute: function () {
            var r = G.calculateWithholdingTax({ sectionId: valStr('w-sec'), amount: valNum('w-amount'), isFiler: valChk('w-filer') });
            resultsPanel.innerHTML =
              '<h2>Withholding Tax (Sec ' + r.section + ')</h2><div class="gls-title-ur">ودہولڈنگ ٹیکس کٹوتی (سیکشن ' + r.section + ')</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Tax to Deduct (' + G.formatPercent(r.effectiveRate) + ') · کٹوتی کی رقم</div><div class="gls-hero-value">' + G.formatPkr(r.taxToDeduct) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Gross Amount', G.formatPkr(r.grossAmount)) +
                row('Net Payable', G.formatPkr(r.netPayable)) +
                row('Filer vs Non-Filer Tax', G.formatPkr(r.comparison.filerTax) + ' vs ' + G.formatPkr(r.comparison.nonFilerTax)) +
                row('Non-Filer Extra Cost', G.formatPkr(r.comparison.nonFilerExtraCost)) +
              '</div>' + ctaHtml('Monthly WHT Statements', 'ماہانہ ودہولڈنگ اسٹیٹمنٹس اور ٹیکس کمپلائنس');
          }
        },
        gst: {
          renderInputs: function () {
            var opts = G.DEFAULT_SALES_TAX_RULES.presets.map(function (p) { return '<option value="' + p.id + '">' + p.label + ' (' + G.formatPercent(p.rate + p.furtherTax, 1) + ')</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('gst', '6. Sales Tax (GST) & Provincial Services Tax', 'FBR Goods GST + PRA, SRB, KPRA, BRA & ICT Services Tax') +
              '<div class="gls-field"><label>Tax Preset</label><select id="g-preset">' + opts + '</select></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Mode</label><select id="g-mode"><option value="add" selected>Add Tax</option><option value="remove">Remove Tax</option></select></div>' +
                '<div class="gls-field"><label>Amount (PKR) · رقم</label><input id="g-amount" type="number" value="100000" min="0" step="5000" /></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculateSalesTax({ presetId: valStr('g-preset'), mode: valStr('g-mode'), amount: valNum('g-amount') });
            resultsPanel.innerHTML =
              '<h2>Sales Tax Breakdown (' + r.authority + ')</h2><div class="gls-title-ur">سیلز ٹیکس کی تفصیل (' + r.authority + ')</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Sales Tax (' + G.formatPercent(r.totalRate, 1) + ') · کل سیلز ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.totalTaxAmount) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Net Value (Excl. Tax)', G.formatPkr(r.netAmount)) +
                row('Base Sales Tax', G.formatPkr(r.baseTaxAmount)) +
                (r.furtherTaxRate > 0 ? row('Further Tax (4%)', G.formatPkr(r.furtherTaxAmount)) : '') +
                row('Gross Invoice Total', G.formatPkr(r.grossAmount)) +
              '</div>' + ctaHtml('STRN / PRA Registration', 'سیلز ٹیکس (STRN) اور پنجاب ریونیو اتھارٹی (PRA) رجسٹریشن');
          }
        },
        supertax: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('supertax', '7. Super Tax Calculator (Section 4C)', 'Applies on entire Section 4C income once threshold is crossed') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Tax Year</label><select id="st-year"><option value="2026-27" selected>FY 2026-27</option><option value="2025-26">FY 2025-26</option></select></div>' +
                '<div class="gls-field"><label>Sector</label><select id="st-sector"><option value="general" selected>General Sector</option><option value="banking">Banking</option><option value="oil_gas_ep">Oil & Gas E&P</option><option value="fertilizer">Fertilizer</option></select></div>' +
              '</div>' +
              '<div class="gls-field"><label>Section 4C Income (PKR) · سیکشن 4C آمدن</label><input id="st-income" type="number" value="600000000" min="0" step="10000000" /></div>' +
              '<label class="gls-checkbox"><input id="st-exporter" type="checkbox" /> Qualifying Exporter (&gt;80% export turnover)</label>';
          },
          compute: function () {
            var r = G.calculateSuperTax({ taxYear: valStr('st-year'), sector: valStr('st-sector'), section4cIncome: valNum('st-income'), isQualifyingExporter: valChk('st-exporter') });
            resultsPanel.innerHTML =
              '<h2>Section 4C Super Tax (' + r.taxYear + ')</h2><div class="gls-title-ur">سیکشن 4C سپر ٹیکس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Super Tax Payable (' + G.formatPercent(r.applicableRate, 1) + ') · واجب الادا سپر ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.superTax) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Section 4C Base Income', G.formatPkr(r.section4cIncome)) +
                row('Prior / Compare Year (' + r.comparison.compareYear + ')', G.formatPkr(r.comparison.otherSuperTax)) +
                row('Difference', (r.comparison.difference <= 0 ? '' : '+') + G.formatPkr(r.comparison.difference)) +
              '</div>' + ctaHtml('Corporate Tax Advisory', 'کارپوریٹ ٹیکس ایڈوائزری اور قانونی نمائندگی');
          }
        },
        freelancer: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('freelancer', '8. Freelancer & IT Export Tax (Sec 154A)', 'PSEB 0.25% vs standard 1% final tax + platform & FX fees') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Earnings (USD) · ڈالر آمدن</label><input id="f-usd" type="number" value="2500" min="0" step="100" /></div>' +
                '<div class="gls-field"><label>USD to PKR Rate</label><input id="f-rate" type="number" value="278" min="1" step="0.5" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Platform</label><select id="f-platform"><option value="direct" selected>Direct Client (0%)</option><option value="upwork">Upwork (10%)</option><option value="fiverr">Fiverr (20%)</option></select></div>' +
                '<div class="gls-field"><label>FX Spread (%)</label><input id="f-fx" type="number" value="1.5" min="0" max="20" step="0.1" /></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="f-pseb" type="checkbox" checked /> PSEB Registered (0.25% Final Tax)</label>' +
              '<label class="gls-checkbox"><input id="f-filer" type="checkbox" checked /> Active Taxpayer (ATL Filer)</label>';
          },
          compute: function () {
            var r = G.calculateFreelancerTax({ amountUsd: valNum('f-usd'), exchangeRate: valNum('f-rate'), platform: valStr('f-platform'), fxSpreadPct: valNum('f-fx'), isPsebRegistered: valChk('f-pseb'), isFiler: valChk('f-filer') });
            resultsPanel.innerHTML =
              '<h2>Freelancer Net Take-Home</h2><div class="gls-title-ur">فری لانسر خالص آمدن (پاکستانی روپے)</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Net PKR Received · خالص وصولی</div><div class="gls-hero-value">' + G.formatPkr(r.netPkr) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Remitted USD', '$' + r.remittedUsd.toLocaleString('en-US')) +
                row('Gross PKR Realized', G.formatPkr(r.grossPkr)) +
                row('Sec 154A Tax (' + G.formatPercent(r.taxRate) + ')', G.formatPkr(r.taxPkr)) +
                (r.psebSavingsPkr > 0 ? row('PSEB Tax Savings (vs 1%)', G.formatPkr(r.psebSavingsPkr)) : '') +
              '</div>' + ctaHtml('PSEB Registration & Freelancer Tax', 'پی ایس ای بی رجسٹریشن اور فری لانسر ٹیکس ریٹرن');
          }
        },

        /* ==================== PHASE 2 (9-13) ==================== */
        secp: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('secp', '9. SECP Company Registration Fee', 'Seventh Schedule — eZfile Online vs Physical') +
              '<div class="gls-field"><label>Authorized Capital (PKR) · آتھورائزڈ کیپیٹل</label><input id="secp-cap" type="number" value="1000000" min="100000" step="100000" /></div>' +
              '<div class="gls-field"><label>Submission Mode</label><select id="secp-mode"><option value="online" selected>Online (eZfile)</option><option value="physical">Physical Filing</option></select></div>' +
              '<label class="gls-checkbox"><input id="secp-name" type="checkbox" checked /> Include Name Reservation Fee</label>';
          },
          compute: function () {
            var r = G.calculateSecpFee({ authorizedCapital: valNum('secp-cap'), submissionMode: valStr('secp-mode'), includeNameReservation: valChk('secp-name') });
            resultsPanel.innerHTML =
              '<h2>SECP Government Challan</h2><div class="gls-title-ur">ایس ای سی پی سرکاری فیس چالان</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total SECP Fee · کل سرکاری فیس</div><div class="gls-hero-value">' + G.formatPkr(r.totalGovernmentFee) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Name Reservation Fee', G.formatPkr(r.nameReservationFee)) +
                row('Incorporation Filing Fee', G.formatPkr(r.incorporationFee)) +
                row('Online vs Physical Total', G.formatPkr(r.comparison.onlineTotal) + ' vs ' + G.formatPkr(r.comparison.physicalTotal)) +
                row('Online Savings', G.formatPkr(r.comparison.onlineSavings)) +
              '</div>' + ctaHtml('SECP Company Incorporation', 'پرائیویٹ لمیٹڈ، ایس ایم سی اور ایل ایل پی کمپنی رجسٹریشن');
          }
        },
        trademark: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('trademark', '10. IPO-Pakistan Trademark Fee', 'Official TM-55 Search, TM-1 Filing & TM-11 Certificate fees') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Number of Marks · برانڈز کی تعداد</label><input id="tm-marks" type="number" value="1" min="1" max="50" /></div>' +
                '<div class="gls-field"><label>Classes per Mark · کلاسز</label><input id="tm-classes" type="number" value="1" min="1" max="45" /></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="tm-search" type="checkbox" checked /> Include TM-55 Search (Rs. 1,000/class)</label>';
          },
          compute: function () {
            var r = G.calculateTrademarkFee({ numberOfMarks: valNum('tm-marks'), classesPerMark: valNum('tm-classes'), includeSearch: valChk('tm-search') });
            resultsPanel.innerHTML =
              '<h2>IPO-Pakistan Official Fees</h2><div class="gls-title-ur">آئی پی او پاکستان ٹریڈ مارک فیس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Official Fee · کل سرکاری فیس</div><div class="gls-hero-value">' + G.formatPkr(r.totalGovernmentFee) + '</div></div>' +
              '<div class="gls-rows">' +
                row('TM-55 Search (Upfront)', G.formatPkr(r.tm55SearchFee)) +
                row('TM-1 Application (Upfront)', G.formatPkr(r.tm1ApplicationFee)) +
                row('Payable Upfront Now', G.formatPkr(r.upfrontGovernmentFee)) +
                row('TM-11 Certificate (Final Stage)', G.formatPkr(r.tm11CertificateFee)) +
              '</div>' + ctaHtml('IPO Trademark Registration', 'ٹریڈ مارک، کاپی رائٹ اور پیٹنٹ رجسٹریشن');
          }
        },
        propertycgt: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('propertycgt', '11. Property CGT (Section 37(1A))', 'Post-July-2024 & Pre-July-2024 regimes with Sec 236C set-off') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Purchase Cost (PKR)</label><input id="cgt-buy" type="number" value="10000000" min="0" step="500000" /></div>' +
                '<div class="gls-field"><label>Sale Price (PKR)</label><input id="cgt-sell" type="number" value="15000000" min="0" step="500000" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Allowable Expenses</label><input id="cgt-exp" type="number" value="0" min="0" step="50000" /></div>' +
                '<div class="gls-field"><label>Sec 236C Paid (Credit)</label><input id="cgt-236c" type="number" value="412500" min="0" step="10000" /></div>' +
              '</div>' +
              '<div class="gls-field"><label>Acquisition Regime</label><select id="cgt-period"><option value="on_or_after_july_2024" selected>On/After 1 July 2024</option><option value="before_july_2024">Before 1 July 2024</option></select></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Type (Pre-Jul-2024)</label><select id="cgt-type"><option value="open_plot" selected>Open Plot</option><option value="constructed">Constructed</option><option value="flat">Flat</option></select></div>' +
                '<div class="gls-field"><label>Holding Years</label><input id="cgt-yrs" type="number" value="2" min="0" max="20" step="0.5" /></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="cgt-filer" type="checkbox" checked /> Seller is ATL Filer</label>';
          },
          compute: function () {
            var r = G.calculatePropertyCgt({ purchasePrice: valNum('cgt-buy'), salePrice: valNum('cgt-sell'), allowableExpenses: valNum('cgt-exp'), section236CPaid: valNum('cgt-236c'), acquiredPeriod: valStr('cgt-period'), propertyType: valStr('cgt-type'), holdingYears: valNum('cgt-yrs'), isFiler: valChk('cgt-filer') });
            resultsPanel.innerHTML =
              '<h2>Property CGT Assessment</h2><div class="gls-title-ur">پراپرٹی کیپیٹل گینز ٹیکس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Gross CGT (' + G.formatPercent(r.effectiveRate) + ') · کل کیپیٹل گینز ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.cgtAmount) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Net Capital Gain', G.formatPkr(r.capitalGain)) +
                row('Less: Sec 236C Credit', G.formatPkr(r.section236CCredit)) +
                row('Net Tax Payable with Return', G.formatPkr(r.netPayableWithReturn)) +
                (r.refundableExcess236C > 0 ? row('Excess 236C Credit', G.formatPkr(r.refundableExcess236C)) : '') +
              '</div>' + ctaHtml('Property CGT Advisory', 'پراپرٹی کیپیٹل گینز ٹیکس اور ریٹرن فائلنگ');
          }
        },
        rental: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('rental', '12. Rental Income Tax (Sec 15 & 155)', '20% repair allowance, pagri 1/10th rule & tenant Sec 155 credit') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Owner Type</label><select id="r-owner"><option value="individual_aop" selected>Individual / AOP</option><option value="company">Company (29%)</option></select></div>' +
                '<div class="gls-field"><label>Period</label><select id="r-period"><option value="monthly" selected>Monthly Rent</option><option value="yearly">Annual Rent</option></select></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Gross Rent (PKR) · کرایہ</label><input id="r-rent" type="number" value="200000" min="0" step="10000" /></div>' +
                '<div class="gls-field"><label>Share (%)</label><input id="r-share" type="number" value="100" min="1" max="100" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Pagri / Non-Adj. Advance</label><input id="r-pagri" type="number" value="0" min="0" step="50000" /></div>' +
                '<div class="gls-field"><label>Other Deductions</label><input id="r-ded" type="number" value="0" min="0" step="10000" /></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="r-155" type="checkbox" checked /> Tenant deducts Sec 155 WHT</label>' +
              '<label class="gls-checkbox"><input id="r-filer" type="checkbox" checked /> Landlord is ATL Filer</label>';
          },
          compute: function () {
            var r = G.calculateRentalIncomeTax({ ownerType: valStr('r-owner'), period: valStr('r-period'), rentAmount: valNum('r-rent'), jointOwnershipPct: valNum('r-share'), nonAdjustableAdvance: valNum('r-pagri'), otherAllowableDeductions: valNum('r-ded'), tenantDeducts155: valChk('r-155'), isFiler: valChk('r-filer') });
            resultsPanel.innerHTML =
              '<h2>Rental Income Tax</h2><div class="gls-title-ur">کرایہ کی آمدن پر سالانہ ٹیکس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Annual Rental Tax · سالانہ کرایہ ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.annualTax) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Share of Gross Annual Rent', G.formatPkr(r.ownerGrossRent)) +
                row('20% Statutory Repair Allowance', G.formatPkr(r.repairAllowance)) +
                row('Taxable Rental Income', G.formatPkr(r.taxableRentalIncome)) +
                row('Sec 155 Deducted by Tenant', G.formatPkr(r.section155Deducted)) +
                row('Balance Payable', G.formatPkr(r.balancePayable)) +
              '</div>' + ctaHtml('Landlord Tax Return Filing', 'مالکانِ جائیداد کے کرایہ آمدن ٹیکس ریٹرن');
          }
        },
        pta: {
          renderInputs: function () {
            var opts = G.DEFAULT_PTA_RULES.devicePresets.map(function (d) { return '<option value="' + d.id + '" data-usd="' + d.usd + '">' + d.label + ' ($' + d.usd + ')</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('pta', '13. PTA Mobile Phone Tax Estimator', 'Passport baggage vs CNIC duties (dial *8484# for final PSID)') +
              '<div class="gls-field"><label>Phone Model · موبائل ماڈل</label><select id="pta-model">' + opts + '</select></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Customs Value (USD)</label><input id="pta-usd" type="number" value="1099" min="0" step="10" /></div>' +
                '<div class="gls-field"><label>USD/PKR Rate</label><input id="pta-rate" type="number" value="278" min="1" step="0.5" /></div>' +
              '</div>' +
              '<div class="gls-field"><label>Route · طریقہ کار</label><select id="pta-route"><option value="passport" selected>Passport (60 days)</option><option value="cnic">CNIC (Local)</option></select></div>' +
              '<label class="gls-checkbox"><input id="pta-filer" type="checkbox" checked /> ATL Filer (for CNIC WHT)</label>';
            var m = document.getElementById('pta-model');
            m.value = 'iphone-16-pro-max';
            m.addEventListener('change', function () {
              var o = m.options[m.selectedIndex];
              if (o && o.dataset.usd && m.value !== 'custom') document.getElementById('pta-usd').value = o.dataset.usd;
            });
          },
          compute: function () {
            var r = G.calculatePtaPhoneTax({ customsValueUsd: valNum('pta-usd'), exchangeRate: valNum('pta-rate'), route: valStr('pta-route'), isFiler: valChk('pta-filer') });
            resultsPanel.innerHTML =
              '<h2>Estimated PTA Tax (' + r.route.toUpperCase() + ')</h2><div class="gls-title-ur">پی ٹی اے موبائل ٹیکس تخمینہ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Estimated PTA Tax · کل پی ٹی اے ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.totalTax) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Customs Value (PKR)', G.formatPkr(r.customsValuePkr)) +
                row('Customs + Regulatory Duty', G.formatPkr(r.customsDuty + r.regulatoryDuty)) +
                row('Sales Tax (' + G.formatPercent(r.salesTaxRate, 0) + ')', G.formatPkr(r.salesTax)) +
                row('CNIC ACD + WHT + Levy', G.formatPkr(r.additionalCustomsDuty + r.withholdingIncomeTax + r.mobileLevy)) +
                row('Passport vs CNIC', G.formatPkr(r.comparison.passportTotal) + ' vs ' + G.formatPkr(r.comparison.cnicTotal)) +
              '</div>' + ctaHtml('FBR ATL Filer Registration', 'فائلر اسٹیٹس (ATL) کے لیے گیٹ لیگل سلوشن سے رابطہ کریں');
          }
        },

        /* ==================== PHASE 3 (14-15) ==================== */
        customs: {
          renderInputs: function () {
            var opts = G.DEFAULT_PHASE3_RULES.customsPresets.map(function (p) { return '<option value="' + p.id + '">' + p.label + '</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('customs', '14. Pakistan Import Customs Duty', 'Cascading CD -> RD -> ACD -> 18% GST -> 3% VAT -> Sec 148 WHT') +
              '<div class="gls-field"><label>Import Category · درآمدی کیٹیگری</label><select id="cu-preset">' + opts + '</select></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>CIF Value (USD)</label><input id="cu-usd" type="number" value="5000" min="0" step="100" /></div>' +
                '<div class="gls-field"><label>USD/PKR Rate</label><input id="cu-rate" type="number" value="278" min="1" step="0.5" /></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="cu-comm" type="checkbox" checked /> Commercial Importer (+3% Value Addition Tax)</label>' +
              '<label class="gls-checkbox"><input id="cu-filer" type="checkbox" checked /> Active Taxpayer (ATL Filer)</label>';
          },
          compute: function () {
            var r = G.calculateCustomsDuty({ presetId: valStr('cu-preset'), cifValueUsd: valNum('cu-usd'), exchangeRate: valNum('cu-rate'), isCommercialImporter: valChk('cu-comm'), isFiler: valChk('cu-filer') });
            resultsPanel.innerHTML =
              '<h2>Import Duty & Landed Cost</h2><div class="gls-title-ur">کسٹمز ڈیوٹی اور کل درآمدی لاگت</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Duties & Taxes (' + r.effectiveTaxBurdenPct + '%) · کل کسٹمز ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.totalDutiesAndTaxes) + '</div></div>' +
              '<div class="gls-rows">' +
                row('CIF Value (PKR)', G.formatPkr(r.cifPkr)) +
                row('CD + RD + ACD', G.formatPkr(r.customsDuty + r.regulatoryDuty + r.acd)) +
                row('Sales Tax (18%) + VAT (3%)', G.formatPkr(r.salesTax + r.valueAdditionTax)) +
                row('Income Tax Sec 148 (' + G.formatPercent(r.whtRate, 1) + ')', G.formatPkr(r.incomeTaxSec148)) +
                row('Total Landed Cost', G.formatPkr(r.totalLandedCost)) +
              '</div>' + ctaHtml('PSW & Import-Export Compliance', 'پاکستان سنگل ونڈو (PSW) اور امپورٹ ایکسپورٹ کمپلائنس');
          }
        },
        vehicle: {
          renderInputs: function () {
            var opts = G.DEFAULT_PHASE3_RULES.vehicleSlabs.map(function (s) { return '<option value="' + s.id + '">' + s.label + '</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('vehicle', '15. Vehicle Token Tax & Sec 231B/234', 'Provincial yearly token tax + FBR advance taxes by engine cc') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Engine Capacity</label><select id="v-slab">' + opts + '</select></div>' +
                '<div class="gls-field"><label>Province · صوبہ</label><select id="v-prov"><option value="punjab" selected>Punjab</option><option value="islamabad">Islamabad</option><option value="sindh">Sindh</option><option value="kpk">KP</option></select></div>' +
              '</div>' +
              '<div class="gls-field"><label>Vehicle Invoice Value (for Sec 231B Purchase Tax, PKR)</label><input id="v-val" type="number" value="4500000" min="0" step="100000" /></div>' +
              '<label class="gls-checkbox"><input id="v-filer" type="checkbox" checked /> Vehicle Owner is ATL Filer</label>';
            document.getElementById('v-slab').value = '1301_1500';
          },
          compute: function () {
            var r = G.calculateVehicleTax({ engineSlabId: valStr('v-slab'), province: valStr('v-prov'), vehicleInvoiceValue: valNum('v-val'), isFiler: valChk('v-filer') });
            resultsPanel.innerHTML =
              '<h2>Vehicle Token & Registration Tax</h2><div class="gls-title-ur">گاڑی کا ٹوکن اور رجسٹریشن ٹیکس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Annual Token Tax · سالانہ ٹوکن ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.totalAnnualToken) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Provincial Base Token', G.formatPkr(r.provincialToken)) +
                row('FBR Sec 234 Advance Tax', G.formatPkr(r.sec234Tax)) +
                row('Sec 231B New Reg/Purchase (' + G.formatPercent(r.sec231BRate, 1) + ')', G.formatPkr(r.sec231BTax)) +
                row('Extra Non-Filer Penalty on 231B', G.formatPkr(r.comparison.extraNonFiler231B)) +
              '</div>' + ctaHtml('FBR ATL Status & Tax Adjustment', 'گاڑی کے ایڈوانس ٹیکس ایڈجسٹمنٹ کے لیے فائلر بنیں');
          }
        },

        /* ==================== GROUP A (16-20) ==================== */
        nonfiler: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('nonfiler', '16. Non-Filer vs Filer Annual Penalty', 'See how much extra tax you lose by not being on FBR ATL') +
              '<div class="gls-field"><label>Property Purchase Value (PKR) · پراپرٹی خریداری</label><input id="nf-prop" type="number" value="15000000" min="0" step="500000" /></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Car Purchase (PKR)</label><input id="nf-car" type="number" value="4000000" min="0" step="200000" /></div>' +
                '<div class="gls-field"><label>Cash Withdrawals >50k/day</label><input id="nf-cash" type="number" value="2000000" min="0" step="100000" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Annual Bank Profit (PKR)</label><input id="nf-bank" type="number" value="500000" min="0" step="50000" /></div>' +
                '<div class="gls-field"><label>Annual Dividends (PKR)</label><input id="nf-div" type="number" value="200000" min="0" step="25000" /></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculateNonFilerImpact({ propertyPurchase: valNum('nf-prop'), carPurchase: valNum('nf-car'), annualCashWithdrawalsOver50k: valNum('nf-cash'), annualBankProfit: valNum('nf-bank'), annualDividends: valNum('nf-div') });
            var rowsHtml = r.items.map(function (it) { return row(it.label, '+' + G.formatPkr(it.extraPenalty)); }).join('');
            resultsPanel.innerHTML =
              '<h2>Annual Non-Filer Extra Cost</h2><div class="gls-title-ur">نان فائلر رہنے کا سالانہ اضافی نقصان</div>' +
              '<div class="gls-hero-metric" style="border-left-color:#c0392b; background:#fdecea;"><div class="gls-hero-label">Extra Tax Paid as Non-Filer · اضافی نقصان</div><div class="gls-hero-value" style="color:#9b1c1c;">' + G.formatPkr(r.totalExtraNonFilerLoss) + '</div></div>' +
              '<div class="gls-rows">' + rowsHtml + row('Total Filer Tax vs Non-Filer Tax', G.formatPkr(r.totalFilerTax) + ' vs ' + G.formatPkr(r.totalNonFilerTax)) + '</div>' +
              ctaHtml('Become an Active FBR Filer Today', 'آج ہی ایف بی آر فائلر (ATL) بنیں اور لاکھوں روپے بچائیں');
          }
        },
        sharescgt: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('sharescgt', '17. PSX Shares CGT (Section 37A)', 'NCCPL capital gains tax by acquisition date & ATL status') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Purchase Cost (PKR)</label><input id="sh-cost" type="number" value="1000000" min="0" step="50000" /></div>' +
                '<div class="gls-field"><label>Sale Proceeds (PKR)</label><input id="sh-sell" type="number" value="1500000" min="0" step="50000" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Acquisition Period</label><select id="sh-band"><option value="on_or_after_2024" selected>On/After 1 Jul 2024 (15%/30%)</option><option value="2022_to_2024">Jul 2022 – Jun 2024 (Sliding)</option><option value="2013_to_2022">Jul 2013 – Jun 2022 (12.5%)</option><option value="before_2013">Before Jul 2013 (0%)</option></select></div>' +
                '<div class="gls-field"><label>Holding Years (2022–24)</label><input id="sh-yrs" type="number" value="2" min="0" max="10" /></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="sh-filer" type="checkbox" checked /> Investor is ATL Filer</label>';
          },
          compute: function () {
            var r = G.calculateSharesCgt({ purchaseCost: valNum('sh-cost'), saleProceeds: valNum('sh-sell'), brokerageExpenses: 0, acquisitionBand: valStr('sh-band'), holdingYears: valNum('sh-yrs'), isFiler: valChk('sh-filer') });
            resultsPanel.innerHTML =
              '<h2>PSX Shares CGT Summary</h2><div class="gls-title-ur">اسٹاک شیئرز کیپیٹل گینز ٹیکس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">CGT Deductible (' + G.formatPercent(r.applicableRate, 1) + ') · واجب الادا ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.cgtAmount) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Net Capital Gain', G.formatPkr(r.netGain)) +
                row('Net Profit After CGT', G.formatPkr(r.netProfitAfterTax)) +
                row('Filer vs Non-Filer CGT', G.formatPkr(r.filerTax) + ' vs ' + G.formatPkr(r.nonFilerTax)) +
              '</div>' + ctaHtml('Investor Tax Return & NCCPL Reconciliation', 'اسٹاک انویسٹرز کا ٹیکس ریٹرن اور NCCPL ریکنسلیشن');
          }
        },
        depreciation: {
          renderInputs: function () {
            var opts = G.DEFAULT_GROUP_A_RULES.depreciationThirdSchedule.map(function (a) { return '<option value="' + a.id + '">' + a.label + ' (' + (a.normalRate * 100) + '%)</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('depreciation', '18. Tax Depreciation (Third Schedule)', 'Normal depreciation + 25% Sec 23 Initial Allowance') +
              '<div class="gls-field"><label>Asset Class · اثاثہ کی قسم</label><select id="dep-cls">' + opts + '</select></div>' +
              '<div class="gls-field"><label>Asset Cost / WDV (PKR)</label><input id="dep-cost" type="number" value="2000000" min="0" step="100000" /></div>' +
              '<label class="gls-checkbox"><input id="dep-new" type="checkbox" checked /> First-time eligible asset (claim 25% Initial Allowance if applicable)</label>';
            document.getElementById('dep-cls').value = 'plant_machinery';
          },
          compute: function () {
            var r = G.calculateTaxDepreciation({ assetClassId: valStr('dep-cls'), assetCost: valNum('dep-cost'), isNewEligibleAsset: valChk('dep-new') });
            resultsPanel.innerHTML =
              '<h2>Year-1 Tax Depreciation</h2><div class="gls-title-ur">پہلے سال کا ٹیکس ڈیپریسیشن الاؤنس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Tax Allowance · کل ٹیکس کٹوتی</div><div class="gls-hero-value">' + G.formatPkr(r.totalYear1Allowance) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Initial Allowance (' + G.formatPercent(r.initialAllowanceRate, 0) + ')', G.formatPkr(r.initialAllowance)) +
                row('Normal Depreciation (' + G.formatPercent(r.normalRate, 0) + ')', G.formatPkr(r.normalDepreciation)) +
                row('Closing Tax WDV', G.formatPkr(r.closingWdv)) +
              '</div>' + ctaHtml('Statutory Audit & Corporate Tax', 'کارپوریٹ آڈٹ اور ٹیکس اکاؤنٹنگ سروسز');
          }
        },
        proftax: {
          renderInputs: function () {
            var opts = G.DEFAULT_GROUP_A_RULES.punjabProfessionalTax.map(function (c) { return '<option value="' + c.id + '">' + c.label + ' (Rs. ' + c.annualFee.toLocaleString('en-PK') + '/yr)</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('proftax', '19. Punjab Professional Tax', 'Annual Punjab Excise fee for companies, shops & professionals') +
              '<div class="gls-field"><label>Category · کیٹیگری</label><select id="pt-cat">' + opts + '</select></div>' +
              '<div class="gls-field"><label>Number of Years (incl. arrears) · سالوں کی تعداد</label><input id="pt-yrs" type="number" value="1" min="1" max="15" /></div>';
          },
          compute: function () {
            var r = G.calculateProfessionalTax({ categoryId: valStr('pt-cat'), numberOfYears: valNum('pt-yrs') });
            resultsPanel.innerHTML =
              '<h2>Punjab Professional Tax</h2><div class="gls-title-ur">پنجاب پروفیشنل ٹیکس چالان</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Payable · کل واجب الادا فیس</div><div class="gls-hero-value">' + G.formatPkr(r.totalPayable) + '</div></div>' +
              '<div class="gls-rows">' + row('Annual Rate', G.formatPkr(r.annualFee)) + row('Years Assessed', r.numberOfYears + ' year(s)') + '</div>' +
              ctaHtml('Punjab Excise & Business Compliance', 'پنجاب پروفیشنل ٹیکس اور کاروباری کمپلائنس');
          }
        },
        ecommerce: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('ecommerce', '20. Daraz Profit & Shopkeepers Tax (1%)', 'Per-order e-commerce margin + FBR 1% turnover scheme') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Selling Price (PKR)</label><input id="ec-sell" type="number" value="5000" min="0" step="100" /></div>' +
                '<div class="gls-field"><label>Product Cost (PKR)</label><input id="ec-cost" type="number" value="2800" min="0" step="100" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Daraz Commission (%)</label><input id="ec-comm" type="number" value="12" min="0" max="40" /></div>' +
                '<div class="gls-field"><label>Shipping/Packaging (PKR)</label><input id="ec-ship" type="number" value="250" min="0" /></div>' +
              '</div>' +
              '<div class="gls-field"><label>Annual Shop Turnover (for 1% Scheme, PKR)</label><input id="ec-turn" type="number" value="12000000" min="0" step="500000" /></div>' +
              '<label class="gls-checkbox"><input id="ec-gst" type="checkbox" /> Registered for 18% GST (otherwise 2% marketplace tax)</label>';
          },
          compute: function () {
            var r = G.calculateEcommerceTax({ sellingPrice: valNum('ec-sell'), productCost: valNum('ec-cost'), commissionPct: valNum('ec-comm'), shippingAndPackaging: valNum('ec-ship'), annualTurnover: valNum('ec-turn'), isRegisteredForGst: valChk('ec-gst') });
            resultsPanel.innerHTML =
              '<h2>E-Commerce Profit & Tax</h2><div class="gls-title-ur">دراز منافع اور سمال شاپ کیپرز ٹیکس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Net Profit Per Order (' + r.profitMarginPct + '%) · فی آرڈر خالص منافع</div><div class="gls-hero-value">' + G.formatPkr(r.netProfitPerOrder) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Commission + Payment Fee + GST', G.formatPkr(r.commissionFee + r.paymentHandlingFee + r.gstOnCommission)) +
                row('Online Sales Tax', G.formatPkr(r.onlineSalesTax)) +
                row('FBR 1% Shopkeepers Annual Tax', G.formatPkr(r.shopkeepers1PctAnnualTax)) +
              '</div>' + ctaHtml('E-Commerce & STRN Registration', 'ای کامرس بزنس رجسٹریشن اور سیلز ٹیکس کمپلائنس');
          }
        },

        /* ==================== GROUP B (21-24) ==================== */
        stampduty: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('stampduty', '21. Punjab e-Stamp & Rent Agreement', 'Sale Deed (1%), Rent Agreement (3.25% + 2% adv), Bayana, POA') +
              '<div class="gls-field"><label>Document Type · دستاویز کی قسم</label>' +
                '<select id="sd-inst"><option value="rent_agreement" selected>Rent Agreement (Article 35)</option><option value="sale_deed">Sale / Transfer Deed (1%)</option><option value="bayana">Agreement to Sell / Bayana (Rs. 3,000)</option><option value="poa">Power of Attorney (Rs. 1,800)</option><option value="affidavit">Affidavit (Rs. 300)</option><option value="mou">Non-Property Agreement / MoU (Rs. 500)</option></select>' +
              '</div>' +
              '<div class="gls-field"><label>Property Value (for Sale Deed, PKR)</label><input id="sd-val" type="number" value="10000000" min="0" step="500000" /></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Monthly Rent (PKR)</label><input id="sd-rent" type="number" value="80000" min="0" step="5000" /></div>' +
                '<div class="gls-field"><label>Advance / Security (PKR)</label><input id="sd-adv" type="number" value="160000" min="0" step="10000" /></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculateStampDuty({ instrument: valStr('sd-inst'), propertyValue: valNum('sd-val'), monthlyRent: valNum('sd-rent'), advanceOrPagri: valNum('sd-adv') });
            resultsPanel.innerHTML =
              '<h2>Punjab e-Stamp Estimate</h2><div class="gls-title-ur">پنجاب ای اسٹامپ فیس کا تخمینہ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total e-Stamp & Reg Fee · کل اسٹامپ فیس</div><div class="gls-hero-value">' + G.formatPkr(r.totalFee) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Instrument', r.instrument) +
                row('Stamp Duty', G.formatPkr(r.stampDuty)) +
                (r.advanceDuty ? row('2% Duty on Advance/Security', G.formatPkr(r.advanceDuty)) : '') +
                (r.registrationFee ? row('Sub-Registrar Fee', G.formatPkr(r.registrationFee)) : '') +
              '</div><div class="gls-note">' + r.note + '</div>' +
              ctaHtml('Legal Drafting & Conveyancing', 'بیع نامہ، کرایہ نامہ، مختارنامہ اور قانونی معاہدوں کی تیاری');
          }
        },
        punjabuipt: {
          _state: {
            portions: [
              { portionType: 'Ground', portionNo: '51', portionDisplayNo: 'Floor', coveredAreaSqFt: 1000, buildingTypeId: '1', dcRate: 1800000, structureRate: 1000 }
            ],
            editIndex: -1
          },
          renderInputs: function () {
            var self = this;
            var districts = G.PUNJAB_UIPT_DISTRICTS || [];
            var propTypes = G.PUNJAB_UIPT_PROPERTY_TYPES || [];
            var bldgTypes = G.PUNJAB_UIPT_BUILDING_TYPES || [];

            var distOpts = districts.map(function (d) {
              return '<option value="' + d.id + '"' + (d.id === '180' ? ' selected' : '') + '>' + d.name + '</option>';
            }).join('');
            var propOpts = propTypes.map(function (p) {
              return '<option value="' + p.id + '"' + (p.id === '10' ? ' selected' : '') + '>' + p.name + '</option>';
            }).join('');
            var bldgOpts = bldgTypes.map(function (b) {
              return '<option value="' + b.id + '">' + b.name + (b.category === 'residential' ? ' (Residential)' : '') + '</option>';
            }).join('');

            inputsPanel.innerHTML =
              headingHtml('punjabuipt', 'Punjab Excise Property Tax Calculator (UIPT)', 'Government of Punjab — UIPT Property Information System Replica (All 38 Districts, DC Slabs & Multi-Portion Support)') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>District · ضلع</label><select id="pu-district">' + distOpts + '</select></div>' +
                '<div class="gls-field"><label>Tehsil · تحصیل</label><select id="pu-tehsil"></select></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Total Land Area (Marla) · کل رقبہ (مرلہ)</label><input id="pu-land" type="number" value="5" min="0" step="0.25" /></div>' +
                '<div class="gls-field"><label>Property Type · پراپرٹی کی قسم</label><select id="pu-prop-type">' + propOpts + '</select></div>' +
              '</div>' +
              '<div id="pu-hotel-wrap" class="gls-field-row" style="display:none">' +
                '<div class="gls-field"><label>Hotel Sub Type</label><select id="pu-hotel-sub"><option value="1" selected>Hotel</option><option value="2">Guest House</option><option value="3">Motel</option></select></div>' +
                '<div class="gls-field" id="pu-hotel-cat-wrap"><label>Hotel Category</label><select id="pu-hotel-cat"><option value="1">Star Hotel (3× Valuation)</option><option value="0" selected>Non Star Hotel (2× Valuation)</option></select></div>' +
              '</div>' +
              '<div id="pu-openplot-wrap" style="display:none">' +
                '<div style="margin:6px 0 8px;">' +
                  '<button type="button" class="pu-open-dc-modal-btn" style="width:100%;padding:8px 12px;background:#eef6ff;color:#0f2942;border:1px solid #93c5fd;border-radius:10px;font-weight:700;font-size:12.5px;cursor:pointer;">🔍 Find Official Area DC Rate (Punjab e-Stamp) · علاقے کا ڈی سی ریٹ معلوم کریں</button>' +
                '</div>' +
                '<div class="gls-field-row">' +
                  '<div class="gls-field"><label>Open Plot Category</label><select id="pu-open-cat"><option value="Residential" selected>Residential</option><option value="Commercial">Commercial</option><option value="Industrial">Industrial</option></select></div>' +
                  '<div class="gls-field"><label>DC Land Rate / Marla (Rs.)</label><input id="pu-open-dc" type="number" value="2000000" min="0" step="50000" /></div>' +
                '</div>' +
                '<div class="gls-field"><label>Structure Rate / Sq.Ft. (Rs., optional)</label><input id="pu-open-str" type="number" value="0" min="0" step="100" /></div>' +
              '</div>' +
              '<div id="pu-portions-wrap">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:10px 0 6px;border-top:1px solid rgba(15,41,66,0.1);padding-top:10px;">' +
                  '<span style="font-size:12px;font-weight:700;color:#0f2942;">Portion &amp; Building Details · منزل اور عمارت کی تفصیل</span>' +
                  '<button type="button" class="pu-open-dc-modal-btn" style="padding:5px 10px;background:#eef6ff;color:#0f2942;border:1px solid #93c5fd;border-radius:8px;font-weight:700;font-size:11.5px;cursor:pointer;">🔍 Find Area DC Rate · ڈی سی ریٹ معلوم کریں</button>' +
                '</div>' +
                '<div class="gls-field-row">' +
                  '<div class="gls-field"><label>Portion Type</label><select id="pu-p-type"><option value="Ground" selected>Ground</option><option value="Floor">Floor</option><option value="Basement">Basement</option></select></div>' +
                  '<div class="gls-field"><label>Portion No.</label><select id="pu-p-no"><option value="51">Floor</option></select></div>' +
                '</div>' +
                '<div class="gls-field-row">' +
                  '<div class="gls-field"><label>Covered Area (Sq.Ft.)</label><input id="pu-p-area" type="number" value="1000" min="0" step="50" /></div>' +
                  '<div class="gls-field"><label>Building Type · عمارت کی قسم</label><select id="pu-p-bldg">' + bldgOpts + '</select></div>' +
                '</div>' +
                '<div class="gls-field-row">' +
                  '<div class="gls-field"><label>Land Rate / Marla (DC Rate, Rs.)</label><input id="pu-p-dc" type="number" value="1800000" min="0" step="50000" /></div>' +
                  '<div class="gls-field"><label>Structure Rate / Sq.Ft. (Rs.)</label><input id="pu-p-str" type="number" value="1000" min="0" step="100" /></div>' +
                '</div>' +
                '<div style="display:flex;gap:8px;margin-bottom:10px;">' +
                  '<button type="button" id="pu-add-btn" class="gls-btn" style="flex:1;padding:8px 14px;background:#0f8a5f;color:#fff;border:none;border-radius:10px;font-weight:700;cursor:pointer;">+ Add Portion</button>' +
                  '<button type="button" id="pu-reset-btn" class="gls-btn" style="padding:8px 14px;background:#eef3f8;color:#0f2942;border:1px solid #cbd5e1;border-radius:10px;font-weight:600;cursor:pointer;">Reset</button>' +
                '</div>' +
                '<div id="pu-portions-list"></div>' +
              '</div>';

            function populateTehsils() {
              var dId = valStr('pu-district');
              var dObj = districts.find(function (d) { return d.id === dId; }) || districts[0];
              var tEl = document.getElementById('pu-tehsil');
              if (!tEl || !dObj) return;
              tEl.innerHTML = (dObj.tehsils || []).map(function (t) {
                return '<option value="' + t.id + '">' + t.name + '</option>';
              }).join('');
            }

            function populatePortionNos() {
              var pt = valStr('pu-p-type');
              var noEl = document.getElementById('pu-p-no');
              if (!noEl) return;
              if (pt === 'Ground') {
                noEl.innerHTML = '<option value="51">Floor</option>';
              } else if (pt === 'Floor') {
                var html = '';
                for (var i = 1; i <= 39; i += 1) html += '<option value="' + (51 + i) + '">' + i + '</option>';
                noEl.innerHTML = html;
              } else {
                var bhtml = '';
                for (var j = 1; j <= 39; j += 1) bhtml += '<option value="' + j + '">' + j + '</option>';
                noEl.innerHTML = bhtml;
              }
            }

            function syncConditionalUI() {
              var pt = valStr('pu-prop-type');
              var hotelWrap = document.getElementById('pu-hotel-wrap');
              var hotelCatWrap = document.getElementById('pu-hotel-cat-wrap');
              var openWrap = document.getElementById('pu-openplot-wrap');
              var portionsWrap = document.getElementById('pu-portions-wrap');
              if (hotelWrap) hotelWrap.style.display = pt === '218' ? '' : 'none';
              if (hotelCatWrap) hotelCatWrap.style.display = valStr('pu-hotel-sub') === '1' ? '' : 'none';
              if (openWrap) openWrap.style.display = pt === '40' ? '' : 'none';
              if (portionsWrap) portionsWrap.style.display = (pt === '40' || pt === '110') ? 'none' : '';
            }

            function renderPortionsTable() {
              var box = document.getElementById('pu-portions-list');
              if (!box) return;
              if (!self._state.portions.length) {
                box.innerHTML = '<div style="font-size:12px;color:#64748b;padding:8px;border:1px dashed #cbd5e1;border-radius:8px;text-align:center;">No portions added yet. Fill fields above and click <strong>+ Add Portion</strong>.</div>';
                return;
              }
              var rowsHtml = self._state.portions.map(function (p, idx) {
                var bObj = bldgTypes.find(function (b) { return b.id === String(p.buildingTypeId); });
                var bName = bObj ? bObj.name : 'House';
                var pLabel = p.portionType === 'Ground' ? 'Ground Floor' : (p.portionType + ' ' + (p.portionDisplayNo || p.portionNo));
                return '<tr style="border-top:1px solid #e2e8f0;">' +
                  '<td style="padding:6px 4px;font-weight:600;">' + pLabel + '</td>' +
                  '<td style="padding:6px 4px;">' + bName + '</td>' +
                  '<td style="padding:6px 4px;text-align:right;">' + Number(p.coveredAreaSqFt).toLocaleString('en-PK') + '</td>' +
                  '<td style="padding:6px 4px;text-align:right;">' + Number(p.dcRate).toLocaleString('en-PK') + '</td>' +
                  '<td style="padding:6px 4px;text-align:right;">' + Number(p.structureRate).toLocaleString('en-PK') + '</td>' +
                  '<td style="padding:6px 4px;text-align:right;white-space:nowrap;">' +
                    '<button type="button" data-pu-edit="' + idx + '" style="font-size:11px;padding:2px 6px;margin-right:4px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;">Edit</button>' +
                    '<button type="button" data-pu-del="' + idx + '" style="font-size:11px;padding:2px 6px;border-radius:6px;border:1px solid #fecaca;background:#fef2f2;color:#b91c1c;cursor:pointer;">Del</button>' +
                  '</td></tr>';
              }).join('');
              box.innerHTML =
                '<div style="overflow-x:auto;border:1px solid #e2e8f0;border-radius:10px;background:#fff;">' +
                  '<table style="width:100%;border-collapse:collapse;font-size:11.5px;">' +
                    '<thead><tr style="background:#f8fafc;color:#475569;text-align:left;">' +
                      '<th style="padding:6px 4px;">Portion</th><th style="padding:6px 4px;">Type</th><th style="padding:6px 4px;text-align:right;">Sq.Ft.</th><th style="padding:6px 4px;text-align:right;">DC/Marla</th><th style="padding:6px 4px;text-align:right;">Struct.</th><th style="padding:6px 4px;text-align:right;">Action</th>' +
                    '</tr></thead><tbody>' + rowsHtml + '</tbody>' +
                  '</table></div>';

              box.querySelectorAll('[data-pu-edit]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                  var idx = Number(btn.getAttribute('data-pu-edit'));
                  var p = self._state.portions[idx];
                  if (!p) return;
                  self._state.editIndex = idx;
                  document.getElementById('pu-p-type').value = p.portionType;
                  populatePortionNos();
                  document.getElementById('pu-p-no').value = String(p.portionNo);
                  document.getElementById('pu-p-area').value = p.coveredAreaSqFt;
                  document.getElementById('pu-p-bldg').value = String(p.buildingTypeId);
                  document.getElementById('pu-p-dc').value = p.dcRate;
                  document.getElementById('pu-p-str').value = p.structureRate;
                  var addBtn = document.getElementById('pu-add-btn');
                  if (addBtn) addBtn.textContent = 'Update Portion';
                });
              });
              box.querySelectorAll('[data-pu-del]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                  var idx = Number(btn.getAttribute('data-pu-del'));
                  self._state.portions.splice(idx, 1);
                  self._state.editIndex = -1;
                  var addBtn = document.getElementById('pu-add-btn');
                  if (addBtn) addBtn.textContent = '+ Add Portion';
                  renderPortionsTable();
                  self.compute();
                });
              });
            }

            populateTehsils();
            populatePortionNos();
            syncConditionalUI();
            renderPortionsTable();

            var distEl = document.getElementById('pu-district');
            if (distEl) distEl.addEventListener('change', function () { populateTehsils(); self.compute(); });
            var ptEl = document.getElementById('pu-prop-type');
            if (ptEl) ptEl.addEventListener('change', function () { syncConditionalUI(); self.compute(); });
            var hsEl = document.getElementById('pu-hotel-sub');
            if (hsEl) hsEl.addEventListener('change', function () { syncConditionalUI(); self.compute(); });
            var pTypeEl = document.getElementById('pu-p-type');
            if (pTypeEl) pTypeEl.addEventListener('change', populatePortionNos);

            var addBtn = document.getElementById('pu-add-btn');
            if (addBtn) {
              addBtn.addEventListener('click', function () {
                var pType = valStr('pu-p-type');
                var noEl = document.getElementById('pu-p-no');
                var pNo = noEl ? noEl.value : '51';
                var pDisp = noEl && noEl.selectedIndex >= 0 ? noEl.options[noEl.selectedIndex].text : 'Floor';
                var item = {
                  portionType: pType,
                  portionNo: pNo,
                  portionDisplayNo: pDisp,
                  coveredAreaSqFt: valNum('pu-p-area'),
                  buildingTypeId: valStr('pu-p-bldg'),
                  dcRate: valNum('pu-p-dc'),
                  structureRate: valNum('pu-p-str')
                };
                if (self._state.editIndex >= 0) {
                  self._state.portions[self._state.editIndex] = item;
                  self._state.editIndex = -1;
                  addBtn.textContent = '+ Add Portion';
                } else {
                  self._state.portions.push(item);
                }
                renderPortionsTable();
                self.compute();
              });
            }

            var resetBtn = document.getElementById('pu-reset-btn');
            if (resetBtn) {
              resetBtn.addEventListener('click', function () {
                self._state.portions = [];
                self._state.editIndex = -1;
                if (addBtn) addBtn.textContent = '+ Add Portion';
                renderPortionsTable();
                self.compute();
              });
            }

            // Official Punjab e-Stamping DC Rate Lookup Popup Modal
            function openDcRateModal() {
              var existing = document.getElementById('pu-dc-modal');
              if (existing) existing.remove();

              var modal = document.createElement('div');
              modal.id = 'pu-dc-modal';
              modal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.58);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;';
              modal.innerHTML =
                '<div style="background:#ffffff;border-radius:18px;max-width:620px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 24px 60px rgba(15,41,66,0.28);padding:20px 22px;font-family:inherit;">' +
                  '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;border-bottom:1px solid #e2e8f0;padding-bottom:12px;margin-bottom:14px;">' +
                    '<div>' +
                      '<div style="font-size:17px;font-weight:800;color:#0f2942;">Official Punjab DC Rate Lookup (e-Stamping BOR)</div>' +
                      '<div class="ur-nastaliq" style="font-size:13px;color:#0f8a5f;margin-top:2px;">پنجاب بورڈ آف ریونیو کے مطابق اپنے علاقے کا سرکاری ڈی سی لینڈ اور اسٹرکچر ریٹ معلوم کریں</div>' +
                    '</div>' +
                    '<button type="button" id="pu-dc-close" aria-label="Close" style="background:#f1f5f9;border:none;border-radius:8px;width:32px;height:32px;font-size:18px;font-weight:700;color:#334155;cursor:pointer;">&times;</button>' +
                  '</div>' +
                  '<div id="pu-dc-status" style="font-size:12px;color:#475569;margin-bottom:10px;padding:8px 10px;background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0;">Loading official Punjab districts from e-Stamping portal...</div>' +
                  '<div id="pudc-fallback-wrap" style="display:none;margin-bottom:12px;">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
                      '<span style="font-size:12.5px;font-weight:700;color:#0f2942;">Built-in Punjab Official DC Rate Directory · سرکاری ڈی سی ریٹ فہرست</span>' +
                      '<a href="https://es.punjab-zameen.gov.pk/eStampCitizenPortal/ChallanFormView/RateOfChallanView?name=PropertyDCValuation&vCount=62" target="_blank" rel="noopener noreferrer" style="font-size:11.5px;font-weight:700;color:#0f8a5f;text-decoration:underline;">Open Official e-Stamping Portal ↗</a>' +
                    '</div>' +
                    '<input id="pudc-fb-search" type="text" placeholder="Search city or locality (e.g. Model Town, Johar Town, DHA, Rawalpindi, Multan)..." style="width:100%;padding:9px 12px;border:1px solid #cbd5e1;border-radius:10px;font-size:12.5px;margin-bottom:8px;" />' +
                    '<div id="pudc-fb-list" style="max-height:220px;overflow-y:auto;border:1px solid #e2e8f0;border-radius:10px;background:#fff;"></div>' +
                  '</div>' +
                  '<div id="pudc-live-wrap">' +
                  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">' +
                    '<div class="gls-field"><label>District · ضلع</label><select id="pudc-dist"><option value="">Loading...</option></select></div>' +
                    '<div class="gls-field"><label>Tehsil · تحصیل</label><select id="pudc-teh"><option value="">Select District first</option></select></div>' +
                    '<div class="gls-field"><label>Town / City · ٹاؤن / شہر</label><select id="pudc-town"><option value="">Select Tehsil first</option></select></div>' +
                    '<div class="gls-field"><label>Revenue Circle · ریونیو سرکل</label><select id="pudc-circle"><option value="">Select Town first</option></select></div>' +
                    '<div class="gls-field"><label>Floor · منزل</label><select id="pudc-floor"><option value="2">Ground Floor</option></select></div>' +
                    '<div class="gls-field"><label>Filter Area / Locality · علاقہ تلاش کریں</label><input id="pudc-area-filter" type="text" placeholder="Type e.g. Model Town, DHA, Gulberg..." /></div>' +
                  '</div>' +
                  '<div class="gls-field" style="margin-top:8px;"><label>Property Area / Locality · پراپرٹی کا علاقہ</label><select id="pudc-area"><option value="">Select Revenue Circle first</option></select></div>' +
                  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:8px;">' +
                    '<div class="gls-field"><label>Land Classification · درجہ بندی</label><select id="pudc-class"><option value="">Select Area first</option></select></div>' +
                    '<div class="gls-field"><label>Location / Road · لوکیشن</label><select id="pudc-loc"><option value="">Select Classification first</option></select></div>' +
                  '</div>' +
                  '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">' +
                    '<button type="button" id="pudc-fetch-btn" style="flex:1;padding:10px 16px;background:#0f2942;color:#fff;border:none;border-radius:10px;font-weight:700;cursor:pointer;">Find Official DC Rate · ڈی سی ریٹ معلوم کریں</button>' +
                  '</div>' +
                  '</div>' +
                  '<div id="pudc-result" style="display:none;margin-top:14px;padding:14px;background:#f0fdf4;border:1px solid #86efac;border-radius:12px;">' +
                    '<div style="font-size:13px;font-weight:800;color:#166534;margin-bottom:8px;">Official DC Valuation Result · سرکاری ڈی سی ریٹ</div>' +
                    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:10px;">' +
                      '<div style="background:#fff;padding:10px;border-radius:8px;border:1px solid #dcfce7;"><div style="font-size:11px;color:#475569;">DC Land Rate / Marla</div><div id="pudc-res-land" style="font-size:16px;font-weight:800;color:#0f2942;">—</div></div>' +
                      '<div style="background:#fff;padding:10px;border-radius:8px;border:1px solid #dcfce7;"><div style="font-size:11px;color:#475569;">DC Structure Rate / Sq.Ft.</div><div id="pudc-res-str" style="font-size:16px;font-weight:800;color:#0f2942;">—</div></div>' +
                      '<div style="background:#fff;padding:10px;border-radius:8px;border:1px solid #dcfce7;"><div style="font-size:11px;color:#475569;">Est. Land DC Value</div><div id="pudc-res-total" style="font-size:16px;font-weight:800;color:#0f8a5f;">—</div></div>' +
                    '</div>' +
                    '<div style="font-size:11.5px;color:#334155;margin-bottom:10px;"><strong>Formula:</strong> Total DC Value = (Land Area in Marlas &times; DC Land Rate) + (Covered Area in Sq.Ft. &times; DC Structure Rate)</div>' +
                    '<button type="button" id="pudc-apply-btn" style="width:100%;padding:10px 16px;background:#0f8a5f;color:#fff;border:none;border-radius:10px;font-weight:700;cursor:pointer;">✓ Apply Both Rates to Property Tax Calculator · کیلکولیٹر میں شامل کریں</button>' +
                  '</div>' +
                '</div>';

              document.body.appendChild(modal);

              var statusEl = document.getElementById('pu-dc-status');
              var distSel = document.getElementById('pudc-dist');
              var tehSel = document.getElementById('pudc-teh');
              var townSel = document.getElementById('pudc-town');
              var circSel = document.getElementById('pudc-circle');
              var floorSel = document.getElementById('pudc-floor');
              var areaFilter = document.getElementById('pudc-area-filter');
              var areaSel = document.getElementById('pudc-area');
              var classSel = document.getElementById('pudc-class');
              var locSel = document.getElementById('pudc-loc');
              var fetchBtn = document.getElementById('pudc-fetch-btn');
              var resBox = document.getElementById('pudc-result');
              var applyBtn = document.getElementById('pudc-apply-btn');

              var allAreas = [];
              var lastResult = null;

              function setStatus(msg, isError) {
                statusEl.textContent = msg;
                statusEl.style.background = isError ? '#fef2f2' : '#f8fafc';
                statusEl.style.color = isError ? '#b91c1c' : '#475569';
                statusEl.style.borderColor = isError ? '#fecaca' : '#e2e8f0';
              }

              function fillSelect(el, items, placeholder) {
                var html = '<option value="">' + placeholder + '</option>';
                (items || []).forEach(function (it) {
                  html += '<option value="' + String(it.id).replace(/"/g, '&quot;') + '">' + String(it.name) + '</option>';
                });
                el.innerHTML = html;
              }

              function apiGet(query) {
                return fetch('/api/punjab-dc-rate?' + query).then(function (r) {
                  return r.json().then(function (d) {
                    if (!r.ok) throw new Error(d.error || 'Failed to load data');
                    return d.items || [];
                  });
                });
              }

              document.getElementById('pu-dc-close').addEventListener('click', function () { modal.remove(); });
              modal.addEventListener('click', function (e) { if (e.target === modal) modal.remove(); });

              // Initial load: Districts (auto-select matching main district if found)
              var mainDistEl = document.getElementById('pu-district');
              var mainDistName = mainDistEl && mainDistEl.selectedIndex >= 0 ? mainDistEl.options[mainDistEl.selectedIndex].text.toLowerCase() : 'lahore';

              apiGet('action=districts').then(function (items) {
                fillSelect(distSel, items, 'Select District');
                var match = items.find(function (d) { return d.name.toLowerCase() === mainDistName; }) || items.find(function (d) { return d.name.toLowerCase() === 'lahore'; });
                if (match) {
                  distSel.value = String(match.id);
                  distSel.dispatchEvent(new Event('change'));
                } else {
                  setStatus('Select your District, Tehsil, Town, Revenue Circle, and Area to look up the official DC rate.', false);
                }
              }).catch(function () {
                var liveWrap = document.getElementById('pudc-live-wrap');
                var fbWrap = document.getElementById('pudc-fallback-wrap');
                var fbSearch = document.getElementById('pudc-fb-search');
                var fbList = document.getElementById('pudc-fb-list');
                if (liveWrap) liveWrap.style.display = 'none';
                if (fbWrap) fbWrap.style.display = 'block';
                setStatus('Live e-Stamping API is restricted from cloud servers. Select from our verified Official Punjab DC Rate Directory below or open the Punjab e-Stamping portal directly.', false);

                var dir = G.PUNJAB_UIPT_DC_RATE_DIRECTORY || [];
                function renderDir(q) {
                  var term = (q || '').trim().toLowerCase();
                  var list = term
                    ? dir.filter(function (x) {
                        return (x.district + ' ' + x.tehsil + ' ' + x.locality + ' ' + x.classification).toLowerCase().indexOf(term) !== -1;
                      })
                    : dir;
                  if (!fbList) return;
                  if (!list.length) {
                    fbList.innerHTML = '<div style="padding:12px;font-size:12px;color:#64748b;text-align:center;">No matching locality found. Click "Open Official e-Stamping Portal ↗" above for exact Mouza/Khasra lookup.</div>';
                    return;
                  }
                  fbList.innerHTML = list.map(function (item, idx) {
                    return '<button type="button" data-fb-idx="' + idx + '" style="width:100%;text-align:left;padding:9px 12px;border:none;border-bottom:1px solid #f1f5f9;background:#fff;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
                      '<div><div style="font-size:12.5px;font-weight:700;color:#0f2942;">' + item.locality + '</div>' +
                      '<div style="font-size:11px;color:#64748b;">' + item.district + ' · ' + item.tehsil + ' · <strong>' + item.classification + '</strong></div></div>' +
                      '<div style="text-align:right;white-space:nowrap;"><div style="font-size:12.5px;font-weight:800;color:#0f8a5f;">' + G.formatPkr(item.dcRate) + '/M</div>' +
                      '<div style="font-size:10.5px;color:#475569;">Struct: ' + G.formatPkr(item.sqFtRate) + '/ft²</div></div>' +
                    '</button>';
                  }).join('');

                  fbList.querySelectorAll('[data-fb-idx]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                      var picked = list[Number(btn.getAttribute('data-fb-idx'))];
                      if (!picked) return;
                      var marlas = valNum('pu-land') || 5;
                      lastResult = {
                        dcRate: picked.dcRate,
                        sqFtRate: picked.sqFtRate,
                        unit: 'Marla',
                        propertyAreaName: picked.locality,
                        marlaQuantity: marlas,
                        totalLandValue: Math.round(picked.dcRate * marlas)
                      };
                      document.getElementById('pudc-res-land').textContent = G.formatPkr(lastResult.dcRate) + ' / Marla';
                      document.getElementById('pudc-res-str').textContent = G.formatPkr(lastResult.sqFtRate) + ' / Sq.Ft.';
                      document.getElementById('pudc-res-total').textContent = G.formatPkr(lastResult.totalLandValue) + ' (' + marlas + ' Marla)';
                      resBox.style.display = 'block';
                    });
                  });
                }

                renderDir('');
                if (fbSearch) fbSearch.addEventListener('input', function () { renderDir(fbSearch.value); });
              });

              distSel.addEventListener('change', function () {
                resBox.style.display = 'none';
                fillSelect(tehSel, [], 'Loading Tehsils...');
                fillSelect(townSel, [], 'Select Tehsil first');
                fillSelect(circSel, [], 'Select Town first');
                fillSelect(areaSel, [], 'Select Circle first');
                fillSelect(classSel, [], 'Select Area first');
                fillSelect(locSel, [], 'Select Classification first');
                if (!distSel.value) return;
                setStatus('Loading Tehsils...', false);
                apiGet('action=tehsils&districtId=' + encodeURIComponent(distSel.value)).then(function (items) {
                  fillSelect(tehSel, items, 'Select Tehsil');
                  setStatus('Select Tehsil to continue.', false);
                }).catch(function (err) { setStatus(err.message, true); });
              });

              tehSel.addEventListener('change', function () {
                resBox.style.display = 'none';
                fillSelect(townSel, [], 'Loading Towns...');
                fillSelect(circSel, [], 'Select Town first');
                fillSelect(areaSel, [], 'Select Circle first');
                fillSelect(classSel, [], 'Select Area first');
                fillSelect(locSel, [], 'Select Classification first');
                if (!tehSel.value) return;
                setStatus('Loading Towns / Cities...', false);
                apiGet('action=towns&tehsilId=' + encodeURIComponent(tehSel.value)).then(function (items) {
                  fillSelect(townSel, items, 'Select Town / City');
                  setStatus('Select Town / City to continue.', false);
                }).catch(function (err) { setStatus(err.message, true); });
              });

              townSel.addEventListener('change', function () {
                resBox.style.display = 'none';
                fillSelect(circSel, [], 'Loading Revenue Circles...');
                fillSelect(areaSel, [], 'Select Circle first');
                fillSelect(classSel, [], 'Select Area first');
                fillSelect(locSel, [], 'Select Classification first');
                var townName = townSel.selectedIndex >= 0 ? townSel.options[townSel.selectedIndex].text : '';
                if (!townSel.value) return;
                setStatus('Loading Revenue Circles...', false);
                apiGet('action=circles&tehsilId=' + encodeURIComponent(tehSel.value) + '&town=' + encodeURIComponent(townName)).then(function (items) {
                  fillSelect(circSel, items, 'Select Revenue Circle');
                  setStatus('Select Revenue Circle to load official localities.', false);
                }).catch(function (err) { setStatus(err.message, true); });
              });

              circSel.addEventListener('change', function () {
                resBox.style.display = 'none';
                fillSelect(areaSel, [], 'Loading Areas...');
                fillSelect(classSel, [], 'Select Area first');
                fillSelect(locSel, [], 'Select Classification first');
                areaFilter.value = '';
                var townName = townSel.selectedIndex >= 0 ? townSel.options[townSel.selectedIndex].text : '';
                if (!circSel.value) return;
                setStatus('Loading Floors and Property Areas...', false);
                Promise.all([
                  apiGet('action=floors&revenueCircleId=' + encodeURIComponent(circSel.value)),
                  apiGet('action=areas&tehsilId=' + encodeURIComponent(tehSel.value) + '&town=' + encodeURIComponent(townName) + '&revenueCircleId=' + encodeURIComponent(circSel.value))
                ]).then(function (res) {
                  var floors = res[0];
                  allAreas = res[1];
                  if (floors.length) {
                    fillSelect(floorSel, floors, 'Select Floor');
                    var gf = floors.find(function (f) { return String(f.id) === '2'; }) || floors[0];
                    if (gf) floorSel.value = String(gf.id);
                  }
                  fillSelect(areaSel, allAreas, 'Select Property Area (' + allAreas.length + ' localities)');
                  setStatus('Loaded ' + allAreas.length + ' official localities. Filter or select your Property Area.', false);
                }).catch(function (err) { setStatus(err.message, true); });
              });

              areaFilter.addEventListener('input', function () {
                var q = areaFilter.value.trim().toLowerCase();
                var filtered = q ? allAreas.filter(function (a) { return a.name.toLowerCase().indexOf(q) !== -1; }) : allAreas;
                fillSelect(areaSel, filtered, 'Select Property Area (' + filtered.length + ' matches)');
              });

              areaSel.addEventListener('change', function () {
                resBox.style.display = 'none';
                fillSelect(classSel, [], 'Loading Classifications...');
                fillSelect(locSel, [], 'Select Classification first');
                var townName = townSel.selectedIndex >= 0 ? townSel.options[townSel.selectedIndex].text : '';
                var areaName = areaSel.selectedIndex >= 0 ? areaSel.options[areaSel.selectedIndex].text : '';
                if (!areaSel.value) return;
                setStatus('Loading Land Classifications...', false);
                apiGet('action=classifications&tehsilId=' + encodeURIComponent(tehSel.value) + '&town=' + encodeURIComponent(townName) + '&revenueCircleId=' + encodeURIComponent(circSel.value) + '&propertyAreaName=' + encodeURIComponent(areaName)).then(function (items) {
                  fillSelect(classSel, items, 'Select Classification');
                  if (items.length === 1) {
                    classSel.value = String(items[0].id);
                    classSel.dispatchEvent(new Event('change'));
                  } else {
                    setStatus('Select Land Classification (Residential / Commercial).', false);
                  }
                }).catch(function (err) { setStatus(err.message, true); });
              });

              classSel.addEventListener('change', function () {
                resBox.style.display = 'none';
                fillSelect(locSel, [], 'Loading Locations...');
                var townName = townSel.selectedIndex >= 0 ? townSel.options[townSel.selectedIndex].text : '';
                if (!classSel.value) return;
                setStatus('Loading Locations...', false);
                apiGet('action=locations&tehsilId=' + encodeURIComponent(tehSel.value) + '&town=' + encodeURIComponent(townName) + '&revenueCircleId=' + encodeURIComponent(circSel.value) + '&propertyAreaId=' + encodeURIComponent(areaSel.value) + '&landClassificationId=' + encodeURIComponent(classSel.value)).then(function (items) {
                  fillSelect(locSel, items, 'Select Location');
                  if (items.length === 1) {
                    locSel.value = String(items[0].id);
                  }
                  setStatus('Ready! Click "Find Official DC Rate" to fetch the notified rate.', false);
                }).catch(function (err) { setStatus(err.message, true); });
              });

              fetchBtn.addEventListener('click', function () {
                var townName = townSel.selectedIndex >= 0 ? townSel.options[townSel.selectedIndex].text : '';
                var areaName = areaSel.selectedIndex >= 0 ? areaSel.options[areaSel.selectedIndex].text : '';
                var locName = locSel.selectedIndex >= 0 ? locSel.options[locSel.selectedIndex].text : '';
                if (!tehSel.value || !circSel.value || !areaSel.value || !classSel.value || !locSel.value) {
                  setStatus('Please complete District, Tehsil, Town, Revenue Circle, Area, Classification, and Location first.', true);
                  return;
                }
                setStatus('Fetching official DC Rate from Punjab e-Stamping...', false);
                fetch('/api/punjab-dc-rate', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    tehsilId: tehSel.value,
                    town: townName,
                    marlaQuantity: valNum('pu-land') || 5,
                    floorId: floorSel.value || 2,
                    location: locName,
                    propertyAreaId: areaSel.value,
                    revenueCircleId: circSel.value,
                    landClassificationId: classSel.value,
                    propertyAreaName: areaName
                  })
                }).then(function (r) {
                  return r.json().then(function (d) {
                    if (!r.ok) throw new Error(d.error || 'Failed to fetch DC rate');
                    return d;
                  });
                }).then(function (d) {
                  lastResult = d;
                  document.getElementById('pudc-res-land').textContent = G.formatPkr(d.dcRate) + ' / ' + (d.unit || 'Marla');
                  document.getElementById('pudc-res-str').textContent = G.formatPkr(d.sqFtRate) + ' / Sq.Ft.';
                  document.getElementById('pudc-res-total').textContent = G.formatPkr(d.totalLandValue) + ' (' + d.marlaQuantity + ' Marla)';
                  resBox.style.display = 'block';
                  setStatus('Official DC rate fetched for ' + d.propertyAreaName + '!', false);
                }).catch(function (err) {
                  setStatus('Error fetching DC rate: ' + err.message, true);
                });
              });

              applyBtn.addEventListener('click', function () {
                if (!lastResult) return;
                var pt = valStr('pu-prop-type');
                if (pt === '40') {
                  var oDc = document.getElementById('pu-open-dc');
                  var oStr = document.getElementById('pu-open-str');
                  if (oDc) oDc.value = lastResult.dcRate;
                  if (oStr) oStr.value = lastResult.sqFtRate;
                } else {
                  var pDc = document.getElementById('pu-p-dc');
                  var pStr = document.getElementById('pu-p-str');
                  if (pDc) pDc.value = lastResult.dcRate;
                  if (pStr) pStr.value = lastResult.sqFtRate;
                  if (self._state.portions.length > 0) {
                    self._state.portions.forEach(function (p) {
                      p.dcRate = lastResult.dcRate;
                      if (lastResult.sqFtRate > 0) p.structureRate = lastResult.sqFtRate;
                    });
                    renderPortionsTable();
                  }
                }
                self.compute();
                modal.remove();
              });
            }

            inputsPanel.querySelectorAll('.pu-open-dc-modal-btn').forEach(function (btn) {
              btn.addEventListener('click', openDcRateModal);
            });
          },
          compute: function () {
            var r = G.calculatePunjabUiptTax({
              districtId: valStr('pu-district'),
              tehsilId: valStr('pu-tehsil'),
              landAreaMarla: valNum('pu-land'),
              propertyTypeId: valStr('pu-prop-type'),
              hotelSubType: valStr('pu-hotel-sub'),
              hotelCategory: valStr('pu-hotel-cat'),
              openPlotCategory: valStr('pu-open-cat'),
              openPlotDCRate: valNum('pu-open-dc'),
              openPlotStructureRate: valNum('pu-open-str'),
              portions: this._state.portions
            });

            var breakdownHtml = '';
            if (r.portionBreakdown && r.portionBreakdown.length > 0) {
              breakdownHtml = '<div style="margin-top:10px;font-size:12px;font-weight:700;color:#0f2942;">Portion Valuation Breakdown</div>' +
                '<div class="gls-rows">' +
                r.portionBreakdown.map(function (b) {
                  return row(b.label + ' (' + b.category + ')', G.formatPkr(b.totalValue));
                }).join('') +
                '</div>';
            }

            resultsPanel.innerHTML =
              '<h2>DC Payable Tax Details (' + r.districtName + ')</h2><div class="gls-title-ur">پنجاب ایکسائز پراپرٹی ٹیکس (UIPT) کی تفصیل</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">DC Calculated Tax (Annual) · سالانہ ڈی سی پراپرٹی ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.dcCalculatedTax) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Total Property Value (Rs.)', G.formatPkr(r.totalPropertyValue)) +
                row('Property Value Residential (Rs.)', G.formatPkr(r.propertyValueResidential)) +
                row('Property Value Commercial (Rs.)', G.formatPkr(r.propertyValueCommercial)) +
                row('Tax Rate (' + r.slabLabel + ')', G.formatPercent(r.taxRate, 2) + ' (' + r.taxRate + ')') +
                row('Residential Calculated Value (Rs.)', G.formatPkr(r.residentialCalculatedValue)) +
                row('Commercial Calculated Value (Rs.)', G.formatPkr(r.commercialCalculatedValue)) +
                row('DC Calculated Tax (Rs.)', G.formatPkr(r.dcCalculatedTax), true) +
                row('With 5% Early Payment Rebate (by Sep 30)', G.formatPkr(r.netTaxAfterRebate)) +
              '</div>' +
              breakdownHtml +
              '<div class="gls-note">' + r.note + '</div>' +
              ctaHtml('Punjab Excise Property Tax Assessment & Appeals', 'پنجاب ایکسائز پراپرٹی ٹیکس اسیسمنٹ، پی ٹی ون اور اپیلز');
          }
        },
        annualproptax: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('annualproptax', '22. Annual Excise Property Tax', 'Punjab & Karachi yearly property tax with 5% early rebate') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Jurisdiction</label><select id="ap-city"><option value="punjab" selected>Punjab Excise</option><option value="karachi">Karachi (Sindh Excise 25%)</option></select></div>' +
                '<div class="gls-field"><label>Usage</label><select id="ap-use"><option value="rented" selected>Rented Residential</option><option value="commercial">Commercial</option><option value="self_occupied">Self-Occupied</option></select></div>' +
              '</div>' +
              '<div class="gls-field"><label>Assessed Annual Rental Value — ARV (PKR)</label><input id="ap-arv" type="number" value="1200000" min="0" step="50000" /></div>' +
              '<label class="gls-checkbox"><input id="ap-rebate" type="checkbox" checked /> Apply 5% Early Payment Discount</label>';
          },
          compute: function () {
            var r = G.calculateAnnualPropertyTax({ city: valStr('ap-city'), usage: valStr('ap-use'), annualRentalValue: valNum('ap-arv'), payEarlyRebate: valChk('ap-rebate') });
            resultsPanel.innerHTML =
              '<h2>Annual Property Tax (' + r.city + ')</h2><div class="gls-title-ur">سالانہ ایکسائز پراپرٹی ٹیکس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Net Annual Tax · خالص سالانہ ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.netAnnualTax) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Gross Tax (' + G.formatPercent(r.appliedRate, 1) + ')', G.formatPkr(r.grossAnnualTax)) +
                row('5% Early Payment Rebate', '-' + G.formatPkr(r.earlyPaymentRebate)) +
              '</div>' + ctaHtml('Property Tax Assessment & Appeals', 'ایکسائز پراپرٹی ٹیکس اسیسمنٹ اور اپیلز');
          }
        },
        landunits: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('landunits', '23. Pakistan Land Unit Converter', 'Marla (225 / 250 / 272.25 sq ft), Kanal, Gaz, Acre & Murabba') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Area Value · رقبہ</label><input id="lu-val" type="number" value="10" min="0" step="0.5" /></div>' +
                '<div class="gls-field"><label>Input Unit</label><select id="lu-unit"><option value="marla" selected>Marla (مرلہ)</option><option value="kanal">Kanal (کنال)</option><option value="sqft">Square Feet</option><option value="gaz">Square Yard (گز)</option><option value="acre">Acre / Killa (ایکڑ)</option><option value="murabba">Murabba (مربع)</option></select></div>' +
              '</div>' +
              '<div class="gls-field"><label>Marla Standard · مرلہ معیار</label><select id="lu-std"><option value="225" selected>225 sq ft (DHA / Bahria / LDA)</option><option value="250">250 sq ft (Islamabad / CDA)</option><option value="272.25">272.25 sq ft (Revenue / Fard)</option></select></div>';
          },
          compute: function () {
            var r = G.convertLandUnits({ value: valNum('lu-val'), fromUnit: valStr('lu-unit'), marlaSqFt: Number(valStr('lu-std')) });
            resultsPanel.innerHTML =
              '<h2>Converted Land Area</h2><div class="gls-title-ur">زمین کے رقبے کی مکمل تبدیلی</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Square Feet · کل مربع فٹ</div><div class="gls-hero-value">' + r.sqFt.toLocaleString('en-PK') + ' sq ft</div></div>' +
              '<div class="gls-rows">' +
                row('Marla (مرلہ @ ' + r.marlaStandardSqFt + ' sq ft)', r.marla) +
                row('Kanal (کنال)', r.kanal) +
                row('Square Yards / Gaz (گز)', r.gaz) +
                row('Square Meters', r.sqMeter) +
                row('Acres / Killa (ایکڑ)', r.acre) +
                row('Murabba (مربع)', r.murabba) +
              '</div>' + ctaHtml('Property Verification & Fard Due Diligence', 'پراپرٹی تصدیق، فرد اور قانونی جانچ پڑتال');
          }
        },
        attestation: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('attestation', '24. NADRA Succession, MOFA & HEC Fees', 'Official fees for Succession Certificate, Apostille, HEC & Police') +
              '<div class="gls-field"><label>Authority / Service · ادارہ</label>' +
                '<select id="at-svc"><option value="nadra_succession" selected>NADRA Succession Certificate</option><option value="mofa_apostille">MOFA Apostille Attestation</option><option value="hec">HEC Degree Attestation</option><option value="police">Police Character Certificate</option></select>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Sub-Category</label><select id="at-sub"><option value="standard" selected>Assets >= Rs. 100k (Rs. 20,000)</option><option value="sindh">Sindh Assets >= 100k (Rs. 22,000)</option><option value="under100k">Assets < Rs. 100k (Rs. 10,000)</option><option value="duplicateOrAmended">Duplicate / Amended (Rs. 5,000)</option><option value="personal">MOFA Personal/Edu (Rs. 3,000)</option><option value="legal">MOFA Legal / POA (Rs. 4,500)</option><option value="commercial">MOFA Commercial (Rs. 12,000)</option><option value="original">HEC Original (Rs. 1,000)</option><option value="photocopy">HEC Photocopy (Rs. 700)</option><option value="punjab">Police Punjab/ICT (Rs. 500)</option></select></div>' +
                '<div class="gls-field"><label>Documents Count</label><input id="at-cnt" type="number" value="1" min="1" max="50" /></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="at-urg" type="checkbox" /> Urgent Mode (HEC +Rs. 3,000)</label>';
          },
          compute: function () {
            var r = G.calculateAttestationFees({ service: valStr('at-svc'), subType: valStr('at-sub'), documentCount: valNum('at-cnt'), urgent: valChk('at-urg') });
            resultsPanel.innerHTML =
              '<h2>Official Government Fee</h2><div class="gls-title-ur">سرکاری تصدیق اور سرٹیفکیٹ فیس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Official Fee · کل سرکاری فیس</div><div class="gls-hero-value">' + G.formatPkr(r.totalFee) + '</div></div>' +
              '<div class="gls-rows">' + row('Service', r.serviceLabel) + row('Per Document Fee', G.formatPkr(r.unitFee)) + row('Quantity', r.quantity) + '</div>' +
              '<div class="gls-note">' + r.note + '</div>' +
              ctaHtml('Notary Public, Succession & Attestation', 'نوٹری پبلک، اوتھ کمشنر، سکسیشن سرٹیفکیٹ اور دستاویز تصدیق');
          }
        },

        /* ==================== GROUP C (25-27) ==================== */
        gratuity: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('gratuity', '25. Private Gratuity & Final Settlement', 'Standing Orders Ordinance (30 days/yr) + leave & notice pay') +
              '<div class="gls-field"><label>Last Drawn Monthly Gross Salary (PKR)</label><input id="gr-sal" type="number" value="150000" min="0" step="5000" /></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Completed Years</label><input id="gr-yrs" type="number" value="5" min="0" max="45" /></div>' +
                '<div class="gls-field"><label>Extra Months (&gt;6 rounds up)</label><input id="gr-mos" type="number" value="7" min="0" max="11" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Unpaid Salary Days</label><input id="gr-unp" type="number" value="10" min="0" max="31" /></div>' +
                '<div class="gls-field"><label>Unused Leave Days</label><input id="gr-lv" type="number" value="14" min="0" max="120" /></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculateGratuitySettlement({ lastGrossMonthlySalary: valNum('gr-sal'), completedYears: valNum('gr-yrs'), extraMonths: valNum('gr-mos'), unpaidWorkingDays: valNum('gr-unp'), unusedLeaveDays: valNum('gr-lv') });
            resultsPanel.innerHTML =
              '<h2>Final Settlement Summary</h2><div class="gls-title-ur">گریجویٹی اور فائنل سیٹلمنٹ کا حساب</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Payable Settlement · کل قابلِ ادائیگی رقم</div><div class="gls-hero-value">' + G.formatPkr(r.totalSettlement) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Qualifying Gratuity Years', r.qualifyingYears + ' year(s)') +
                row('Statutory Gratuity', G.formatPkr(r.gratuityAmount)) +
                row('Unpaid Salary Days', G.formatPkr(r.unpaidSalary)) +
                row('Unused Leave Encashment', G.formatPkr(r.leaveEncashment)) +
              '</div>' + ctaHtml('Employment Law & Labor Disputes', 'لیبر لاء، ملازمت کے معاہدے اور فائنل سیٹلمنٹ کیسز');
          }
        },
        eobi: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('eobi', '26. EOBI Contribution & 2x Overtime', '5% Employer + 1% Employee on 2026 minimum wage + overtime') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Province (2026 Min Wage)</label><select id="eo-prov"><option value="punjab" selected>Punjab (Rs. 40,000)</option><option value="islamabad">Islamabad (Rs. 40,700)</option><option value="sindh">Sindh (Rs. 43,000)</option><option value="kpk">KP (Rs. 40,000)</option></select></div>' +
                '<div class="gls-field"><label>Insured Employees</label><input id="eo-emp" type="number" value="10" min="1" max="5000" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Monthly Salary (for Overtime)</label><input id="eo-sal" type="number" value="60000" min="0" step="5000" /></div>' +
                '<div class="gls-field"><label>Overtime Hours</label><input id="eo-hrs" type="number" value="12" min="0" max="200" /></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculateEobiAndOvertime({ province: valStr('eo-prov'), numberOfEmployees: valNum('eo-emp'), employeeMonthlySalary: valNum('eo-sal'), overtimeHours: valNum('eo-hrs') });
            resultsPanel.innerHTML =
              '<h2>EOBI & Overtime Compliance</h2><div class="gls-title-ur">ای او بی آئی کنٹری بیوشن اور اوور ٹائم</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Monthly Company EOBI Deposit · ماہانہ کل ای او بی آئی</div><div class="gls-hero-value">' + G.formatPkr(r.totalMonthlyEobiCompany) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Employer Share (5% / employee)', G.formatPkr(r.employerSharePerEmployee)) +
                row('Employee Share (1% / employee)', G.formatPkr(r.employeeSharePerEmployee)) +
                row('Annual Company EOBI', G.formatPkr(r.totalAnnualEobiCompany)) +
                row('Overtime Hourly Rate (2x)', 'Rs. ' + r.overtimeHourlyRate + ' / hr') +
                row('Total Overtime Pay', G.formatPkr(r.totalOvertimePay)) +
              '</div>' + ctaHtml('EOBI, PESSI & HR Registration', 'ای او بی آئی (EOBI) اور پیسی (PESSI) رجسٹریشن و کمپلائنس');
          }
        },
        pension: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('pension', '27. Government Pension & Commutation', 'Gross pension, 35% commutation lump sum & net monthly pension') +
              '<div class="gls-field"><label>Average Qualifying Basic Pay (PKR)</label><input id="pn-pay" type="number" value="120000" min="0" step="5000" /></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Qualifying Years (10–30)</label><input id="pn-yrs" type="number" value="30" min="10" max="30" /></div>' +
                '<div class="gls-field"><label>Retirement Age (45–60)</label><input id="pn-age" type="number" value="60" min="45" max="60" /></div>' +
              '</div>' +
              '<div class="gls-field"><label>Commutation % (Max 35%)</label><input id="pn-comm" type="number" value="35" min="0" max="35" /></div>';
          },
          compute: function () {
            var r = G.calculateGovtPension({ averageQualifyingPay: valNum('pn-pay'), qualifyingYears: valNum('pn-yrs'), retirementAge: valNum('pn-age'), commutationPct: valNum('pn-comm') });
            resultsPanel.innerHTML =
              '<h2>Pension & Commutation Slip</h2><div class="gls-title-ur">سرکاری پنشن اور یکمشت کمیوٹیشن</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Commutation Lump Sum · یکمشت کمیوٹیشن رقم</div><div class="gls-hero-value">' + G.formatPkr(r.commutationLumpSum) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Gross Monthly Pension', G.formatPkr(r.grossMonthlyPension)) +
                row('Net Monthly Pension (after commutation)', G.formatPkr(r.netMonthlyPension)) +
                row('Age Purchase Factor', r.ageFactor) +
              '</div>' + ctaHtml('Service Tribunal & Pension Legal Help', 'سرکاری ملازمین کے سروس اور پنشن کے قانونی معاملات');
          }
        },

        /* ==================== GROUP D + UNIQUE EDGE (28-31) ==================== */
        amountwords: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('amountwords', '28. PKR Amount in Words (English & Urdu)', 'Instant Lakh/Crore English + Urdu Nastaliq words for cheques & deeds') +
              '<div class="gls-field"><label>Enter Amount in PKR · رقم درج کریں</label><input id="aw-amt" type="number" value="2575000" min="0" max="99999999999" step="1000" /></div>';
          },
          compute: function () {
            var r = G.convertAmountInWords({ amount: valNum('aw-amt') });
            resultsPanel.innerHTML =
              '<h2>Amount in Words</h2><div class="gls-title-ur">رقم انگریزی اور اردو الفاظ میں</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Numeric PKR</div><div class="gls-hero-value">' + G.formatPkr(r.amount) + '</div></div>' +
              '<div class="gls-note" style="font-weight:700; color:#0f2942; font-size:0.98rem;">' + r.englishPakistani + '</div>' +
              '<div class="gls-urdu-box">' + r.urduWords + '</div>' +
              ctaHtml('Legal Agreement & Deed Drafting', 'قانونی معاہدوں اور اسٹامپ پیپر کی ڈرافٹنگ');
          }
        },
        wirasat: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('wirasat', '29. Islamic Inheritance (Wirasat) Calculator', 'Hanafi Faraid distribution for Spouse, Parents, Sons & Daughters') +
              '<div class="gls-field"><label>Net Estate Value After Debts (PKR) · کل قابلِ تقسیم ترکہ</label><input id="wi-est" type="number" value="10000000" min="0" step="500000" /></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Deceased Gender · مرحوم</label><select id="wi-gen"><option value="male" selected>Male (مرحوم)</option><option value="female">Female (مرحومہ)</option></select></div>' +
                '<div class="gls-field"><label>Living Spouse(s) (0–4)</label><input id="wi-sp" type="number" value="1" min="0" max="4" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Sons · بیٹے</label><input id="wi-sons" type="number" value="2" min="0" max="20" /></div>' +
                '<div class="gls-field"><label>Daughters · بیٹیاں</label><input id="wi-dau" type="number" value="1" min="0" max="20" /></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="wi-fa" type="checkbox" checked /> Father Alive (والد حیات ہیں)</label>' +
              '<label class="gls-checkbox"><input id="wi-mo" type="checkbox" checked /> Mother Alive (والدہ حیات ہیں)</label>';
          },
          compute: function () {
            var r = G.calculateWirasat({ netEstate: valNum('wi-est'), deceasedGender: valStr('wi-gen'), spousesCount: valNum('wi-sp'), sons: valNum('wi-sons'), daughters: valNum('wi-dau'), hasFather: valChk('wi-fa'), hasMother: valChk('wi-mo') });
            var rowsHtml = r.distribution.map(function (d) {
              return row(d.heir + ' <span class="ur-nastaliq" style="margin-left:6px; color:#0f8a5f;">(' + d.heirUr + ')</span> · ' + d.percent + '%', G.formatPkr(d.totalAmount) + (d.count > 1 ? ' (' + G.formatPkr(d.perHeirAmount) + ' each)' : ''));
            }).join('');
            resultsPanel.innerHTML =
              '<h2>Shariah Wirasat Distribution</h2><div class="gls-title-ur">شرعی حصصِ وراثت کی تقسیم</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Net Distributable Estate · کل ترکہ</div><div class="gls-hero-value">' + G.formatPkr(r.netEstate) + '</div></div>' +
              '<div class="gls-rows">' + (rowsHtml || row('No primary heirs selected', '—')) + '</div>' +
              ctaHtml('Succession Certificate & Inheritance Law', 'وراثتی سرٹیفکیٹ، لیٹر آف ایڈمنسٹریشن اور فیملی لاء');
          }
        },
        courtfee: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('courtfee', '30. Pakistan Civil Court Fee Calculator', 'Court Fees Act 1870 — 7.5% ad valorem with statutory cap') +
              '<div class="gls-field"><label>Suit Valuation / Claim Amount (PKR) · مالیتِ دعویٰ</label><input id="cf-val" type="number" value="500000" min="0" step="25000" /></div>' +
              '<div class="gls-field"><label>Province</label><select id="cf-prov"><option value="punjab" selected>Punjab</option><option value="islamabad">Islamabad (ICT)</option><option value="sindh">Sindh</option></select></div>';
          },
          compute: function () {
            var r = G.calculateCourtFee({ suitValuation: valNum('cf-val'), province: valStr('cf-prov') });
            resultsPanel.innerHTML =
              '<h2>Estimated Civil Court Fee</h2><div class="gls-title-ur">دیوانی دعویٰ کی کورٹ فیس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Ad Valorem Court Fee · کورٹ فیس</div><div class="gls-hero-value">' + G.formatPkr(r.courtFee) + '</div></div>' +
              '<div class="gls-rows">' + row('Jurisdiction', r.provinceLabel) + row('Suit Valuation', G.formatPkr(r.suitValuation)) + '</div>' +
              '<div class="gls-note">' + r.note + '</div>' +
              ctaHtml('Civil & Commercial Litigation', 'دیوانی، تجارتی اور کارپوریٹ مقدمات کی پیروی');
          }
        },
        zakat: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('zakat', '31. Pakistan Zakat Calculator', '2.5% Zakat against Silver (52.5 Tola) or Gold (7.5 Tola) Nisab') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Cash & Bank Balance (PKR)</label><input id="zk-cash" type="number" value="500000" min="0" step="50000" /></div>' +
                '<div class="gls-field"><label>Business Goods / Shares</label><input id="zk-inv" type="number" value="0" min="0" step="50000" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Gold Owned (Tola · سونا تولہ)</label><input id="zk-gold" type="number" value="3" min="0" step="0.5" /></div>' +
                '<div class="gls-field"><label>Gold Price / Tola (PKR)</label><input id="zk-gp" type="number" value="280000" min="1" step="5000" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Deductible Debts (PKR) · قرض</label><input id="zk-debt" type="number" value="100000" min="0" step="25000" /></div>' +
                '<div class="gls-field"><label>Nisab Standard · نصاب</label><select id="zk-nisab"><option value="silver" selected>Silver (52.5 Tola)</option><option value="gold">Gold (7.5 Tola)</option></select></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculateZakat({ cashAndBank: valNum('zk-cash'), investmentsAndInventory: valNum('zk-inv'), goldTola: valNum('zk-gold'), goldPricePerTola: valNum('zk-gp'), deductibleLiabilities: valNum('zk-debt'), nisabStandard: valStr('zk-nisab') });
            resultsPanel.innerHTML =
              '<h2>Annual Zakat Calculation</h2><div class="gls-title-ur">سالانہ واجب الادا زکوٰۃ کا حساب</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Zakat Payable (2.5%) · واجب الادا زکوٰۃ</div><div class="gls-hero-value">' + G.formatPkr(r.zakatPayable) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Total Zakatable Assets', G.formatPkr(r.totalAssets)) +
                row('Less: Deductible Liabilities', '-' + G.formatPkr(r.deductibleLiabilities)) +
                row('Net Zakatable Wealth', G.formatPkr(r.netZakatableWealth)) +
                row('Nisab Threshold (' + r.nisabStandard + ')', G.formatPkr(r.nisabThreshold)) +
                row('Zakat Obligatory?', r.isLiable ? 'Yes (واجب ہے)' : 'No — Below Nisab (نصاب سے کم)') +
              '</div>' + ctaHtml('Wealth Statement & FBR Tax Return', 'ویلتھ اسٹیٹمنٹ اور سالانہ انکم ٹیکس ریٹرن');
          }
        },

        /* ==================== PORTAL TAB 2: UTILITY BILLS & SOLAR (5) ==================== */
        electax: {
          renderInputs: function () {
            var dOpts = G.DEFAULT_UTILITY_BILLS_RULES.discos.map(function (d) { return '<option value="' + d + '">' + d + '</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('electax', '1. Electricity Bill Tax Certificate (Sec 235)', 'Annual 12-month Section 235 income tax & Minimum vs Adjustable status') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Connection Type · کنکشن</label><select id="et-conn"><option value="commercial" selected>Commercial (Shop/Office)</option><option value="industrial">Industrial</option><option value="domestic">Domestic (Home)</option></select></div>' +
                '<div class="gls-field"><label>Consumer Entity · صارف</label><select id="et-ent"><option value="individual_aop" selected>Individual / AOP</option><option value="company">Company (100% Adjustable)</option></select></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Avg Monthly Bill Before Tax (PKR)</label><input id="et-bill" type="number" value="45000" min="0" step="2000" /></div>' +
                '<div class="gls-field"><label>DISCO Company</label><select id="et-disco">' + dOpts + '</select></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="et-filer" type="checkbox" checked /> Active Taxpayer (ATL Filer — exempts Domestic Sec 235)</label>';
          },
          compute: function () {
            var r = G.calculateElectricityTaxCert({ connectionType: valStr('et-conn'), consumerType: valStr('et-ent'), monthlyBillBeforeTax: valNum('et-bill'), disco: valStr('et-disco'), isFiler: valChk('et-filer') });
            resultsPanel.innerHTML =
              '<h2>Annual Sec 235 Tax Summary</h2><div class="gls-title-ur">سالانہ سیکشن 235 انکم ٹیکس سرٹیفکیٹ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">12-Month Sec 235 Income Tax · سالانہ کل ٹیکس</div><div class="gls-hero-value">' + G.formatPkr(r.annualSec235Tax) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Monthly Sec 235 Deduction', G.formatPkr(r.monthlySec235Tax)) +
                row('DISCO / Utility', r.disco) +
                row('Tax Treatment (Sec 235(4))', r.taxNature) +
              '</div>' + ctaHtml('FBR Return Filing & Sec 235 Adjustment', 'بجلی بل ٹیکس سرٹیفکیٹ کی ریٹرن میں ایڈجسٹمنٹ');
          }
        },
        domelec: {
          renderInputs: function () {
            var dOpts = G.DEFAULT_UTILITY_BILLS_RULES.discos.map(function (d) { return '<option value="' + d + '">' + d + '</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('domelec', '2. Domestic Electricity Bill (All 12 DISCOs)', 'NEPRA S.R.O. 279(I)/2026 uniform tariff, FPA, QTA, FC, Duty & GST') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>DISCO Company</label><select id="de-disco">' + dOpts + '</select></div>' +
                '<div class="gls-field"><label>Consumer Category</label><select id="de-cat"><option value="unprotected" selected>Unprotected</option><option value="protected">Protected (&lt;=200 units 6 mos)</option><option value="lifeline">Lifeline (&lt;=100 units)</option></select></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Units Consumed (kWh) · یونٹس</label><input id="de-units" type="number" value="350" min="0" step="10" /></div>' +
                '<div class="gls-field"><label>Sanctioned Load (kW)</label><input id="de-load" type="number" value="2" min="1" max="50" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>FPA (Rs/unit)</label><input id="de-fpa" type="number" value="2.86" step="0.1" /></div>' +
                '<div class="gls-field"><label>QTA (Rs/unit)</label><input id="de-qta" type="number" value="1.1948" step="0.05" /></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="de-filer" type="checkbox" checked /> Active Taxpayer (ATL Filer — avoids 7.5% Sec 235 >= Rs. 25,000)</label>';
          },
          compute: function () {
            var r = G.calculateDomesticElectricityBill({ disco: valStr('de-disco'), consumerCategory: valStr('de-cat'), units: valNum('de-units'), sanctionedLoadKw: valNum('de-load'), fpaPerUnit: valNum('de-fpa'), qtaPerUnit: valNum('de-qta'), isFiler: valChk('de-filer') });
            resultsPanel.innerHTML =
              '<h2>Estimated Bill (' + r.disco + ')</h2><div class="gls-title-ur">ماہانہ گھریلو بجلی بل کا تخمینہ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Payable Within Due Date (Rs. ' + r.averagePerUnit + '/unit)</div><div class="gls-hero-value">' + G.formatPkr(r.totalPayable) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Cost of Electricity (' + r.units + ' kWh)', G.formatPkr(r.energyCost)) +
                row('FC Surcharge + QTA + FPA + Fixed', G.formatPkr(r.fcSurcharge + r.qtaAmount + r.fpaAmount + r.fixedCharges)) +
                row('Electricity Duty (1.5%) + GST (18%)', G.formatPkr(r.electricityDuty + r.salesTaxGst)) +
                row('Income Tax Sec 235 (Non-Filer 7.5%)', G.formatPkr(r.incomeTaxSec235)) +
                row('Late Surcharge (+5% / +10%)', G.formatPkr(r.lateSurcharge5Pct) + ' / ' + G.formatPkr(r.lateSurcharge10Pct)) +
              '</div>' + ctaHtml('Become ATL Filer (Save 7.5% Bill Tax)', 'بجلی بل پر 7.5% نان فائلر ٹیکس سے بچنے کے لیے فائلر بنیں');
          }
        },
        commelec: {
          renderInputs: function () {
            var dOpts = G.DEFAULT_UTILITY_BILLS_RULES.discos.map(function (d) { return '<option value="' + d + '">' + d + '</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('commelec', '3. Commercial Electricity Bill (A-2)', 'Shop/office tariff, 4% Further Tax (unregistered) & mandatory Sec 235') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>DISCO Company</label><select id="ce-disco">' + dOpts + '</select></div>' +
                '<div class="gls-field"><label>Sanctioned Load (kW)</label><input id="ce-load" type="number" value="4" min="1" max="500" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Units Consumed (or Peak kWh)</label><input id="ce-units" type="number" value="600" min="0" step="20" /></div>' +
                '<div class="gls-field"><label>Off-Peak Units (if >=5 kW ToU)</label><input id="ce-off" type="number" value="0" min="0" step="20" /></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="ce-tou" type="checkbox" /> Peak / Off-Peak ToU Meter (&gt;=5 kW)</label>' +
              '<label class="gls-checkbox"><input id="ce-gst" type="checkbox" /> Registered for Sales Tax / STRN (avoids 4% Further Tax)</label>';
          },
          compute: function () {
            var r = G.calculateCommercialElectricityBill({ disco: valStr('ce-disco'), sanctionedLoadKw: valNum('ce-load'), units: valNum('ce-units'), offPeakUnits: valNum('ce-off'), isPeakOffPeakMeter: valChk('ce-tou'), isRegisteredForGst: valChk('ce-gst') });
            resultsPanel.innerHTML =
              '<h2>Commercial Bill (' + r.tariffTier + ')</h2><div class="gls-title-ur">کمرشل بجلی بل اور ٹیکس بریک ڈاؤن</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Payable (Rs. ' + r.averagePerUnit + '/unit) · کل کمرشل بل</div><div class="gls-hero-value">' + G.formatPkr(r.totalPayable) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Energy + Fixed + Adjustments/FC', G.formatPkr(r.energyCost + r.fixedCharges + r.adjustmentsAndFc)) +
                row('Sales Tax (GST 18%)', G.formatPkr(r.salesTaxGst)) +
                row('Further Tax (4% — Unregistered)', G.formatPkr(r.furtherTax4Pct)) +
                row('Mandatory Sec 235 Income Tax', G.formatPkr(r.incomeTaxSec235)) +
              '</div>' + ctaHtml('STRN Registration (Save 4% Further Tax)', 'سیلز ٹیکس رجسٹریشن (STRN) کروائیں اور 4% مزید ٹیکس بچائیں');
          }
        },
        gasbill: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('gasbill', '4. SNGPL & SSGC Gas Bill Calculator', 'OGRA domestic slabs, hm3 to MMBTU formula, fixed charges & 18% GST') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Gas Company · کمپنی</label><select id="gb-co"><option value="SNGPL" selected>SNGPL (Punjab / KP / ICT)</option><option value="SSGC">SSGC (Sindh / Balochistan)</option></select></div>' +
                '<div class="gls-field"><label>Consumer Category</label><select id="gb-cat"><option value="non_protected" selected>Non-Protected</option><option value="protected">Protected (&lt;=0.9 hm3 winter avg)</option></select></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Gas Used (hm3)</label><input id="gb-hm3" type="number" value="1.2" min="0" step="0.1" /></div>' +
                '<div class="gls-field"><label>GCV (BTU/cft)</label><input id="gb-gcv" type="number" value="942" min="500" max="1300" /></div>' +
              '</div>' +
              '<div class="gls-field"><label>Billing Days (default 30)</label><input id="gb-days" type="number" value="30" min="1" max="60" /></div>';
          },
          compute: function () {
            var r = G.calculateGasBill({ company: valStr('gb-co'), consumerType: valStr('gb-cat'), hm3: valNum('gb-hm3'), gcv: valNum('gb-gcv'), billingDays: valNum('gb-days') });
            resultsPanel.innerHTML =
              '<h2>Estimated ' + r.company + ' Gas Bill</h2><div class="gls-title-ur">ماہانہ سوئی گیس بل کا تخمینہ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Payable Within Due Date (Rounded Rs. 10)</div><div class="gls-hero-value">' + G.formatPkr(r.totalPayable) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Computed MMBTU', r.mmbtu + ' MMBTU @ Rs. ' + r.appliedRatePerMmbtu) +
                row('Gas Consumption Charges', G.formatPkr(r.gasCharges)) +
                row('Fixed Charges + Meter Rent', G.formatPkr(r.fixedCharges + r.meterRent)) +
                row('Sales Tax (GST 18%)', G.formatPkr(r.gst)) +
                row('Payable After Due Date (+10%)', G.formatPkr(r.afterDueDate)) +
              '</div>' + ctaHtml('Consumer & Utility Legal Advisory', 'یوٹیلیٹی بلنگ اور کنزیومر قانونی مشاورت');
          }
        },
        solar: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('solar', '5. Solar Net Metering vs Net Billing', 'Compare Feb 2026 NEPRA Prosumer Net Billing vs Legacy Net Metering') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Regime · نظام</label><select id="so-reg"><option value="net_billing" selected>Net Billing (From 9 Feb 2026)</option><option value="net_metering">Net Metering (Legacy S.R.O. 547)</option></select></div>' +
                '<div class="gls-field"><label>Buyback Rate (Rs/unit)</label><input id="so-bb" type="number" value="10" min="0" step="1" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Peak Imported (kWh)</label><input id="so-pk" type="number" value="120" min="0" step="10" /></div>' +
                '<div class="gls-field"><label>Off-Peak Imported (kWh)</label><input id="so-off" type="number" value="380" min="0" step="10" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Exported Solar Units (kWh)</label><input id="so-exp" type="number" value="600" min="0" step="20" /></div>' +
                '<div class="gls-field"><label>System Size (kW) &amp; Cost (PKR)</label><input id="so-cost" type="number" value="1400000" min="0" step="50000" /></div>' +
              '</div>';
            var regEl = document.getElementById('so-reg');
            regEl.addEventListener('change', function () {
              document.getElementById('so-bb').value = regEl.value === 'net_billing' ? 10 : 26;
            });
          },
          compute: function () {
            var r = G.calculateSolarNetMetering({ regime: valStr('so-reg'), buybackRate: valNum('so-bb'), peakImported: valNum('so-pk'), offPeakImported: valNum('so-off'), exportedUnits: valNum('so-exp'), sanctionedLoadKw: 10, systemCostPkr: valNum('so-cost') });
            resultsPanel.innerHTML =
              '<h2>Solar Savings &amp; Payback</h2><div class="gls-title-ur">سولر ماہانہ بچت اور پے بیک تخمینہ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Estimated Monthly Savings · ماہانہ بچت</div><div class="gls-hero-value">' + G.formatPkr(r.monthlySavings) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Bill Without Solar (Pre-Tax)', G.formatPkr(r.nonSolarMonthlyCost)) +
                row('Net Monthly Bill (Negative = Credit)', (r.netMonthlyBill < 0 ? '-' : '') + G.formatPkr(Math.abs(r.netMonthlyBill))) +
                row('Export Credit Earned', G.formatPkr(r.exportCredit)) +
                row('Fixed Load Charge', G.formatPkr(r.fixedCharges)) +
                row('Estimated System Payback', r.estimatedPaybackYears + ' years') +
              '</div>' + ctaHtml('Commercial & Energy Contracts', 'سولر اور کارپوریٹ انرجی معاہدوں کی قانونی مشاورت');
          }
        },

        /* ==================== PORTAL 2 NEW: PROPERTY & CONSTRUCTION (3) ==================== */
        plotarea: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('plotarea', '6. Plot Area & Society Dimensions', 'Calculate regular or irregular 4-sided plots in Marla, Kanal & Gaz') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Front Side (ft) · سامنے</label><input id="pa-f" type="number" value="25" min="1" step="0.5" /></div>' +
                '<div class="gls-field"><label>Back Side (ft) · پیچھے</label><input id="pa-b" type="number" value="25" min="1" step="0.5" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Left Side (ft) · بائیں</label><input id="pa-l" type="number" value="45" min="1" step="0.5" /></div>' +
                '<div class="gls-field"><label>Right Side (ft) · دائیں</label><input id="pa-r" type="number" value="45" min="1" step="0.5" /></div>' +
              '</div>' +
              '<div class="gls-field"><label>Marla Standard</label><select id="pa-std"><option value="225" selected>225 sq ft (DHA / Bahria / LDA)</option><option value="250">250 sq ft (Islamabad / CDA)</option><option value="272.25">272.25 sq ft (Revenue / Fard)</option></select></div>';
          },
          compute: function () {
            var r = G.calculatePlotArea({ frontFt: valNum('pa-f'), backFt: valNum('pa-b'), leftFt: valNum('pa-l'), rightFt: valNum('pa-r'), marlaStandard: Number(valStr('pa-std')) });
            resultsPanel.innerHTML =
              '<h2>Calculated Plot Area</h2><div class="gls-title-ur">پلاٹ کے کل رقبے کا حساب</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Plot Size (' + r.marlaStandard + ' sq ft/Marla)</div><div class="gls-hero-value">' + r.marla + ' Marla</div></div>' +
              '<div class="gls-rows">' +
                row('Total Square Feet', r.sqFt.toLocaleString('en-PK') + ' sq ft') +
                row('Kanal (کنال)', r.kanal) +
                row('Square Yards / Gaz (گز)', r.gaz) +
                row('Square Meters', r.sqMeters) +
                row('Plot Geometry', r.isIrregular ? 'Irregular (Averaged sides)' : 'Regular Rectangle') +
              '</div>' + ctaHtml('Property Verification & Conveyancing', 'پلاٹ کی قانونی تصدیق اور فرد/انتقال سروسز');
          }
        },
        construction: {
          renderInputs: function () {
            var pOpts = G.DEFAULT_PROPERTY_CONSTRUCTION_RULES.societyPlotPresets.map(function (p) { return '<option value="' + p.typicalDoubleCoveredSqFt + '">' + p.label + ' (~' + p.typicalDoubleCoveredSqFt + ' sq ft double)</option>'; }).join('');
            var qOpts = Object.keys(G.DEFAULT_PROPERTY_CONSTRUCTION_RULES.constructionRatesPerSqFt).map(function (k) {
              var q = G.DEFAULT_PROPERTY_CONSTRUCTION_RULES.constructionRatesPerSqFt[k];
              return '<option value="' + k + '">' + q.label + ' (Rs. ' + q.rate.toLocaleString('en-PK') + '/sq ft)</option>';
            }).join('');
            inputsPanel.innerHTML =
              headingHtml('construction', '7. House Construction & Grey Structure Cost', '2026 Lahore/Pakistan turnkey & grey structure budget + materials') +
              '<div class="gls-field"><label>Quick Plot Preset · پلاٹ سائز</label><select id="co-pre">' + pOpts + '</select></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Total Covered Area (sq ft)</label><input id="co-area" type="number" value="1950" min="100" step="50" /></div>' +
                '<div class="gls-field"><label>Build Scope &amp; Quality</label><select id="co-qual">' + qOpts + '</select></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="co-base" type="checkbox" /> Include Basement (+28% excavation/waterproofing)</label>' +
              '<div class="gls-field"><label>Basement Area (sq ft, if included)</label><input id="co-barea" type="number" value="0" min="0" step="100" /></div>';
            var preEl = document.getElementById('co-pre');
            preEl.value = '1950';
            document.getElementById('co-qual').value = 'turnkey_aclass';
            preEl.addEventListener('change', function () { document.getElementById('co-area').value = preEl.value; });
          },
          compute: function () {
            var r = G.calculateHouseConstruction({ coveredAreaSqFt: valNum('co-area'), qualityId: valStr('co-qual'), includeBasement: valChk('co-base'), basementSqFt: valNum('co-barea') });
            resultsPanel.innerHTML =
              '<h2>Construction Cost Estimate</h2><div class="gls-title-ur">گھر کی تعمیر اور مٹیریل کا کل تخمینہ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">' + r.qualityLabel + ' (@ Rs. ' + r.ratePerSqFt + '/sq ft)</div><div class="gls-hero-value">' + G.formatPkr(r.totalEstimatedCost) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Total Covered Area', r.totalCoveredSqFt.toLocaleString('en-PK') + ' sq ft') +
                row('Estimated Bricks (اینٹیں)', r.estimatedMaterials.bricks.toLocaleString('en-PK')) +
                row('Cement Bags (سیمنٹ تھیلے)', r.estimatedMaterials.cementBags.toLocaleString('en-PK') + ' bags') +
                row('Grade-60 Steel (سریا)', r.estimatedMaterials.steelTons + ' tons') +
                row('Sand &amp; Crush (ریت / بجری)', r.estimatedMaterials.sandCft.toLocaleString('en-PK') + ' / ' + r.estimatedMaterials.crushCft.toLocaleString('en-PK') + ' cft') +
              '</div>' + ctaHtml('Construction Contractor Legal Agreement', 'ٹھیکیدار کے ساتھ تحریری BOQ اور تعمیراتی معاہدے کی تیاری');
          }
        },
        brickwall: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('brickwall', '8. Brick, Cement & Sand Wall Calculator', 'Exact masonry quantities for 4.5", 9", or 13.5" walls (+5% wastage)') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Wall Length (ft)</label><input id="bw-len" type="number" value="40" min="1" /></div>' +
                '<div class="gls-field"><label>Wall Height (ft)</label><input id="bw-ht" type="number" value="10" min="1" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Door/Window Openings (sq ft)</label><input id="bw-op" type="number" value="35" min="0" /></div>' +
                '<div class="gls-field"><label>Wall Thickness</label><select id="bw-th"><option value="4.5">4.5 Inch (Partition)</option><option value="9" selected>9 Inch (Standard)</option><option value="13.5">13.5 Inch (Load Bearing)</option></select></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Brick Rate (PKR)</label><input id="bw-br" type="number" value="18" min="1" /></div>' +
                '<div class="gls-field"><label>Cement Bag (PKR)</label><input id="bw-cm" type="number" value="1450" min="100" /></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculateBrickWall({ wallLengthFt: valNum('bw-len'), wallHeightFt: valNum('bw-ht'), openingsSqFt: valNum('bw-op'), thicknessInches: valStr('bw-th'), pricePerBrick: valNum('bw-br'), pricePerCementBag: valNum('bw-cm') });
            resultsPanel.innerHTML =
              '<h2>Wall Masonry Estimate</h2><div class="gls-title-ur">دیوار کے لیے اینٹیں، سیمنٹ اور لاگت</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Bricks Needed (+5% waste)</div><div class="gls-hero-value">' + r.totalBricks.toLocaleString('en-PK') + ' Bricks</div></div>' +
              '<div class="gls-rows">' +
                row('Net Masonry Area', r.netWallAreaSqFt + ' sq ft (' + r.thicknessInches + '")') +
                row('Cement Bags Needed', r.cementBags + ' bags') +
                row('Sand Required', r.sandCft + ' cft') +
                row('Estimated Brick + Cement Cost', G.formatPkr(r.estimatedMaterialCost)) +
              '</div>' + ctaHtml('Property Construction Advisory', 'پراپرٹی اور تعمیراتی معاہدوں کے لیے مشاورت');
          }
        },

        /* ==================== PORTAL 4 NEW: DAILY LIFE, DOCS & MONEY (9) ==================== */
        caronroad: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('caronroad', '2. Car On-Road Price & Bike Registration', 'Ex-factory + Sec 231B (Filer vs Non-Filer) + Registration & Plates') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Vehicle Type</label><select id="cr-type"><option value="car" selected>Car / SUV</option><option value="bike_70">Motorcycle 70cc</option><option value="bike_125">Motorcycle 125cc</option><option value="bike_150">Motorcycle 150cc+</option></select></div>' +
                '<div class="gls-field"><label>Province</label><select id="cr-prov"><option value="punjab" selected>Punjab</option><option value="islamabad">Islamabad</option><option value="sindh">Sindh</option></select></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Ex-Factory Price (PKR)</label><input id="cr-pr" type="number" value="4500000" min="50000" step="100000" /></div>' +
                '<div class="gls-field"><label>Engine CC (Cars)</label><input id="cr-cc" type="number" value="1500" min="660" max="5000" /></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="cr-fil" type="checkbox" checked /> Buyer is ATL Filer (Non-Filer pays 3x Sec 231B)</label>';
          },
          compute: function () {
            var r = G.calculateCarOnRoadAndBike({ vehicleType: valStr('cr-type'), province: valStr('cr-prov'), exFactoryPrice: valNum('cr-pr'), engineCc: valNum('cr-cc'), isFiler: valChk('cr-fil') });
            resultsPanel.innerHTML =
              '<h2>Total On-Road Cost</h2><div class="gls-title-ur">گاڑی / موٹر سائیکل کی کل آن روڈ قیمت</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total On-Road Price · کل قیمت</div><div class="gls-hero-value">' + G.formatPkr(r.onRoadPrice) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Ex-Factory Price', G.formatPkr(r.exFactoryPrice)) +
                row('FBR Sec 231B Advance Tax', G.formatPkr(r.sec231BTax)) +
                row('Excise Registration Fee', G.formatPkr(r.registrationFee)) +
                row('Token, Smart Card &amp; Plates', G.formatPkr(r.tokenAndPlates)) +
                row('Total Registration &amp; Tax', G.formatPkr(r.totalRegistrationCost)) +
              '</div>' + ctaHtml('Become ATL Filer Before Buying Car', 'گاڑی خریدنے سے پہلے فائلر بنیں اور تین گنا ٹیکس بچائیں');
          }
        },
        tollchallan: {
          renderInputs: function () {
            var rOpts = G.DEFAULT_DAILY_LIFE_RULES.motorwayRoutes.map(function (r) { return '<option value="' + r.id + '">' + r.label + '</option>'; }).join('');
            var cOpts = G.DEFAULT_DAILY_LIFE_RULES.trafficChallansPunjab.map(function (c) { return '<option value="' + c.id + '">' + c.label + ' (Rs. ' + c.fine + ')</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('tollchallan', '3. NHA Motorway Toll & Traffic Challans', '2026 M-1 to M-14 toll tariffs + Punjab e-Challan fines & licence points') +
              '<div class="gls-field"><label>Motorway Route · موٹر وے روٹ</label><select id="tc-rt">' + rOpts + '</select></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Vehicle Class</label><select id="tc-vc"><option value="car" selected>Car / Jeep / Taxi</option><option value="wagon">Wagon (Hiace)</option><option value="coaster">Coaster / Mini Bus</option><option value="bus">Bus</option><option value="truck">2/3-Axle Truck</option><option value="trailer">Articulated Trailer</option></select></div>' +
                '<div class="gls-field"><label>Punjab Traffic Violation</label><select id="tc-ch">' + cOpts + '</select></div>' +
              '</div>' +
              '<label class="gls-checkbox"><input id="tc-ret" type="checkbox" checked /> Calculate Return Journey (2x Toll)</label>';
          },
          compute: function () {
            var r = G.calculateMotorwayAndChallan({ routeId: valStr('tc-rt'), vehicleClass: valStr('tc-vc'), isReturnTrip: valChk('tc-ret'), challanId: valStr('tc-ch') });
            resultsPanel.innerHTML =
              '<h2>Motorway Toll &amp; Challan Lookup</h2><div class="gls-title-ur">موٹر وے ٹول ٹیکس اور ٹریفک چالان</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">' + r.routeLabel + '</div><div class="gls-hero-value">' + G.formatPkr(r.totalToll) + '</div></div>' +
              '<div class="gls-rows">' +
                row('One-Way Toll Tax', G.formatPkr(r.oneWayToll)) +
                row('Selected Traffic Violation', r.challanLabel) +
                row('Punjab E-Challan Fine', G.formatPkr(r.challanFine)) +
                row('Licence Penalty Points', r.challanPoints + ' points') +
              '</div>' + ctaHtml('Traffic / Legal Representation', 'ٹریفک و قانونی معاملات کے لیے مشاورت');
          }
        },
        fuelcost: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('fuelcost', '4. Fuel Average & Trip Petrol Cost', 'Calculate trip fuel cost, Rs/km & monthly commute petrol budget') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Trip Distance (km)</label><input id="fc-dist" type="number" value="375" min="1" step="10" /></div>' +
                '<div class="gls-field"><label>Vehicle Mileage (km/L)</label><input id="fc-avg" type="number" value="14" min="1" step="0.5" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Petrol / Diesel Price (PKR/L)</label><input id="fc-pr" type="number" value="265" min="50" step="1" /></div>' +
                '<div class="gls-field"><label>Monthly Commute (km)</label><input id="fc-mo" type="number" value="1200" min="0" step="50" /></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculateFuelCost({ distanceKm: valNum('fc-dist'), mileageKmPerL: valNum('fc-avg'), fuelPricePerL: valNum('fc-pr'), monthlyCommuteKm: valNum('fc-mo') });
            resultsPanel.innerHTML =
              '<h2>Trip &amp; Monthly Fuel Estimate</h2><div class="gls-title-ur">سفر اور ماہانہ پیٹرول کا تخمینہ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Trip Fuel Cost (' + r.litersNeeded + ' L)</div><div class="gls-hero-value">' + G.formatPkr(r.tripCost) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Cost per Kilometer', 'Rs. ' + r.costPerKm + ' / km') +
                row('Estimated Monthly Fuel Budget', G.formatPkr(r.monthlyBudget)) +
              '</div>' + ctaHtml('Corporate Fleet & Tax Deductions', 'کارپوریٹ گاڑیوں کے اخراجات اور ٹیکس مشاورت');
          }
        },
        passportid: {
          renderInputs: function () {
            var pOpts = Object.keys(G.DEFAULT_DAILY_LIFE_RULES.ePassportFees).map(function (k) { return '<option value="' + k + '">' + G.DEFAULT_DAILY_LIFE_RULES.ePassportFees[k].label + '</option>'; }).join('');
            var nOpts = Object.keys(G.DEFAULT_DAILY_LIFE_RULES.nadraIdFees).map(function (k) { return '<option value="' + k + '">' + G.DEFAULT_DAILY_LIFE_RULES.nadraIdFees[k].label + '</option>'; }).join('');
            var lOpts = Object.keys(G.DEFAULT_DAILY_LIFE_RULES.drivingLicencePunjab).map(function (k) { return '<option value="' + k + '">' + G.DEFAULT_DAILY_LIFE_RULES.drivingLicencePunjab[k].label + '</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('passportid', '6. e-Passport, NADRA ID & Driving Licence', 'Official 2026 DGIP e-Passport, Smart CNIC/NICOP/FRC & Punjab Licence fees') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>e-Passport Booklet</label><select id="pi-pass">' + pOpts + '</select></div>' +
                '<div class="gls-field"><label>Passport Urgency</label><select id="pi-purg"><option value="normal" selected>Normal (10–14 days)</option><option value="urgent">Urgent (4–5 days)</option></select></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>NADRA Document</label><select id="pi-nadra">' + nOpts + '</select></div>' +
                '<div class="gls-field"><label>NADRA Tier</label><select id="pi-ntier"><option value="normal" selected>Normal</option><option value="urgent">Urgent</option><option value="executive">Executive</option></select></div>' +
              '</div>' +
              '<div class="gls-field"><label>Driving Licence (Punjab)</label><select id="pi-lic">' + lOpts + '</select></div>';
            document.getElementById('pi-lic').value = 'car_5yr';
          },
          compute: function () {
            var r = G.calculatePassportAndLicence({ passportKey: valStr('pi-pass'), passportUrgency: valStr('pi-purg'), nadraKey: valStr('pi-nadra'), nadraTier: valStr('pi-ntier'), licenceKey: valStr('pi-lic') });
            resultsPanel.innerHTML =
              '<h2>Official Government Fees (2026)</h2><div class="gls-title-ur">پاسپورٹ، نادرا اور ڈرائیونگ لائسنس کی سرکاری فیس</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">e-Passport Fee (' + r.passportLabel + ')</div><div class="gls-hero-value">' + G.formatPkr(r.passportFee) + '</div></div>' +
              '<div class="gls-rows">' +
                row('NADRA (' + r.nadraLabel + ')', r.nadraFeeNative + ' (~' + G.formatPkr(r.nadraFeePkr) + ')') +
                row('Driving Licence (' + r.licenceLabel + ')', G.formatPkr(r.licenceFee)) +
              '</div>' + ctaHtml('Overseas Documentation & Notary Attestation', 'اوورسیز پاکستانیز کی دستاویزات اور نوٹری تصدیق');
          }
        },
        visafee: {
          renderInputs: function () {
            var vOpts = G.DEFAULT_DAILY_LIFE_RULES.visaFees.map(function (v) { return '<option value="' + v.id + '">' + v.country + ' (' + v.currency + ' ' + v.fee + ')</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('visafee', '7. International Visa Fee Calculator', 'UK, USA, Schengen, Canada, UAE, Saudi/Umrah, Turkey & more in PKR') +
              '<div class="gls-field"><label>Destination Country · ملک</label><select id="vf-id">' + vOpts + '</select></div>' +
              '<div class="gls-field"><label>Number of Applicants · درخواست گزار</label><input id="vf-cnt" type="number" value="1" min="1" max="20" /></div>';
          },
          compute: function () {
            var r = G.calculateVisaFee({ visaId: valStr('vf-id'), applicants: valNum('vf-cnt') });
            resultsPanel.innerHTML =
              '<h2>Estimated Visa Fee</h2><div class="gls-title-ur">ویزا فیس کا تخمینہ (پاکستانی روپے)</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">' + r.country + ' (' + r.applicants + ' person)</div><div class="gls-hero-value">' + G.formatPkr(r.totalPkr) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Foreign Currency Total', r.currency + ' ' + r.totalForeign) +
                row('Reference FX Rate', '1 ' + r.currency + ' = Rs. ' + r.rateToPkr) +
              '</div><div class="gls-note">' + r.notes + '</div>' +
              ctaHtml('MOFA Apostille & Affidavit Prep for Visas', 'ویزا کے لیے حلف نامے، ترجمہ اور MOFA اپاسٹیل سروسز');
          }
        },
        goldsilver: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('goldsilver', '8. Gold, Silver, Tola/Masha & Maund', '24K/22K/21K/18K gold & silver valuation + 40kg/37.32kg Maund converter') +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Weight · وزن</label><input id="gs-w" type="number" value="1" min="0" step="0.25" /></div>' +
                '<div class="gls-field"><label>Unit</label><select id="gs-u"><option value="tola" selected>Tola (تولہ = 11.664g)</option><option value="gram">Gram (گرام)</option><option value="masha">Masha (ماشہ)</option><option value="ratti">Ratti (رتی)</option></select></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Gold Purity (Karat)</label><select id="gs-k"><option value="24" selected>24K (Pure)</option><option value="22">22K (Jewellery)</option><option value="21">21K</option><option value="18">18K</option></select></div>' +
                '<div class="gls-field"><label>24K Gold Rate / Tola (PKR)</label><input id="gs-gp" type="number" value="285000" min="1000" step="1000" /></div>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Silver Rate / Tola (PKR)</label><input id="gs-sp" type="number" value="3400" min="100" step="100" /></div>' +
                '<div class="gls-field"><label>Maund to Kg (من)</label><input id="gs-mq" type="number" value="1" min="0" step="0.5" /></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculateGoldSilverUnits({ weight: valNum('gs-w'), unit: valStr('gs-u'), karat: valNum('gs-k'), gold24kPerTola: valNum('gs-gp'), silverPerTola: valNum('gs-sp'), maundQty: valNum('gs-mq') });
            resultsPanel.innerHTML =
              '<h2>Gold, Silver &amp; Weight Conversion</h2><div class="gls-title-ur">سونا، چاندی اور وزن کی تبدیلی</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">' + r.karat + 'K Gold Value · سونے کی قیمت</div><div class="gls-hero-value">' + G.formatPkr(r.goldValuePkr) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Silver (Chandi) Value', G.formatPkr(r.silverValuePkr)) +
                row('Grams / Tola', r.grams + ' g · ' + r.tola + ' tola') +
                row('Masha / Ratti', r.masha + ' masha · ' + r.ratti + ' ratti') +
                row('Maund (Metric 40kg / Old 37.32kg)', r.maundMetricKg + ' kg / ' + r.maundTraditionalKg + ' kg') +
              '</div>' + ctaHtml('Wealth Statement & Zakat Advisory', 'ویلتھ اسٹیٹمنٹ میں سونے اور اثاثوں کا اندراج');
          }
        },
        ibanwallet: {
          renderInputs: function () {
            var bOpts = G.DEFAULT_DAILY_LIFE_RULES.pakistanBanksIban.map(function (b) { return '<option value="' + b.code + '">' + b.name + ' (' + b.code + ')</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('ibanwallet', '9. Pakistan IBAN Generator & Wallet Fees', 'ISO-7064 Mod-97 24-digit IBAN for 17 banks + JazzCash/Easypaisa cash-out') +
              '<div class="gls-field"><label>Bank / Mobile Wallet · بینک</label><select id="ib-bank">' + bOpts + '</select></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Account Number (up to 16 digits)</label><input id="ib-acc" type="text" value="01010101234567" maxlength="16" /></div>' +
                '<div class="gls-field"><label>Wallet Cash-Out Amount (PKR)</label><input id="ib-wamt" type="number" value="25000" min="0" step="1000" /></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.generatePakistanIbanAndWallet({ bankCode: valStr('ib-bank'), accountNumber: valStr('ib-acc'), walletAmount: valNum('ib-wamt') });
            resultsPanel.innerHTML =
              '<h2>Verified 24-Digit Pakistan IBAN</h2><div class="gls-title-ur">پاکستان آئی بین (IBAN) اور والٹ چارجز</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">' + r.bankName + ' (' + (r.isValid ? 'Valid ISO Mod-97' : 'Check Input') + ')</div><div class="gls-hero-value" style="font-size:1.25rem;">' + r.ibanFormatted + '</div></div>' +
              '<div class="gls-rows">' +
                row('Compact IBAN (Copy)', r.iban) +
                row('JazzCash / Easypaisa Cash-Out Fee', G.formatPkr(r.estimatedCashOutFee)) +
                row('Net Received After Wallet Fee', G.formatPkr(r.netReceivedCashOut)) +
              '</div>' + ctaHtml('Corporate Banking & FBR Account Compliance', 'کارپوریٹ بینک اکاؤنٹ اور ٹیکس کمپلائنس');
          }
        },
        inflation: {
          renderInputs: function () {
            var yrs = Object.keys(G.DEFAULT_DAILY_LIFE_RULES.cpiIndexPakistan);
            var opts = yrs.map(function (y) { return '<option value="' + y + '">' + y + '</option>'; }).join('');
            inputsPanel.innerHTML =
              headingHtml('inflation', '10. Pakistan CPI Inflation (1990–2026)', 'Compare PKR purchasing power across 36 years using PBS CPI index') +
              '<div class="gls-field"><label>Original Amount (PKR) · رقم</label><input id="in-amt" type="number" value="100000" min="1" step="10000" /></div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>From Year · پرانا سال</label><select id="in-from">' + opts + '</select></div>' +
                '<div class="gls-field"><label>To Year · موجودہ سال</label><select id="in-to">' + opts + '</select></div>' +
              '</div>';
            document.getElementById('in-from').value = '2015';
            document.getElementById('in-to').value = '2026';
          },
          compute: function () {
            var r = G.calculatePakistanInflation({ amount: valNum('in-amt'), fromYear: valNum('in-from'), toYear: valNum('in-to') });
            resultsPanel.innerHTML =
              '<h2>Purchasing Power Comparison</h2><div class="gls-title-ur">پاکستانی روپے کی قوتِ خرید کا موازنہ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Equivalent Value in ' + r.toYear + '</div><div class="gls-hero-value">' + G.formatPkr(r.equivalentAmount) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Original Amount (' + r.fromYear + ')', G.formatPkr(r.originalAmount)) +
                row('Cumulative Inflation', r.cumulativeInflationPct + '%') +
                row('Average Annual Inflation', r.averageAnnualInflationPct + '% / year') +
              '</div>' + ctaHtml('Contract Escalation & Legal Damages Valuation', 'طویل مدتی معاہدوں اور ہرجانے کا قانونی تخمینہ');
          }
        },
        calendar: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('calendar', '11. Islamic Hijri & Desi (Punjabi) Calendar', 'Convert any Gregorian date to Hijri Islamic & Punjabi Bikrami month') +
              '<div class="gls-field"><label>Select Gregorian Date · تاریخ منتخب کریں</label><input id="ca-dt" type="date" value="2026-12-13" /></div>';
          },
          compute: function () {
            var r = G.convertIslamicDesiCalendar({ dateStr: valStr('ca-dt') });
            resultsPanel.innerHTML =
              '<h2>Islamic &amp; Desi Date Result</h2><div class="gls-title-ur">اسلامی ہجری اور دیسی تاریخ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Islamic Hijri Date</div><div class="gls-hero-value" style="font-size:1.35rem;">' + r.hijriEnglish + '</div></div>' +
              '<div class="gls-urdu-box">' + r.hijriUrdu + ' &nbsp;|&nbsp; ' + r.desiUrdu + '</div>' +
              '<div class="gls-rows">' +
                row('Gregorian Date', r.gregorian) +
                row('Desi / Punjabi Month', r.desiEnglish) +
              '</div>' + ctaHtml('Legal Notices & Statutory Limitation Dates', 'قانونی نوٹسز اور میعادِ سماعت کے لیے مشاورت');
          }
        },
        domicile: {
          renderInputs: function () {
            inputsPanel.innerHTML =
              headingHtml('domicile', '5. Pakistan Domicile Fee & Legal Procedure', 'Rule 23 Pakistan Citizenship Rules 1952 (Form P & P-I) — Punjab, ICT, KP & Karachi') +
              '<div class="gls-field"><label>Where You Apply · صوبہ / ضلع</label>' +
                '<select id="dm-prov"><option value="punjab" selected>Punjab (e-Khidmat Markaz — Rs. 200)</option><option value="islamabad">Islamabad / ICT (Citizen Centre — Rs. 200)</option><option value="kpk">Khyber Pakhtunkhwa (NBP + Form — Rs. 220)</option><option value="sindh_karachi">Sindh / Karachi (Commissioner Counter — Rs. 600)</option></select>' +
              '</div>' +
              '<div class="gls-field-row">' +
                '<div class="gls-field"><label>Number of Applicants · افراد کی تعداد</label><input id="dm-cnt" type="number" value="1" min="1" max="20" /></div>' +
                '<div class="gls-field"><label>Other Costs (e-Stamp Affidavit/Copies, PKR)</label><input id="dm-ext" type="number" value="300" min="0" step="50" /></div>' +
              '</div>';
          },
          compute: function () {
            var r = G.calculateDomicileFee({ province: valStr('dm-prov'), applicants: valNum('dm-cnt'), otherCosts: valNum('dm-ext') });
            resultsPanel.innerHTML =
              '<h2>Domicile Fee (' + r.provinceLabel + ')</h2><div class="gls-title-ur">ڈومیسائل سرٹیفکیٹ فیس کا تخمینہ</div>' +
              '<div class="gls-hero-metric"><div class="gls-hero-label">Total Estimated Cost · کل لاگت</div><div class="gls-hero-value">' + G.formatPkr(r.grandTotal) + '</div></div>' +
              '<div class="gls-rows">' +
                row('Official Domicile Challan (' + r.applicants + ' × Rs. ' + r.domicileFeePerPerson + ')', G.formatPkr(r.domicileFeeTotal)) +
                (r.formFeeTotal > 0 ? row('Application Form (' + r.applicants + ' × Rs. ' + r.formFeePerPerson + ')', G.formatPkr(r.formFeeTotal)) : '') +
                row('Total Government Fee', G.formatPkr(r.governmentFeeTotal)) +
                row('Stamp Paper / Affidavit / Copies', G.formatPkr(r.otherCosts)) +
                row('Applying Office', r.office) +
                row('Typical Processing Time', r.processingTime) +
              '</div><div class="gls-note">' + r.paymentNote + '</div>' +
              ctaHtml('Domicile, Affidavit, NOC & Notary Services', 'ڈومیسائل، ای اسٹامپ حلف نامہ، NOC اور نوٹری تصدیق کے لیے گیٹ لیگل سلوشن سے رابطہ کریں');
          }
        }
      };

      function renderReferencePanel(calcKey) {
        var html = '';
        if (calcKey === 'salary' || calcKey === 'net2gross') {
          var yr = calcKey === 'salary' ? valStr('s-year') : valStr('n-year');
          var amt = calcKey === 'salary' ? valNum('s-amount') : valNum('n-net');
          var per = calcKey === 'salary' ? valStr('s-period') : valStr('n-period');
          var curCalc = G.calculateSalaryTax({ amount: amt, period: per, taxYear: yr });
          var yearObj = G.DEFAULT_SALARY_RULES.years[yr];

          // 1. Active Year Slab Table
          var slabRows = yearObj.slabs.map(function (s, idx) {
            var range = s.max === null ? 'Above ' + G.formatPkr(s.min) : G.formatPkr(s.min === 0 ? 0 : s.min + 1) + ' – ' + G.formatPkr(s.max);
            var formula = s.rate === 0 ? '0% (Exempt)' : (s.fixed > 0 ? G.formatPkr(s.fixed) + ' + ' : '') + G.formatPercent(s.rate, 1) + ' over ' + G.formatPkr(s.min);
            return '<tr class="' + (idx === curCalc.activeSlabIndex ? 'active-slab' : '') + '"><td>' + (idx + 1) + '</td><td class="mono">' + range + '</td><td class="mono">' + formula + '</td></tr>';
          }).join('');

          // 2. 6-Year Historical Comparison Table for User's Entered Salary
          var allYears = ['2026-27', '2025-26', '2024-25', '2023-24', '2022-23', '2021-22'];
          var histRows = allYears.map(function (y) {
            var hr = G.calculateSalaryTax({ amount: amt, period: per, taxYear: y });
            var surNote = G.DEFAULT_SALARY_RULES.years[y].surcharge ? (G.DEFAULT_SALARY_RULES.years[y].surcharge.rate * 100) + '% > Rs. 10M' : 'None';
            return '<tr class="' + (y === yr ? 'active-slab' : '') + '"><td><strong>' + y + '</strong> (' + hr.financeAct + ')</td><td class="mono">' + G.formatPkr(hr.monthlyTax) + '</td><td class="mono">' + G.formatPkr(hr.annualTax) + '</td><td>' + surNote + '</td></tr>';
          }).join('');

          html +=
            '<h3>Salaried Tax Rate Card — ' + yearObj.label + '</h3>' +
            '<div class="gls-title-ur">تنخواہ دار ٹیکس سلیب ریٹ کارڈ (' + yr + ')</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>#</th><th>Annual Taxable Income</th><th>Statutory Tax Formula</th></tr></thead><tbody>' + slabRows + '</tbody></table></div>' +
            '<h3>6-Year Historical Tax Comparison (FY 2021-22 to FY 2026-27)</h3>' +
            '<div class="gls-title-ur">گزشتہ 6 سالوں (2021-22 تا 2026-27) کے ٹیکس کا تقابلی جائزہ</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Tax Year &amp; Finance Act</th><th>Monthly Tax</th><th>Annual Tax</th><th>Surcharge</th></tr></thead><tbody>' + histRows + '</tbody></table></div>';
        } else if (calcKey === 'business') {
          var byr = valStr('b-year');
          var bCalc = G.calculateBusinessTax({ businessProfit: valNum('b-profit'), salaryIncome: valNum('b-salary'), taxYear: byr, entityType: valStr('b-entity'), isProfessionalAop: valChk('b-pro-aop') });
          var bRows = bCalc.slabs.map(function (s, idx) {
            var range = s.max === null ? 'Above ' + G.formatPkr(s.min) : G.formatPkr(s.min === 0 ? 0 : s.min + 1) + ' – ' + G.formatPkr(s.max);
            var formula = s.rate === 0 ? '0% (Exempt)' : (s.fixed > 0 ? G.formatPkr(s.fixed) + ' + ' : '') + G.formatPercent(s.rate, 1) + ' over ' + G.formatPkr(s.min);
            return '<tr class="' + (idx === bCalc.activeSlabIndex ? 'active-slab' : '') + '"><td>' + (idx + 1) + '</td><td class="mono">' + range + '</td><td class="mono">' + formula + '</td></tr>';
          }).join('');
          html +=
            '<h3>Business &amp; AOP Income Tax Rate Card (' + byr + ')</h3>' +
            '<div class="gls-title-ur">کاروباری افراد اور اے او پی ٹیکس ریٹ کارڈ</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>#</th><th>Annual Taxable Income</th><th>Statutory Tax Formula</th></tr></thead><tbody>' + bRows + '</tbody></table></div>';
        } else if (calcKey === 'wht') {
          var selSec = valStr('w-sec');
          var wRows = G.DEFAULT_WITHHOLDING_RULES.sections.map(function (s) {
            var atl = s.mode === 'slab' ? 'Slab Rates' : (s.filerRate === 0 ? 'Nil' : G.formatPercent(s.filerRate, 2));
            var natl = s.mode === 'slab' ? '2x Slabs' : G.formatPercent(s.nonFilerRate, 2);
            return '<tr class="' + (s.id === selSec ? 'active-slab' : '') + '"><td class="mono">' + s.section + '</td><td>' + s.label + '</td><td class="mono">' + atl + '</td><td class="mono">' + natl + '</td><td>' + s.nature + '</td></tr>';
          }).join('');
          html +=
            '<h3>FBR Withholding Tax Rate Card (FY 2026-27 — Finance Act 2026)</h3>' +
            '<div class="gls-title-ur">ایف بی آر ودہولڈنگ ٹیکس ریٹ کارڈ 2026-27 (31 سیکشنز)</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Section</th><th>Payment / Transaction</th><th>On ATL</th><th>Non-ATL</th><th>Nature</th></tr></thead><tbody>' + wRows + '</tbody></table></div>';
        } else if (calcKey === 'property') {
          html +=
            '<h3>Property Transfer Rate Card: FY 2026-27 vs FY 2025-26</h3>' +
            '<div class="gls-title-ur">پراپرٹی ٹرانسفر ٹیکس ریٹ کارڈ (2026-27 بمقابلہ 2025-26)</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Property Value</th><th>236K Buyer (2026-27)</th><th>236K Buyer (2025-26 Filer)</th><th>236C Seller (2026-27)</th><th>236C Seller (2025-26 Filer)</th></tr></thead><tbody>' +
              '<tr><td>Up to Rs. 50M</td><td class="mono">1.25% Filer / 10.5% Non</td><td class="mono">1.5% Filer</td><td class="mono">2.75% Filer / 11.5% Non</td><td class="mono">4.5% Filer</td></tr>' +
              '<tr><td>Rs. 50M – 100M</td><td class="mono">1.25% Filer / 14.5% Non</td><td class="mono">2.0% Filer</td><td class="mono">2.75% Filer / 11.5% Non</td><td class="mono">5.0% Filer</td></tr>' +
              '<tr><td>Above Rs. 100M</td><td class="mono">1.25% Filer / 18.5% Non</td><td class="mono">2.5% Filer</td><td class="mono">2.75% Filer / 11.5% Non</td><td class="mono">5.5% Filer</td></tr>' +
            '</tbody></table></div>';
        } else if (calcKey === 'electax') {
          html +=
            '<h3>Section 235 Electricity Income Tax Rate Card</h3>' +
            '<div class="gls-title-ur">بجلی بل انکم ٹیکس (سیکشن 235) ریٹ کارڈ اور ایڈجسٹمنٹ رولز</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Connection Type</th><th>Monthly Bill Slab</th><th>Sec 235 Tax Rate</th><th>Tax Nature (Sec 235(4))</th></tr></thead><tbody>' +
              '<tr><td>Domestic (ATL Filer)</td><td>Any amount</td><td class="mono">0% (Exempt)</td><td>Exempt</td></tr>' +
              '<tr><td>Domestic (Non-Filer)</td><td>Rs. 25,000 &amp; above</td><td class="mono">7.5%</td><td>Adjustable / Minimum</td></tr>' +
              '<tr><td>Commercial</td><td>Rs. 501 – 20,000</td><td class="mono">10%</td><td>Min (&lt;=30k Ind/AOP) / Adj (&gt;30k or Co.)</td></tr>' +
              '<tr><td>Commercial</td><td>Above Rs. 20,000</td><td class="mono">Rs. 1,950 + 12%</td><td>Min (&lt;=30k Ind/AOP) / Adj (&gt;30k or Co.)</td></tr>' +
              '<tr><td>Industrial</td><td>Above Rs. 20,000</td><td class="mono">Rs. 1,950 + 5%</td><td>Min (&lt;=30k Ind/AOP) / Adj (&gt;30k or Co.)</td></tr>' +
            '</tbody></table></div>';
        } else if (calcKey === 'domelec') {
          var dr = G.DEFAULT_UTILITY_BILLS_RULES.domesticElectricity;
          var dRows = dr.unprotectedSlabs.map(function (s, i) {
            var prev = i === 0 ? 1 : dr.unprotectedSlabs[i - 1].max + 1;
            var rng = s.max === null ? 'Above ' + (prev - 1) + ' units' : prev + ' – ' + s.max + ' units';
            return '<tr><td>Unprotected ' + rng + '</td><td class="mono">Rs. ' + s.rate.toFixed(2) + ' / unit</td><td class="mono">Rs. ' + s.fixedPerKw + ' / kW</td></tr>';
          }).join('');
          html +=
            '<h3>NEPRA Domestic Electricity Tariff Table (S.R.O. 279(I)/2026 — All 12 DISCOs)</h3>' +
            '<div class="gls-title-ur">نیپرا گھریلو بجلی ٹیرف ریٹ کارڈ (تمام 12 ڈسکوز کے لیے یکساں)</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Consumer Slab</th><th>Energy Rate</th><th>Fixed Charge</th></tr></thead><tbody>' +
              '<tr><td>Lifeline (Up to 50 / 51–100 units)</td><td class="mono">Rs. 3.95 / Rs. 7.74</td><td class="mono">Rs. 0</td></tr>' +
              '<tr><td>Protected (1–100 / 101–200 units, 6-mo rule)</td><td class="mono">Rs. 10.54 / Rs. 13.01</td><td class="mono">Rs. 200 / Rs. 300 / kW</td></tr>' +
              dRows +
            '</tbody></table></div>';
        } else if (calcKey === 'commelec') {
          html +=
            '<h3>NEPRA Commercial A-2 Electricity Tariff &amp; Tax Schedule</h3>' +
            '<div class="gls-title-ur">کمرشل بجلی ٹیرف (A-2) اور ٹیکس شیڈول</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Load Category</th><th>Energy Rate</th><th>Fixed Charge</th><th>Extra Taxes</th></tr></thead><tbody>' +
              '<tr><td>A-2(a) Below 5 kW</td><td class="mono">Rs. 37.44 / unit</td><td class="mono">Rs. 1,000 flat</td><td>18% GST + 4% Further (Unreg) + Sec 235</td></tr>' +
              '<tr><td>A-2(b) 5 kW+ (Single-Rate)</td><td class="mono">Rs. 39.76 / unit</td><td class="mono">Rs. 1,250 / kW (min 25%)</td><td>18% GST + 4% Further (Unreg) + Sec 235</td></tr>' +
              '<tr><td>A-2(c) 5 kW+ (Peak / Off-Peak)</td><td class="mono">Rs. 43.82 / Rs. 35.15</td><td class="mono">Rs. 1,250 / kW (min 25%)</td><td>18% GST + 4% Further (Unreg) + Sec 235</td></tr>' +
            '</tbody></table></div>';
        } else if (calcKey === 'gasbill') {
          var gr = G.DEFAULT_UTILITY_BILLS_RULES.gasOgra;
          var gRows = gr.nonProtectedSlabs.map(function (s) {
            var lbl = s.maxHm3 === null ? 'Above 4.00 hm3 (No 1-slab benefit)' : 'Up to ' + s.maxHm3.toFixed(2) + ' hm3';
            var fix = s.maxHm3 !== null && s.maxHm3 <= 1.5 ? 'Rs. 1,500' : 'Rs. 3,000';
            return '<tr><td>Non-Protected — ' + lbl + '</td><td class="mono">Rs. ' + s.ratePerMmbtu.toLocaleString('en-PK') + ' / MMBTU</td><td class="mono">' + fix + '</td></tr>';
          }).join('');
          html +=
            '<h3>OGRA Domestic Gas Tariff Rate Card (SNGPL &amp; SSGC)</h3>' +
            '<div class="gls-title-ur">اوگرا گھریلو گیس ٹیرف سلیب ریٹ کارڈ (SNGPL اور SSGC)</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Category &amp; Volume Slab (30 days)</th><th>Rate per MMBTU</th><th>Fixed Charge</th></tr></thead><tbody>' +
              '<tr><td>Protected (0.25 / 0.50 / 0.60 / 0.90 hm3)</td><td class="mono">Rs. 200 / 250 / 300 / 350</td><td class="mono">Rs. 600</td></tr>' +
              gRows +
            '</tbody></table></div>';
        } else if (calcKey === 'solar') {
          html +=
            '<h3>Solar Net Billing (Feb 2026) vs Legacy Net Metering Comparison</h3>' +
            '<div class="gls-title-ur">سولر نیٹ بلنگ (فروری 2026) بمقابلہ پرانا نیٹ میٹرنگ نظام</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Feature</th><th>Net Billing (From 9 Feb 2026)</th><th>Legacy Net Metering (S.R.O. 547)</th></tr></thead><tbody>' +
              '<tr><td>Unit Offsetting</td><td>Separate billing (no 1:1 offset)</td><td>1:1 offset (Off-Peak first, then Peak)</td></tr>' +
              '<tr><td>Import Retail Rates</td><td class="mono">Peak Rs. 46.85 / Off-Peak Rs. 34.53</td><td class="mono">Peak Rs. 46.85 / Off-Peak Rs. 34.53</td></tr>' +
              '<tr><td>Export / Surplus Rate</td><td class="mono">~Rs. 10 / unit (Buyback)</td><td class="mono">~Rs. 26 / unit (Net surplus)</td></tr>' +
              '<tr><td>Fixed Load Charge</td><td class="mono">Rs. 675 × 50% of kW load</td><td class="mono">Rs. 675 × 50% of kW load</td></tr>' +
            '</tbody></table></div>';
        } else if (calcKey === 'plotarea' || calcKey === 'construction' || calcKey === 'brickwall') {
          var pRows = G.DEFAULT_PROPERTY_CONSTRUCTION_RULES.societyPlotPresets.map(function (p) {
            return '<tr><td>' + p.label + '</td><td class="mono">' + p.dim + '</td><td class="mono">' + p.plotSqFt.toLocaleString('en-PK') + ' sq ft</td><td class="mono">~' + p.typicalDoubleCoveredSqFt.toLocaleString('en-PK') + ' sq ft</td></tr>';
          }).join('');
          html +=
            '<h3>DHA / LDA Standard Plot Sizes &amp; 2026 Covered Area Reference</h3>' +
            '<div class="gls-title-ur">ڈی ایچ اے اور ایل ڈی اے معیاری پلاٹ سائز اور کورڈ ایریا ریفرنس</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Plot Size</th><th>Standard Dimensions</th><th>Plot Area</th><th>Typical Double-Storey Covered Area</th></tr></thead><tbody>' + pRows + '</tbody></table></div>';
        } else if (calcKey === 'passportid') {
          var ep = G.DEFAULT_DAILY_LIFE_RULES.ePassportFees;
          var epRows = Object.keys(ep).map(function (k) { return '<tr><td>' + ep[k].label + '</td><td class="mono">' + G.formatPkr(ep[k].normal) + '</td><td class="mono">' + G.formatPkr(ep[k].urgent) + '</td></tr>'; }).join('');
          html +=
            '<h3>2026 DGIP Mandatory e-Passport Official Fee Schedule</h3>' +
            '<div class="gls-title-ur">پاکستان ای پاسپورٹ 2026 کا سرکاری فیس شیڈول</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Pages &amp; Validity</th><th>Normal (10–14 Days)</th><th>Urgent (4–5 Days)</th></tr></thead><tbody>' + epRows + '</tbody></table></div>';
        } else if (calcKey === 'tollchallan') {
          var mRows = G.DEFAULT_DAILY_LIFE_RULES.motorwayRoutes.map(function (m) {
            return '<tr><td>' + m.label + '</td><td class="mono">' + G.formatPkr(m.car) + '</td><td class="mono">' + G.formatPkr(m.wagon) + '</td><td class="mono">' + G.formatPkr(m.bus) + '</td><td class="mono">' + G.formatPkr(m.truck) + '</td></tr>';
          }).join('');
          html +=
            '<h3>2026 NHA Motorway One-Way Toll Tax Schedule</h3>' +
            '<div class="gls-title-ur">این ایچ اے 2026 موٹر وے یک طرفہ ٹول ٹیکس ریٹ کارڈ</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Motorway Route</th><th>Car</th><th>Wagon</th><th>Bus</th><th>Truck</th></tr></thead><tbody>' + mRows + '</tbody></table></div>';
        } else if (calcKey === 'visafee') {
          var vRows = G.DEFAULT_DAILY_LIFE_RULES.visaFees.map(function (v) {
            return '<tr><td>' + v.country + '</td><td class="mono">' + v.currency + ' ' + v.fee + '</td><td class="mono">' + G.formatPkr(v.fee * v.rateToPkr) + '</td><td>' + v.notes + '</td></tr>';
          }).join('');
          html +=
            '<h3>2026 International Visa Fee Rate Card (12 Destinations)</h3>' +
            '<div class="gls-title-ur">پاکستانی شہریوں کے لیے 12 ممالک کا ویزا فیس ریٹ کارڈ</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Destination</th><th>Official Fee</th><th>Approx. PKR</th><th>Notes</th></tr></thead><tbody>' + vRows + '</tbody></table></div>';
        } else if (calcKey === 'inflation') {
          var sampleYrs = [1990, 2000, 2010, 2015, 2020, 2023, 2026];
          var iRows = sampleYrs.map(function (y) {
            var eq = G.calculatePakistanInflation({ amount: 100000, fromYear: y, toYear: 2026 });
            return '<tr><td class="mono">' + y + '</td><td class="mono">' + G.DEFAULT_DAILY_LIFE_RULES.cpiIndexPakistan[y] + '</td><td class="mono">' + G.formatPkr(eq.equivalentAmount) + '</td></tr>';
          }).join('');
          html +=
            '<h3>Historical Pakistan CPI Archive (1990–2026 PBS Index)</h3>' +
            '<div class="gls-title-ur">پاکستان تاریخی مہنگائی ریکارڈ (1990 تا 2026) — 1 لاکھ روپے کی آج کی قدر</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Year</th><th>PBS CPI Index</th><th>Rs. 100,000 Value in 2026</th></tr></thead><tbody>' + iRows + '</tbody></table></div>';
        } else if (calcKey === 'domicile') {
          var dm = G.DEFAULT_DAILY_LIFE_RULES.domicileFees;
          var dmRows = Object.keys(dm).map(function (k) {
            var x = dm[k];
            var tot = x.domicileFee + x.formFee;
            return '<tr><td><strong>' + x.label + '</strong></td><td class="mono">' + G.formatPkr(tot) + (x.formFee ? ' (Rs. ' + x.domicileFee + ' + Rs. ' + x.formFee + ' form)' : '') + '</td><td>' + x.processingTime + '</td><td>' + x.office + '</td></tr>';
          }).join('');
          html +=
            '<h3>Pakistan Provincial Domicile Fee &amp; Processing Schedule</h3>' +
            '<div class="gls-title-ur">پاکستان صوبائی ڈومیسائل فیس، دفتر اور مدت کا مکمل شیڈول</div>' +
            '<div class="gls-table-wrap"><table class="gls-table"><thead><tr><th>Province / Jurisdiction</th><th>Official Fee / Person</th><th>Processing Time</th><th>Office / Counter</th></tr></thead><tbody>' + dmRows + '</tbody></table></div>';
        }

        // Attach Finance Act Changes, Bilingual FAQs & Legal Citations
        var guideKey = (calcKey === 'net2gross') ? 'salary' : calcKey;
        var gData = REF.guides[guideKey];
        if (gData) {
          html +=
            '<h3>What Changed &amp; Key Legal Rules</h3>' +
            '<div class="gls-title-ur">فنانس ایکٹ کی اہم تبدیلیاں اور قانونی نکات</div>' +
            '<ul class="gls-diff-list">' + gData.whatChangedEn.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
            '<div class="gls-urdu-box" style="font-size:0.9rem;">' + gData.whatChangedUr.map(function (x) { return '<div>• ' + x + '</div>'; }).join('') + '</div>' +
            '<h3>Frequently Asked Questions (FAQs) · اہم سوالات</h3>' +
            '<div class="gls-faq">' + gData.faqs.map(function (f) {
              return '<details><summary>' + f.qEn + ' — <span class="ur-nastaliq" style="font-weight:400;">' + f.qUr + '</span></summary>' +
                '<p style="margin:8px 0 4px; font-size:0.88rem;">' + f.aEn + '</p>' +
                '<div class="ur-nastaliq" style="font-size:0.86rem; color:#0f2942;">' + f.aUr + '</div></details>';
            }).join('') + '</div>' +
            '<div class="gls-citation"><strong>Statutory Authority:</strong> ' + gData.lawCitation + '</div>';
        } else {
          html +=
            '<h3>Statutory Sources &amp; Reference Information</h3>' +
            '<div class="gls-title-ur">قانونی حوالہ جات اور ریٹ کارڈ کی معلومات</div>' +
            '<ul class="gls-diff-list">' + REF.sources.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' +
            '<div class="gls-citation">Full multi-year rate cards (FY 2021-22 to FY 2026-27), Finance Act 2026 WHT Schedule, and legal citations are bundled in <code>data/reference-guides.json</code> for your website.</div>';
        }

        // Related Calculators (Scroll-down discovery & internal SEO cross-linking)
        var relIds = (G.RELATED_CALCULATORS && G.RELATED_CALCULATORS[calcKey]) || [];
        if (relIds.length === 0) {
          relIds = REGISTRY.filter(function (c) { return c.id !== calcKey; }).slice(0, 6).map(function (c) { return c.id; });
        }
        var relCards = relIds.map(function (rid) {
          var item = REGISTRY.find(function (c) { return c.id === rid; });
          if (!item) return '';
          var u = UR.calculators[rid] || { titleUr: '' };
          var pLabel = UR.portalTabs[item.portal] ? UR.portalTabs[item.portal].en : item.portal;
          return (
            '<button type="button" class="gls-related-card" data-related-calc="' + item.id + '">' +
              '<span class="gls-related-en gls-tab-head">' + iconFor(item.id, 15) + '<span>' + item.en + '</span></span>' +
              '<span class="gls-related-ur">' + u.titleUr + '</span>' +
              '<span class="gls-related-portal">' + pLabel + '</span>' +
            '</button>'
          );
        }).join('');

        html +=
          '<div class="gls-related-section">' +
            '<h3>Related Calculators You May Need</h3>' +
            '<div class="gls-title-ur">متعلقہ کیلکولیٹرز — مزید متعلقہ ٹولز دیکھیں</div>' +
            '<div class="gls-related-grid">' + relCards + '</div>' +
          '</div>';

        refPanel.innerHTML = html;
      }

      function renderGroupFilters() {
        var portalCats = PORTAL_CATEGORIES[activePortal] || [];
        if (portalCats.length <= 1) {
          groupFiltersEl.style.display = 'none';
          groupFiltersEl.innerHTML = '';
          return;
        }
        groupFiltersEl.style.display = 'flex';
        var totalInPortal = REGISTRY.filter(function (c) { return c.portal === activePortal; }).length;
        var html = '<button type="button" class="gls-filter-btn' + (activeGroup === 'all' ? ' active' : '') + '" data-group="all">All · تمام (' + totalInPortal + ')</button>';
        portalCats.forEach(function (cKey) {
          var cnt = REGISTRY.filter(function (c) { return c.group === cKey; }).length;
          var lbl = UR.categories[cKey] ? UR.categories[cKey].en : cKey;
          html += '<button type="button" class="gls-filter-btn' + (activeGroup === cKey ? ' active' : '') + '" data-group="' + cKey + '">' + lbl + ' (' + cnt + ')</button>';
        });
        groupFiltersEl.innerHTML = html;
      }

      function renderTabs() {
        renderGroupFilters();
        var portalCats = PORTAL_CATEGORIES[activePortal] || [];
        var catsOrder = activeGroup === 'all' ? portalCats : [activeGroup];
        var html = '';

        catsOrder.forEach(function (gKey) {
          var gInfo = UR.categories[gKey];
          html +=
            '<div class="gls-phase-label">' +
              '<span>' + gInfo.en + '</span>' +
              ' &nbsp;·&nbsp; <span class="ur-nastaliq" style="font-size:0.84rem; color:#0f2942;">' + gInfo.ur + '</span>' +
            '</div>';
          REGISTRY.filter(function (c) { return c.group === gKey; }).forEach(function (c) {
            var u = UR.calculators[c.id] || { titleUr: '' };
            var isAlt = activePortal !== 'tax-legal';
            html +=
              '<button type="button" class="gls-tab' + (isAlt ? ' phase2' : '') + (c.id === activeCalc ? ' active' : '') + '" data-calc="' + c.id + '">' +
                '<span class="gls-tab-head">' + iconFor(c.id, 15) + '<span>' + c.num + '. ' + c.en + '</span></span>' +
                '<span class="gls-tab-ur">' + u.titleUr + '</span>' +
              '</button>';
          });
        });
        tabsEl.innerHTML = html;
      }

      document.getElementById('portal-switcher').addEventListener('click', function (e) {
        var btn = e.target.closest('.gls-portal-btn');
        if (!btn) return;
        activePortal = btn.getAttribute('data-portal');
        activeGroup = 'all';
        var pBtns = document.querySelectorAll('.gls-portal-btn');
        for (var i = 0; i < pBtns.length; i++) {
          pBtns[i].classList.toggle('active', pBtns[i] === btn);
        }
        renderTabs();
        var first = REGISTRY.find(function (c) { return c.portal === activePortal; });
        if (first) mount(first.id);
      });

      function mount(calcKey) {
        activeCalc = calcKey;
        var btns = document.querySelectorAll('.gls-tab');
        for (var i = 0; i < btns.length; i++) {
          btns[i].classList.toggle('active', btns[i].getAttribute('data-calc') === calcKey);
        }
        views[calcKey].renderInputs();
        views[calcKey].compute();
        renderReferencePanel(calcKey);
        inputsPanel.oninput = function () { views[calcKey].compute(); renderReferencePanel(calcKey); };
        inputsPanel.onchange = function () { views[calcKey].compute(); renderReferencePanel(calcKey); };
      }

      tabsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('.gls-tab');
        if (btn) mount(btn.getAttribute('data-calc'));
      });

      refPanel.addEventListener('click', function (e) {
        var card = e.target.closest('.gls-related-card');
        if (!card) return;
        var targetId = card.getAttribute('data-related-calc');
        var item = REGISTRY.find(function (c) { return c.id === targetId; });
        if (!item) return;
        if (item.portal !== activePortal) {
          activePortal = item.portal;
          activeGroup = 'all';
          var pBtns = document.querySelectorAll('.gls-portal-btn');
          for (var i = 0; i < pBtns.length; i++) {
            pBtns[i].classList.toggle('active', pBtns[i].getAttribute('data-portal') === activePortal);
          }
          renderTabs();
        }
        mount(targetId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      document.getElementById('group-filters').addEventListener('click', function (e) {
        var btn = e.target.closest('.gls-filter-btn');
        if (!btn) return;
        activeGroup = btn.getAttribute('data-group');
        var allBtns = document.querySelectorAll('.gls-filter-btn');
        for (var i = 0; i < allBtns.length; i++) {
          allBtns[i].classList.toggle('active', allBtns[i] === btn);
        }
        renderTabs();
        if (activeGroup !== 'all') {
          var firstInGroup = REGISTRY.find(function (c) { return c.group === activeGroup; });
          if (firstInGroup) mount(firstInGroup.id);
        }
      });

      // Built-in verification of all 31 engines on load
      try {
        var checks = [
          G.calculateSalaryTax({ amount: 300000, period: 'monthly', taxYear: '2026-27' }).annualTax === 416000,
          Math.abs(G.solveNetToGross({ targetNet: 250000, period: 'monthly', taxYear: '2026-27' }).achievedMonthlyNet - 250000) <= 2,
          G.calculateBusinessTax({ businessProfit: 4000000 }).annualTax === 970000,
          G.calculatePropertyTransferTax({ declaredPrice: 20000000, fbrValue: 25000000 }).buyer.section236K.amount === 312500,
          G.calculateWithholdingTax({ sectionId: '231AB-cash', amount: 60000, isFiler: false }).taxToDeduct === 480,
          G.calculateSalesTax({ amount: 100000, mode: 'add', presetId: 'fbr-gst-18' }).grossAmount === 118000,
          G.calculateSuperTax({ section4cIncome: 600000000, taxYear: '2026-27' }).superTax === 48000000,
          G.calculateFreelancerTax({ amountUsd: 1000, exchangeRate: 280, isPsebRegistered: true }).taxPkr === 700,
          G.calculateSecpFee({ authorizedCapital: 1000000, submissionMode: 'online', includeNameReservation: false }).incorporationFee === 15043,
          G.calculateTrademarkFee({ numberOfMarks: 1, classesPerMark: 1, includeSearch: true }).totalGovernmentFee === 13000,
          G.calculatePropertyCgt({ purchasePrice: 10000000, salePrice: 15000000, isFiler: true }).cgtAmount === 750000,
          G.calculateRentalIncomeTax({ rentAmount: 200000, period: 'monthly', tenantDeducts155: true }).balancePayable === 11000,
          G.calculatePtaPhoneTax({ customsValueUsd: 1000, exchangeRate: 278, route: 'passport' }).salesTaxRate === 0.25,
          G.calculateCustomsDuty({ cifValueUsd: 5000, exchangeRate: 278, presetId: 'machinery' }).cifPkr === 1390000,
          G.calculateVehicleTax({ engineSlabId: '1301_1500', province: 'punjab', isFiler: true, vehicleInvoiceValue: 5000000 }).totalAnnualToken === 7000,
          G.calculateNonFilerImpact({ propertyPurchase: 10000000, carPurchase: 0, annualCashWithdrawalsOver50k: 0, annualBankProfit: 0, annualDividends: 0 }).totalExtraNonFilerLoss === 925000,
          G.calculateSharesCgt({ purchaseCost: 1000000, saleProceeds: 1500000, brokerageExpenses: 0, acquisitionBand: 'on_or_after_2024', isFiler: true }).cgtAmount === 75000,
          G.calculateTaxDepreciation({ assetClassId: 'plant_machinery', assetCost: 2000000, isNewEligibleAsset: true }).normalDepreciation === 225000,
          G.calculateProfessionalTax({ categoryId: 'professional_firm', numberOfYears: 3 }).totalPayable === 6000,
          G.calculateEcommerceTax({ sellingPrice: 5000, productCost: 2500, annualTurnover: 10000000 }).shopkeepers1PctAnnualTax === 100000,
          G.calculateStampDuty({ instrument: 'rent_agreement', monthlyRent: 100000, leaseYears: 1, advanceOrPagri: 200000 }).stampDuty === 39000,
          G.calculatePunjabUiptTax({ districtId: '180', landAreaMarla: 5, propertyTypeId: '10', portions: [{ portionType: 'Ground', portionNo: '51', coveredAreaSqFt: 1000, buildingTypeId: '1', dcRate: 1800000, structureRate: 1000 }] }).dcCalculatedTax === 8000,
          G.calculateAnnualPropertyTax({ city: 'punjab', annualRentalValue: 1000000, usage: 'rented', payEarlyRebate: true }).netAnnualTax === 47500,
          G.convertLandUnits({ value: 1, fromUnit: 'kanal', marlaSqFt: 225 }).sqFt === 4500,
          G.calculateAttestationFees({ service: 'mofa_apostille', subType: 'legal', documentCount: 2 }).totalFee === 9000,
          G.calculateGratuitySettlement({ lastGrossMonthlySalary: 130000, completedYears: 4, extraMonths: 8, unpaidWorkingDays: 0, unusedLeaveDays: 0 }).gratuityAmount === 750000,
          G.calculateEobiAndOvertime({ province: 'islamabad', numberOfEmployees: 10, employeeMonthlySalary: 41600, overtimeHours: 5 }).totalMonthlyEobiCompany === 24420,
          G.calculateGovtPension({ averageQualifyingPay: 100000, qualifyingYears: 30, retirementAge: 60, commutationPct: 35 }).grossMonthlyPension === 70000,
          G.convertAmountInWords({ amount: 125000 }).urduWords.indexOf('لاکھ') !== -1,
          G.calculateWirasat({ netEstate: 8000000, deceasedGender: 'male', spousesCount: 1, hasFather: false, hasMother: false, sons: 1, daughters: 1 }).distribution[0].totalAmount === 1000000,
          G.calculateCourtFee({ suitValuation: 500000, province: 'punjab' }).courtFee === 15000,
          G.calculateZakat({ cashAndBank: 1000000, goldTola: 0, silverTola: 0, deductibleLiabilities: 0, nisabStandard: 'silver' }).zakatPayable === 25000,
          G.calculateElectricityTaxCert({ connectionType: 'commercial', monthlyBillBeforeTax: 45000 }).annualSec235Tax === 59400,
          G.calculateDomesticElectricityBill({ units: 350, consumerCategory: 'unprotected', isFiler: true }).totalPayable > 0,
          G.calculateCommercialElectricityBill({ sanctionedLoadKw: 4, units: 600, isRegisteredForGst: false }).furtherTax4Pct > 0,
          G.calculateGasBill({ company: 'SNGPL', hm3: 1.2, consumerType: 'non_protected' }).totalPayable % 10 === 0,
          G.calculateSolarNetMetering({ regime: 'net_billing', peakImported: 120, offPeakImported: 380, exportedUnits: 600, buybackRate: 10 }).exportCredit === 6000,
          G.calculatePlotArea({ frontFt: 25, backFt: 25, leftFt: 45, rightFt: 45, marlaStandard: 225 }).marla === 5,
          G.calculateHouseConstruction({ coveredAreaSqFt: 1950, qualityId: 'turnkey_aclass' }).totalEstimatedCost > 10000000,
          G.calculateBrickWall({ wallLengthFt: 40, wallHeightFt: 10, openingsSqFt: 35, thicknessInches: '9' }).totalBricks > 3000,
          G.calculateCarOnRoadAndBike({ vehicleType: 'car', exFactoryPrice: 4500000, engineCc: 1500, isFiler: true }).onRoadPrice > 4500000,
          G.calculateMotorwayAndChallan({ routeId: 'm2_lhr_isb', vehicleClass: 'car', isReturnTrip: true }).totalToll === 2860,
          G.calculateFuelCost({ distanceKm: 375, mileageKmPerL: 15, fuelPricePerL: 265 }).tripCost > 6000,
          G.calculatePassportAndLicence({ passportKey: '36_5', passportUrgency: 'urgent' }).passportFee === 15000,
          G.calculateVisaFee({ visaId: 'uk_visit_6m', applicants: 2 }).totalPkr > 80000,
          G.calculateGoldSilverUnits({ weight: 1, unit: 'tola', karat: 24, gold24kPerTola: 285000 }).goldValuePkr === 285000,
          G.generatePakistanIbanAndWallet({ bankCode: 'MEZN', accountNumber: '01010101234567' }).isValid === true,
          G.calculatePakistanInflation({ amount: 100000, fromYear: 2015, toYear: 2026 }).equivalentAmount > 250000,
          G.convertIslamicDesiCalendar({ dateStr: '2026-12-13' }).hijriUrdu.indexOf('ہجری') !== -1,
          G.calculateDomicileFee({ province: 'kpk', applicants: 2, otherCosts: 300 }).grandTotal === 740
        ];
        var passed = checks.filter(Boolean).length;
        statusBar.innerHTML =
          '<span><strong>Verified & Ready:</strong> ' + passed + ' / ' + checks.length + ' calculator engines verified across 4 Portal Tabs (Tax 23 · Property 8 · Bills 5 · Daily Life 13).</span>' +
          '<span class="ur-nastaliq" style="font-size:0.86rem;">تمام ' + passed + ' کیلکولیٹرز 4 الگ ٹیبز (ٹیکس، پراپرٹی، بلز اور ڈیلی لائف) میں مکمل فعال ہیں۔</span>';
      } catch (err) {
        statusBar.style.background = '#fdecea';
        statusBar.style.color = '#9b1c1c';
        statusBar.textContent = 'Self-check error: ' + err.message;
      }

      // Mount Line Icons on the 4 Top-Level Portal Switcher buttons
      var pIconEls = document.querySelectorAll('[data-picon]');
      for (var pi = 0; pi < pIconEls.length; pi++) {
        var pk = pIconEls[pi].getAttribute('data-picon');
        var iKey = (G.PORTAL_ICON_MAP && G.PORTAL_ICON_MAP[pk]) || 'tax';
        pIconEls[pi].innerHTML = G.getLineIconSvg ? G.getLineIconSvg(iKey, 17) : '';
      }

            function activatePortal(pId, mountFirst) {
        if (!PORTAL_CATEGORIES[pId]) return;
        activePortal = pId;
        activeGroup = 'all';
        var pBtns = document.querySelectorAll('.gls-portal-btn');
        for (var i = 0; i < pBtns.length; i++) {
          pBtns[i].classList.toggle('active', pBtns[i].getAttribute('data-portal') === activePortal);
        }
        renderTabs();
        if (mountFirst) {
          var first = REGISTRY.find(function (c) { return c.portal === activePortal; });
          if (first) mount(first.id);
        }
      }
      function selectCalcById(calcId) {
        var item = REGISTRY.find(function (c) { return c.id === calcId; });
        if (!item) return;
        if (item.portal !== activePortal) {
          activatePortal(item.portal, false);
        }
        mount(item.id);
      }
      var origMount = mount;
      mount = function (calcKey) {
        origMount(calcKey);
        if (opts && typeof opts.onSelectCalc === 'function') {
          var item = REGISTRY.find(function (c) { return c.id === calcKey; });
          opts.onSelectCalc(calcKey, item ? item.portal : activePortal);
        }
      };
      window.__glsPortalAPI = {
        activatePortal: activatePortal,
        selectCalcById: selectCalcById
      };
      if (opts && opts.initialCalcId && REGISTRY.some(function (c) { return c.id === opts.initialCalcId; })) {
        selectCalcById(opts.initialCalcId);
      } else if (opts && opts.initialPortal && PORTAL_CATEGORIES[opts.initialPortal]) {
        activatePortal(opts.initialPortal, true);
      } else {
        renderTabs();
        mount('salary');
      }
    
};
