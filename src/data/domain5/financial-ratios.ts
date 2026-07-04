import type { Topic } from '../../types';

export const financialRatios: Topic = {
  id: 'd5-financial-ratios',
  domainId: 'strategic-finance',
  title: 'Financial Ratios & KPIs',
  description:
    'Operating margin, EBITDA margin, days cash on hand, debt service coverage, current ratio, case mix index, cost per CMI-adjusted discharge, and FTE per adjusted occupied bed.',
  lessons: [
    {
      id: 'd5-financial-ratios-learn',
      topicId: 'd5-financial-ratios',
      title: 'Financial Ratios & KPIs',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd5-fr-s1',
          title: 'Why Financial Ratios Matter in Healthcare',
          content:
            'Financial ratios translate raw financial data into comparable metrics that enable benchmarking against peers, tracking trends over time, and meeting bond covenant requirements. Rating agencies (S&P, Moody\'s, Fitch) rely heavily on financial ratios when assigning credit ratings. Hospital boards and executive teams use dashboards of key ratios to monitor financial health and trigger corrective actions.',
          visual: {
            type: 'list',
            items: [
              'Profitability ratios: Operating margin, EBITDA margin, total margin',
              'Liquidity ratios: Days cash on hand, current ratio',
              'Leverage ratios: Debt-to-capitalization, DSCR',
              'Efficiency ratios: Cost per CMI-adjusted discharge, FTE per AOB',
              'Acuity metrics: Case mix index (CMI), payer mix',
            ],
          },
          keyTakeaway:
            'Financial ratios are the common language of hospital financial performance — used by boards, lenders, rating agencies, and regulators.',
        },
        {
          kind: 'slide',
          id: 'd5-fr-s2',
          title: 'Operating Margin',
          content:
            'Operating margin measures the profitability of core hospital operations, excluding investment income, donations, and other non-operating items. It is the most-watched metric by rating agencies. The median operating margin for nonprofit hospitals has ranged from 1-4% in recent years, with top-quartile performers exceeding 5%. A negative operating margin sustained over multiple years threatens long-term viability.',
          visual: {
            type: 'formula',
            expression: 'Operating Margin = (Operating Revenue - Operating Expenses) / Operating Revenue x 100',
            variables: {
              'Operating Revenue': 'Net patient service revenue + other operating revenue',
              'Operating Expenses': 'All expenses related to core operations',
              'Benchmark (Median)': '2-3% for nonprofit hospitals',
              'Top Quartile': '>5%',
            },
          },
          keyTakeaway:
            'Operating margin is the single most important profitability metric — even a 1% swing can mean tens of millions of dollars for a large system.',
        },
        {
          kind: 'slide',
          id: 'd5-fr-s3',
          title: 'EBITDA and EBITDA Margin',
          content:
            'EBITDA (Earnings Before Interest, Taxes, Depreciation, and Amortization) strips out non-cash charges and financing decisions to reveal core operational cash generation. For nonprofit hospitals, the metric is often called EBIDA (no taxes). EBITDA margin is particularly useful for comparing hospitals with different capital structures or depreciation schedules.',
          visual: {
            type: 'formula',
            expression: 'EBITDA = Operating Income + Depreciation + Amortization + Interest',
            variables: {
              EBITDA: 'Proxy for operational cash generation',
              'EBITDA Margin': 'EBITDA / Total Operating Revenue',
              'Benchmark (Median)': '8-12% for nonprofit hospitals',
              'Use Case': 'Comparing hospitals with different capital structures',
            },
          },
          keyTakeaway:
            'EBITDA margin removes the noise of capital structure and depreciation, revealing the true cash-generating power of operations.',
        },
        {
          kind: 'slide',
          id: 'd5-fr-s4',
          title: 'Days Cash on Hand (DCOH)',
          content:
            'Days cash on hand measures how many days a hospital could continue to pay operating expenses using only unrestricted cash and investments, without any new revenue. It is the primary liquidity metric for rating agencies and bond covenants. A covenant minimum of 60-90 days is common. Falling below covenant levels can trigger technical default and potential bond acceleration.',
          visual: {
            type: 'formula',
            expression: 'DCOH = (Unrestricted Cash + Short-Term Investments) / ((Total Operating Expenses - Depreciation) / 365)',
            variables: {
              Numerator: 'Unrestricted cash, cash equivalents, and liquid investments',
              Denominator: 'Daily cash operating expenses (excluding non-cash items)',
              'Moody\'s A-rated Median': '~250 days',
              'Covenant Minimum (typical)': '60-90 days',
            },
          },
          keyTakeaway:
            'Days cash on hand is the most critical liquidity metric — falling below covenant minimums can trigger severe consequences including bond acceleration.',
        },
        {
          kind: 'slide',
          id: 'd5-fr-s5',
          title: 'Debt Service Coverage Ratio (DSCR)',
          content:
            'DSCR measures a hospital\'s ability to meet its annual debt payments (principal + interest) from operating cash flow. Rating agencies and bond covenants closely monitor this metric. A DSCR of 1.0x means the hospital barely covers its debt payments; most covenants require 1.1-1.25x minimum. Strong systems maintain 3-5x coverage.',
          visual: {
            type: 'formula',
            expression: 'DSCR = (Net Income + Depreciation + Interest Expense) / (Annual Principal + Interest Payments)',
            variables: {
              Numerator: 'Income available for debt service (cash-based proxy)',
              Denominator: 'Maximum annual debt service (MADS) or actual annual debt service',
              'Covenant Minimum': '1.1x - 1.25x (typical)',
              'A-rated Median': '3.5x - 5.0x',
            },
          },
          keyTakeaway:
            'DSCR measures the safety margin for debt repayment — falling below covenant minimums is one of the most common triggers for financial distress.',
        },
        {
          kind: 'slide',
          id: 'd5-fr-s6',
          title: 'Current Ratio and Liquidity Metrics',
          content:
            'The current ratio (current assets / current liabilities) measures short-term solvency. A ratio above 1.0 means the hospital can cover near-term obligations. However, current ratio alone can be misleading in healthcare because receivables may be slow to collect. Quick ratio (excluding inventories) and cash ratio provide more conservative views of liquidity.',
          visual: {
            type: 'table',
            headers: ['Ratio', 'Formula', 'Benchmark', 'Interpretation'],
            rows: [
              ['Current Ratio', 'Current Assets / Current Liabilities', '>1.5', 'Short-term solvency'],
              ['Quick Ratio', '(Cash + Receivables) / Current Liabilities', '>1.0', 'Liquidity without inventory'],
              ['Cash Ratio', 'Cash / Current Liabilities', '>0.5', 'Most conservative liquidity'],
              ['A/R Days', 'Net A/R / (Net Revenue / 365)', '<50 days', 'Collection efficiency'],
              ['A/P Days', 'A/P / (Total Expenses / 365)', '45-60 days', 'Payment timing'],
            ],
          },
          keyTakeaway:
            'No single liquidity metric tells the full story — use current ratio, quick ratio, and A/R days together for a comprehensive view.',
        },
        {
          kind: 'slide',
          id: 'd5-fr-s7',
          title: 'Case Mix Index (CMI)',
          content:
            'Case Mix Index is the average relative weight of all DRGs for a hospital\'s inpatient cases. A CMI of 1.0 represents average complexity; academic medical centers typically have CMIs of 1.8-2.2 while community hospitals range from 1.2-1.6. CMI directly affects Medicare reimbursement and is the essential denominator for cost-per-case comparisons across hospitals with different patient acuity.',
          visual: {
            type: 'table',
            headers: ['Hospital Type', 'Typical CMI', 'Implications'],
            rows: [
              ['Critical Access Hospital', '0.8 - 1.1', 'Lower acuity, cost-based reimbursement'],
              ['Community Hospital', '1.2 - 1.6', 'Moderate complexity, DRG-based payment'],
              ['Regional Medical Center', '1.5 - 1.8', 'Higher complexity, specialty services'],
              ['Academic Medical Center', '1.8 - 2.2', 'High acuity, teaching adjustments (IME/DGME)'],
              ['Specialty Hospital (e.g., LTACH)', '1.5 - 2.5', 'Very specific case types'],
            ],
          },
          keyTakeaway:
            'CMI is the essential acuity adjuster — always normalize cost and efficiency metrics by CMI when benchmarking across different hospitals.',
        },
        {
          kind: 'slide',
          id: 'd5-fr-s8',
          title: 'Cost per CMI-Adjusted Discharge',
          content:
            'Cost per CMI-adjusted discharge normalizes total operating costs by both volume and acuity, enabling fair comparisons across hospitals. The calculation divides total operating expenses by (discharges x CMI). This metric reveals operational efficiency independent of patient complexity. Reducing cost per CMI-adjusted discharge by even $500 can generate millions in savings for a large hospital.',
          visual: {
            type: 'formula',
            expression: 'Cost per CMI-Adjusted Discharge = Total Operating Expenses / (Discharges x CMI)',
            variables: {
              'Total Operating Expenses': 'All operating costs for the period',
              Discharges: 'Total inpatient discharges',
              CMI: 'Case mix index for the period',
              'Benchmark Range': '$10,000 - $18,000 (varies by region and type)',
            },
          },
          keyTakeaway:
            'Cost per CMI-adjusted discharge is the gold standard for comparing operational efficiency across hospitals with different volumes and acuity levels.',
        },
        {
          kind: 'slide',
          id: 'd5-fr-s9',
          title: 'FTE per Adjusted Occupied Bed (AOB)',
          content:
            'FTE per adjusted occupied bed measures staffing intensity relative to patient volume. The "adjusted" component accounts for outpatient volume by grossing up inpatient beds. This metric helps identify overstaffing relative to census and is critical for labor cost management. Typical ranges are 5.0-7.0 FTEs per AOB for community hospitals and higher for academic centers.',
          visual: {
            type: 'formula',
            expression: 'FTE per AOB = Total FTEs / Adjusted Occupied Beds',
            variables: {
              'Total FTEs': 'All full-time equivalent employees',
              'Adjusted Occupied Beds': 'Occupied Beds x (Total Revenue / Inpatient Revenue)',
              'Community Hospital Benchmark': '5.0 - 6.0 FTEs per AOB',
              'Academic Medical Center': '6.5 - 8.0 FTEs per AOB',
            },
          },
          keyTakeaway:
            'FTE per adjusted occupied bed is the primary staffing efficiency metric — it normalizes for both census and outpatient volume.',
        },
        {
          kind: 'slide',
          id: 'd5-fr-s10',
          title: 'Rating Agency Benchmarks and Covenant Thresholds',
          content:
            'Rating agencies publish median financial ratios by credit rating category, providing benchmarks for performance assessment. Bond covenants typically set floors at levels well below median performance. When a hospital falls below covenant levels, it enters "cure periods" and may face restrictions on additional borrowing or capital spending.',
          visual: {
            type: 'table',
            headers: ['Metric', 'BBB (Moody\'s Baa)', 'A (Moody\'s A)', 'AA (Moody\'s Aa)', 'Typical Covenant'],
            rows: [
              ['Operating Margin', '1-2%', '3-4%', '5-7%', '>0%'],
              ['DCOH', '100-150 days', '200-280 days', '350+ days', '>75 days'],
              ['DSCR', '2.0-2.5x', '3.0-4.0x', '5.0+ x', '>1.1x'],
              ['Debt-to-Capitalization', '45-55%', '30-40%', '<30%', '<65%'],
              ['Cash-to-Debt', '50-80%', '100-150%', '200%+', '>50%'],
            ],
          },
          keyTakeaway:
            'Rating agency medians set the competitive benchmark; covenant thresholds set the survival floor — hospitals must manage well above covenants to maintain strong ratings.',
        },
        {
          kind: 'slide',
          id: 'd5-fr-s11',
          title: 'Building a Financial KPI Dashboard',
          content:
            'An effective hospital finance dashboard combines profitability, liquidity, leverage, and efficiency metrics with trend lines and peer comparisons. Dashboards should include both lagging indicators (actual results) and leading indicators (volume trends, payer mix shifts) to enable proactive management. Monthly reporting with 12-month rolling trends is the industry standard.',
          visual: {
            type: 'table',
            headers: ['Dashboard Section', 'Metrics Included', 'Frequency'],
            rows: [
              ['Profitability', 'Operating margin, EBITDA margin, total margin', 'Monthly'],
              ['Liquidity', 'DCOH, current ratio, A/R days', 'Monthly'],
              ['Leverage', 'DSCR, debt-to-cap, cash-to-debt', 'Quarterly'],
              ['Volume', 'Admissions, CMI, surgical cases, ED visits', 'Monthly'],
              ['Efficiency', 'Cost per CMI-adj discharge, FTE per AOB', 'Monthly'],
              ['Revenue Cycle', 'Net collection rate, denial rate, DNFB days', 'Weekly'],
            ],
          },
          keyTakeaway:
            'A well-designed KPI dashboard combines lagging results with leading indicators to drive timely, data-informed decision-making.',
        },
      ],
    },
    {
      id: 'd5-financial-ratios-practice',
      topicId: 'd5-financial-ratios',
      title: 'Financial Ratios & KPIs — Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd5-fr-q1',
          type: 'multiple-choice',
          prompt:
            'A hospital has operating revenue of $600M and operating expenses of $582M. What is its operating margin?',
          options: ['2.0%', '3.0%', '3.1%', '18.0%'],
          correctAnswer: 1,
          explanation:
            'Operating Margin = ($600M - $582M) / $600M = $18M / $600M = 3.0%. This is near the A-rated median for nonprofit hospitals.',
          difficulty: 1,
          tags: ['financial-ratios', 'operating-margin', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q2',
          type: 'fill-blank',
          prompt:
            'A hospital has $150M in unrestricted cash and investments. Daily cash operating expenses are $1.2M. Days cash on hand equals ___ days.',
          correctAnswer: '125',
          tolerance: 0,
          explanation:
            'DCOH = $150M / $1.2M per day = 125 days. This is between BBB and A-rated medians.',
          difficulty: 2,
          tags: ['financial-ratios', 'DCOH', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q3',
          type: 'scenario',
          scenarioContext:
            'Regional Health System has the following metrics: Operating margin 1.5%, DCOH 95 days, DSCR 1.8x, and debt-to-capitalization of 52%. Their bond covenant requires operating margin > 0%, DCOH > 75 days, and DSCR > 1.1x.',
          prompt:
            'Which statement best describes Regional Health\'s financial position?',
          options: [
            'The system is in covenant violation and faces potential bond acceleration',
            'The system meets covenants but has BBB-level metrics that limit future borrowing capacity',
            'The system has A-rated financial metrics with strong borrowing capacity',
            'The system should immediately pursue a merger to improve financial strength',
          ],
          correctAnswer: 1,
          explanation:
            'Regional Health meets all covenants but its metrics (1.5% margin, 95 DCOH, 1.8x DSCR, 52% debt-to-cap) are in the BBB range. This limits its ability to take on additional debt for capital projects or acquisitions at favorable rates.',
          difficulty: 3,
          tags: ['financial-ratios', 'bonds', 'rating-agencies', 'strategic-analysis'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q4',
          type: 'multiple-choice',
          prompt:
            'A hospital has income available for debt service of $50M and annual debt service of $20M. What is the DSCR?',
          options: ['0.4x', '2.0x', '2.5x', '30.0x'],
          correctAnswer: 2,
          explanation:
            'DSCR = $50M / $20M = 2.5x. This means the hospital generates $2.50 in available cash for every $1.00 of debt payment — comfortable but below the A-rated median.',
          difficulty: 1,
          tags: ['financial-ratios', 'DSCR', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q5',
          type: 'multiple-choice',
          prompt:
            'An academic medical center has a CMI of 2.0. A community hospital has a CMI of 1.3. If both have the same cost per discharge of $15,000, which hospital is more efficient on a CMI-adjusted basis?',
          options: [
            'The academic medical center ($7,500 per CMI-adjusted discharge)',
            'The community hospital ($11,538 per CMI-adjusted discharge)',
            'They are equally efficient',
            'Cannot be determined without knowing total volume',
          ],
          correctAnswer: 0,
          explanation:
            'AMC: $15,000 / 2.0 = $7,500 per CMI-adjusted discharge. Community: $15,000 / 1.3 = $11,538. The AMC is more efficient on a CMI-adjusted basis despite similar raw cost per discharge, because it treats higher-acuity patients.',
          difficulty: 2,
          tags: ['financial-ratios', 'CMI', 'efficiency', 'benchmarking'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q6',
          type: 'true-false',
          prompt:
            'Days cash on hand includes restricted investments and donor-restricted endowment funds in the numerator.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'DCOH includes only unrestricted cash, cash equivalents, and liquid investments. Restricted funds and endowments are excluded because they cannot be used for operations.',
          difficulty: 2,
          tags: ['financial-ratios', 'DCOH', 'liquidity'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q7',
          type: 'matching',
          prompt: 'Match each financial ratio to its primary purpose.',
          matchPairs: [
            { term: 'Operating Margin', definition: 'Core profitability of hospital operations' },
            { term: 'DCOH', definition: 'Liquidity and ability to sustain operations without revenue' },
            { term: 'DSCR', definition: 'Ability to meet annual debt payments' },
            { term: 'CMI', definition: 'Average patient acuity and complexity' },
            { term: 'FTE per AOB', definition: 'Staffing efficiency relative to patient volume' },
          ],
          correctAnswer: [
            'Core profitability of hospital operations',
            'Liquidity and ability to sustain operations without revenue',
            'Ability to meet annual debt payments',
            'Average patient acuity and complexity',
            'Staffing efficiency relative to patient volume',
          ],
          explanation:
            'Each ratio serves a distinct purpose in financial analysis. Together, they provide a comprehensive view of hospital financial health.',
          difficulty: 1,
          tags: ['financial-ratios', 'fundamentals'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q8',
          type: 'scenario',
          scenarioContext:
            'You are evaluating two hospitals for a potential acquisition. Hospital A: 200 beds, 10,000 discharges, CMI 1.4, $180M operating expenses, 1,100 FTEs. Hospital B: 350 beds, 15,000 discharges, CMI 1.7, $330M operating expenses, 2,400 FTEs.',
          prompt:
            'Which hospital has the lower (better) cost per CMI-adjusted discharge?',
          options: [
            'Hospital A: $12,857',
            'Hospital B: $12,941',
            'Hospital A: $18,000',
            'Hospital B: $22,000',
          ],
          correctAnswer: 0,
          explanation:
            'Hospital A: $180M / (10,000 x 1.4) = $180M / 14,000 = $12,857. Hospital B: $330M / (15,000 x 1.7) = $330M / 25,500 = $12,941. Hospital A is marginally more efficient on a CMI-adjusted basis.',
          difficulty: 3,
          tags: ['financial-ratios', 'efficiency', 'M&A', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q9',
          type: 'multiple-choice',
          prompt:
            'Which metric do rating agencies like Moody\'s consider the MOST important single indicator of a nonprofit hospital\'s creditworthiness?',
          options: [
            'Current ratio',
            'Total margin',
            'Operating cash flow margin',
            'Revenue growth rate',
          ],
          correctAnswer: 2,
          explanation:
            'Rating agencies prioritize operating cash flow margin (and the related DCOH metric) as the strongest indicator of financial health, because it measures the actual cash generation from operations that supports debt service and capital investment.',
          difficulty: 2,
          tags: ['financial-ratios', 'rating-agencies', 'credit'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q10',
          type: 'multiple-choice',
          prompt:
            'A hospital\'s DSCR drops from 2.5x to 0.9x. What does this most likely indicate?',
          options: [
            'The hospital has paid off most of its debt',
            'The hospital cannot fully cover its debt service from operating cash flow',
            'The hospital has increased its cash reserves significantly',
            'The hospital\'s patient volume has increased',
          ],
          correctAnswer: 1,
          explanation:
            'A DSCR below 1.0x means the hospital does not generate enough cash to cover its annual debt payments. This is a critical red flag that will trigger covenant violations and potentially bond acceleration.',
          difficulty: 2,
          tags: ['financial-ratios', 'DSCR', 'financial-distress'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q11',
          type: 'drag-drop',
          prompt: 'Categorize each metric as either a Profitability metric or a Liquidity/Leverage metric.',
          categories: [
            {
              name: 'Profitability',
              items: ['Operating margin', 'EBITDA margin', 'Total margin'],
            },
            {
              name: 'Liquidity / Leverage',
              items: ['Days cash on hand', 'DSCR', 'Debt-to-capitalization'],
            },
          ],
          correctAnswer: [
            'Operating margin',
            'EBITDA margin',
            'Total margin',
            'Days cash on hand',
            'DSCR',
            'Debt-to-capitalization',
          ],
          explanation:
            'Profitability metrics measure how effectively the hospital converts revenue to income. Liquidity/leverage metrics measure the ability to meet obligations and the capital structure.',
          difficulty: 1,
          tags: ['financial-ratios', 'classification'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q12',
          type: 'scenario',
          scenarioContext:
            'A hospital CFO reports the following year-over-year changes: Operating margin improved from 1.0% to 2.5%, but days cash on hand decreased from 180 to 110 days, and debt-to-capitalization increased from 35% to 55%. The hospital recently completed a $200M bond issuance for a new tower project.',
          prompt: 'What is the most likely explanation for this pattern of metrics?',
          options: [
            'The hospital is in financial distress with deteriorating metrics',
            'New debt from the tower project increased leverage ratios while construction costs have not yet impacted operations',
            'The hospital has been distributing excess cash to stakeholders',
            'An accounting error has overstated operating margin',
          ],
          correctAnswer: 1,
          explanation:
            'The pattern is consistent with a major capital project: new bond proceeds increase debt-to-cap, construction spending draws down cash (reducing DCOH), but the margin improvement suggests successful operational initiatives. This is a temporary leverage spike common during major capital cycles.',
          difficulty: 3,
          tags: ['financial-ratios', 'capital-projects', 'strategic-analysis'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q13',
          type: 'fill-blank',
          prompt:
            'A hospital with 1,200 FTEs and 200 adjusted occupied beds has an FTE per AOB ratio of ___.',
          correctAnswer: '6.0',
          tolerance: 0,
          explanation:
            'FTE per AOB = 1,200 FTEs / 200 AOB = 6.0. This is within the typical range for community hospitals.',
          difficulty: 1,
          tags: ['financial-ratios', 'staffing', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q14',
          type: 'true-false',
          prompt:
            'A hospital with a CMI of 1.8 receives higher Medicare DRG reimbursement per case, on average, than a hospital with a CMI of 1.2.',
          options: ['True', 'False'],
          correctAnswer: 'True',
          explanation:
            'CMI directly multiplies the DRG base rate. A higher CMI means the hospital treats more complex cases that carry higher DRG weights, resulting in higher average reimbursement per case.',
          difficulty: 1,
          tags: ['financial-ratios', 'CMI', 'reimbursement'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q15',
          type: 'multiple-choice',
          prompt:
            'When calculating DCOH, which item is subtracted from total operating expenses in the denominator?',
          options: [
            'Interest expense',
            'Depreciation and amortization',
            'Bad debt expense',
            'Purchased services',
          ],
          correctAnswer: 1,
          explanation:
            'Depreciation and amortization are non-cash expenses and are subtracted from total operating expenses to calculate daily cash operating expenses. The formula measures actual cash needs, not accounting expenses.',
          difficulty: 2,
          tags: ['financial-ratios', 'DCOH', 'formulas'],
        },
        {
          kind: 'question',
          id: 'd5-fr-q16',
          type: 'scenario',
          scenarioContext:
            'Two hospitals are being benchmarked. Hospital X has an operating margin of 4.5% but only 85 DCOH. Hospital Y has an operating margin of 1.8% but 300 DCOH. Both have similar DSCR of 3.0x.',
          prompt: 'Which hospital presents a better credit profile for a bond rating agency?',
          options: [
            'Hospital X, because profitability is the only metric that matters',
            'Hospital Y, because its 300 DCOH far outweighs the lower margin',
            'Hospital Y, because liquidity reserves provide a buffer against margin volatility',
            'They are equivalent because DSCR is the same',
          ],
          correctAnswer: 2,
          explanation:
            'Rating agencies weigh both profitability and liquidity, but strong cash reserves (300 DCOH) provide a critical buffer against margin volatility. Hospital Y can sustain operations far longer during a downturn, which reduces credit risk despite the lower margin.',
          difficulty: 3,
          tags: ['financial-ratios', 'credit-analysis', 'rating-agencies'],
        },
      ],
    },
  ],
};
