import type { Topic } from '../../types';

export const costAccounting: Topic = {
  id: 'd5-cost-accounting',
  domainId: 'strategic-finance',
  title: 'Cost Accounting & Analysis',
  description:
    'Cost per case, activity-based costing, contribution margin analysis, step-down cost allocation, RVU-based costing, break-even analysis, cost-to-charge ratios, and direct vs indirect costs.',
  lessons: [
    {
      id: 'd5-cost-accounting-learn',
      topicId: 'd5-cost-accounting',
      title: 'Cost Accounting & Analysis',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd5-ca-s1',
          title: 'Why Cost Accounting Matters in Healthcare',
          content:
            'Unlike most industries, hospitals cannot simply raise prices when costs increase — reimbursement is largely dictated by payers and government programs. Accurate cost accounting reveals which service lines, procedures, and payer classes are profitable and which are not. This drives decisions about service line investment, managed care contracting, physician alignment, and operational improvement.',
          visual: {
            type: 'list',
            items: [
              'Service line profitability analysis — which lines subsidize others?',
              'Managed care contract evaluation — does the rate cover the cost?',
              'Physician practice assessment — cost per wRVU by specialty',
              'Operational improvement targeting — where are the highest-cost processes?',
              'Capital investment justification — true ROI requires accurate costing',
              'Transfer pricing for employed physician groups and JVs',
            ],
          },
          keyTakeaway:
            'In a price-constrained industry, the only path to margin improvement is cost management — and that requires knowing your true costs.',
        },
        {
          kind: 'slide',
          id: 'd5-ca-s2',
          title: 'Direct vs. Indirect Costs',
          content:
            'Direct costs are traceable to a specific patient, procedure, or department — such as an orthopedic implant for a joint replacement or a nurse assigned to the ICU. Indirect costs (overhead) support multiple departments and must be allocated — examples include utilities, housekeeping, administration, and IT. The method of allocating indirect costs significantly affects perceived profitability of service lines.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Direct Costs',
              items: [
                'Surgical implants and prosthetics',
                'Department-specific nursing labor',
                'Patient-specific drugs and supplies',
                'Physician professional fees',
                'Directly traceable to cost object',
              ],
            },
            right: {
              label: 'Indirect Costs (Overhead)',
              items: [
                'Hospital administration and executive salaries',
                'Housekeeping and environmental services',
                'IT infrastructure and EHR costs',
                'Utilities, insurance, depreciation',
                'Must be allocated using a methodology',
              ],
            },
          },
          keyTakeaway:
            'The accuracy of hospital cost accounting depends heavily on how indirect costs are allocated — different methods produce different profitability pictures.',
        },
        {
          kind: 'slide',
          id: 'd5-ca-s3',
          title: 'Cost-to-Charge Ratio (CCR) Method',
          content:
            'The simplest cost allocation approach uses the cost-to-charge ratio from the Medicare Cost Report. The CCR for each department equals total costs divided by total charges. Multiplying a patient\'s charges by the department CCR estimates the cost of their care. While simple and widely used, this method assumes charges are proportional to resource consumption, which is often inaccurate.',
          visual: {
            type: 'formula',
            expression: 'Estimated Cost = Patient Charges x Department Cost-to-Charge Ratio',
            variables: {
              'Department CCR': 'Department Costs / Department Charges',
              'Example': 'OR charges $50,000 x CCR 0.40 = $20,000 estimated cost',
              'Advantage': 'Simple, uses readily available Medicare Cost Report data',
              'Limitation': 'Assumes charges proportional to actual resource use',
            },
          },
          keyTakeaway:
            'Cost-to-charge ratios provide a quick estimate but can be misleading — chargemaster pricing does not always reflect true resource consumption.',
        },
        {
          kind: 'slide',
          id: 'd5-ca-s4',
          title: 'Step-Down Cost Allocation',
          content:
            'Step-down allocation distributes overhead department costs to revenue-producing departments in a sequential order. The department providing the most services to others is allocated first, and its costs flow "downward" to remaining departments. Once a department\'s costs are distributed, it receives no further allocations. This method is used in the Medicare Cost Report (CMS-2552).',
          visual: {
            type: 'list',
            items: [
              '1. Rank overhead departments by service volume to other departments',
              '2. Allocate the first department\'s costs to all remaining departments',
              '3. Close that department — it receives no further allocations',
              '4. Allocate the next department using an appropriate basis (sq ft, FTEs, etc.)',
              '5. Continue until all overhead costs reach revenue-producing departments',
              '6. Revenue departments now carry fully loaded costs for patient costing',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Step-down allocation is the CMS-required method but has a known limitation: it does not capture reciprocal services between overhead departments.',
        },
        {
          kind: 'slide',
          id: 'd5-ca-s5',
          title: 'Activity-Based Costing (ABC)',
          content:
            'Activity-based costing traces overhead costs to specific activities (order entry, specimen processing, patient transport) and then assigns those activity costs to patients based on actual consumption. ABC is more accurate than CCR or step-down methods but requires significant data collection and maintenance. It is most valuable for high-cost, high-variability procedures.',
          visual: {
            type: 'table',
            headers: ['Activity', 'Cost Driver', 'Cost per Unit', 'Joint Replacement Usage'],
            rows: [
              ['OR setup/cleanup', 'Minutes of room time', '$25/minute', '180 min = $4,500'],
              ['Anesthesia', 'Anesthesia minutes', '$15/minute', '200 min = $3,000'],
              ['Implant processing', 'Number of implants', '$200/implant', '3 implants = $600'],
              ['Post-op nursing', 'Nursing hours', '$85/hour', '48 hours = $4,080'],
              ['Lab tests', 'Number of tests', '$15/test', '12 tests = $180'],
              ['Pharmacy', 'Doses dispensed', 'Varies', '35 doses = $1,200'],
            ],
          },
          keyTakeaway:
            'ABC provides the most accurate cost-per-case data but requires substantial investment in data infrastructure and process mapping.',
        },
        {
          kind: 'slide',
          id: 'd5-ca-s6',
          title: 'RVU-Based Costing',
          content:
            'Relative Value Units (RVUs) measure the resources required for each CPT-coded service. The three RVU components — physician work, practice expense, and malpractice — can be used to allocate costs proportionally. RVU-based costing is particularly useful for physician practice management and outpatient service costing, where wRVU production is a standard productivity measure.',
          visual: {
            type: 'formula',
            expression: 'Cost per wRVU = Total Practice Costs / Total wRVUs Produced',
            variables: {
              wRVU: 'Work Relative Value Unit — measures physician effort',
              'Practice Expense RVU': 'Overhead resources (staff, supplies, equipment)',
              'Total RVU': 'wRVU + PE-RVU + Malpractice RVU',
              'Benchmark Cost/wRVU': '$45-65 for primary care, $35-55 for specialties',
            },
          },
          keyTakeaway:
            'RVU-based costing aligns physician compensation analysis with resource consumption — essential for employed physician group management.',
        },
        {
          kind: 'slide',
          id: 'd5-ca-s7',
          title: 'Contribution Margin Analysis',
          content:
            'Contribution margin equals revenue minus variable costs. It represents the amount each case or service line contributes to covering fixed costs and generating profit. A service line with a positive contribution margin should generally be maintained even if it shows a "loss" after full overhead allocation, because discontinuing it would leave fixed costs uncovered.',
          visual: {
            type: 'formula',
            expression: 'Contribution Margin = Revenue - Variable Costs',
            variables: {
              Revenue: 'Net reimbursement for the service/procedure',
              'Variable Costs': 'Supplies, drugs, variable labor (overtime, per diem)',
              'CM Ratio': 'Contribution Margin / Revenue',
              'Decision Rule': 'Keep service if CM > 0, even if full-cost analysis shows a loss',
            },
          },
          keyTakeaway:
            'Contribution margin analysis prevents the common mistake of eliminating "unprofitable" services that actually help cover fixed overhead costs.',
        },
        {
          kind: 'slide',
          id: 'd5-ca-s8',
          title: 'Break-Even Analysis',
          content:
            'Break-even analysis determines the volume of cases needed for a service line or new program to cover its costs. The break-even point equals fixed costs divided by the contribution margin per case. This analysis is critical for evaluating new service launches, physician recruitment ROI, and equipment purchases. Sensitivity analysis should test different volume and reimbursement scenarios.',
          visual: {
            type: 'formula',
            expression: 'Break-Even Volume = Fixed Costs / Contribution Margin per Case',
            variables: {
              'Fixed Costs': 'Rent, salaries (non-variable), equipment depreciation, insurance',
              'CM per Case': 'Net revenue per case minus variable cost per case',
              'Example': 'Fixed costs $2M / CM $2,000 per case = 1,000 cases to break even',
              'Margin of Safety': '(Actual Volume - Break-Even Volume) / Actual Volume',
            },
          },
          keyTakeaway:
            'Break-even analysis answers the fundamental question: how many cases do we need to justify this investment?',
        },
        {
          kind: 'slide',
          id: 'd5-ca-s9',
          title: 'Service Line Profitability Analysis',
          content:
            'Service line profitability combines all the cost accounting methods to create a complete P&L for each major service line (cardiology, orthopedics, oncology, etc.). This analysis reveals cross-subsidization patterns: profitable service lines like orthopedics and cardiology often subsidize mission-critical but financially challenged lines like behavioral health and obstetrics.',
          visual: {
            type: 'table',
            headers: ['Service Line', 'Net Revenue', 'Direct Costs', 'CM', 'Allocated OH', 'Operating Income'],
            rows: [
              ['Orthopedics', '$45M', '$28M', '$17M', '$10M', '$7M'],
              ['Cardiology', '$60M', '$40M', '$20M', '$14M', '$6M'],
              ['General Surgery', '$30M', '$22M', '$8M', '$7M', '$1M'],
              ['Behavioral Health', '$12M', '$10M', '$2M', '$4M', '($2M)'],
              ['Obstetrics', '$20M', '$16M', '$4M', '$6M', '($2M)'],
            ],
          },
          keyTakeaway:
            'Service line profitability analysis reveals cross-subsidization — strategic decisions must balance financial performance with community mission and market positioning.',
        },
        {
          kind: 'slide',
          id: 'd5-ca-s10',
          title: 'Cost per Case and Benchmarking',
          content:
            'Cost per case compares a hospital\'s cost of delivering specific procedures against external benchmarks and peer institutions. Sources like Vizient, Premier, and HCUP provide comparative data. Costs are typically normalized by CMI, region, and teaching status. Identifying procedures where your cost exceeds the benchmark by 10%+ highlights high-impact improvement opportunities.',
          visual: {
            type: 'table',
            headers: ['Procedure (MS-DRG)', 'Your Cost', 'Benchmark (Median)', 'Variance', 'Opportunity'],
            rows: [
              ['470 — Major Joint Replacement', '$18,500', '$16,200', '+14%', '$2.3M (1,000 cases)'],
              ['291 — Heart Failure', '$8,200', '$7,800', '+5%', '$400K (1,000 cases)'],
              ['766 — C-Section', '$7,500', '$7,100', '+6%', '$240K (600 cases)'],
              ['871 — Sepsis', '$22,000', '$19,500', '+13%', '$1.25M (500 cases)'],
              ['247 — PCI with Stent', '$25,000', '$23,800', '+5%', '$360K (300 cases)'],
            ],
          },
          keyTakeaway:
            'Cost benchmarking identifies specific DRGs and procedures where improvement efforts will yield the greatest financial impact.',
        },
        {
          kind: 'slide',
          id: 'd5-ca-s11',
          title: 'Using Cost Data for Strategic Decisions',
          content:
            'Cost accounting data drives multiple strategic decisions: managed care rate negotiations (knowing your cost floor), physician compensation models (cost per wRVU), capital allocation (true ROI of equipment), and M&A due diligence (target\'s cost structure). The most sophisticated health systems integrate cost accounting with clinical outcomes data to measure value: quality per dollar spent.',
          visual: {
            type: 'list',
            items: [
              'Contract Negotiations: Never accept rates below variable cost; target rates above full cost',
              'Physician Alignment: Cost per wRVU identifies efficient vs. resource-intensive practice patterns',
              'Capital Investment: True ROI requires accurate incremental cost data, not averages',
              'M&A Due Diligence: Target\'s cost structure reveals synergy opportunities',
              'Quality-Cost Integration: Track cost per quality-adjusted outcome (value-based care)',
              'Make vs. Buy: Insource vs. outsource decisions require full cost comparison',
            ],
          },
          keyTakeaway:
            'Cost accounting is not just an accounting exercise — it is a strategic weapon that informs every major financial and operational decision.',
        },
      ],
    },
    {
      id: 'd5-cost-accounting-practice',
      topicId: 'd5-cost-accounting',
      title: 'Cost Accounting & Analysis — Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd5-ca-q1',
          type: 'multiple-choice',
          prompt:
            'A hospital department has total costs of $10M and total charges of $25M. What is the cost-to-charge ratio?',
          options: ['0.25', '0.40', '2.50', '0.60'],
          correctAnswer: 1,
          explanation:
            'CCR = Total Costs / Total Charges = $10M / $25M = 0.40. This means each dollar of charges represents approximately $0.40 of actual cost.',
          difficulty: 1,
          tags: ['cost-accounting', 'CCR', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q2',
          type: 'multiple-choice',
          prompt:
            'A patient incurs $80,000 in OR charges. The OR department CCR is 0.35. What is the estimated cost of their surgical care?',
          options: ['$80,000', '$28,000', '$52,000', '$35,000'],
          correctAnswer: 1,
          explanation:
            'Estimated Cost = Charges x CCR = $80,000 x 0.35 = $28,000. The CCR converts charges (list price) to approximate actual cost.',
          difficulty: 1,
          tags: ['cost-accounting', 'CCR', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q3',
          type: 'true-false',
          prompt:
            'In step-down cost allocation, once an overhead department\'s costs have been distributed, it can receive allocations from subsequently distributed departments.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'In step-down allocation, once a department\'s costs are distributed, that department is "closed" and receives no further allocations. This is a known limitation — reciprocal allocation methods address this but are more complex.',
          difficulty: 2,
          tags: ['cost-accounting', 'step-down', 'allocation'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q4',
          type: 'scenario',
          scenarioContext:
            'Your hospital\'s behavioral health service line shows a $3M operating loss after full overhead allocation. Direct costs are $10M, allocated overhead is $5M, and net revenue is $12M. The CFO recommends closing the service line to improve the bottom line. The closest alternative behavioral health facility is 45 miles away.',
          prompt: 'What is the contribution margin of the behavioral health service line, and should it be closed?',
          options: [
            'CM is $2M positive; closing it would likely worsen the bottom line by $2M because fixed overhead costs remain',
            'CM is -$3M; the service should be closed immediately',
            'CM is $7M positive; the service is highly profitable',
            'CM cannot be determined without additional data',
          ],
          correctAnswer: 0,
          explanation:
            'CM = Revenue ($12M) - Direct/Variable Costs ($10M) = $2M. The $5M allocated overhead will not disappear if the service closes — it will be reallocated to other departments. Closing this line would worsen the system by $2M while eliminating community access to behavioral health.',
          difficulty: 3,
          tags: ['cost-accounting', 'contribution-margin', 'strategic-decisions'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q5',
          type: 'fill-blank',
          prompt:
            'A new outpatient surgery center has fixed costs of $3M per year. The average contribution margin per case is $1,500. The break-even volume is ___ cases per year.',
          correctAnswer: '2000',
          tolerance: 0,
          explanation:
            'Break-Even Volume = Fixed Costs / CM per Case = $3,000,000 / $1,500 = 2,000 cases per year.',
          difficulty: 2,
          tags: ['cost-accounting', 'break-even', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q6',
          type: 'matching',
          prompt: 'Match each costing method to its primary advantage.',
          matchPairs: [
            { term: 'Cost-to-charge ratio', definition: 'Simple to calculate using Medicare Cost Report data' },
            { term: 'Step-down allocation', definition: 'Required by CMS for cost reporting' },
            { term: 'Activity-based costing', definition: 'Most accurate cost assignment based on actual resource use' },
            { term: 'RVU-based costing', definition: 'Aligns with physician productivity and reimbursement methodology' },
          ],
          correctAnswer: [
            'Simple to calculate using Medicare Cost Report data',
            'Required by CMS for cost reporting',
            'Most accurate cost assignment based on actual resource use',
            'Aligns with physician productivity and reimbursement methodology',
          ],
          explanation:
            'Each method has strengths and appropriate use cases. Sophisticated systems use multiple methods depending on the decision at hand.',
          difficulty: 2,
          tags: ['cost-accounting', 'methods'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q7',
          type: 'multiple-choice',
          prompt:
            'Which of the following is a DIRECT cost for an inpatient surgical case?',
          options: [
            'Hospital CEO salary',
            'Housekeeping department wages',
            'Surgical implant used in the procedure',
            'IT department server maintenance',
          ],
          correctAnswer: 2,
          explanation:
            'A surgical implant is directly traceable to a specific patient and procedure, making it a direct cost. CEO salary, housekeeping, and IT are indirect costs that must be allocated.',
          difficulty: 1,
          tags: ['cost-accounting', 'direct-indirect'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q8',
          type: 'scenario',
          scenarioContext:
            'You are negotiating a managed care contract for total joint replacements. Your ABC-based cost per case is $16,500. The payer is offering $17,000 per case. Your hospital performs 800 joint replacements per year for this payer. A competitor hospital has offered to accept $15,500 per case.',
          prompt: 'Should you accept the $17,000 rate?',
          options: [
            'No — the rate is too close to cost and provides insufficient margin',
            'Yes — the $500 margin per case generates $400K annually and exceeds your full cost; losing the volume to a competitor would be worse',
            'Counter-offer at $20,000 to match chargemaster rates',
            'Decline the contract entirely and focus on Medicare-only patients',
          ],
          correctAnswer: 1,
          explanation:
            'At $17,000 vs. $16,500 cost, the margin is $500/case or $400K/year. While thin, this covers full cost and contributes to overhead. Losing 800 cases to a competitor would cost far more in lost contribution margin and market share. Negotiate for better terms on other services while accepting this rate.',
          difficulty: 3,
          tags: ['cost-accounting', 'managed-care', 'negotiations', 'strategic-decisions'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q9',
          type: 'multiple-choice',
          prompt:
            'A physician practice has total costs of $2.4M and produces 40,000 wRVUs annually. What is the cost per wRVU?',
          options: ['$6.00', '$60.00', '$600.00', '$16.67'],
          correctAnswer: 1,
          explanation:
            'Cost per wRVU = Total Costs / Total wRVUs = $2,400,000 / 40,000 = $60.00 per wRVU. This is a key benchmark for physician practice efficiency.',
          difficulty: 1,
          tags: ['cost-accounting', 'RVU', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q10',
          type: 'drag-drop',
          prompt: 'Categorize each cost item as Variable or Fixed for a hospital inpatient unit.',
          categories: [
            {
              name: 'Variable Costs',
              items: [
                'Patient-specific pharmaceuticals',
                'Surgical implants',
                'Blood products',
              ],
            },
            {
              name: 'Fixed Costs',
              items: [
                'Unit manager salary',
                'Building depreciation',
                'Malpractice insurance premium',
              ],
            },
          ],
          correctAnswer: [
            'Patient-specific pharmaceuticals',
            'Surgical implants',
            'Blood products',
            'Unit manager salary',
            'Building depreciation',
            'Malpractice insurance premium',
          ],
          explanation:
            'Variable costs change directly with patient volume (drugs, implants, blood). Fixed costs remain constant regardless of volume in the short term (salaries, depreciation, insurance).',
          difficulty: 1,
          tags: ['cost-accounting', 'variable-fixed'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q11',
          type: 'scenario',
          scenarioContext:
            'Your orthopedic service line performs 1,200 total joint replacements per year. Current cost per case is $18,500, which is 14% above the Vizient benchmark of $16,200. The variance is primarily driven by implant costs ($2,000 above benchmark) and length of stay (0.5 days above benchmark at $1,800/day for the extra half-day).',
          prompt: 'What is the total annual savings opportunity if you close the gap to benchmark?',
          options: ['$1.2M', '$2.76M', '$3.84M', '$1.08M'],
          correctAnswer: 1,
          explanation:
            'Cost variance per case = $18,500 - $16,200 = $2,300. Annual opportunity = $2,300 x 1,200 cases = $2,760,000. The two primary drivers are implant cost ($2,000 x 1,200 = $2.4M) and LOS ($900 x 1,200 = $1.08M, noting only half the per-day cost for the half-day).',
          difficulty: 3,
          tags: ['cost-accounting', 'benchmarking', 'improvement', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q12',
          type: 'true-false',
          prompt:
            'A service line with a negative contribution margin should always be maintained if it serves the community mission.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'A negative contribution margin means the service does not even cover its variable costs — every additional case makes the hospital worse off. While mission is important, a service with negative CM requires either cost reduction, rate improvement, or alternative delivery models. Maintaining it indefinitely is not sustainable.',
          difficulty: 2,
          tags: ['cost-accounting', 'contribution-margin', 'strategic-decisions'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q13',
          type: 'multiple-choice',
          prompt:
            'Which cost allocation method is required by CMS for the Medicare Cost Report (CMS-2552)?',
          options: [
            'Activity-based costing',
            'Direct allocation only',
            'Step-down allocation',
            'RVU-based allocation',
          ],
          correctAnswer: 2,
          explanation:
            'CMS requires the step-down method for the Medicare Cost Report (CMS-2552). Overhead departments are allocated sequentially to revenue-producing departments, which then form the basis for Medicare reimbursement calculations.',
          difficulty: 2,
          tags: ['cost-accounting', 'step-down', 'CMS', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q14',
          type: 'multiple-choice',
          prompt:
            'A service line has net revenue of $5M, variable costs of $3M, and fixed costs of $2.5M. What is the contribution margin ratio?',
          options: ['10%', '40%', '50%', '-10%'],
          correctAnswer: 1,
          explanation:
            'Contribution Margin = $5M - $3M = $2M. CM Ratio = $2M / $5M = 40%. Note that while the service shows a $500K operating loss ($2M CM - $2.5M fixed), its positive CM means it contributes to covering fixed costs.',
          difficulty: 2,
          tags: ['cost-accounting', 'contribution-margin', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q15',
          type: 'scenario',
          scenarioContext:
            'Your hospital is considering insourcing its laboratory services, which are currently outsourced at $8M per year. Building an in-house lab would require $3M in capital, $5M in annual labor, and $1.5M in annual supplies and reagents. The in-house lab would also generate $2M in additional reference lab revenue from outside clients.',
          prompt: 'What is the annual cost comparison between outsourced and in-house options?',
          options: [
            'Outsource: $8M; In-house: $6.5M (net of reference lab revenue) — insource saves $1.5M/year',
            'Outsource: $8M; In-house: $4.5M — insource saves $3.5M/year',
            'Outsource: $8M; In-house: $9.5M — outsource is cheaper',
            'Cannot be determined without knowing the capital depreciation schedule',
          ],
          correctAnswer: 0,
          explanation:
            'In-house annual cost = Labor ($5M) + Supplies ($1.5M) = $6.5M operating cost. Net of reference lab revenue: $6.5M - $2M = $4.5M effective annual cost, plus capital amortization. Annual operating savings = $8M - $6.5M = $1.5M before capital recovery and reference revenue. Full analysis must include capital depreciation.',
          difficulty: 3,
          tags: ['cost-accounting', 'make-vs-buy', 'strategic-decisions'],
        },
        {
          kind: 'question',
          id: 'd5-ca-q16',
          type: 'multiple-choice',
          prompt:
            'What is the primary limitation of the cost-to-charge ratio method?',
          options: [
            'It cannot be calculated without an activity-based costing system',
            'It assumes charges are proportional to actual resource consumption, which is often inaccurate',
            'It is not accepted by CMS for any reporting purpose',
            'It only works for outpatient services',
          ],
          correctAnswer: 1,
          explanation:
            'The CCR method assumes that charges reflect resource consumption proportionally. In reality, chargemaster pricing is influenced by market factors, payer negotiations, and historical pricing — often bearing little relation to actual cost of delivery.',
          difficulty: 2,
          tags: ['cost-accounting', 'CCR', 'limitations'],
        },
      ],
    },
  ],
};
