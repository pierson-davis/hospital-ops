import type { Topic } from '../../types';

export const revenueCycleOverview: Topic = {
  id: 'd4-revenue-cycle-overview',
  domainId: 'revenue-cycle',
  title: 'Revenue Cycle Fundamentals',
  description:
    'End-to-end revenue cycle flow, key performance metrics, industry benchmarks, and the strategic importance of revenue cycle management in hospital financial health.',
  lessons: [
    {
      id: 'd4-revenue-cycle-overview-learn',
      topicId: 'd4-revenue-cycle-overview',
      title: 'Revenue Cycle Fundamentals',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd4-rco-s01',
          title: 'What Is the Revenue Cycle?',
          content:
            'The revenue cycle encompasses every administrative and clinical function that contributes to the capture, management, and collection of patient service revenue. It begins when a patient schedules an appointment or arrives at the facility and does not end until every dollar owed has been collected or written off. A well-managed revenue cycle is the financial backbone of any hospital.',
          visual: {
            type: 'list',
            items: [
              'Scheduling & pre-registration',
              'Insurance verification & authorization',
              'Service delivery & charge capture',
              'Coding & documentation',
              'Claims submission & follow-up',
              'Payment posting & reconciliation',
              'Denial management & appeals',
              'Patient billing & collections',
            ],
            ordered: true,
          },
          keyTakeaway:
            'The revenue cycle is a continuous loop from patient access through final payment that touches every department in the hospital.',
        },
        {
          kind: 'slide',
          id: 'd4-rco-s02',
          title: 'Front-End vs. Middle vs. Back-End',
          content:
            'The revenue cycle is typically divided into three segments. The front-end covers patient access, scheduling, registration, and insurance verification. The middle revenue cycle handles charge capture, coding, and clinical documentation improvement. The back-end manages claims submission, payment posting, denial management, and collections. Each segment has distinct KPIs and responsible teams.',
          visual: {
            type: 'table',
            headers: ['Segment', 'Key Functions', 'Primary Owner'],
            rows: [
              ['Front-End', 'Registration, eligibility, prior auth, POS collections', 'Patient Access'],
              ['Middle', 'CDI, coding, charge capture, chargemaster', 'HIM / Revenue Integrity'],
              ['Back-End', 'Claims, denials, AR follow-up, patient billing', 'Patient Financial Services'],
            ],
          },
          keyTakeaway:
            'Segmenting the revenue cycle into front, middle, and back-end helps assign clear ownership and accountability for each phase.',
        },
        {
          kind: 'slide',
          id: 'd4-rco-s03',
          title: 'Days in Net Final Billed (DNFB)',
          content:
            'DNFB measures the average number of days between patient discharge and final bill submission. It captures delays caused by incomplete documentation, coding backlogs, charge posting lags, and missing physician queries. Industry benchmark for DNFB is typically 4-6 days; exceeding 7 days signals operational issues that delay cash inflow.',
          visual: {
            type: 'formula',
            expression: 'DNFB Days = (Unbilled AR at Discharge) / (Average Daily Revenue)',
            variables: {
              'Unbilled AR at Discharge': 'Total dollar value of discharged-not-final-billed accounts',
              'Average Daily Revenue': 'Net patient revenue divided by number of days in period',
            },
          },
          keyTakeaway:
            'DNFB days directly impact cash flow; every extra day of DNFB delays revenue realization by one day of average daily collections.',
        },
        {
          kind: 'slide',
          id: 'd4-rco-s04',
          title: 'Accounts Receivable Days (AR Days)',
          content:
            'AR days (also called days in AR or DSO) measure how quickly an organization collects payments after billing. It represents the average number of days it takes to collect payment from the date a claim is submitted. Best-in-class hospitals maintain AR days below 40; the national median is approximately 45-50 days. Rising AR days may indicate payer mix changes, denial rate increases, or collection inefficiencies.',
          visual: {
            type: 'formula',
            expression: 'AR Days = (Total AR Balance) / (Average Daily Net Revenue)',
            variables: {
              'Total AR Balance': 'Outstanding accounts receivable at a point in time',
              'Average Daily Net Revenue': 'Net patient revenue for period / number of days',
            },
          },
          keyTakeaway:
            'AR days below 40 indicate strong collection performance; every day above benchmark represents trapped working capital.',
        },
        {
          kind: 'slide',
          id: 'd4-rco-s05',
          title: 'Net Collection Rate',
          content:
            'The net collection rate measures the effectiveness of the revenue cycle in collecting all expected reimbursement. Unlike gross collection rate, it excludes contractual adjustments from the denominator, focusing only on what the organization is legitimately owed. A net collection rate above 96% is considered best-in-class. This metric is the single best indicator of overall revenue cycle health.',
          visual: {
            type: 'formula',
            expression: 'Net Collection Rate = Payments / (Charges − Contractual Adjustments)',
            variables: {
              Payments: 'Total payments received in the measurement period',
              Charges: 'Total gross charges for services rendered',
              'Contractual Adjustments': 'Agreed-upon discounts with payers per contract terms',
            },
          },
          keyTakeaway:
            'Net collection rate above 96% signals that the organization is capturing nearly all expected revenue after contractual obligations.',
        },
        {
          kind: 'slide',
          id: 'd4-rco-s06',
          title: 'Clean Claim Rate',
          content:
            'The clean claim rate measures the percentage of claims that pass through the clearinghouse and payer edits without rejection or request for additional information on first submission. Clean claims are processed and paid faster, reducing AR days and administrative rework costs. Industry benchmark is 95%+; each rejected claim costs $25-$30 to rework. Organizations should track both electronic and paper claim clean rates separately.',
          visual: {
            type: 'formula',
            expression: 'Clean Claim Rate = (Claims Accepted on First Submission / Total Claims Submitted) × 100',
            variables: {
              'Claims Accepted': 'Claims that pass all edits without rejection or pend',
              'Total Claims Submitted': 'All claims submitted to payers in the measurement period',
            },
          },
          keyTakeaway:
            'Every 1% improvement in clean claim rate reduces rework costs and accelerates cash collections by eliminating resubmission cycles.',
        },
        {
          kind: 'slide',
          id: 'd4-rco-s07',
          title: 'Cash Collections as Percentage of Net Revenue',
          content:
            'This metric compares actual cash collected to net patient revenue, providing a real-time pulse on revenue cycle performance. When cash collections fall below 100% of net revenue consistently, the organization is collecting less than it earns, leading to growing AR balances. Seasonal patterns, payer mix shifts, and one-time events can cause temporary fluctuations, so this metric should be trended monthly.',
          visual: {
            type: 'formula',
            expression: 'Cash as % of Net Revenue = (Cash Collected / Net Patient Revenue) × 100',
            variables: {
              'Cash Collected': 'Total cash receipts from all payer sources in the period',
              'Net Patient Revenue': 'Gross charges minus contractual and other adjustments',
            },
          },
          keyTakeaway:
            'Sustained cash collections below 100% of net revenue indicate the organization is losing ground on its receivables.',
        },
        {
          kind: 'slide',
          id: 'd4-rco-s08',
          title: 'Revenue Cycle KPI Dashboard',
          content:
            'A comprehensive revenue cycle dashboard brings together leading and lagging indicators to provide a holistic view. Leading indicators (like clean claim rate and DNFB) predict future performance, while lagging indicators (like AR days and net collection rate) measure outcomes. Best practice is to review the dashboard at least weekly with leadership and daily at the operational level.',
          visual: {
            type: 'table',
            headers: ['KPI', 'Benchmark', 'Red Flag', 'Type'],
            rows: [
              ['AR Days', '< 40 days', '> 55 days', 'Lagging'],
              ['DNFB Days', '< 5 days', '> 7 days', 'Leading'],
              ['Net Collection Rate', '> 96%', '< 93%', 'Lagging'],
              ['Clean Claim Rate', '> 95%', '< 90%', 'Leading'],
              ['Denial Rate', '< 5%', '> 10%', 'Lagging'],
              ['Cash as % Net Revenue', '> 100%', '< 95%', 'Lagging'],
              ['Cost to Collect', '< 3.5%', '> 5%', 'Efficiency'],
            ],
          },
          keyTakeaway:
            'Balancing leading and lagging indicators on a single dashboard enables proactive revenue cycle management rather than reactive firefighting.',
        },
        {
          kind: 'slide',
          id: 'd4-rco-s09',
          title: 'Cost to Collect',
          content:
            'Cost to collect measures the total expense of the revenue cycle operation as a percentage of net patient revenue collected. It includes labor costs for patient access, coding, billing, collections, and technology costs for EHR, clearinghouse, and analytics platforms. Benchmark is 2.5-3.5% for hospitals; physician groups may run 5-7%. Automation and RPA initiatives target this metric directly.',
          visual: {
            type: 'formula',
            expression: 'Cost to Collect = (Total Revenue Cycle Operating Costs / Net Cash Collected) × 100',
            variables: {
              'Revenue Cycle Operating Costs': 'All labor, technology, vendor, and overhead costs attributed to revenue cycle',
              'Net Cash Collected': 'Total cash receipts from patient services in the period',
            },
          },
          keyTakeaway:
            'Reducing cost to collect through automation and process improvement directly improves hospital operating margins.',
        },
        {
          kind: 'slide',
          id: 'd4-rco-s10',
          title: 'Revenue Cycle Technology Stack',
          content:
            'Modern revenue cycle management relies on a technology ecosystem that includes EHR-integrated billing modules, coding engines with CAC (computer-assisted coding), clearinghouses for electronic claims, analytics platforms for KPI monitoring, RPA bots for repetitive tasks, and AI/ML tools for denial prediction and coding accuracy. Integration between these systems is critical to avoid data silos and manual handoffs.',
          visual: {
            type: 'list',
            items: [
              'EHR/Practice Management System (Epic, Cerner, MEDITECH)',
              'Computer-Assisted Coding (CAC) engines',
              'Clearinghouse (Availity, Change Healthcare, Waystar)',
              'Revenue cycle analytics (Crowe, Vizient)',
              'RPA for claims follow-up and posting',
              'AI/ML for denial prediction and coding suggestions',
            ],
          },
          keyTakeaway:
            'An integrated technology stack eliminates manual handoffs and enables real-time visibility across the entire revenue cycle.',
        },
        {
          kind: 'slide',
          id: 'd4-rco-s11',
          title: 'Revenue Integrity and Compliance',
          content:
            'Revenue integrity ensures that charges are accurate, compliant, and reflective of the services provided. It sits at the intersection of finance and compliance, preventing both under-coding (lost revenue) and over-coding (fraud risk). Revenue integrity teams typically manage the chargemaster, perform charge audits, monitor compliance with OIG Work Plan focus areas, and ensure coding aligns with medical necessity documentation.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Under-Coding Risks',
              items: [
                'Revenue leakage from missed charges',
                'Lower case mix index than warranted',
                'Reduced DRG reimbursement',
                'Inaccurate cost reporting',
              ],
            },
            right: {
              label: 'Over-Coding Risks',
              items: [
                'False Claims Act liability',
                'OIG audit and penalties',
                'Exclusion from federal programs',
                'Reputation damage',
              ],
            },
          },
          keyTakeaway:
            'Revenue integrity balances maximizing legitimate reimbursement with strict compliance, protecting both revenue and organizational reputation.',
        },
        {
          kind: 'slide',
          id: 'd4-rco-s12',
          title: 'Strategic Importance of Revenue Cycle',
          content:
            'The revenue cycle directly impacts operating margin, bond ratings, capital investment capacity, and organizational strategy. CFOs and COOs increasingly view revenue cycle as a strategic asset rather than a back-office function. Trends like consumerism, price transparency mandates, value-based payment, and AI-driven automation are transforming the revenue cycle from a transaction-processing center into a strategic growth driver.',
          visual: {
            type: 'list',
            items: [
              'Revenue cycle performance directly influences credit ratings and borrowing costs',
              'Clean revenue cycle data enables better strategic planning and forecasting',
              'Patient financial experience is a competitive differentiator',
              'Revenue cycle insights drive payer contract negotiations',
              'Automation reduces cost to collect while improving accuracy',
            ],
          },
          keyTakeaway:
            'Revenue cycle management has evolved from a back-office billing function into a strategic imperative that drives hospital financial performance and competitive position.',
        },
      ],
    },
    {
      id: 'd4-revenue-cycle-overview-practice',
      topicId: 'd4-revenue-cycle-overview',
      title: 'Revenue Cycle Fundamentals Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd4-rco-q01',
          type: 'multiple-choice',
          prompt: 'Which metric best represents the overall effectiveness of a hospital\'s revenue cycle in collecting expected reimbursement?',
          options: [
            'Gross collection rate',
            'Net collection rate',
            'AR days',
            'Clean claim rate',
          ],
          correctAnswer: 1,
          explanation:
            'Net collection rate is the single best indicator of overall revenue cycle health because it measures actual payments collected against what is legitimately owed (charges minus contractual adjustments), removing the noise of inflated chargemaster pricing.',
          difficulty: 2,
          tags: ['revenue-cycle', 'KPIs', 'net-collection-rate'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q02',
          type: 'true-false',
          prompt: 'DNFB days measure the time between claim submission and payment receipt.',
          correctAnswer: 'false',
          explanation:
            'DNFB (Discharged Not Final Billed) days measure the time between patient discharge and final bill submission, not between submission and payment. The time from submission to payment is captured by AR days.',
          difficulty: 1,
          tags: ['revenue-cycle', 'DNFB', 'KPIs'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q03',
          type: 'fill-blank',
          prompt: 'The industry benchmark for clean claim rate is ___% or higher.',
          correctAnswer: '95',
          tolerance: 1,
          explanation:
            'A clean claim rate of 95% or higher is the industry benchmark. Claims that fail edits on first submission cost $25-$30 each to rework, making clean claim rate a critical efficiency metric.',
          difficulty: 1,
          tags: ['revenue-cycle', 'clean-claim-rate', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q04',
          type: 'matching',
          prompt: 'Match each revenue cycle segment with its primary function.',
          matchPairs: [
            { term: 'Front-End', definition: 'Registration, eligibility verification, prior authorization' },
            { term: 'Middle Revenue Cycle', definition: 'CDI, coding, charge capture, chargemaster management' },
            { term: 'Back-End', definition: 'Claims submission, denial management, AR follow-up' },
            { term: 'Revenue Integrity', definition: 'Charge accuracy audits and compliance monitoring' },
          ],
          correctAnswer: ['Registration, eligibility verification, prior authorization', 'CDI, coding, charge capture, chargemaster management', 'Claims submission, denial management, AR follow-up', 'Charge accuracy audits and compliance monitoring'],
          explanation:
            'The revenue cycle is segmented into front-end (patient access), middle (HIM/coding), and back-end (billing/collections), with revenue integrity spanning across all segments to ensure charge accuracy.',
          difficulty: 2,
          tags: ['revenue-cycle', 'segments', 'organization'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q05',
          type: 'scenario',
          scenarioContext:
            'Memorial Hospital has the following metrics: AR days = 52, DNFB = 8 days, net collection rate = 91%, clean claim rate = 87%, and denial rate = 12%. The CFO wants to prioritize improvement initiatives.',
          prompt: 'Which area should be the highest priority for immediate improvement, and why?',
          options: [
            'AR days, because 52 is the furthest above benchmark',
            'Clean claim rate, because improving first-pass acceptance will reduce rework and improve all downstream metrics',
            'Net collection rate, because it directly measures revenue captured',
            'DNFB, because faster billing always leads to faster payment',
          ],
          correctAnswer: 1,
          explanation:
            'Clean claim rate at 87% (vs. 95% benchmark) is a leading indicator that drives all other metrics. Improving clean claim rate reduces denials (currently 12%), accelerates AR days, and improves net collection rate. It is a root cause rather than a symptom, making it the highest-leverage improvement target.',
          difficulty: 3,
          tags: ['revenue-cycle', 'KPIs', 'strategy', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q06',
          type: 'drag-drop',
          prompt: 'Categorize each KPI as either a leading indicator or a lagging indicator of revenue cycle performance.',
          categories: [
            { name: 'Leading Indicators', items: ['Clean claim rate', 'DNFB days', 'Registration accuracy rate'] },
            { name: 'Lagging Indicators', items: ['AR days', 'Net collection rate', 'Denial rate'] },
          ],
          correctAnswer: ['Clean claim rate', 'DNFB days', 'Registration accuracy rate', 'AR days', 'Net collection rate', 'Denial rate'],
          explanation:
            'Leading indicators (clean claim rate, DNFB, registration accuracy) predict future outcomes and allow proactive intervention. Lagging indicators (AR days, net collection rate, denial rate) measure past performance and confirm whether upstream improvements are working.',
          difficulty: 2,
          tags: ['revenue-cycle', 'KPIs', 'leading-lagging'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q07',
          type: 'multiple-choice',
          prompt: 'A hospital has net patient revenue of $500 million and total revenue cycle operating costs of $15 million. What is the cost to collect?',
          options: ['2.0%', '3.0%', '3.5%', '5.0%'],
          correctAnswer: 1,
          explanation:
            'Cost to collect = ($15M / $500M) x 100 = 3.0%. This falls within the benchmark range of 2.5-3.5% for hospitals, indicating reasonable efficiency in revenue cycle operations.',
          difficulty: 2,
          tags: ['revenue-cycle', 'cost-to-collect', 'calculation'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q08',
          type: 'true-false',
          prompt: 'Under-coding is not a compliance concern because it only results in lost revenue, not fraud risk.',
          correctAnswer: 'false',
          explanation:
            'While under-coding primarily causes revenue leakage, it can also be a compliance issue. Inaccurate coding in either direction misrepresents the services provided. Under-coding can distort case mix index, affect quality reporting, and may mask patterns that auditors flag as inconsistent with clinical documentation.',
          difficulty: 2,
          tags: ['revenue-cycle', 'compliance', 'coding'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q09',
          type: 'scenario',
          scenarioContext:
            'Community Health System reports the following: total charges of $2 billion, contractual adjustments of $1.2 billion, and total payments received of $740 million for the fiscal year.',
          prompt: 'What is the net collection rate, and how does it compare to the benchmark?',
          options: [
            '37% — critically below benchmark',
            '74% — significantly below benchmark',
            '92.5% — below the 96% benchmark',
            '96.3% — at or above benchmark',
          ],
          correctAnswer: 2,
          explanation:
            'Net collection rate = $740M / ($2B - $1.2B) = $740M / $800M = 92.5%. This is below the 96% best-in-class benchmark, indicating approximately $28 million in potentially recoverable revenue ($800M x 3.5% gap).',
          difficulty: 3,
          tags: ['revenue-cycle', 'net-collection-rate', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q10',
          type: 'multiple-choice',
          prompt: 'Which technology is specifically designed to reduce DNFB days by improving coding throughput?',
          options: [
            'Clearinghouse',
            'Computer-Assisted Coding (CAC)',
            'RPA bots',
            'Patient portal',
          ],
          correctAnswer: 1,
          explanation:
            'Computer-Assisted Coding (CAC) engines use NLP to suggest codes from clinical documentation, significantly improving coder productivity and reducing the coding backlog that is a primary driver of elevated DNFB days.',
          difficulty: 2,
          tags: ['revenue-cycle', 'technology', 'DNFB', 'CAC'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q11',
          type: 'fill-blank',
          prompt: 'Best-in-class hospitals maintain AR days below ___ days.',
          correctAnswer: '40',
          tolerance: 2,
          explanation:
            'Best-in-class hospitals maintain AR days below 40. The national median is approximately 45-50 days. AR days above 55 are considered a red flag requiring immediate attention.',
          difficulty: 1,
          tags: ['revenue-cycle', 'AR-days', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q12',
          type: 'matching',
          prompt: 'Match each revenue cycle metric with its primary purpose.',
          matchPairs: [
            { term: 'AR Days', definition: 'Measures speed of payment collection after billing' },
            { term: 'Net Collection Rate', definition: 'Measures effectiveness in collecting expected reimbursement' },
            { term: 'Clean Claim Rate', definition: 'Measures first-pass claim acceptance without errors' },
            { term: 'Cost to Collect', definition: 'Measures operational efficiency of the revenue cycle' },
          ],
          correctAnswer: ['Measures speed of payment collection after billing', 'Measures effectiveness in collecting expected reimbursement', 'Measures first-pass claim acceptance without errors', 'Measures operational efficiency of the revenue cycle'],
          explanation:
            'Each metric serves a distinct purpose: AR days for speed, net collection rate for completeness, clean claim rate for accuracy, and cost to collect for efficiency.',
          difficulty: 2,
          tags: ['revenue-cycle', 'KPIs', 'definitions'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q13',
          type: 'scenario',
          scenarioContext:
            'A 300-bed hospital generates average daily net revenue of $2.5 million. The current unbilled AR (DNFB) balance is $20 million. The VP of Revenue Cycle has set a goal to reduce DNFB from current levels to the benchmark of 5 days.',
          prompt: 'What is the current DNFB in days, and how much working capital would be freed by reaching the benchmark?',
          options: [
            '6 days current; $2.5M freed',
            '8 days current; $7.5M freed',
            '8 days current; $12.5M freed',
            '10 days current; $12.5M freed',
          ],
          correctAnswer: 1,
          explanation:
            'Current DNFB = $20M / $2.5M per day = 8 days. At benchmark (5 days), DNFB balance would be $12.5M. Freed working capital = $20M - $12.5M = $7.5M. This demonstrates the significant cash flow impact of DNFB improvement.',
          difficulty: 3,
          tags: ['revenue-cycle', 'DNFB', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q14',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a revenue cycle technology or a revenue cycle process.',
          categories: [
            { name: 'Technology', items: ['CAC engine', 'Clearinghouse', 'RPA bots', 'Analytics platform'] },
            { name: 'Process', items: ['Prior authorization', 'Charge reconciliation', 'Denial root cause analysis', 'Payment posting'] },
          ],
          correctAnswer: ['CAC engine', 'Clearinghouse', 'RPA bots', 'Analytics platform', 'Prior authorization', 'Charge reconciliation', 'Denial root cause analysis', 'Payment posting'],
          explanation:
            'Technology tools enable and automate revenue cycle processes. CAC, clearinghouses, RPA, and analytics platforms are systems; prior auth, charge reconciliation, denial RCA, and payment posting are operational processes that may be supported by those technologies.',
          difficulty: 1,
          tags: ['revenue-cycle', 'technology', 'processes'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q15',
          type: 'multiple-choice',
          prompt: 'Which of the following best describes why cash collections as a percentage of net revenue should consistently be at or above 100%?',
          options: [
            'It ensures the hospital is profitable',
            'It indicates collections are keeping pace with revenue recognition, preventing AR growth',
            'It guarantees all denials have been resolved',
            'It means the chargemaster is priced correctly',
          ],
          correctAnswer: 1,
          explanation:
            'When cash collections as a percentage of net revenue is at or above 100%, it means the organization is collecting as fast as (or faster than) it is recognizing revenue, preventing AR balances from growing. It does not directly measure profitability, denial resolution, or chargemaster pricing.',
          difficulty: 2,
          tags: ['revenue-cycle', 'cash-collections', 'KPIs'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q16',
          type: 'true-false',
          prompt: 'A hospital with a cost to collect of 6% is performing within the industry benchmark for hospital revenue cycle efficiency.',
          correctAnswer: 'false',
          explanation:
            'The benchmark for hospital cost to collect is 2.5-3.5%. A cost to collect of 6% is nearly double the upper benchmark and indicates significant inefficiency. Physician groups may have higher cost to collect (5-7%) due to smaller scale, but hospitals should be well below 5%.',
          difficulty: 2,
          tags: ['revenue-cycle', 'cost-to-collect', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q17',
          type: 'scenario',
          scenarioContext:
            'Regional Medical Center is evaluating two revenue cycle improvement initiatives. Initiative A would improve clean claim rate from 88% to 95% at a cost of $500K. Initiative B would add two FTEs for AR follow-up at a cost of $200K, expected to reduce AR days from 50 to 45. The hospital submits 200,000 claims annually with average reimbursement of $5,000.',
          prompt: 'Which initiative likely provides the greater financial return?',
          options: [
            'Initiative B, because it costs less and still improves AR days by 5',
            'Initiative A, because improving clean claim rate by 7% on 200,000 claims prevents 14,000 rejected claims, saving $350K-$420K in rework alone plus faster payment',
            'Both initiatives have equal ROI',
            'Neither initiative is worthwhile given the costs',
          ],
          correctAnswer: 1,
          explanation:
            'Initiative A prevents 14,000 rejected claims (7% x 200,000) at $25-$30 rework cost each = $350K-$420K in direct savings. Additionally, clean claims are paid 15-30 days faster, improving cash flow. The clean claim improvement also reduces denials, which further improves net collection rate. Initiative A addresses a root cause with cascading benefits across multiple KPIs.',
          difficulty: 3,
          tags: ['revenue-cycle', 'ROI', 'strategy', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-rco-q18',
          type: 'multiple-choice',
          prompt: 'Revenue cycle performance directly influences which of the following organizational outcomes?',
          options: [
            'Bond credit ratings and borrowing costs',
            'Clinical quality scores',
            'Nurse satisfaction survey results',
            'CMS star ratings',
          ],
          correctAnswer: 0,
          explanation:
            'Revenue cycle performance directly impacts cash flow, operating margins, and days cash on hand — all of which are key factors in bond credit rating analyses. Rating agencies like Moody\'s and S&P closely monitor revenue cycle KPIs as indicators of financial management quality.',
          difficulty: 2,
          tags: ['revenue-cycle', 'strategy', 'bond-ratings'],
        },
      ],
    },
  ],
};
