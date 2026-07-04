import type { Topic } from '../../types';

export const financialStatements: Topic = {
  id: 'd5-financial-statements',
  domainId: 'strategic-finance',
  title: 'Hospital Financial Statements',
  description:
    'Income statement structure, balance sheet for nonprofit entities, cash flow analysis, fund accounting, healthcare GAAP, and audit requirements including Form 990.',
  lessons: [
    {
      id: 'd5-financial-statements-learn',
      topicId: 'd5-financial-statements',
      title: 'Hospital Financial Statements',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd5-fs-s1',
          title: 'Overview of Hospital Financial Reporting',
          content:
            'Hospitals produce three primary financial statements: the statement of operations (income statement), the balance sheet (statement of financial position), and the statement of cash flows. Nonprofit hospitals follow ASC 958 and must present net assets in two categories: without donor restrictions and with donor restrictions. These statements form the foundation of all strategic financial decision-making.',
          visual: {
            type: 'list',
            items: [
              'Statement of Operations — revenue and expenses',
              'Balance Sheet / Statement of Financial Position — assets, liabilities, net assets',
              'Statement of Cash Flows — operating, investing, financing activities',
              'Statement of Changes in Net Assets — ties equity changes together',
              'Notes to Financial Statements — critical disclosures and policies',
            ],
          },
          keyTakeaway:
            'Hospital financial statements follow healthcare-specific GAAP standards and differ significantly from for-profit corporate reporting.',
        },
        {
          kind: 'slide',
          id: 'd5-fs-s2',
          title: 'Statement of Operations: Revenue Structure',
          content:
            'Hospital operating revenue includes net patient service revenue (after contractual adjustments and bad debt), premium revenue from capitated contracts, and other operating revenue such as cafeteria sales and parking. Non-operating revenue includes investment income, donations, and gains on asset sales. The distinction between operating and non-operating is critical for calculating operating margin.',
          visual: {
            type: 'table',
            headers: ['Revenue Category', 'Examples', 'Classification'],
            rows: [
              ['Gross Patient Revenue', 'Charges at chargemaster rates', 'Operating'],
              ['Less: Contractual Adjustments', 'Medicare/Medicaid/payer discounts', 'Operating (contra)'],
              ['Less: Bad Debt / Charity Care', 'Uncollectible accounts, financial assistance', 'Operating (contra)'],
              ['Net Patient Service Revenue', 'Gross minus deductions', 'Operating'],
              ['Premium Revenue', 'Capitated managed care contracts', 'Operating'],
              ['Other Operating Revenue', 'Cafeteria, parking, EHR incentives', 'Operating'],
              ['Investment Income', 'Endowment returns, unrealized gains', 'Non-operating'],
              ['Contributions / Donations', 'Philanthropy, grants', 'Non-operating'],
            ],
          },
          keyTakeaway:
            'Net patient service revenue — after contractual adjustments and bad debt — is the true top-line metric, not gross charges.',
        },
        {
          kind: 'slide',
          id: 'd5-fs-s3',
          title: 'Statement of Operations: Expense Categories',
          content:
            'Hospital expenses are reported either by function (nursing, ancillary, administrative) or by natural classification (salaries, supplies, depreciation). Labor costs typically represent 50-60% of total operating expenses. Supply costs are the second largest category at 15-25%. Understanding the expense structure is essential for margin improvement initiatives.',
          visual: {
            type: 'table',
            headers: ['Expense Category', 'Typical % of Total', 'Key Drivers'],
            rows: [
              ['Salaries & Wages', '35-40%', 'FTE count, wage rates, overtime'],
              ['Employee Benefits', '10-15%', 'Health insurance, retirement, FICA'],
              ['Supplies & Drugs', '15-25%', 'Implants, pharmaceuticals, PPE'],
              ['Purchased Services', '8-12%', 'Contract labor, IT services, consulting'],
              ['Depreciation & Amortization', '5-8%', 'Capital investments, useful life'],
              ['Interest Expense', '2-4%', 'Outstanding debt, interest rates'],
              ['Other', '5-10%', 'Insurance, utilities, licenses'],
            ],
          },
          keyTakeaway:
            'Labor is the single largest expense; even a 1% improvement in labor productivity can materially impact operating margin.',
        },
        {
          kind: 'slide',
          id: 'd5-fs-s4',
          title: 'Balance Sheet: Net Assets for Nonprofits',
          content:
            'Nonprofit hospitals report net assets instead of shareholders equity. ASU 2016-14 simplified the classification to two categories: net assets without donor restrictions (unrestricted) and net assets with donor restrictions (temporarily and permanently restricted combined). Board-designated funds appear within unrestricted net assets but are internally earmarked for specific purposes.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Without Donor Restrictions',
              items: [
                'Available for general operations',
                'Includes board-designated funds',
                'Operating surplus accumulates here',
                'Used for debt covenants (unrestricted cash)',
              ],
            },
            right: {
              label: 'With Donor Restrictions',
              items: [
                'Time-restricted gifts (pledge receivables)',
                'Purpose-restricted grants (research, programs)',
                'Endowment corpus (perpetual restrictions)',
                'Released when conditions are met',
              ],
            },
          },
          keyTakeaway:
            'Board-designated funds are unrestricted net assets that the board has earmarked — they can be un-designated at any time, unlike donor-restricted funds.',
        },
        {
          kind: 'slide',
          id: 'd5-fs-s5',
          title: 'Statement of Cash Flows',
          content:
            'The cash flow statement reconciles net income to actual cash generation. Operating cash flow is the most critical metric for creditworthiness. Capital expenditures (capex) appear in investing activities, while debt proceeds and repayments appear in financing activities. Hospitals with strong operating cash flow relative to capex needs can self-fund growth without additional borrowing.',
          visual: {
            type: 'list',
            items: [
              'Operating Activities: Net income + depreciation +/- working capital changes',
              'Investing Activities: Capital expenditures, investment purchases/sales',
              'Financing Activities: Bond proceeds, debt repayments, financing lease payments',
              'Free Cash Flow = Operating Cash Flow - Capital Expenditures',
              'Cash Flow Margin = Operating Cash Flow / Net Revenue',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Operating cash flow — not net income — determines a hospital\'s ability to fund capital needs, repay debt, and maintain liquidity.',
        },
        {
          kind: 'slide',
          id: 'd5-fs-s6',
          title: 'Fund Accounting Principles',
          content:
            'Many hospitals, especially academic medical centers and public systems, use fund accounting to track restricted resources separately. The general fund covers day-to-day operations, while specific-purpose funds track grants, endowments, and capital campaigns. Fund accounting ensures donor intent is honored and restricted resources are properly segregated from operating funds.',
          visual: {
            type: 'table',
            headers: ['Fund Type', 'Purpose', 'Example'],
            rows: [
              ['General / Operating Fund', 'Day-to-day operations', 'Patient revenue and operating expenses'],
              ['Specific Purpose Fund', 'Donor-restricted programs', 'Cancer research grant fund'],
              ['Plant Replacement Fund', 'Capital asset acquisition', 'Building expansion campaign'],
              ['Endowment Fund', 'Perpetual corpus investment', '$50M endowed chair in cardiology'],
              ['Agency Fund', 'Assets held for others', 'Patient trust accounts'],
            ],
          },
          keyTakeaway:
            'Fund accounting ensures restricted resources are tracked separately and used only for their intended purposes — essential for donor compliance and regulatory requirements.',
        },
        {
          kind: 'slide',
          id: 'd5-fs-s7',
          title: 'GAAP for Healthcare Entities',
          content:
            'Healthcare organizations follow the FASB Accounting Standards Codification with specific guidance in ASC 954 (Health Care Entities) and ASC 958 (Not-for-Profit Entities). Key healthcare-specific standards address revenue recognition for patient services, charity care disclosure, malpractice claims, and pension obligations. The AICPA Healthcare Audit Guide provides additional implementation guidance.',
          visual: {
            type: 'list',
            items: [
              'ASC 954: Healthcare Entities — revenue, continuing care retirement, malpractice',
              'ASC 958: Not-for-Profit Entities — net asset classification, contributions',
              'ASC 606: Revenue from Contracts — affects non-patient revenue streams',
              'ASC 842: Leases — right-of-use assets for equipment and real estate',
              'ASC 715: Pension/OPEB obligations — significant for legacy systems',
              'AICPA Audit & Accounting Guide: Health Care Entities',
            ],
          },
          keyTakeaway:
            'Hospital CFOs must navigate the intersection of general GAAP, healthcare-specific ASC 954/958, and evolving standards like lease accounting (ASC 842).',
        },
        {
          kind: 'slide',
          id: 'd5-fs-s8',
          title: 'Charity Care vs. Bad Debt Reporting',
          content:
            'ASU 2011-07 changed how hospitals report bad debt, moving it from an operating expense to a deduction from patient revenue. Charity care has never been recognized as revenue — it is disclosed in the footnotes. The distinction matters: charity care reflects a deliberate policy decision to provide free or discounted care, while bad debt represents an inability to collect amounts expected to be paid.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Charity Care',
              items: [
                'Not recognized as revenue',
                'Disclosed in footnotes only',
                'Based on financial assistance policy',
                'Measured at cost (not charges)',
                'Supports community benefit reporting',
              ],
            },
            right: {
              label: 'Bad Debt (Implicit Price Concession)',
              items: [
                'Deducted from gross revenue',
                'Reduces net patient service revenue',
                'Reflects expected uncollectible amounts',
                'Estimated using historical collection rates',
                'ASU 2014-09 uses "implicit price concession" model',
              ],
            },
          },
          keyTakeaway:
            'Charity care is never revenue; bad debt reduces revenue. Both impact the top line differently and require distinct accounting treatment.',
        },
        {
          kind: 'slide',
          id: 'd5-fs-s9',
          title: 'Audits and the External Audit Process',
          content:
            'Hospitals undergo annual financial audits by independent CPA firms, which issue opinions on the fairness of financial statements. Large systems often have audit committees of the board that oversee the process. A clean (unmodified) opinion is critical for bond ratings and stakeholder confidence. Single audits are required when federal funding exceeds $750,000 (per Uniform Guidance).',
          visual: {
            type: 'list',
            items: [
              'Unmodified (Clean) Opinion — statements fairly presented in all material respects',
              'Qualified Opinion — except for specific issues, statements are fairly presented',
              'Adverse Opinion — statements are NOT fairly presented (rare, very serious)',
              'Disclaimer of Opinion — auditor cannot form an opinion (scope limitation)',
              'Going Concern — auditor doubts the entity can continue operating (red flag)',
              'Single Audit (Uniform Guidance) — required when federal expenditures > $750K',
            ],
          },
          keyTakeaway:
            'A clean audit opinion is essential for maintaining bond ratings, lender confidence, and regulatory standing.',
        },
        {
          kind: 'slide',
          id: 'd5-fs-s10',
          title: 'IRS Form 990 and Community Benefit Reporting',
          content:
            'Tax-exempt hospitals must file Form 990 annually, which is publicly available. Schedule H requires detailed reporting of community benefit including charity care, Medicaid shortfalls, community health improvement activities, and health professions education. The IRS uses Schedule H to assess whether hospitals justify their tax-exempt status through sufficient community benefit.',
          visual: {
            type: 'table',
            headers: ['Schedule H Category', 'What It Includes', 'Typical % of Expenses'],
            rows: [
              ['Charity Care (Financial Assistance)', 'Free/discounted care at cost', '2-4%'],
              ['Unreimbursed Medicaid', 'Medicaid shortfall (cost minus payment)', '3-6%'],
              ['Community Health Improvement', 'CHNA implementation, outreach programs', '0.5-2%'],
              ['Health Professions Education', 'GME, nursing schools, residency programs', '1-3%'],
              ['Subsidized Health Services', 'Service lines operating at a loss for community need', '1-3%'],
              ['Research', 'Clinical and health services research', '0-5%'],
              ['Cash & In-Kind Contributions', 'Donations to community organizations', '0.5-1%'],
            ],
          },
          keyTakeaway:
            'Form 990 Schedule H is the primary mechanism the IRS and public use to evaluate whether a tax-exempt hospital provides sufficient community benefit.',
        },
        {
          kind: 'slide',
          id: 'd5-fs-s11',
          title: 'Financial Statement Analysis for Strategic Decisions',
          content:
            'Hospital executives use financial statements to drive strategic decisions: capital allocation, service line investment, debt capacity, and M&A readiness. Trend analysis over 3-5 years reveals whether margins are improving or deteriorating. Benchmarking against peer institutions and rating agency medians provides external context for internal performance.',
          visual: {
            type: 'table',
            headers: ['Decision Area', 'Key Financial Data', 'Statement Source'],
            rows: [
              ['Capital Allocation', 'Free cash flow, capex ratio', 'Cash Flow Statement'],
              ['Debt Capacity', 'Unrestricted net assets, DSCR', 'Balance Sheet + Operations'],
              ['Service Line ROI', 'Contribution margin by service', 'Operations + Cost Reports'],
              ['M&A Readiness', 'Days cash, leverage ratios', 'All three statements'],
              ['Bond Rating', 'Operating margin, cash flow margin', 'Operations + Cash Flow'],
              ['Community Benefit', 'Charity care at cost, Medicaid losses', 'Schedule H / Footnotes'],
            ],
          },
          keyTakeaway:
            'Financial statements are not just compliance documents — they are the strategic dashboard for every major hospital decision.',
        },
      ],
    },
    {
      id: 'd5-financial-statements-practice',
      topicId: 'd5-financial-statements',
      title: 'Hospital Financial Statements — Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd5-fs-q1',
          type: 'multiple-choice',
          prompt:
            'Under current GAAP (ASU 2016-14), how many categories of net assets must a nonprofit hospital report on its balance sheet?',
          options: ['One', 'Two', 'Three', 'Four'],
          correctAnswer: 1,
          explanation:
            'ASU 2016-14 simplified nonprofit net asset reporting to two categories: net assets without donor restrictions and net assets with donor restrictions.',
          difficulty: 2,
          tags: ['financial-statements', 'GAAP', 'nonprofit'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q2',
          type: 'multiple-choice',
          prompt:
            'A hospital reports $800M in gross patient revenue, $350M in contractual adjustments, $30M in bad debt, and $20M in charity care (at charges). What is net patient service revenue?',
          options: ['$400M', '$420M', '$450M', '$800M'],
          correctAnswer: 1,
          explanation:
            'Net patient service revenue = Gross revenue ($800M) - Contractual adjustments ($350M) - Bad debt ($30M) = $420M. Charity care is never recognized as revenue and is disclosed only in footnotes.',
          difficulty: 2,
          tags: ['financial-statements', 'revenue', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q3',
          type: 'true-false',
          prompt:
            'Charity care is reported as an operating expense on the hospital income statement.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'Charity care is never recognized as revenue or expense on the face of the financial statements. It is disclosed in the footnotes, typically measured at cost.',
          difficulty: 1,
          tags: ['financial-statements', 'charity-care'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q4',
          type: 'scenario',
          scenarioContext:
            'You are the CFO of a 300-bed nonprofit community hospital. Your auditor has identified that the hospital\'s endowment fund corpus of $25M was used to cover an operating cash shortfall during the year. The endowment was established with a perpetual donor restriction for cardiovascular research.',
          prompt:
            'What is the most significant issue with this transaction?',
          options: [
            'It reduces the hospital\'s days cash on hand metric',
            'It violates donor restrictions and may require restitution to the endowment',
            'It will appear as non-operating revenue on the income statement',
            'It increases the hospital\'s debt service coverage ratio',
          ],
          correctAnswer: 1,
          explanation:
            'Using permanently restricted endowment corpus for operations violates donor intent and fiduciary obligations. The hospital may need to restore the funds, and this could trigger legal action by the state attorney general who oversees charitable assets.',
          difficulty: 3,
          tags: ['financial-statements', 'fund-accounting', 'ethics', 'donor-restrictions'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q5',
          type: 'matching',
          prompt: 'Match each financial statement element to its correct classification.',
          matchPairs: [
            { term: 'Depreciation expense', definition: 'Operating activity (add-back on cash flow)' },
            { term: 'Bond proceeds', definition: 'Financing activity' },
            { term: 'Equipment purchase', definition: 'Investing activity' },
            { term: 'Investment income', definition: 'Non-operating revenue' },
            { term: 'Contractual adjustment', definition: 'Revenue deduction' },
          ],
          correctAnswer: [
            'Operating activity (add-back on cash flow)',
            'Financing activity',
            'Investing activity',
            'Non-operating revenue',
            'Revenue deduction',
          ],
          explanation:
            'Understanding where each element appears across financial statements is fundamental to hospital financial analysis.',
          difficulty: 2,
          tags: ['financial-statements', 'classification'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q6',
          type: 'multiple-choice',
          prompt:
            'Which IRS form schedule requires tax-exempt hospitals to report community benefit activities?',
          options: [
            'Schedule A (Public Charity Status)',
            'Schedule H (Hospitals)',
            'Schedule J (Compensation)',
            'Schedule R (Related Organizations)',
          ],
          correctAnswer: 1,
          explanation:
            'Schedule H of Form 990 is specifically designed for hospitals and requires detailed reporting of community benefit including charity care, Medicaid shortfalls, and community health improvement activities.',
          difficulty: 1,
          tags: ['financial-statements', 'form-990', 'community-benefit'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q7',
          type: 'multiple-choice',
          prompt:
            'A hospital has operating cash flow of $45M and capital expenditures of $30M. What is its free cash flow?',
          options: ['$75M', '$45M', '$30M', '$15M'],
          correctAnswer: 3,
          explanation:
            'Free Cash Flow = Operating Cash Flow ($45M) - Capital Expenditures ($30M) = $15M. This represents cash available for debt repayment, strategic investments, or reserve building.',
          difficulty: 1,
          tags: ['financial-statements', 'cash-flow', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q8',
          type: 'scenario',
          scenarioContext:
            'Your 5-hospital system just received a qualified audit opinion. The qualification relates to the system\'s accounting for a $200M pension obligation. Your system has $500M in outstanding tax-exempt bonds, and the bond covenants require delivery of audited financial statements with an unqualified opinion within 180 days of fiscal year-end.',
          prompt: 'What is the most immediate risk to the health system?',
          options: [
            'The pension obligation will increase by $200M',
            'A potential covenant violation that could trigger bond acceleration',
            'The system will lose its tax-exempt status',
            'Medicare will reduce reimbursement rates',
          ],
          correctAnswer: 1,
          explanation:
            'Bond covenants commonly require delivery of financial statements with an unqualified (clean) audit opinion. A qualified opinion may constitute a technical default, potentially allowing bondholders to accelerate repayment of the full $500M.',
          difficulty: 3,
          tags: ['financial-statements', 'audit', 'bonds', 'covenants'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q9',
          type: 'drag-drop',
          prompt:
            'Categorize each item as either Operating Revenue or Non-Operating Revenue for a nonprofit hospital.',
          categories: [
            {
              name: 'Operating Revenue',
              items: [
                'Net patient service revenue',
                'Cafeteria and gift shop sales',
                'Premium revenue from capitated contracts',
              ],
            },
            {
              name: 'Non-Operating Revenue',
              items: [
                'Unrestricted investment income',
                'Gain on sale of a clinic building',
                'Unrestricted donations',
              ],
            },
          ],
          correctAnswer: [
            'Net patient service revenue',
            'Cafeteria and gift shop sales',
            'Premium revenue from capitated contracts',
            'Unrestricted investment income',
            'Gain on sale of a clinic building',
            'Unrestricted donations',
          ],
          explanation:
            'Operating revenue includes patient care and ancillary operations. Investment income, asset gains, and donations are typically classified as non-operating.',
          difficulty: 2,
          tags: ['financial-statements', 'revenue-classification'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q10',
          type: 'true-false',
          prompt:
            'Board-designated funds are classified as net assets with donor restrictions because the board has restricted their use.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'Board-designated funds remain classified as net assets WITHOUT donor restrictions. Only external donors or grantors can create true restrictions. The board can remove its own designation at any time.',
          difficulty: 2,
          tags: ['financial-statements', 'net-assets', 'nonprofit'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q11',
          type: 'multiple-choice',
          prompt:
            'Which expense category typically represents the largest share of a hospital\'s total operating expenses?',
          options: [
            'Supplies and pharmaceuticals',
            'Salaries, wages, and employee benefits',
            'Depreciation and amortization',
            'Purchased services and contract labor',
          ],
          correctAnswer: 1,
          explanation:
            'Labor costs (salaries, wages, and benefits) typically represent 50-60% of total operating expenses, making workforce management the most impactful lever for margin improvement.',
          difficulty: 1,
          tags: ['financial-statements', 'expenses'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q12',
          type: 'fill-blank',
          prompt:
            'A Single Audit under Uniform Guidance is required when a hospital expends more than $_____ in federal awards during a fiscal year.',
          correctAnswer: '750000',
          tolerance: 0,
          explanation:
            'The Single Audit threshold is $750,000 in federal expenditures. This applies to grants, Medicare cost report settlements, and other federal awards.',
          difficulty: 2,
          tags: ['financial-statements', 'audit', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q13',
          type: 'scenario',
          scenarioContext:
            'A community hospital reports the following: Gross patient revenue $500M, contractual adjustments $250M, bad debt $15M, charity care at cost $8M, other operating revenue $10M, investment income $5M, total operating expenses $230M.',
          prompt: 'What is the hospital\'s operating income?',
          options: ['$15M', '$20M', '$7M', '$12M'],
          correctAnswer: 0,
          explanation:
            'Net patient service revenue = $500M - $250M - $15M = $235M. Add other operating revenue: $235M + $10M = $245M total operating revenue. Operating income = $245M - $230M = $15M. Charity care and investment income are excluded from operating income.',
          difficulty: 3,
          tags: ['financial-statements', 'calculations', 'operating-income'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q14',
          type: 'multiple-choice',
          prompt:
            'Under ASC 954, which of the following is the correct term for the primary financial statement that reports a hospital\'s revenues and expenses?',
          options: [
            'Income Statement',
            'Statement of Operations',
            'Profit and Loss Statement',
            'Statement of Comprehensive Income',
          ],
          correctAnswer: 1,
          explanation:
            'ASC 954 uses the term "Statement of Operations" for healthcare entities, though "Income Statement" is colloquially used. Nonprofit terminology avoids "profit" language.',
          difficulty: 2,
          tags: ['financial-statements', 'GAAP', 'terminology'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q15',
          type: 'multiple-choice',
          prompt:
            'Which accounting standard governs lease accounting and has significantly impacted hospital balance sheets by requiring right-of-use assets?',
          options: ['ASC 606', 'ASC 842', 'ASC 958', 'ASC 954'],
          correctAnswer: 1,
          explanation:
            'ASC 842 (Leases) requires organizations to recognize right-of-use assets and lease liabilities on the balance sheet for virtually all leases, significantly increasing reported assets and liabilities for hospitals with extensive equipment and real estate leases.',
          difficulty: 2,
          tags: ['financial-statements', 'GAAP', 'leases'],
        },
        {
          kind: 'question',
          id: 'd5-fs-q16',
          type: 'scenario',
          scenarioContext:
            'Your hospital system is preparing its Form 990 Schedule H. The system provided $12M in charity care (at cost), absorbed $18M in Medicaid shortfalls, spent $3M on community health improvement programs, and invested $8M in health professions education (GME). Total operating expenses are $400M.',
          prompt:
            'What is the system\'s total community benefit as a percentage of total operating expenses?',
          options: ['3.0%', '7.5%', '10.25%', '5.0%'],
          correctAnswer: 2,
          explanation:
            'Total community benefit = $12M + $18M + $3M + $8M = $41M. As a percentage of $400M operating expenses: $41M / $400M = 10.25%. This is above the commonly cited 5-7% benchmark.',
          difficulty: 3,
          tags: ['financial-statements', 'community-benefit', 'form-990', 'calculations'],
        },
      ],
    },
  ],
};
