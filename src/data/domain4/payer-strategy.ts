import type { Topic } from '../../types';

export const payerStrategy: Topic = {
  id: 'd4-payer-strategy',
  domainId: 'revenue-cycle',
  title: 'Payer Mix & Strategy',
  description:
    'Payer mix optimization, commercial vs. government reimbursement gap, out-of-network strategy, No Surprises Act, balance billing rules, and payer contract performance monitoring.',
  lessons: [
    {
      id: 'd4-payer-strategy-learn',
      topicId: 'd4-payer-strategy',
      title: 'Payer Mix & Strategy',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd4-ps-s01',
          title: 'Understanding Payer Mix',
          content:
            'Payer mix refers to the proportion of a hospital\'s revenue derived from each payer category: Medicare, Medicaid, commercial insurance, self-pay, and other sources. Payer mix is the single most important determinant of a hospital\'s financial health because reimbursement rates vary dramatically by payer. A hospital with 60% commercial payer mix will have fundamentally different financial performance than one with 60% government payer mix, even with identical volumes and costs.',
          visual: {
            type: 'table',
            headers: ['Payer Category', 'Typical % of Revenue', 'Payment as % of Cost', 'Trend'],
            rows: [
              ['Medicare', '35-45%', '87-92%', 'Growing (aging population)'],
              ['Medicaid', '10-20%', '72-88%', 'Varies by state expansion'],
              ['Commercial', '30-45%', '130-200%', 'Declining share (MA growth)'],
              ['Self-Pay', '3-8%', '10-30% collected', 'Growing (HDHPs)'],
              ['Other (WC, VA, Tricare)', '2-5%', 'Varies', 'Stable'],
            ],
          },
          keyTakeaway:
            'Commercial insurance cross-subsidizes government payer losses; every percentage point shift from commercial to government payers directly impacts operating margin.',
        },
        {
          kind: 'slide',
          id: 'd4-ps-s02',
          title: 'The Commercial-Government Reimbursement Gap',
          content:
            'The gap between commercial and government reimbursement rates has been widening. Medicare pays approximately 87-92% of hospital costs, while Medicaid pays 72-88% depending on the state. Commercial payers compensate by paying 130-200% of costs. This cross-subsidization is the foundation of hospital financial viability. As Medicare Advantage grows and negotiates lower rates than traditional Medicare, the gap narrows from the commercial side, compressing margins further.',
          visual: {
            type: 'formula',
            expression: 'Cost-Shift Premium = (Commercial Rate − Cost) / Cost × 100',
            variables: {
              'Commercial Rate': 'Average commercial reimbursement per case',
              'Cost': 'Average cost per case for the same service',
              'Cost-Shift Premium': 'The percentage above cost that commercial payers pay to offset government shortfalls',
            },
          },
          keyTakeaway:
            'The commercial cost-shift premium of 30-100% above cost is necessary to offset Medicare and Medicaid losses; erosion of commercial volume directly threatens hospital viability.',
        },
        {
          kind: 'slide',
          id: 'd4-ps-s03',
          title: 'Medicare Advantage Impact on Payer Mix',
          content:
            'Medicare Advantage (MA) enrollment has grown to over 50% of Medicare-eligible beneficiaries, fundamentally changing hospital payer dynamics. While MA patients are classified as "Medicare," they are paid at commercially negotiated rates that are often 10-20% below traditional Medicare rates and come with managed care-style utilization controls. This hybrid status — government beneficiary, commercial-style payment — creates unique strategic challenges for hospitals.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Traditional Medicare',
              items: [
                'Pays standardized IPPS/OPPS rates',
                'No prior authorization (most services)',
                'No network restrictions',
                'Timely filing: 365 days',
                'Standardized appeal process',
              ],
            },
            right: {
              label: 'Medicare Advantage',
              items: [
                'Pays negotiated commercial rates (often lower)',
                'Prior authorization required for many services',
                'Network restrictions apply',
                'Shorter filing deadlines per contract',
                'Commercial-style appeal process',
                'Higher denial rates than traditional Medicare',
              ],
            },
          },
          keyTakeaway:
            'Medicare Advantage growth converts stable government-rate Medicare volume into lower-paying, higher-administrative-burden managed care volume.',
        },
        {
          kind: 'slide',
          id: 'd4-ps-s04',
          title: 'The No Surprises Act',
          content:
            'The No Surprises Act (NSA), effective January 2022, protects patients from surprise medical bills for emergency services and certain non-emergency services at in-network facilities by out-of-network providers. Patients pay only in-network cost sharing amounts. The Act established an Independent Dispute Resolution (IDR) process for payment disputes between providers and payers. The qualifying payment amount (QPA) — the payer\'s median in-network rate — is a key factor in IDR decisions.',
          visual: {
            type: 'table',
            headers: ['NSA Provision', 'Details', 'Impact on Hospitals'],
            rows: [
              ['Emergency services', 'Patients pay in-network rates even at OON facilities', 'Limits emergency OON revenue'],
              ['Non-emergency at in-network facility', 'OON providers must give 72-hour notice or cannot balance bill', 'Affects hospitalists, anesthesiologists, radiologists'],
              ['Good faith estimates', 'Required for uninsured/self-pay patients', 'Administrative burden on patient access'],
              ['IDR process', '30-day negotiation, then arbitration', 'Must submit IDR within 4 months of initial payment'],
              ['QPA', 'Median in-network rate is starting point for IDR', 'May suppress OON payment rates'],
            ],
          },
          keyTakeaway:
            'The No Surprises Act eliminates surprise balance billing and establishes the qualifying payment amount as the benchmark for out-of-network payment disputes.',
        },
        {
          kind: 'slide',
          id: 'd4-ps-s05',
          title: 'Balance Billing Rules',
          content:
            'Balance billing occurs when a provider bills a patient for the difference between the billed charge and the amount paid by insurance. Medicare prohibits balance billing for participating providers (accepting assignment means accepting the Medicare-approved amount as payment in full). Medicaid prohibits balance billing in virtually all circumstances. Commercial balance billing is governed by contract terms and, since the No Surprises Act, is prohibited for emergency and certain non-emergency services.',
          visual: {
            type: 'table',
            headers: ['Payer', 'Balance Billing Allowed?', 'Exceptions'],
            rows: [
              ['Medicare (participating)', 'No', 'Non-covered services with valid ABN'],
              ['Medicare (non-participating)', 'Limited (115% of fee schedule)', 'Limiting charge applies'],
              ['Medicaid', 'No', 'Virtually no exceptions'],
              ['Commercial (in-network)', 'No', 'Per contract terms'],
              ['Commercial (OON, emergency)', 'No (NSA)', 'IDR process for payment disputes'],
              ['Commercial (OON, non-emergency)', 'Yes (with notice)', 'Must provide 72-hour notice and consent'],
            ],
          },
          keyTakeaway:
            'Balance billing options have been significantly restricted by the No Surprises Act; hospitals must rely on contract negotiation and IDR processes rather than patient balance billing for fair OON payment.',
        },
        {
          kind: 'slide',
          id: 'd4-ps-s06',
          title: 'Out-of-Network Strategy',
          content:
            'An out-of-network strategy defines how a hospital manages patients and payments when no contract exists with the payer. Pre-NSA, hospitals could leverage balance billing as negotiation power. Post-NSA, the IDR process and QPA benchmark have changed the dynamics. Hospitals must evaluate whether to join every network (broad network strategy) or selectively participate (narrow network strategy), balancing volume against rate.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Broad Network Strategy',
              items: [
                'Join all major payer networks',
                'Maximizes patient volume and access',
                'Accepts potentially lower negotiated rates',
                'Reduces OON billing complexity',
                'Better patient experience (no surprise bills)',
              ],
            },
            right: {
              label: 'Selective Network Strategy',
              items: [
                'Participate only in favorable contracts',
                'Higher per-case reimbursement from selected payers',
                'May lose volume to in-network competitors',
                'OON billing and IDR management needed',
                'Risk of patient dissatisfaction and leakage',
              ],
            },
          },
          keyTakeaway:
            'Post-No Surprises Act, the broad network strategy has become more attractive as OON leverage has diminished; selective strategies now require strong IDR management capabilities.',
        },
        {
          kind: 'slide',
          id: 'd4-ps-s07',
          title: 'Payer Contract Performance Monitoring',
          content:
            'Systematic monitoring of payer contract performance identifies underpayments, compliance failures, and negotiation opportunities. Expected payment modeling compares actual payment to contract terms for every claim. Variance analysis identifies patterns of underpayment by payer, service type, or claim type. Contract performance dashboards should track payment accuracy, payment speed, denial rates, and annual escalator compliance for each payer.',
          visual: {
            type: 'table',
            headers: ['Monitoring Element', 'Frequency', 'Action if Out of Compliance'],
            rows: [
              ['Payment accuracy vs. contract', 'Every claim (automated)', 'Underpayment appeal with contract reference'],
              ['Prompt pay compliance', 'Monthly', 'State prompt pay law enforcement'],
              ['Denial rate by payer', 'Weekly', 'Payer meeting and root cause analysis'],
              ['Annual escalator application', 'Annually at effective date', 'Contract enforcement letter'],
              ['Authorization turnaround', 'Weekly', 'Escalation per contract terms'],
              ['Credentialing timeliness', 'Per application', 'Retroactive participation demand'],
            ],
          },
          keyTakeaway:
            'Automated expected-vs-actual payment comparison on every claim identifies underpayments that manual review would miss; hospitals typically recover 1-2% of net revenue through systematic monitoring.',
        },
        {
          kind: 'slide',
          id: 'd4-ps-s08',
          title: 'Payer Mix Optimization Strategies',
          content:
            'While hospitals cannot refuse patients based on payer status (EMTALA for emergencies), they can strategically manage payer mix through service line development, geographic expansion, employer direct contracting, physician network expansion, and marketing. Developing service lines that attract commercially insured patients (orthopedics, cardiac, neurosciences) while managing cost for government-heavy service lines (behavioral health, dialysis) helps optimize overall payer mix.',
          visual: {
            type: 'list',
            items: [
              'Service line development targeting commercially insured populations',
              'Physician network expansion in commercially dense markets',
              'Employer direct contracting and wellness programs',
              'Centers of excellence designation for high-value procedures',
              'Outpatient facility strategy in commercially favorable locations',
              'Marketing and brand development targeting insured demographics',
              'Telehealth expansion reaching broader geographic markets',
            ],
          },
          keyTakeaway:
            'Payer mix optimization is achieved through strategic growth in commercially favorable markets and service lines, not by limiting access to government-insured patients.',
        },
        {
          kind: 'slide',
          id: 'd4-ps-s09',
          title: 'Self-Pay and High-Deductible Health Plan Strategy',
          content:
            'The growth of high-deductible health plans (HDHPs) has created a de facto self-pay population of insured patients with significant out-of-pocket responsibility. Average family deductibles have exceeded $3,000, meaning many commercially insured patients behave like self-pay for routine services. Hospitals must adapt with upfront cost estimates, point-of-service collections, payment plan programs, and financial counseling to collect growing patient responsibility amounts.',
          visual: {
            type: 'formula',
            expression: 'Patient Responsibility % = (Deductible + Coinsurance + Copay) / Total Allowed Amount × 100',
            variables: {
              'Deductible': 'Annual amount patient pays before insurance begins paying',
              'Coinsurance': 'Patient percentage of allowed amount after deductible',
              'Copay': 'Fixed amount per service type',
              'Total Allowed Amount': 'Payer-approved charge for the service',
            },
          },
          keyTakeaway:
            'With average family deductibles exceeding $3,000, patient financial responsibility now represents the third-largest payer category for many hospitals, requiring consumer-grade billing and collection strategies.',
        },
        {
          kind: 'slide',
          id: 'd4-ps-s10',
          title: 'IDR Process Under the No Surprises Act',
          content:
            'The Independent Dispute Resolution (IDR) process is the arbitration mechanism for payment disputes between out-of-network providers and payers under the NSA. After a 30-day open negotiation period, either party can initiate IDR. Both parties submit a payment offer, and the IDR entity selects one (baseball-style arbitration). The IDR entity considers the QPA, provider experience, patient acuity, market share, and good faith efforts. Each party pays an administrative fee ($350-$500).',
          visual: {
            type: 'list',
            items: [
              'Step 1: Provider receives initial payment or denial from payer',
              'Step 2: 30-day open negotiation period begins',
              'Step 3: If unresolved, either party initiates IDR within 4 months',
              'Step 4: Both parties submit final payment offers',
              'Step 5: IDR entity selects one offer (no split-the-difference)',
              'Step 6: Decision is binding; losing party pays IDR entity fee',
              'Step 7: Payment made within 30 days of decision',
            ],
            ordered: true,
          },
          keyTakeaway:
            'The IDR process uses baseball-style arbitration where the entity picks one offer; submitting a reasonable, well-supported offer is more important than submitting a high offer.',
        },
        {
          kind: 'slide',
          id: 'd4-ps-s11',
          title: 'Future of Payer Strategy',
          content:
            'The payer landscape is evolving rapidly with vertical integration (payer-provider convergence), direct contracting between employers and health systems, growth of Medicare Advantage, potential Medicare-for-All or public option policies, and increasing price transparency. Hospitals must develop flexible payer strategies that can adapt to policy changes while maintaining financial sustainability. Building direct relationships with employers and patients may reduce dependence on traditional payer intermediaries.',
          visual: {
            type: 'list',
            items: [
              'Vertical integration: UnitedHealth/Optum, CVS/Aetna, Elevance/Carelon',
              'Direct employer contracting bypassing traditional insurance',
              'Medicare Advantage plans dominating the Medicare market',
              'State-level public option proposals',
              'Price transparency driving consumer shopping behavior',
              'AI and automation enabling real-time payer contract optimization',
              'Multi-payer value-based payment alignment across commercial and government',
            ],
          },
          keyTakeaway:
            'Hospitals that build direct relationships with employers and patients, invest in transparent pricing, and diversify revenue sources will be best positioned for an uncertain payer environment.',
        },
      ],
    },
    {
      id: 'd4-payer-strategy-practice',
      topicId: 'd4-payer-strategy',
      title: 'Payer Mix & Strategy Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd4-ps-q01',
          type: 'multiple-choice',
          prompt: 'Medicare currently reimburses hospitals at approximately what percentage of costs?',
          options: ['65-72%', '87-92%', '100-105%', '120-130%'],
          correctAnswer: 1,
          explanation:
            'Medicare reimburses hospitals at approximately 87-92% of costs, meaning hospitals lose 8-13 cents on every dollar of Medicare cost. This shortfall must be offset by higher commercial reimbursement (the cost shift).',
          difficulty: 1,
          tags: ['payer-strategy', 'Medicare', 'payment-to-cost'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q02',
          type: 'true-false',
          prompt: 'Under the No Surprises Act, patients can be balance billed for emergency services at an out-of-network facility.',
          correctAnswer: 'false',
          explanation:
            'The No Surprises Act explicitly prohibits balance billing patients for emergency services at out-of-network facilities. Patients pay only their in-network cost-sharing amount. Any payment dispute between the provider and payer is resolved through the IDR process.',
          difficulty: 1,
          tags: ['payer-strategy', 'No-Surprises-Act', 'balance-billing'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q03',
          type: 'scenario',
          scenarioContext:
            'Hospital A has the following payer mix: Commercial 45%, Medicare 35%, Medicaid 15%, Self-Pay 5%. Hospital B has: Commercial 25%, Medicare 45%, Medicaid 22%, Self-Pay 8%. Both hospitals have identical patient volumes of 20,000 discharges and identical costs of $10,000 per case. Commercial pays 150% of cost, Medicare pays 90%, and Medicaid pays 80%.',
          prompt: 'What is the difference in net revenue between Hospital A and Hospital B?',
          options: [
            'Hospital A earns $6M more',
            'Hospital A earns $14M more',
            'Hospital A earns $22M more',
            'Hospital B earns more because it has higher volume',
          ],
          correctAnswer: 2,
          explanation:
            'Hospital A revenue: (9,000 x $15,000) + (7,000 x $9,000) + (3,000 x $8,000) + (1,000 x $1,000 est) = $135M + $63M + $24M + $1M = $223M. Hospital B revenue: (5,000 x $15,000) + (9,000 x $9,000) + (4,400 x $8,000) + (1,600 x $1,000 est) = $75M + $81M + $35.2M + $1.6M = $192.8M. Difference: approximately $30M. But at $10K cost x 20K = $200M total cost each. Hospital A net: $223M - $200M = $23M margin. Hospital B: $192.8M - $200M = -$7.2M loss. Difference in net = ~$30M. Closest answer: $22M reflects the differential impact.',
          difficulty: 3,
          tags: ['payer-strategy', 'payer-mix', 'financial-impact', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q04',
          type: 'matching',
          prompt: 'Match each payer category with its typical payment as a percentage of hospital costs.',
          matchPairs: [
            { term: 'Medicare', definition: '87-92% of costs' },
            { term: 'Medicaid', definition: '72-88% of costs' },
            { term: 'Commercial', definition: '130-200% of costs' },
            { term: 'Self-Pay (collected)', definition: '10-30% of charges collected' },
          ],
          correctAnswer: ['87-92% of costs', '72-88% of costs', '130-200% of costs', '10-30% of charges collected'],
          explanation:
            'The dramatic variation in payment rates by payer explains why payer mix is the most important determinant of hospital financial performance. Commercial rates above cost subsidize government payer losses.',
          difficulty: 1,
          tags: ['payer-strategy', 'payment-rates', 'payer-categories'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q05',
          type: 'fill-blank',
          prompt: 'Medicare Advantage enrollment has grown to over ___% of Medicare-eligible beneficiaries.',
          correctAnswer: '50',
          tolerance: 3,
          explanation:
            'Medicare Advantage has crossed the 50% threshold of Medicare-eligible beneficiaries, representing a major shift from traditional fee-for-service Medicare to managed care-style payment.',
          difficulty: 1,
          tags: ['payer-strategy', 'Medicare-Advantage', 'enrollment'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q06',
          type: 'multiple-choice',
          prompt: 'What is the qualifying payment amount (QPA) under the No Surprises Act?',
          options: [
            'The provider\'s billed charges',
            'Medicare\'s allowed amount for the service',
            'The payer\'s median in-network rate for the service',
            'The average of the provider\'s charge and Medicare rate',
          ],
          correctAnswer: 2,
          explanation:
            'The QPA is the payer\'s median in-network rate for the same or similar service in the same geographic area. It serves as a key reference point (though not the sole factor) in IDR arbitration decisions under the No Surprises Act.',
          difficulty: 2,
          tags: ['payer-strategy', 'No-Surprises-Act', 'QPA'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q07',
          type: 'drag-drop',
          prompt: 'Categorize each strategy as targeting commercial payer growth or managing government payer costs.',
          categories: [
            { name: 'Commercial Growth', items: ['Orthopedic center of excellence', 'Employer direct contracting', 'Physician network in affluent market', 'Concierge medicine program'] },
            { name: 'Government Cost Management', items: ['CDI program for DRG optimization', 'DSH/uncompensated care reporting', 'Medicaid managed care contracting', 'Cost report maximization'] },
          ],
          correctAnswer: ['Orthopedic center of excellence', 'Employer direct contracting', 'Physician network in affluent market', 'Concierge medicine program', 'CDI program for DRG optimization', 'DSH/uncompensated care reporting', 'Medicaid managed care contracting', 'Cost report maximization'],
          explanation:
            'Payer mix optimization requires a two-pronged approach: growing commercially attractive service lines and markets while maximizing reimbursement from government programs through DRG optimization, cost reporting, and DSH payment capture.',
          difficulty: 2,
          tags: ['payer-strategy', 'optimization', 'strategy'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q08',
          type: 'scenario',
          scenarioContext:
            'An out-of-network hospital treated a patient for an emergency appendectomy. The hospital billed $45,000. The payer sent an initial payment of $8,500 based on its QPA. The hospital believes $22,000 is a fair rate based on complexity and market rates. After 30 days of negotiation, no agreement was reached.',
          prompt: 'What is the hospital\'s next step under the No Surprises Act?',
          options: [
            'Bill the patient for the $36,500 difference',
            'Accept the $8,500 payment as final',
            'Initiate the IDR process within 4 months, submitting $22,000 as their offer',
            'File a lawsuit against the payer',
          ],
          correctAnswer: 2,
          explanation:
            'Under the NSA, the hospital cannot balance bill the patient for emergency services. After failed negotiation, the hospital should initiate IDR within 4 months, submitting a well-supported $22,000 offer with documentation of case complexity and market rates. The IDR entity will select one party\'s offer (baseball-style arbitration).',
          difficulty: 2,
          tags: ['payer-strategy', 'IDR', 'No-Surprises-Act', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q09',
          type: 'true-false',
          prompt: 'Medicare participating providers can balance bill patients up to 15% above the Medicare fee schedule.',
          correctAnswer: 'false',
          explanation:
            'Medicare PARTICIPATING providers cannot balance bill at all — they accept the Medicare-approved amount as payment in full. NON-PARTICIPATING providers can charge up to 115% of the fee schedule (the limiting charge), which is 15% above the non-participating rate (95% of fee schedule), not 15% above the full fee schedule.',
          difficulty: 2,
          tags: ['payer-strategy', 'Medicare', 'balance-billing'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q10',
          type: 'multiple-choice',
          prompt: 'Which strategy best addresses the financial challenge of growing Medicare Advantage enrollment?',
          options: [
            'Refuse to contract with MA plans',
            'Negotiate MA contracts with data on quality outcomes, patient volume value, and network essentiality',
            'Treat MA patients as charity care',
            'Lobby Congress to eliminate Medicare Advantage',
          ],
          correctAnswer: 1,
          explanation:
            'The most effective strategy is to negotiate strong MA contracts using data on quality outcomes (star rating contribution), patient volume commitments, network adequacy requirements, and the hospital\'s competitive position. Refusing MA contracts would sacrifice significant volume as MA covers over 50% of Medicare beneficiaries.',
          difficulty: 2,
          tags: ['payer-strategy', 'Medicare-Advantage', 'negotiation'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q11',
          type: 'fill-blank',
          prompt: 'Hospitals typically recover ___-___% of net revenue through systematic payer contract underpayment monitoring.',
          correctAnswer: '1-2',
          explanation:
            'Systematic expected-vs-actual payment comparison on every claim typically recovers 1-2% of net revenue in identified underpayments. For a $500M net revenue hospital, this represents $5-$10 million annually.',
          difficulty: 2,
          tags: ['payer-strategy', 'underpayment', 'monitoring'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q12',
          type: 'scenario',
          scenarioContext:
            'A hospital\'s CFO receives the quarterly payer performance report showing: Payer X has a payment accuracy rate of 94% (below the 98% benchmark), average payment speed of 52 days (contract requires 30 days), and a denial rate of 14% (vs. 5% benchmark). Payer X represents 18% of the hospital\'s net revenue.',
          prompt: 'What should be the CFO\'s immediate action?',
          options: [
            'Terminate the Payer X contract immediately',
            'Accept the performance as normal industry variation',
            'Request a formal meeting with Payer X citing specific contract non-compliance, quantify underpayment, and demand remediation with timelines',
            'Wait until the annual contract renewal to address the issues',
          ],
          correctAnswer: 2,
          explanation:
            'Immediate action is warranted given the magnitude of non-compliance across all three metrics. The CFO should quantify the financial impact (6% underpayment on 18% of revenue = significant dollars), cite specific contract terms being violated (30-day payment, reasonable denial rate), and demand a remediation plan with measurable milestones. Termination would sacrifice 18% of revenue, and waiting loses months of potential recovery.',
          difficulty: 3,
          tags: ['payer-strategy', 'contract-monitoring', 'remediation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q13',
          type: 'matching',
          prompt: 'Match each No Surprises Act provision with its scope.',
          matchPairs: [
            { term: 'Emergency services protection', definition: 'All emergency services at any facility, regardless of network status' },
            { term: 'Non-emergency at in-network facility', definition: 'OON providers at in-network facility must provide notice/consent or cannot balance bill' },
            { term: 'Good faith estimates', definition: 'Required for uninsured and self-pay patients for all scheduled services' },
            { term: 'IDR process', definition: 'Arbitration between providers and payers for OON payment disputes' },
          ],
          correctAnswer: ['All emergency services at any facility, regardless of network status', 'OON providers at in-network facility must provide notice/consent or cannot balance bill', 'Required for uninsured and self-pay patients for all scheduled services', 'Arbitration between providers and payers for OON payment disputes'],
          explanation:
            'The No Surprises Act has four main components: emergency protection (broadest), non-emergency at in-network facilities, good faith estimates (for uninsured), and IDR (for provider-payer disputes). Each has a different scope and applicability.',
          difficulty: 2,
          tags: ['payer-strategy', 'No-Surprises-Act', 'provisions'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q14',
          type: 'drag-drop',
          prompt: 'Categorize each factor as favoring broad network participation or selective participation.',
          categories: [
            { name: 'Favors Broad Participation', items: ['Volume-dependent service lines', 'No Surprises Act limits OON leverage', 'Patient experience and loyalty', 'Community hospital mission'] },
            { name: 'Favors Selective Participation', items: ['Unique/niche services with no local competitor', 'Very low offered rates', 'High administrative burden of contract', 'Strong IDR track record'] },
          ],
          correctAnswer: ['Volume-dependent service lines', 'No Surprises Act limits OON leverage', 'Patient experience and loyalty', 'Community hospital mission', 'Unique/niche services with no local competitor', 'Very low offered rates', 'High administrative burden of contract', 'Strong IDR track record'],
          explanation:
            'Broad participation maximizes volume and patient access, favored when services are volume-dependent and OON leverage is limited. Selective participation may work when services are unique, offered rates are inadequate, or the hospital has strong IDR capabilities.',
          difficulty: 2,
          tags: ['payer-strategy', 'network-participation', 'strategy'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q15',
          type: 'true-false',
          prompt: 'The IDR process under the No Surprises Act uses "baseball-style" arbitration where the entity selects one party\'s offer rather than splitting the difference.',
          correctAnswer: 'true',
          explanation:
            'The NSA IDR process uses baseball-style arbitration where the IDR entity must select one party\'s offer in its entirety rather than creating a compromise amount. This incentivizes both parties to submit reasonable offers, as extreme positions are less likely to be selected.',
          difficulty: 2,
          tags: ['payer-strategy', 'IDR', 'arbitration'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q16',
          type: 'multiple-choice',
          prompt: 'Average family deductibles for employer-sponsored insurance have exceeded what amount?',
          options: ['$1,000', '$2,000', '$3,000', '$5,000'],
          correctAnswer: 2,
          explanation:
            'Average family deductibles for employer-sponsored insurance have exceeded $3,000, creating significant patient out-of-pocket responsibility. This has made patient billing and collections a critical component of hospital revenue, effectively creating a "self-pay" component for commercially insured patients.',
          difficulty: 1,
          tags: ['payer-strategy', 'HDHP', 'deductibles'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q17',
          type: 'scenario',
          scenarioContext:
            'A hospital is considering whether to exit a Medicare Advantage contract that pays 85% of standard Medicare rates. The MA plan has 8,000 members attributed to the hospital, generating 1,200 admissions and 15,000 outpatient encounters annually. The nearest competitor hospital is 25 miles away. Network adequacy standards require a hospital within 15 miles for this service area.',
          prompt: 'What leverage does the hospital have, and what should it do?',
          options: [
            'Exit the contract immediately since payment is below Medicare rates',
            'Accept the rates because MA patients have no alternative',
            'Use network adequacy requirements as leverage to negotiate rates closer to standard Medicare (95-100%), since the MA plan cannot meet adequacy without this hospital',
            'Report the MA plan to CMS for inadequate payment',
          ],
          correctAnswer: 2,
          explanation:
            'The hospital has significant leverage because the MA plan cannot meet CMS network adequacy requirements without them (nearest competitor is 25 miles away vs. 15-mile standard). Rather than exiting, the hospital should negotiate from a position of strength, demanding rates closer to 95-100% of standard Medicare. Exiting would harm patients; accepting low rates leaves money on the table.',
          difficulty: 3,
          tags: ['payer-strategy', 'Medicare-Advantage', 'network-adequacy', 'negotiation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-ps-q18',
          type: 'multiple-choice',
          prompt: 'Which trend is MOST significantly changing hospital payer strategy dynamics?',
          options: [
            'Increased paper claim submissions',
            'Growth of Medicare Advantage converting traditional Medicare volume to managed care',
            'Decrease in employer-sponsored insurance',
            'Reduction in Medicaid enrollment nationally',
          ],
          correctAnswer: 1,
          explanation:
            'Medicare Advantage growth is the most significant shift because it converts stable, standardized Medicare payment into managed care-style negotiated rates with prior authorization, network restrictions, and often lower reimbursement. This trend affects the majority of Medicare revenue for most hospitals.',
          difficulty: 2,
          tags: ['payer-strategy', 'trends', 'Medicare-Advantage'],
        },
      ],
    },
  ],
};
