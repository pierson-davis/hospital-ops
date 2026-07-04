import type { Topic } from '../../types';

export const budgeting: Topic = {
  id: 'd5-budgeting',
  domainId: 'strategic-finance',
  title: 'Budgeting & Financial Planning',
  description:
    'Operating budgets, capital budgets, zero-based budgeting, rolling forecasts, variance analysis with volume/rate/mix variances, flexible budgets, and the budget committee process.',
  lessons: [
    {
      id: 'd5-budgeting-learn',
      topicId: 'd5-budgeting',
      title: 'Budgeting & Financial Planning',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd5-bg-s1',
          title: 'The Hospital Budgeting Process',
          content:
            'Hospital budgeting is an annual cycle that typically begins 4-6 months before the fiscal year. It involves department-level submissions, executive review, finance consolidation, and board approval. The budget serves as both a planning tool and a performance accountability mechanism. Most hospitals use an incremental approach, adjusting prior-year actuals for expected changes.',
          visual: {
            type: 'list',
            items: [
              'Strategic plan and volume assumptions set the foundation (June-July)',
              'Department managers submit detailed budgets (August-September)',
              'Finance team consolidates and identifies gaps (September-October)',
              'Executive leadership reviews and adjusts (October-November)',
              'Board finance committee approves final budget (November-December)',
              'Monthly variance reporting begins in the new fiscal year (January+)',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Hospital budgeting is a 4-6 month collaborative process that aligns department plans with system-level strategic and financial targets.',
        },
        {
          kind: 'slide',
          id: 'd5-bg-s2',
          title: 'Operating Budget Components',
          content:
            'The operating budget projects revenues and expenses for the fiscal year. Revenue budgets start with volume assumptions (admissions, surgeries, ED visits) and apply payer mix and reimbursement rates. Expense budgets detail labor (FTEs and wage rates), supplies, purchased services, and overhead. The bottom line is the budgeted operating income and margin.',
          visual: {
            type: 'table',
            headers: ['Budget Component', 'Key Inputs', 'Owner'],
            rows: [
              ['Gross Revenue', 'Volume projections x chargemaster rates', 'Revenue Cycle / Finance'],
              ['Deductions from Revenue', 'Payer mix, contract rates, bad debt %', 'Managed Care / Finance'],
              ['Net Revenue', 'Gross revenue less deductions', 'CFO / Finance'],
              ['Labor Expenses', 'FTE plan, wage rates, benefits, overtime', 'Department Managers / HR'],
              ['Supply Expenses', 'Volume-driven, contract pricing, formulary', 'Supply Chain / Departments'],
              ['Other Expenses', 'Purchased services, insurance, utilities', 'Finance / Departments'],
              ['Operating Income', 'Net revenue less total expenses', 'CFO'],
            ],
          },
          keyTakeaway:
            'The operating budget bridges volume assumptions through payer mix to net revenue, then subtracts detailed expense plans to arrive at budgeted operating income.',
        },
        {
          kind: 'slide',
          id: 'd5-bg-s3',
          title: 'Capital Budgeting',
          content:
            'Capital budgets allocate funds for equipment, technology, facilities, and strategic investments exceeding a defined threshold (typically $5,000-$25,000). Requests are prioritized based on clinical need, regulatory compliance, ROI, and strategic alignment. Capital spending is typically funded from operating cash flow, depreciation reserves, bond proceeds, or philanthropy.',
          visual: {
            type: 'list',
            items: [
              'Routine Capital: Equipment replacement, facility maintenance ($2-5M annually per 100 beds)',
              'Strategic Capital: New service lines, expansion projects ($10-50M+)',
              'IT Capital: EHR upgrades, cybersecurity, analytics platforms ($3-10M)',
              'Regulatory Capital: Life safety, code compliance, ADA requirements',
              'Evaluation Methods: NPV, IRR, payback period, strategic alignment score',
              'Funding Sources: Operating cash flow, bonds, philanthropy, leases',
            ],
          },
          keyTakeaway:
            'Capital budgeting requires rigorous prioritization because demand always exceeds available funds — strategic alignment and ROI must drive decisions.',
        },
        {
          kind: 'slide',
          id: 'd5-bg-s4',
          title: 'Zero-Based Budgeting (ZBB)',
          content:
            'Zero-based budgeting requires every expense to be justified from a zero base each period, rather than adjusting the prior year. In healthcare, ZBB is most effective for overhead departments (HR, marketing, IT administration) rather than clinical areas where staffing ratios drive costs. ZBB is labor-intensive but can uncover 10-20% savings in targeted cost centers.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Incremental Budgeting',
              items: [
                'Starts from prior-year actual spending',
                'Adjusts for inflation, volume changes',
                'Faster and less disruptive',
                'Risk: perpetuates historical inefficiencies',
                'Best for: clinical departments with ratio-based staffing',
              ],
            },
            right: {
              label: 'Zero-Based Budgeting',
              items: [
                'Starts from zero — every dollar must be justified',
                'Evaluates all activities from scratch',
                'Time-intensive but reveals waste',
                'Can yield 10-20% savings in overhead areas',
                'Best for: support departments, administrative functions',
              ],
            },
          },
          keyTakeaway:
            'ZBB works best for overhead and administrative functions — applying it selectively avoids the fatigue of justifying every clinical dollar.',
        },
        {
          kind: 'slide',
          id: 'd5-bg-s5',
          title: 'Rolling Forecasts',
          content:
            'Rolling forecasts continuously extend the planning horizon (typically 12-18 months) rather than being locked to the fiscal year. As each month closes, a new month is added at the end of the forecast. This approach provides more accurate projections and enables faster response to changing conditions like volume shifts, payer mix changes, or unexpected expenses.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Static Annual Budget',
              items: [
                'Fixed 12-month window',
                'Locked at fiscal year start',
                'Becomes stale mid-year',
                'Variance measured against fixed target',
                'Encourages "use it or lose it" behavior',
              ],
            },
            right: {
              label: 'Rolling Forecast',
              items: [
                'Continuous 12-18 month horizon',
                'Updated monthly or quarterly',
                'Always forward-looking',
                'Variance measured against current expectations',
                'Encourages agility and resource optimization',
              ],
            },
          },
          keyTakeaway:
            'Rolling forecasts keep the planning horizon fresh and enable faster strategic adjustments — they complement rather than replace annual budgets.',
        },
        {
          kind: 'slide',
          id: 'd5-bg-s6',
          title: 'Variance Analysis: The Foundation',
          content:
            'Variance analysis compares actual performance to budget and explains the differences. Hospital variances are typically decomposed into volume, rate, and mix components. Favorable variances (revenue above budget or expenses below) and unfavorable variances (the reverse) are investigated monthly with department managers to identify trends and corrective actions.',
          visual: {
            type: 'formula',
            expression: 'Total Variance = Volume Variance + Rate Variance + Mix Variance',
            variables: {
              'Volume Variance': '(Actual Volume - Budget Volume) x Budget Rate',
              'Rate Variance': '(Actual Rate - Budget Rate) x Actual Volume',
              'Mix Variance': 'Impact of payer or service mix shift on per-unit revenue/cost',
              'Total Variance': 'Actual Result - Budgeted Result',
            },
          },
          keyTakeaway:
            'Decomposing variances into volume, rate, and mix components tells you WHY results differed from plan — essential for corrective action.',
        },
        {
          kind: 'slide',
          id: 'd5-bg-s7',
          title: 'Volume Variance Deep Dive',
          content:
            'Volume variance isolates the financial impact of treating more or fewer patients than budgeted. On the revenue side, higher volume typically produces a favorable variance. On the expense side, volume increases may cause unfavorable labor and supply variances. The key insight is that volume changes affect both revenue and expenses — the net impact depends on the contribution margin of the incremental volume.',
          visual: {
            type: 'table',
            headers: ['Scenario', 'Revenue Variance', 'Expense Variance', 'Net Impact'],
            rows: [
              ['Volume up 5%, high CM cases', 'Favorable (+$2M)', 'Unfavorable (-$800K)', 'Favorable (+$1.2M)'],
              ['Volume up 5%, low CM cases', 'Favorable (+$1M)', 'Unfavorable (-$900K)', 'Marginal (+$100K)'],
              ['Volume down 5%', 'Unfavorable (-$2M)', 'Favorable (+$600K)', 'Unfavorable (-$1.4M)'],
              ['Volume flat, higher acuity', 'Favorable (+$500K)', 'Unfavorable (-$400K)', 'Favorable (+$100K)'],
            ],
          },
          keyTakeaway:
            'Volume variance analysis must consider the contribution margin of incremental patients — more volume is not always better if cases are unprofitable.',
        },
        {
          kind: 'slide',
          id: 'd5-bg-s8',
          title: 'Rate and Mix Variances',
          content:
            'Rate variance captures changes in per-unit reimbursement (e.g., managed care rate increases or Medicare rate updates) holding volume constant. Mix variance reflects shifts in the composition of patients — such as more Medicaid patients replacing commercially insured patients — which changes average reimbursement even if total volume is on target.',
          visual: {
            type: 'table',
            headers: ['Payer', 'Budget Mix', 'Actual Mix', 'Avg Reimb/Case', 'Mix Impact'],
            rows: [
              ['Commercial', '35%', '30%', '$12,000', 'Unfavorable (-$3M)'],
              ['Medicare', '40%', '40%', '$8,500', 'Neutral'],
              ['Medicaid', '15%', '20%', '$5,000', 'Unfavorable (-$1.75M)'],
              ['Self-Pay', '10%', '10%', '$2,000', 'Neutral'],
            ],
          },
          keyTakeaway:
            'Payer mix shifts can erode revenue even when total volume meets budget — a 5% shift from commercial to Medicaid can cost millions.',
        },
        {
          kind: 'slide',
          id: 'd5-bg-s9',
          title: 'Flexible Budgets',
          content:
            'A flexible budget adjusts the original budget for actual volume, providing a more meaningful comparison than a static budget. If actual admissions are 5% above budget, the flexible budget increases both revenue and variable expenses accordingly. This isolates operational performance from volume effects and prevents managers from being penalized or rewarded for volume changes outside their control.',
          visual: {
            type: 'table',
            headers: ['Item', 'Static Budget', 'Flexible Budget (105% Volume)', 'Actual', 'Flex Variance'],
            rows: [
              ['Admissions', '10,000', '10,500', '10,500', '—'],
              ['Net Revenue', '$85M', '$89.25M', '$88M', '-$1.25M (U)'],
              ['Variable Costs', '$50M', '$52.5M', '$54M', '-$1.5M (U)'],
              ['Fixed Costs', '$25M', '$25M', '$25.5M', '-$0.5M (U)'],
              ['Operating Income', '$10M', '$11.75M', '$8.5M', '-$3.25M (U)'],
            ],
          },
          keyTakeaway:
            'Flexible budgets separate volume variance from operational performance — the flexible budget variance shows how efficiently the hospital operated at actual volume.',
        },
        {
          kind: 'slide',
          id: 'd5-bg-s10',
          title: 'The Budget Committee and Governance',
          content:
            'The budget committee typically includes the CFO (chair), COO, CNO, CMO, department directors, and a finance liaison. This committee resolves conflicts between department requests and system targets, prioritizes capital requests, and ensures the final budget aligns with the strategic plan. Board approval of the budget establishes the financial accountability framework for the year.',
          visual: {
            type: 'list',
            items: [
              'CFO chairs the budget committee and sets overall targets',
              'COO ensures operational feasibility of volume assumptions',
              'CNO validates nursing staffing ratios and labor plans',
              'CMO provides clinical program growth/decline projections',
              'Department directors submit and defend individual budgets',
              'Board finance committee reviews and recommends approval',
              'Full board formally approves the annual operating and capital budgets',
            ],
          },
          keyTakeaway:
            'Budget governance ensures cross-functional alignment — no single leader should set the budget in isolation from clinical and operational realities.',
        },
        {
          kind: 'slide',
          id: 'd5-bg-s11',
          title: 'Linking Budgets to Strategic Plans',
          content:
            'Effective hospital budgets are direct translations of the strategic plan into financial terms. If the strategic plan calls for growing the cardiac service line, the budget should include incremental revenue, capital for cath lab equipment, recruitment costs for interventional cardiologists, and marketing spend. Disconnects between strategy and budget are a primary cause of strategic plan failure.',
          visual: {
            type: 'table',
            headers: ['Strategic Initiative', 'Budget Impact — Revenue', 'Budget Impact — Expense', 'Capital Required'],
            rows: [
              ['Cardiac service line expansion', '+$15M net revenue (Year 2)', '+$8M labor & supplies', '$12M cath lab'],
              ['Ambulatory surgery center', '+$8M net revenue (Year 2)', '+$4M operating costs', '$25M construction'],
              ['Telehealth program', '+$2M net revenue (Year 1)', '+$1.5M technology & staff', '$500K platform'],
              ['Revenue cycle optimization', '+$5M from reduced denials', '+$800K consulting & tech', '$200K software'],
            ],
          },
          keyTakeaway:
            'Every strategic initiative should have a corresponding budget line — if it is not funded in the budget, it will not happen.',
        },
      ],
    },
    {
      id: 'd5-budgeting-practice',
      topicId: 'd5-budgeting',
      title: 'Budgeting & Financial Planning — Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd5-bg-q1',
          type: 'multiple-choice',
          prompt:
            'A hospital budgeted 10,000 admissions at $8,000 average net revenue per admission. Actual results were 10,500 admissions at $7,800 per admission. What is the volume variance on revenue?',
          options: ['$4,000,000 Favorable', '$2,100,000 Unfavorable', '$4,000,000 Unfavorable', '$2,000,000 Favorable'],
          correctAnswer: 0,
          explanation:
            'Volume Variance = (Actual Volume - Budget Volume) x Budget Rate = (10,500 - 10,000) x $8,000 = $4,000,000 Favorable.',
          difficulty: 2,
          tags: ['budgeting', 'variance-analysis', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q2',
          type: 'multiple-choice',
          prompt:
            'Using the same data (budget: 10,000 at $8,000; actual: 10,500 at $7,800), what is the rate variance?',
          options: ['$2,100,000 Unfavorable', '$2,000,000 Unfavorable', '$2,100,000 Favorable', '$4,000,000 Favorable'],
          correctAnswer: 0,
          explanation:
            'Rate Variance = (Actual Rate - Budget Rate) x Actual Volume = ($7,800 - $8,000) x 10,500 = -$200 x 10,500 = -$2,100,000 Unfavorable.',
          difficulty: 2,
          tags: ['budgeting', 'variance-analysis', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q3',
          type: 'true-false',
          prompt:
            'Zero-based budgeting starts with the prior year\'s actual expenses and adjusts for inflation and volume changes.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'Zero-based budgeting starts from zero — every expense must be justified from scratch. Incremental budgeting is the approach that starts from prior-year actuals.',
          difficulty: 1,
          tags: ['budgeting', 'ZBB'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q4',
          type: 'scenario',
          scenarioContext:
            'Your hospital\'s orthopedic service line is requesting $4M in capital for a robotic surgery system. The projected ROI shows a 3-year payback period with 15% IRR. However, the radiology department has also requested $3M for MRI replacement, citing a critical equipment failure risk. Total available capital is $5M.',
          prompt: 'How should the budget committee prioritize these requests?',
          options: [
            'Fund the robotic system because it has a higher ROI',
            'Fund the MRI replacement first because equipment failure poses immediate patient safety and regulatory risk, then evaluate phasing the robotic system',
            'Split the capital equally between both projects',
            'Defer both projects and add the $5M to cash reserves',
          ],
          correctAnswer: 1,
          explanation:
            'Capital prioritization must weigh regulatory/safety requirements before ROI-driven growth. An MRI failure creates immediate patient care and compliance risks. The robotic system can potentially be phased, leased, or funded in a subsequent year.',
          difficulty: 3,
          tags: ['budgeting', 'capital-budgeting', 'prioritization'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q5',
          type: 'matching',
          prompt: 'Match each budgeting approach to its key characteristic.',
          matchPairs: [
            { term: 'Incremental budgeting', definition: 'Adjusts prior-year actuals for expected changes' },
            { term: 'Zero-based budgeting', definition: 'Every expense justified from a zero base' },
            { term: 'Rolling forecast', definition: 'Continuously extends the planning horizon' },
            { term: 'Flexible budget', definition: 'Adjusts for actual volume to isolate operational variances' },
          ],
          correctAnswer: [
            'Adjusts prior-year actuals for expected changes',
            'Every expense justified from a zero base',
            'Continuously extends the planning horizon',
            'Adjusts for actual volume to isolate operational variances',
          ],
          explanation:
            'Each approach serves a different purpose. Most hospitals use incremental budgeting with flexible budget comparisons for monthly reporting.',
          difficulty: 1,
          tags: ['budgeting', 'approaches'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q6',
          type: 'multiple-choice',
          prompt:
            'Which variance component explains the financial impact of a shift from commercially insured patients to Medicaid patients, even though total volume remained on budget?',
          options: [
            'Volume variance',
            'Rate variance',
            'Mix variance',
            'Efficiency variance',
          ],
          correctAnswer: 2,
          explanation:
            'Mix variance captures the impact of changes in the composition of patients (payer, service line, or acuity) on average revenue or cost per unit, independent of total volume changes.',
          difficulty: 2,
          tags: ['budgeting', 'variance-analysis', 'payer-mix'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q7',
          type: 'scenario',
          scenarioContext:
            'Your hospital uses a static budget. In March, a respiratory virus outbreak increased ED visits by 30% and inpatient admissions by 20%. The static budget shows a $2M unfavorable expense variance for nursing labor. The CNO argues that the variance is entirely driven by volume and that staffing was actually efficient.',
          prompt: 'What budgeting tool would best evaluate the CNO\'s claim?',
          options: [
            'Zero-based budget analysis of nursing departments',
            'A flexible budget that adjusts nursing labor for actual volume',
            'A rolling forecast that predicted the outbreak',
            'A capital budget amendment for surge capacity equipment',
          ],
          correctAnswer: 1,
          explanation:
            'A flexible budget recalculates expected expenses at actual volume levels. If the flexible budget shows nursing labor should have been $2M higher given the 20% volume increase, the CNO\'s claim is valid — there is no operational variance, only a volume variance.',
          difficulty: 2,
          tags: ['budgeting', 'flexible-budget', 'variance-analysis'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q8',
          type: 'fill-blank',
          prompt:
            'A hospital budgeted operating expenses of $200M on 20,000 admissions. Actual admissions were 21,000 with actual expenses of $212M. The flexible budget expense is $___M.',
          correctAnswer: '210',
          tolerance: 0,
          explanation:
            'Flexible budget expense = Budget expense per admission x Actual admissions = ($200M / 20,000) x 21,000 = $10,000 x 21,000 = $210M. The flexible budget variance is $212M - $210M = $2M unfavorable.',
          difficulty: 2,
          tags: ['budgeting', 'flexible-budget', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q9',
          type: 'multiple-choice',
          prompt:
            'Which body typically gives FINAL approval of the hospital\'s annual operating and capital budget?',
          options: [
            'The CFO',
            'The budget committee',
            'The board of directors (or board of trustees)',
            'Department managers collectively',
          ],
          correctAnswer: 2,
          explanation:
            'While the CFO and budget committee develop and recommend the budget, the governing board has fiduciary responsibility and gives final approval. This is a fundamental governance principle.',
          difficulty: 1,
          tags: ['budgeting', 'governance'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q10',
          type: 'drag-drop',
          prompt: 'Place each capital budget evaluation method in order from shortest time horizon to longest.',
          categories: [
            {
              name: 'Shortest to Longest Time Horizon',
              items: [
                'Payback period',
                'Internal Rate of Return (IRR)',
                'Net Present Value (NPV)',
              ],
            },
          ],
          correctAnswer: [
            'Payback period',
            'Internal Rate of Return (IRR)',
            'Net Present Value (NPV)',
          ],
          explanation:
            'Payback period measures only the time to recoup initial investment. IRR and NPV consider the full project life, with NPV being the most comprehensive as it accounts for the time value of all cash flows over the entire investment horizon.',
          difficulty: 2,
          tags: ['budgeting', 'capital-budgeting', 'evaluation'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q11',
          type: 'true-false',
          prompt:
            'A rolling forecast typically replaces the annual operating budget entirely.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'Rolling forecasts complement rather than replace the annual budget. The annual budget remains the accountability framework and covenant reporting basis, while rolling forecasts provide continuously updated projections for operational decision-making.',
          difficulty: 2,
          tags: ['budgeting', 'rolling-forecast'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q12',
          type: 'scenario',
          scenarioContext:
            'At the end of Q3, your hospital is tracking $3M below budgeted operating income. Volume is 2% above budget, but net revenue per case is 4% below budget due to payer mix deterioration. Expenses are on target with the flexible budget. Q4 is typically the strongest quarter.',
          prompt: 'What action plan would you recommend to the board?',
          options: [
            'Implement across-the-board 5% expense cuts in Q4',
            'Focus on revenue recovery: accelerate managed care renegotiations, reduce denials, and improve charge capture — expenses are well-managed',
            'Reduce capital spending to close the gap',
            'Take no action and wait for the strong Q4 to close the gap naturally',
          ],
          correctAnswer: 1,
          explanation:
            'The variance analysis reveals the issue is revenue (payer mix/rate), not expenses or volume. Cutting expenses when the flexible budget shows efficient operations would be counterproductive. Revenue-side interventions targeting the root cause are the correct approach.',
          difficulty: 3,
          tags: ['budgeting', 'variance-analysis', 'corrective-action'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q13',
          type: 'multiple-choice',
          prompt:
            'What is the typical capital expenditure threshold above which items must go through the formal capital budgeting process?',
          options: ['$500 - $1,000', '$5,000 - $25,000', '$100,000 - $250,000', '$1,000,000+'],
          correctAnswer: 1,
          explanation:
            'Most hospitals set capital thresholds between $5,000 and $25,000. Items below the threshold are expensed; items above are capitalized and depreciated, and must go through the formal capital budgeting and approval process.',
          difficulty: 1,
          tags: ['budgeting', 'capital-budgeting'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q14',
          type: 'multiple-choice',
          prompt:
            'A department\'s supply budget was $500,000 for 1,000 cases. Actual supplies were $540,000 for 1,050 cases. What is the flexible budget variance for supplies?',
          options: [
            '$40,000 Unfavorable',
            '$15,000 Unfavorable',
            '$25,000 Favorable',
            '$40,000 Favorable',
          ],
          correctAnswer: 1,
          explanation:
            'Flexible budget for supplies = ($500,000/1,000) x 1,050 = $525,000. Flexible budget variance = $540,000 - $525,000 = $15,000 unfavorable. The remaining $25,000 of the total $40,000 variance is volume-driven.',
          difficulty: 3,
          tags: ['budgeting', 'flexible-budget', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q15',
          type: 'multiple-choice',
          prompt:
            'Which budgeting method is MOST effective for identifying and eliminating redundant administrative positions?',
          options: [
            'Incremental budgeting',
            'Flexible budgeting',
            'Zero-based budgeting',
            'Rolling forecasts',
          ],
          correctAnswer: 2,
          explanation:
            'Zero-based budgeting forces every position and expense to be justified from scratch. This is particularly effective for identifying administrative redundancy that incremental budgeting perpetuates by simply rolling forward prior-year FTEs.',
          difficulty: 2,
          tags: ['budgeting', 'ZBB', 'efficiency'],
        },
        {
          kind: 'question',
          id: 'd5-bg-q16',
          type: 'scenario',
          scenarioContext:
            'Your health system is in year 3 of a 5-year strategic plan that calls for $50M in total capital investment for a new ambulatory care campus. The annual budget process has consistently underfunded the project: Year 1 allocated $8M (vs. $10M planned), Year 2 allocated $7M (vs. $12M planned). The project is now 18 months behind schedule.',
          prompt: 'What does this situation most clearly demonstrate?',
          options: [
            'The strategic plan was too ambitious and should be scaled back',
            'A disconnect between strategic planning and budget execution that requires leadership alignment',
            'The capital budgeting threshold needs to be raised',
            'Zero-based budgeting should be implemented to free up capital',
          ],
          correctAnswer: 1,
          explanation:
            'This is a classic strategy-to-budget disconnect. If the strategic plan is board-approved, the budget must fund it adequately. The budget committee and board need to explicitly reconcile annual capital allocations with strategic plan commitments.',
          difficulty: 3,
          tags: ['budgeting', 'strategic-planning', 'capital', 'governance'],
        },
      ],
    },
  ],
};
