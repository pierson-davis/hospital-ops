import type { Topic } from '../../types';

export const supplyChain: Topic = {
  id: 'd7-supply-chain',
  domainId: 'facilities-technology',
  title: 'Supply Chain & Materials Management',
  description:
    'Procurement processes, inventory management techniques (par levels, JIT, ABC analysis), GPO contracts, value analysis committees, vendor management, and supply expense per case.',
  lessons: [
    {
      id: 'd7-sc-learn',
      topicId: 'd7-supply-chain',
      title: 'Supply Chain & Materials Management',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd7-sc-s1',
          title: 'Hospital Supply Chain Overview',
          content:
            'The hospital supply chain encompasses all activities involved in sourcing, procuring, storing, and distributing supplies and equipment needed for patient care. Supply costs typically represent 30-40% of a hospital\'s operating budget, making supply chain management a critical lever for financial performance. An efficient supply chain ensures the right products are available at the right time while minimizing waste and cost.',
          visual: {
            type: 'list',
            items: [
              'Sourcing: identifying and qualifying vendors',
              'Procurement: purchasing goods through contracts and POs',
              'Receiving & warehousing: inspecting and storing deliveries',
              'Distribution: delivering supplies to clinical areas',
              'Consumption tracking: monitoring usage and waste',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Supply costs represent 30-40% of hospital operating budgets, making supply chain optimization essential for financial health.',
        },
        {
          kind: 'slide',
          id: 'd7-sc-s2',
          title: 'Procurement Process & GPOs',
          content:
            'Group Purchasing Organizations (GPOs) negotiate contracts on behalf of member hospitals to leverage collective buying power. Hospitals typically use a GPO for 60-80% of their supply purchases. The procurement cycle includes requisition, approval, purchase order issuance, receipt confirmation, and invoice matching (three-way match). Value analysis committees evaluate new products for clinical efficacy, safety, and cost-effectiveness before standardization.',
          visual: {
            type: 'table',
            headers: ['Procurement Method', 'Description', 'Typical Use'],
            rows: [
              ['GPO Contract', 'Pre-negotiated pricing through group buying', 'Commodity supplies, implants'],
              ['Local Contract', 'Hospital-negotiated directly with vendor', 'Specialized or regional items'],
              ['Spot Buy', 'One-time purchase at market price', 'Emergencies, non-contract items'],
              ['Consignment', 'Vendor-owned inventory on hospital premises', 'High-cost implants, rarely used items'],
            ],
          },
          keyTakeaway:
            'GPOs leverage collective buying power to reduce costs; value analysis committees ensure new products meet clinical and financial criteria.',
        },
        {
          kind: 'slide',
          id: 'd7-sc-s3',
          title: 'Inventory Management: Par Levels & JIT',
          content:
            'Par level systems set minimum and maximum quantities for each supply item at each storage location. When stock falls to the par level, a reorder is triggered. Just-In-Time (JIT) inventory minimizes on-hand stock by scheduling frequent deliveries timed to consumption patterns. JIT reduces carrying costs and waste from expiration but requires reliable supplier partnerships and accurate demand forecasting.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Par Level System',
              items: [
                'Fixed min/max quantities per location',
                'Visual or scan-based reorder triggers',
                'Higher safety stock on hand',
                'Less dependent on delivery reliability',
              ],
            },
            right: {
              label: 'Just-In-Time (JIT)',
              items: [
                'Minimal on-hand inventory',
                'Frequent, scheduled deliveries',
                'Lower carrying costs and waste',
                'Requires reliable supply partners',
              ],
            },
          },
          keyTakeaway:
            'Par levels ensure supply availability through fixed reorder points, while JIT minimizes inventory costs through frequent, precise deliveries.',
        },
        {
          kind: 'slide',
          id: 'd7-sc-s4',
          title: 'ABC Analysis & Inventory Prioritization',
          content:
            'ABC analysis categorizes inventory items by their annual consumption value to focus management attention where it matters most. Class A items (typically 10-20% of SKUs) represent 70-80% of total spend. Class B items (20-30% of SKUs) account for 15-20% of spend. Class C items (50-70% of SKUs) represent only 5-10% of spend. This Pareto-based approach ensures that high-value items receive the most rigorous controls.',
          visual: {
            type: 'table',
            headers: ['Class', '% of SKUs', '% of Spend', 'Control Level'],
            rows: [
              ['A', '10-20%', '70-80%', 'Tight controls, frequent review, low safety stock'],
              ['B', '20-30%', '15-20%', 'Moderate controls, periodic review'],
              ['C', '50-70%', '5-10%', 'Simple controls, high safety stock, bulk ordering'],
            ],
          },
          keyTakeaway:
            'ABC analysis applies the Pareto principle to inventory: focus tight controls on the vital few Class A items that drive most of the spend.',
        },
        {
          kind: 'slide',
          id: 'd7-sc-s5',
          title: 'Vendor Management & Performance',
          content:
            'Effective vendor management involves evaluating suppliers on quality, delivery reliability, responsiveness, and total cost of ownership. Vendor scorecards track key performance indicators such as fill rate, on-time delivery, backorder frequency, and defect rates. Strategic vendor partnerships move beyond transactional purchasing to collaborative relationships focused on mutual improvement.',
          visual: {
            type: 'list',
            items: [
              'Fill rate: percentage of ordered items delivered in full',
              'On-time delivery: percentage of orders arriving by the promised date',
              'Backorder rate: frequency of items unavailable at time of order',
              'Defect rate: percentage of items received with quality issues',
              'Contract compliance: adherence to negotiated pricing and terms',
            ],
          },
          keyTakeaway:
            'Vendor scorecards tracking fill rate, on-time delivery, and defect rates are essential for holding suppliers accountable.',
        },
        {
          kind: 'slide',
          id: 'd7-sc-s6',
          title: 'Supply Expense Per Case',
          content:
            'Supply expense per case is a critical benchmarking metric that measures the average cost of supplies consumed per surgical or procedural case. It enables comparison across surgeons, service lines, and peer institutions. Physician preference items (PPIs) — such as implants and specialized devices — often drive the highest variation in supply cost per case.',
          visual: {
            type: 'formula',
            expression: 'Supply Expense Per Case = Total Supply Cost / Total Cases',
            variables: {
              'Total Supply Cost': 'All supply charges for a given period or service line',
              'Total Cases': 'Number of surgical or procedural cases in the same period',
              'Supply Expense Per Case': 'Average supply cost consumed per case',
            },
          },
          keyTakeaway:
            'Supply expense per case benchmarking identifies variation and targets physician preference items as a key cost driver.',
        },
        {
          kind: 'slide',
          id: 'd7-sc-s7',
          title: 'Value Analysis Committees',
          content:
            'Value analysis committees (VACs) are multidisciplinary teams that evaluate the clinical effectiveness, safety, and cost-impact of new products and technologies before adoption. VACs typically include clinicians, supply chain professionals, finance representatives, and quality leaders. The process ensures standardization, reduces maverick spending, and supports evidence-based product selection.',
          visual: {
            type: 'list',
            items: [
              'Clinician champion presents clinical evidence for the product',
              'Supply chain team analyzes cost impact and contract implications',
              'Quality team reviews safety data and recalls history',
              'Finance team models total cost of ownership',
              'Committee votes on approval, trial, or rejection',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Value analysis committees bring together clinical and operational stakeholders to make evidence-based product decisions.',
        },
        {
          kind: 'slide',
          id: 'd7-sc-s8',
          title: 'Supply Chain Resilience & Disruption Planning',
          content:
            'Supply chain disruptions — from pandemics to natural disasters — can cripple hospital operations. Resilience strategies include dual-sourcing critical items, maintaining strategic stockpiles, diversifying GPO contracts, and developing substitution protocols. Supply chain risk management requires regular assessment of single-source dependencies and development of contingency plans.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Vulnerabilities',
              items: [
                'Single-source suppliers for critical items',
                'Minimal safety stock with JIT dependence',
                'No substitution protocols defined',
                'Lack of visibility into tier-2 suppliers',
              ],
            },
            right: {
              label: 'Resilience Strategies',
              items: [
                'Dual-source contracts for essential supplies',
                'Strategic stockpile of 30-60 day critical items',
                'Pre-approved clinical substitution lists',
                'Supply chain mapping beyond tier-1 vendors',
              ],
            },
          },
          keyTakeaway:
            'Supply chain resilience requires dual-sourcing, strategic stockpiles, and pre-approved substitution protocols for critical items.',
        },
      ],
    },
    {
      id: 'd7-sc-practice',
      topicId: 'd7-supply-chain',
      title: 'Supply Chain & Materials Management Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd7-sc-q1',
          type: 'multiple-choice',
          prompt: 'What percentage of a hospital\'s operating budget do supply costs typically represent?',
          options: ['10-15%', '20-25%', '30-40%', '50-60%'],
          correctAnswer: '30-40%',
          explanation:
            'Supply costs typically represent 30-40% of a hospital\'s operating budget, making supply chain management one of the most significant opportunities for cost reduction.',
          difficulty: 1,
          tags: ['supply-chain', 'costs', 'budget'],
        },
        {
          kind: 'question',
          id: 'd7-sc-q2',
          type: 'multiple-choice',
          prompt: 'What is the primary benefit of a Group Purchasing Organization (GPO)?',
          options: [
            'Leveraging collective buying power for better pricing',
            'Eliminating the need for vendor evaluation',
            'Guaranteeing product availability during shortages',
            'Replacing the hospital\'s procurement department',
          ],
          correctAnswer: 'Leveraging collective buying power for better pricing',
          explanation:
            'GPOs negotiate contracts on behalf of member hospitals, using the combined purchasing volume of all members to secure better pricing and terms than individual hospitals could achieve alone.',
          difficulty: 1,
          tags: ['gpo', 'procurement', 'contracts'],
        },
        {
          kind: 'question',
          id: 'd7-sc-q3',
          type: 'multiple-choice',
          prompt: 'In ABC analysis, Class A items typically represent what percentage of total inventory spend?',
          options: ['5-10%', '15-20%', '30-40%', '70-80%'],
          correctAnswer: '70-80%',
          explanation:
            'Class A items, while representing only 10-20% of SKUs, account for 70-80% of total spend. This Pareto-based approach ensures that management focus is directed at the highest-value items.',
          difficulty: 2,
          tags: ['abc-analysis', 'inventory', 'pareto'],
        },
        {
          kind: 'question',
          id: 'd7-sc-q4',
          type: 'multiple-choice',
          prompt: 'Which procurement method involves vendor-owned inventory stored on hospital premises?',
          options: ['GPO contract', 'Spot buy', 'Consignment', 'Local contract'],
          correctAnswer: 'Consignment',
          explanation:
            'Consignment inventory is owned by the vendor and stored at the hospital. The hospital only pays for items when they are used, reducing carrying costs for expensive, low-volume items like specialized implants.',
          difficulty: 2,
          tags: ['procurement', 'consignment', 'inventory'],
        },
        {
          kind: 'question',
          id: 'd7-sc-q5',
          type: 'multiple-choice',
          prompt: 'What is the primary driver of variation in supply expense per surgical case?',
          options: [
            'Physician preference items (PPIs)',
            'Basic surgical supplies like gauze and sutures',
            'Cleaning supplies used in OR turnover',
            'Staff labor costs',
          ],
          correctAnswer: 'Physician preference items (PPIs)',
          explanation:
            'Physician preference items such as implants, prosthetics, and specialized devices are the primary driver of variation in supply cost per case because different surgeons may choose different products at different price points.',
          difficulty: 2,
          tags: ['supply-expense', 'ppi', 'variation'],
        },
        {
          kind: 'question',
          id: 'd7-sc-q6',
          type: 'true-false',
          prompt: 'Just-In-Time (JIT) inventory systems require higher safety stock levels than traditional par level systems.',
          correctAnswer: 'false',
          explanation:
            'JIT systems are designed to minimize on-hand inventory and safety stock by relying on frequent, precisely timed deliveries. Par level systems typically maintain higher safety stock to buffer against delivery variability.',
          difficulty: 1,
          tags: ['jit', 'inventory', 'par-levels'],
        },
        {
          kind: 'question',
          id: 'd7-sc-q7',
          type: 'true-false',
          prompt: 'A three-way match in procurement verifies that the purchase order, receiving report, and invoice all agree before payment is authorized.',
          correctAnswer: 'true',
          explanation:
            'The three-way match is a fundamental procurement control that compares the purchase order, goods receipt, and vendor invoice to ensure quantities and prices match before approving payment.',
          difficulty: 2,
          tags: ['procurement', 'controls', 'three-way-match'],
        },
        {
          kind: 'question',
          id: 'd7-sc-q8',
          type: 'fill-blank',
          prompt: 'A hospital spent $2,400,000 on surgical supplies over a quarter and performed 1,200 cases. The supply expense per case is $____.',
          correctAnswer: '2000',
          explanation:
            'Supply Expense Per Case = Total Supply Cost / Total Cases = $2,400,000 / 1,200 = $2,000 per case.',
          difficulty: 2,
          tags: ['supply-expense', 'calculations', 'metrics'],
        },
        {
          kind: 'question',
          id: 'd7-sc-q9',
          type: 'matching',
          prompt: 'Match each inventory management term with its correct description.',
          matchPairs: [
            { term: 'Par Level', definition: 'Minimum quantity that triggers a reorder' },
            { term: 'ABC Analysis', definition: 'Categorizes items by annual consumption value' },
            { term: 'Consignment', definition: 'Vendor-owned inventory stored on site' },
            { term: 'Fill Rate', definition: 'Percentage of orders delivered in full' },
          ],
          correctAnswer: ['Par Level', 'ABC Analysis', 'Consignment', 'Fill Rate'],
          explanation:
            'Understanding these terms is essential for effective hospital inventory management and vendor performance monitoring.',
          difficulty: 2,
          tags: ['inventory', 'definitions', 'vendor-management'],
        },
        {
          kind: 'question',
          id: 'd7-sc-q10',
          type: 'drag-drop',
          prompt: 'Categorize each item into the correct ABC analysis class based on typical characteristics.',
          categories: [
            {
              name: 'Class A (High Value)',
              items: ['Orthopedic implants', 'Cardiac stents', 'Surgical robots parts'],
            },
            {
              name: 'Class C (Low Value)',
              items: ['Gauze pads', 'Examination gloves', 'Adhesive tape'],
            },
          ],
          correctAnswer: ['Class A (High Value)', 'Class C (Low Value)'],
          explanation:
            'Class A items are high-cost, low-volume items requiring tight controls. Class C items are low-cost, high-volume commodities managed with simpler controls and bulk ordering.',
          difficulty: 2,
          tags: ['abc-analysis', 'categorization', 'inventory'],
        },
        {
          kind: 'question',
          id: 'd7-sc-q11',
          type: 'scenario',
          prompt:
            'What should the supply chain director recommend as the first priority action?',
          scenarioContext:
            'A national GPO contract for a critical IV fluid product is expiring in 90 days. The current vendor has experienced multiple backorders in the past 6 months with a fill rate of only 78%. The hospital uses approximately 10,000 units per month of this product. No alternative vendor has been qualified.',
          options: [
            'Immediately begin qualifying an alternative vendor while negotiating a short-term contract extension',
            'Stockpile 6 months of inventory from the current vendor before the contract expires',
            'Switch to a different GPO that has a contract with a new vendor',
            'Wait until the contract expires and then issue a spot buy',
          ],
          correctAnswer: 'Immediately begin qualifying an alternative vendor while negotiating a short-term contract extension',
          explanation:
            'With a 78% fill rate and 90 days until contract expiration, the priority is dual-sourcing. Qualifying an alternative vendor ensures supply continuity while a short-term extension buys time for a proper transition. Stockpiling is risky with unreliable supply, and waiting creates a dangerous gap.',
          difficulty: 3,
          tags: ['scenario', 'vendor-management', 'disruption', 'decision-making'],
        },
        {
          kind: 'question',
          id: 'd7-sc-q12',
          type: 'multiple-choice',
          prompt: 'Which role does a value analysis committee serve in the supply chain?',
          options: [
            'Evaluates new products for clinical efficacy, safety, and cost before adoption',
            'Negotiates pricing directly with vendors on behalf of the hospital',
            'Manages daily inventory replenishment in clinical areas',
            'Conducts annual audits of warehouse operations',
          ],
          correctAnswer: 'Evaluates new products for clinical efficacy, safety, and cost before adoption',
          explanation:
            'Value analysis committees are multidisciplinary teams that review clinical evidence, safety data, and cost impact to make evidence-based decisions about product standardization and new product adoption.',
          difficulty: 1,
          tags: ['value-analysis', 'committees', 'product-evaluation'],
        },
      ],
    },
  ],
};
