import type { Topic } from '../../types';

export const chargeCapture: Topic = {
  id: 'd4-charge-capture',
  domainId: 'revenue-cycle',
  title: 'Charge Capture & Pricing',
  description:
    'Chargemaster management, charge capture workflows, late charge rate, revenue leakage detection, CMS price transparency requirements, and charge-to-cost ratio analysis.',
  lessons: [
    {
      id: 'd4-charge-capture-learn',
      topicId: 'd4-charge-capture',
      title: 'Charge Capture & Pricing',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd4-cc-s01',
          title: 'What Is Charge Capture?',
          content:
            'Charge capture is the process of recording all billable services, procedures, supplies, and drugs provided to a patient during an encounter. Accurate charge capture ensures that every service rendered translates into a charge on the patient bill. Studies estimate that hospitals lose 1-3% of net revenue annually due to charge capture failures, representing millions in revenue leakage for a typical facility.',
          visual: {
            type: 'formula',
            expression: 'Revenue Leakage = Net Patient Revenue × Estimated Leakage Rate',
            variables: {
              'Net Patient Revenue': 'Total net revenue from patient services',
              'Estimated Leakage Rate': 'Typically 1-3% of net revenue lost to missed or incorrect charges',
            },
          },
          keyTakeaway:
            'For a hospital with $500M in net revenue, even a 1% charge capture leakage rate represents $5 million in lost annual revenue.',
        },
        {
          kind: 'slide',
          id: 'd4-cc-s02',
          title: 'The Chargemaster',
          content:
            'The chargemaster (also called the charge description master or CDM) is a comprehensive listing of every item and service a hospital can bill for, along with corresponding charges, revenue codes, CPT/HCPCS codes, and department assignments. A typical hospital chargemaster contains 30,000-50,000 line items. The chargemaster is the pricing foundation for all claims and must be maintained for compliance, accuracy, and strategic pricing.',
          visual: {
            type: 'table',
            headers: ['CDM Field', 'Description', 'Why It Matters'],
            rows: [
              ['Charge code', 'Internal identifier for the item/service', 'Links to EHR order entry'],
              ['Description', 'Plain-language description', 'Appears on patient bills'],
              ['Revenue code', '4-digit code (UB-04 field)', 'Required for institutional claims'],
              ['CPT/HCPCS code', 'Procedure/supply code', 'Determines APC/fee schedule payment'],
              ['Charge amount', 'Dollar amount billed', 'Gross charge, typically 200-400% of cost'],
              ['Department', 'Clinical department assignment', 'Drives cost reporting allocation'],
            ],
          },
          keyTakeaway:
            'The chargemaster is the pricing backbone of the hospital; errors in any field can cause claim denials, compliance issues, or revenue leakage.',
        },
        {
          kind: 'slide',
          id: 'd4-cc-s03',
          title: 'Chargemaster Management Best Practices',
          content:
            'Effective chargemaster management requires an annual comprehensive review, quarterly targeted updates for CPT/HCPCS changes, and real-time maintenance for new services. A chargemaster committee typically includes representatives from revenue integrity, compliance, HIM/coding, finance, and clinical departments. Key review elements include code accuracy, pricing benchmarks, compliance with CMS guidelines, and alignment with payer contracts.',
          visual: {
            type: 'list',
            items: [
              'Annual comprehensive review of all line items against current code sets',
              'Quarterly updates for CPT/HCPCS additions, deletions, and revisions',
              'Pricing benchmarked against peer institutions and charge-to-cost ratios',
              'Compliance review for bundling rules and NCCI edits',
              'Clinical department input on new services and technologies',
              'Revenue code accuracy validation against UB-04 requirements',
              'Exploding charges mapped correctly for supply bundles',
            ],
          },
          keyTakeaway:
            'Proactive chargemaster management through regular reviews and a dedicated committee prevents compliance issues and ensures all services are properly priced and coded.',
        },
        {
          kind: 'slide',
          id: 'd4-cc-s04',
          title: 'Charge Capture Workflows',
          content:
            'Charge capture occurs through multiple pathways depending on the service type. EHR-integrated charge capture automatically generates charges from clinical orders and documentation. Manual charge capture (charge tickets, charge sheets) still exists in some departments. Supply chain integration links implant and supply usage directly to patient charges. The goal is to minimize manual processes and capture charges as close to real-time as possible.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Automated Charge Capture',
              items: [
                'EHR order-to-charge mapping',
                'OR supply scanning with barcode/RFID',
                'Pharmacy dispensing system integration',
                'Real-time charge posting',
                'Fewer missed charges and errors',
              ],
            },
            right: {
              label: 'Manual Charge Capture',
              items: [
                'Paper charge sheets',
                'Manual entry from logs',
                'Batch posting at end of shift',
                'Higher late charge and error rates',
                'Labor intensive and error prone',
              ],
            },
          },
          keyTakeaway:
            'Automated charge capture through EHR integration reduces missed charges, errors, and late charges while freeing clinical staff from manual billing tasks.',
        },
        {
          kind: 'slide',
          id: 'd4-cc-s05',
          title: 'Late Charge Rate',
          content:
            'Late charges are charges posted after the claim has already been submitted, requiring rebilling or adjustment. The late charge rate measures the volume and dollar value of charges posted after a defined threshold (typically 24-48 hours post-discharge for inpatient, same day for outpatient). Late charges increase DNFB, cause claim resubmissions, and may miss timely filing deadlines. Benchmark is less than 2% of total charges.',
          visual: {
            type: 'formula',
            expression: 'Late Charge Rate = (Late Charges / Total Charges) × 100',
            variables: {
              'Late Charges': 'Charges posted after the defined cut-off threshold',
              'Total Charges': 'All charges for the measurement period',
            },
          },
          keyTakeaway:
            'Keeping late charge rate below 2% minimizes DNFB growth and prevents claim resubmission costs of $25+ per rebilled claim.',
        },
        {
          kind: 'slide',
          id: 'd4-cc-s06',
          title: 'Revenue Leakage Detection',
          content:
            'Revenue leakage occurs when billable services are provided but not charged, or when charges are captured but at incorrect amounts. Common sources include OR implants not linked to patient charges, observation hours not captured, infusion therapy time not recorded, and professional fees not captured for teaching physicians. Revenue integrity teams use charge reconciliation audits, EHR analytics, and clinical-to-financial data matching to detect and quantify leakage.',
          visual: {
            type: 'table',
            headers: ['Leakage Source', 'Detection Method', 'Typical Impact'],
            rows: [
              ['OR supplies/implants', 'Supply chain to charge reconciliation', '$500K-$2M annually'],
              ['Observation hours', 'Nursing documentation vs. charge audit', '$200K-$500K annually'],
              ['Infusion time', 'Pharmacy records vs. charge capture', '$100K-$300K annually'],
              ['E/M level under-charging', 'Documentation vs. charge level audit', '$300K-$1M annually'],
              ['Missed ancillary charges', 'Order to charge reconciliation', '$200K-$800K annually'],
              ['Late charges past filing', 'Timely filing deadline monitoring', 'Varies by payer mix'],
            ],
          },
          keyTakeaway:
            'Systematic revenue leakage detection through reconciliation audits and analytics can recover $1-5 million annually for a typical community hospital.',
        },
        {
          kind: 'slide',
          id: 'd4-cc-s07',
          title: 'CMS Price Transparency Requirements',
          content:
            'The CMS Hospital Price Transparency Rule (effective January 2021) requires hospitals to publish a machine-readable file with gross charges, payer-specific negotiated rates, de-identified minimum and maximum rates, and discounted cash prices. Hospitals must also provide a consumer-friendly price comparison tool for 300 shoppable services. Non-compliance penalties start at $300/day and can reach $5,500/day for large hospitals.',
          visual: {
            type: 'table',
            headers: ['Requirement', 'Details', 'Penalty for Non-Compliance'],
            rows: [
              ['Machine-readable file', 'All items/services, payer-specific negotiated rates', '$300-$5,500/day per hospital'],
              ['Consumer-friendly display', '300 shoppable services with real prices', '$300-$5,500/day per hospital'],
              ['File format', 'CSV or JSON, specific CMS schema', 'Must be downloadable and searchable'],
              ['Update frequency', 'At least annually', 'Must reflect current contracts'],
              ['Accessibility', 'No barriers to access (no login, no click-through)', 'Prominently displayed on website'],
            ],
          },
          keyTakeaway:
            'CMS price transparency rules expose chargemaster pricing and negotiated rates to public scrutiny, requiring hospitals to ensure defensible pricing strategies.',
        },
        {
          kind: 'slide',
          id: 'd4-cc-s08',
          title: 'Charge-to-Cost Ratios',
          content:
            'The charge-to-cost ratio (CCR) compares gross charges to the actual cost of providing services and is used by CMS for outlier payment calculations and cost report analysis. A CCR of 3.0 means the hospital charges three times what the service costs. CCRs vary significantly by department (pharmacy may be 5.0+, while room and board may be 2.0). Monitoring CCRs by department ensures pricing consistency and identifies potential audit targets.',
          visual: {
            type: 'formula',
            expression: 'Charge-to-Cost Ratio = Gross Charges / Total Costs',
            variables: {
              'Gross Charges': 'Total chargemaster prices for services in the department',
              'Total Costs': 'Direct and indirect costs of providing those services',
            },
          },
          keyTakeaway:
            'Consistent charge-to-cost ratios across departments prevent CMS outlier payment audit issues and support defensible pricing under transparency rules.',
        },
        {
          kind: 'slide',
          id: 'd4-cc-s09',
          title: 'Pricing Strategy',
          content:
            'Hospital pricing strategy must balance multiple competing objectives: generating sufficient gross revenue for payer negotiations, maintaining compliance with anti-kickback and self-referral laws, ensuring prices do not fall below cost for any service line, and supporting defensible CCRs. Mark-up should be consistent within departments and defensible against price transparency scrutiny. Many hospitals use a cost-plus or market-based pricing model.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Cost-Plus Pricing',
              items: [
                'Start with actual cost per service',
                'Apply standard mark-up percentage',
                'Consistent CCRs within departments',
                'Easy to defend and explain',
                'May not reflect market dynamics',
              ],
            },
            right: {
              label: 'Market-Based Pricing',
              items: [
                'Benchmark against peer institutions',
                'Adjust for local market conditions',
                'Reflects competitive landscape',
                'May create inconsistent CCRs',
                'Harder to maintain compliance',
              ],
            },
          },
          keyTakeaway:
            'A hybrid pricing approach combining cost-plus consistency with market-based adjustments provides the most defensible and strategically sound chargemaster.',
        },
        {
          kind: 'slide',
          id: 'd4-cc-s10',
          title: 'Charge Capture in the Operating Room',
          content:
            'The operating room is one of the highest-revenue and highest-leakage areas for charge capture. Implants, supplies, surgical time, and ancillary services must all be accurately captured. RFID and barcode scanning of supplies and implants at the point of use reduces missed charges. Integration between the surgical information system, materials management, and the billing system closes the charge capture loop.',
          visual: {
            type: 'list',
            items: [
              'Implant charges captured via barcode/RFID scanning at time of use',
              'Surgical time recorded from wheels-in to wheels-out',
              'Supply bundles mapped to procedure codes in CDM',
              'Anesthesia time and drug capture from anesthesia information system',
              'Pathology specimens tracked from OR to lab with associated charges',
              'Post-procedure recovery room time and supplies captured',
            ],
          },
          keyTakeaway:
            'The OR represents the highest-value charge capture opportunity; RFID/barcode integration at the point of use can recover $500K-$2M annually in previously missed charges.',
        },
        {
          kind: 'slide',
          id: 'd4-cc-s11',
          title: 'NCCI Edits and Bundling Rules',
          content:
            'The National Correct Coding Initiative (NCCI) edits define which procedure codes can and cannot be billed together. Column 1/Column 2 edits identify code pairs where one code includes the other. Medically Unlikely Edits (MUEs) set maximum unit limits for codes per patient per day. The chargemaster must reflect these bundling rules to prevent claim denials and compliance issues. Modifier usage (e.g., modifier 59 for distinct procedures) must be carefully managed.',
          visual: {
            type: 'table',
            headers: ['Edit Type', 'What It Does', 'Example'],
            rows: [
              ['Column 1/Column 2', 'Identifies bundled code pairs', 'Cannot bill wound exploration with wound repair'],
              ['MUE', 'Sets maximum units per code per day', 'Max 1 unit for appendectomy per day'],
              ['PTP (Procedure-to-Procedure)', 'Identifies mutually exclusive procedures', 'Cannot bill two conflicting surgical approaches'],
              ['Add-on code edits', 'Requires primary code for add-on billing', 'Add-on code cannot be billed alone'],
            ],
          },
          keyTakeaway:
            'NCCI edits built into the chargemaster and claim scrubbing prevent unbundling denials and protect against False Claims Act exposure from incorrect separate billing.',
        },
      ],
    },
    {
      id: 'd4-charge-capture-practice',
      topicId: 'd4-charge-capture',
      title: 'Charge Capture & Pricing Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd4-cc-q01',
          type: 'multiple-choice',
          prompt: 'How many line items does a typical hospital chargemaster contain?',
          options: ['5,000-10,000', '10,000-20,000', '30,000-50,000', '100,000-200,000'],
          correctAnswer: 2,
          explanation:
            'A typical hospital chargemaster contains 30,000-50,000 line items covering all billable items and services. This includes procedures, supplies, drugs, room charges, and ancillary services.',
          difficulty: 1,
          tags: ['charge-capture', 'chargemaster', 'basics'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q02',
          type: 'true-false',
          prompt: 'A hospital with $800 million in net patient revenue and a 2% charge capture leakage rate loses approximately $16 million annually.',
          correctAnswer: 'true',
          explanation:
            'Revenue leakage = $800M x 2% = $16M. This demonstrates the enormous financial impact of seemingly small charge capture deficiencies at scale.',
          difficulty: 1,
          tags: ['charge-capture', 'revenue-leakage', 'calculation'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q03',
          type: 'scenario',
          scenarioContext:
            'A 400-bed hospital performs 12,000 surgical cases annually. An audit of 200 OR cases found that implant charges were missed in 8% of cases with an average missed charge of $3,500 per case. The hospital also discovered that 15% of cases had supply bundle charges that were incomplete, averaging $800 in missed charges per affected case.',
          prompt: 'What is the estimated annual revenue leakage from OR charge capture failures?',
          options: [
            '$1,920,000 from implants only',
            '$3,360,000 from implants and supplies combined',
            '$4,800,000 from implants and supplies combined',
            '$4,780,000 from implants and supplies combined',
          ],
          correctAnswer: 2,
          explanation:
            'Implant leakage: 12,000 cases x 8% miss rate x $3,500 = $3,360,000. Supply leakage: 12,000 cases x 15% incomplete rate x $800 = $1,440,000. Total annual OR charge capture leakage = $3,360,000 + $1,440,000 = $4,800,000. The key insight is that OR charge capture leakage alone can approach $5M annually.',
          difficulty: 3,
          tags: ['charge-capture', 'OR', 'revenue-leakage', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q04',
          type: 'matching',
          prompt: 'Match each chargemaster field with why it matters for revenue cycle performance.',
          matchPairs: [
            { term: 'Revenue code', definition: 'Required on UB-04 for institutional claims processing' },
            { term: 'CPT/HCPCS code', definition: 'Determines APC grouping and fee schedule payment amount' },
            { term: 'Charge amount', definition: 'Sets gross charge that anchors payer negotiations and self-pay discounts' },
            { term: 'Description', definition: 'Appears on patient bills and must be clear and understandable' },
          ],
          correctAnswer: ['Required on UB-04 for institutional claims processing', 'Determines APC grouping and fee schedule payment amount', 'Sets gross charge that anchors payer negotiations and self-pay discounts', 'Appears on patient bills and must be clear and understandable'],
          explanation:
            'Each CDM field serves a specific operational purpose. Revenue codes route charges on claims, CPT/HCPCS codes drive payment, charge amounts anchor negotiations, and descriptions affect the patient billing experience.',
          difficulty: 2,
          tags: ['charge-capture', 'chargemaster', 'fields'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q05',
          type: 'fill-blank',
          prompt: 'The benchmark for late charge rate is less than ___% of total charges.',
          correctAnswer: '2',
          tolerance: 0,
          explanation:
            'Late charge rate should be below 2% of total charges. Late charges increase DNFB, cause costly claim resubmissions, and may result in missed timely filing deadlines with certain payers.',
          difficulty: 1,
          tags: ['charge-capture', 'late-charges', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q06',
          type: 'multiple-choice',
          prompt: 'Under the CMS Hospital Price Transparency Rule, what is the maximum daily penalty for non-compliance for large hospitals?',
          options: ['$100/day', '$300/day', '$2,500/day', '$5,500/day'],
          correctAnswer: 3,
          explanation:
            'CMS penalties for price transparency non-compliance range from $300/day to $5,500/day depending on hospital size. Large hospitals face the maximum $5,500/day penalty, which amounts to over $2 million annually.',
          difficulty: 2,
          tags: ['charge-capture', 'price-transparency', 'CMS', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q07',
          type: 'drag-drop',
          prompt: 'Categorize each item as either an automated or manual charge capture method.',
          categories: [
            { name: 'Automated', items: ['EHR order-to-charge mapping', 'Barcode scanning of implants', 'Pharmacy dispensing integration', 'RFID supply tracking'] },
            { name: 'Manual', items: ['Paper charge sheets', 'End-of-shift log entry', 'Handwritten supply tickets', 'Verbal orders transcribed to charges'] },
          ],
          correctAnswer: ['EHR order-to-charge mapping', 'Barcode scanning of implants', 'Pharmacy dispensing integration', 'RFID supply tracking', 'Paper charge sheets', 'End-of-shift log entry', 'Handwritten supply tickets', 'Verbal orders transcribed to charges'],
          explanation:
            'Automated methods capture charges at the point of service with minimal human intervention, reducing errors and late charges. Manual methods are slower, error-prone, and contribute to revenue leakage.',
          difficulty: 1,
          tags: ['charge-capture', 'automation', 'workflows'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q08',
          type: 'scenario',
          scenarioContext:
            'A hospital has a gross charge total of $1.5 billion and total costs of $500 million, yielding an overall CCR of 3.0. Department-level analysis reveals: Pharmacy CCR = 6.5, Surgery CCR = 3.2, Lab CCR = 4.8, Room & Board CCR = 1.8. CMS is auditing outlier payments, which use CCRs to convert charges to estimated costs.',
          prompt: 'Which department CCR is most likely to draw CMS audit scrutiny, and why?',
          options: [
            'Room & Board at 1.8 because it is below the hospital average',
            'Pharmacy at 6.5 because an extreme CCR may indicate pricing anomalies that distort outlier payment calculations',
            'Surgery at 3.2 because it is closest to the average',
            'Lab at 4.8 because lab tests are the most frequently billed service',
          ],
          correctAnswer: 1,
          explanation:
            'Pharmacy at 6.5 is significantly above the hospital average CCR of 3.0, which means pharmacy charges are marked up much more than other departments. When CMS uses department-specific CCRs for outlier calculations, extreme CCRs can either inflate or deflate estimated costs, potentially triggering audit flags. Outlier payments are calculated using CCRs to convert charges to costs, so inconsistent CCRs across departments can distort outlier eligibility.',
          difficulty: 3,
          tags: ['charge-capture', 'CCR', 'CMS-audit', 'outlier', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q09',
          type: 'true-false',
          prompt: 'NCCI Medically Unlikely Edits (MUEs) set the maximum number of times a specific procedure code can be billed per patient per day.',
          correctAnswer: 'true',
          explanation:
            'MUEs (Medically Unlikely Edits) define the maximum units of service for a single HCPCS/CPT code that a provider would report for a single patient on a single day. Claims exceeding MUE limits are denied or flagged for review.',
          difficulty: 2,
          tags: ['charge-capture', 'NCCI', 'MUE', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q10',
          type: 'multiple-choice',
          prompt: 'Which of the following is NOT required under the CMS Hospital Price Transparency Rule?',
          options: [
            'Machine-readable file with payer-specific negotiated rates',
            'Consumer-friendly price comparison tool for 300 shoppable services',
            'Discounted cash price for self-pay patients',
            'Publication of hospital profit margins by service line',
          ],
          correctAnswer: 3,
          explanation:
            'The CMS price transparency rule requires a machine-readable file with rates, a consumer-friendly shoppable services tool, and discounted cash prices, but does NOT require disclosure of profit margins by service line. The rule focuses on what patients and payers pay, not hospital profitability.',
          difficulty: 2,
          tags: ['charge-capture', 'price-transparency', 'CMS'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q11',
          type: 'fill-blank',
          prompt: 'Hospitals typically mark up charges to ___-___% of cost (a CCR of 2-4).',
          correctAnswer: '200-400',
          explanation:
            'Hospital charges are typically 200-400% of cost, reflecting CCRs of 2.0-4.0. This mark-up provides negotiating room for payer contracts where discounts of 40-60% off charges are common. The CCR varies significantly by department.',
          difficulty: 2,
          tags: ['charge-capture', 'CCR', 'pricing'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q12',
          type: 'scenario',
          scenarioContext:
            'A hospital revenue integrity team is conducting its annual chargemaster review. They discover: (1) 150 CPT codes were deleted by AMA in the latest update but are still active in the CDM, (2) 75 new CPT codes were added but not yet mapped to the CDM, (3) 30 items have revenue codes that do not match their service type, and (4) pricing for 200 pharmacy items has not been updated in 3 years.',
          prompt: 'Which issue should be prioritized first to prevent immediate compliance and claim denial risk?',
          options: [
            'Outdated pharmacy pricing, because it affects the most items',
            'Deleted CPT codes still active in CDM, because billing with deleted codes causes immediate claim rejections',
            'New CPT codes not mapped, because this creates charge capture gaps',
            'Incorrect revenue codes, because they affect cost reporting',
          ],
          correctAnswer: 1,
          explanation:
            'Deleted CPT codes must be addressed first because claims submitted with invalid/deleted codes are automatically rejected by payers, creating immediate revenue and rework impact. The other issues (unmapped codes, incorrect revenue codes, outdated pricing) cause revenue leakage or compliance risk but do not cause instant claim rejection.',
          difficulty: 3,
          tags: ['charge-capture', 'chargemaster', 'compliance', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q13',
          type: 'matching',
          prompt: 'Match each NCCI edit type with its function.',
          matchPairs: [
            { term: 'Column 1/Column 2 edits', definition: 'Identifies bundled code pairs where one includes the other' },
            { term: 'Medically Unlikely Edits', definition: 'Sets maximum units per code per patient per day' },
            { term: 'PTP edits', definition: 'Identifies mutually exclusive procedures' },
            { term: 'Add-on code edits', definition: 'Requires a primary code for add-on billing' },
          ],
          correctAnswer: ['Identifies bundled code pairs where one includes the other', 'Sets maximum units per code per patient per day', 'Identifies mutually exclusive procedures', 'Requires a primary code for add-on billing'],
          explanation:
            'NCCI edits prevent improper payment for incorrectly coded claims. Each edit type addresses a different coding error pattern: bundling, excessive units, mutually exclusive procedures, and add-on code misuse.',
          difficulty: 2,
          tags: ['charge-capture', 'NCCI', 'edits', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q14',
          type: 'multiple-choice',
          prompt: 'What is the primary advantage of using RFID technology for OR supply and implant charge capture?',
          options: [
            'It eliminates the need for a chargemaster',
            'It captures charges at the point of use in real-time, reducing missed charges and late charges',
            'It automatically assigns CPT codes to supplies',
            'It replaces the need for human review of OR charges',
          ],
          correctAnswer: 1,
          explanation:
            'RFID captures supply and implant usage at the point of use in real-time, directly linking consumption to the patient account. This reduces missed charges (revenue leakage), late charges, and manual reconciliation effort. It does not eliminate chargemaster needs or assign CPT codes.',
          difficulty: 2,
          tags: ['charge-capture', 'RFID', 'technology', 'OR'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q15',
          type: 'true-false',
          prompt: 'Under the CMS price transparency rule, hospitals may require users to create an account before accessing pricing information.',
          correctAnswer: 'false',
          explanation:
            'CMS explicitly prohibits hospitals from requiring login, account creation, or click-through barriers to access pricing information. The machine-readable file and consumer-friendly pricing tool must be freely accessible without barriers.',
          difficulty: 2,
          tags: ['charge-capture', 'price-transparency', 'CMS', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q16',
          type: 'drag-drop',
          prompt: 'Categorize each revenue leakage source by department.',
          categories: [
            { name: 'Operating Room', items: ['Missed implant charges', 'Incomplete supply bundles', 'Unrecorded surgical time'] },
            { name: 'Nursing Units', items: ['Observation hours not captured', 'Missed IV therapy charges', 'Supply charges from bedside procedures'] },
          ],
          correctAnswer: ['Missed implant charges', 'Incomplete supply bundles', 'Unrecorded surgical time', 'Observation hours not captured', 'Missed IV therapy charges', 'Supply charges from bedside procedures'],
          explanation:
            'Each clinical area has characteristic charge capture vulnerabilities. The OR loses revenue through high-value implant and supply misses, while nursing units commonly miss time-based charges (observation, infusion) and bedside procedure supplies.',
          difficulty: 2,
          tags: ['charge-capture', 'revenue-leakage', 'departments'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q17',
          type: 'scenario',
          scenarioContext:
            'A hospital is implementing CMS price transparency compliance. They need to publish: machine-readable files with gross charges and payer-specific negotiated rates for 5 major commercial payers, Medicare, and Medicaid. The CEO is concerned about competitive implications of publishing negotiated rates. The compliance officer estimates that full implementation will cost $300,000 for technology and staff.',
          prompt: 'What should the hospital prioritize in its compliance approach?',
          options: [
            'Delay implementation until peer hospitals comply first to avoid competitive disadvantage',
            'Publish only gross charges and claim full compliance',
            'Implement full compliance immediately — the penalty risk and reputational damage of non-compliance outweighs competitive concerns',
            'Publish rates only for Medicare and Medicaid since those are government programs',
          ],
          correctAnswer: 2,
          explanation:
            'Full compliance is required regardless of competitive concerns. Penalties of up to $5,500/day ($2M+ annually) exceed the $300K implementation cost. Additionally, CMS has increased enforcement and public monitoring of compliance. Many payers include transparency compliance requirements in contracts. Selective or delayed compliance creates legal and financial risk far exceeding any competitive disadvantage.',
          difficulty: 3,
          tags: ['charge-capture', 'price-transparency', 'compliance', 'strategy', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cc-q18',
          type: 'multiple-choice',
          prompt: 'How often should a chargemaster receive a comprehensive review of all line items?',
          options: ['Monthly', 'Quarterly', 'Annually', 'Every 3 years'],
          correctAnswer: 2,
          explanation:
            'A comprehensive chargemaster review should occur annually, timed to coincide with the October 1 CPT/ICD-10 code updates. Quarterly targeted updates handle mid-year code changes, and real-time maintenance addresses new services as they are added.',
          difficulty: 1,
          tags: ['charge-capture', 'chargemaster', 'maintenance'],
        },
      ],
    },
  ],
};
