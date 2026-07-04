import type { Topic } from '../../types';

export const arCashManagement: Topic = {
  id: 'd4-ar-cash-management',
  domainId: 'revenue-cycle',
  title: 'Accounts Receivable & Cash Management',
  description:
    'AR aging buckets, bad debt vs. charity care (IRS 501(r)), collection agency management, payment plan programs, cash acceleration strategies, and write-off policies.',
  lessons: [
    {
      id: 'd4-ar-cash-management-learn',
      topicId: 'd4-ar-cash-management',
      title: 'Accounts Receivable & Cash Management',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd4-ar-s01',
          title: 'AR Aging Analysis',
          content:
            'AR aging categorizes outstanding receivables by the number of days since the claim was billed. Standard aging buckets are 0-30, 31-60, 61-90, 91-120, 121-180, and 180+ days. The distribution across buckets reveals collection effectiveness: best-in-class organizations have 70%+ of AR in the 0-30 day bucket and less than 15% over 90 days. Aging analysis should be segmented by payer class, service type, and dollar value for actionable insights.',
          visual: {
            type: 'table',
            headers: ['Aging Bucket', 'Benchmark Distribution', 'Collection Probability', 'Priority'],
            rows: [
              ['0-30 days', '> 70%', '> 95%', 'Standard processing'],
              ['31-60 days', '10-15%', '85-90%', 'First follow-up'],
              ['61-90 days', '5-8%', '70-80%', 'Escalated follow-up'],
              ['91-120 days', '3-5%', '50-60%', 'Intensive management'],
              ['121-180 days', '2-3%', '30-40%', 'Final collection effort'],
              ['180+ days', '< 5%', '< 20%', 'Write-off evaluation'],
            ],
          },
          keyTakeaway:
            'Collection probability drops significantly after 90 days; aggressive follow-up within the first 60 days is critical for maximizing cash recovery.',
        },
        {
          kind: 'slide',
          id: 'd4-ar-s02',
          title: 'Bad Debt vs. Charity Care',
          content:
            'Bad debt represents amounts owed by patients who have the ability to pay but do not. Charity care represents amounts forgiven for patients who lack the financial ability to pay, as determined by the hospital\'s financial assistance policy. The distinction matters for financial reporting, tax-exempt status compliance, and DSH payment calculations. Under IRS 501(r), tax-exempt hospitals must determine charity care eligibility before reclassifying accounts as bad debt.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Bad Debt',
              items: [
                'Patient determined able to pay',
                'Collection efforts exhausted',
                'Deducted from patient revenue as an implicit price concession (ASU 2011-07 / ASC 606)',
                'Included on cost report for DSH (at cost)',
                'May be sent to collection agency',
                'Counted as uncompensated care on S-10',
              ],
            },
            right: {
              label: 'Charity Care',
              items: [
                'Patient determined unable to pay (FAP criteria)',
                'Forgiven based on financial assistance policy',
                'Reduces gross revenue (not an expense)',
                'Included on cost report for DSH (at cost)',
                'Cannot pursue extraordinary collections',
                'Counted as uncompensated care on S-10',
              ],
            },
          },
          keyTakeaway:
            'Proper classification of bad debt vs. charity care is essential for IRS 501(r) compliance, financial reporting accuracy, and Medicare DSH payment maximization.',
        },
        {
          kind: 'slide',
          id: 'd4-ar-s03',
          title: 'IRS Section 501(r) Requirements',
          content:
            'Section 501(r) imposes four requirements on tax-exempt hospitals: (1) establish a written financial assistance policy (FAP), (2) limit amounts charged to FAP-eligible individuals to not more than amounts generally billed (AGB), (3) make reasonable efforts to determine FAP eligibility before pursuing extraordinary collection actions (ECAs), and (4) conduct a community health needs assessment (CHNA) every three years. Non-compliance can result in revocation of tax-exempt status.',
          visual: {
            type: 'table',
            headers: ['501(r) Requirement', 'Key Details', 'Compliance Risk'],
            rows: [
              ['Financial Assistance Policy', 'Written policy with eligibility criteria, usually based on FPL', 'Must be widely publicized and accessible'],
              ['AGB Limitation', 'Cannot charge FAP-eligible more than AGB (Medicare or look-back method)', 'Must calculate AGB annually'],
              ['Reasonable Efforts', 'Notify patients of FAP, allow 240 days to apply before ECAs', 'Must document all efforts'],
              ['No ECAs before eligibility determination', 'No liens, lawsuits, credit reporting, wage garnishment before FAP screening', 'Violations jeopardize exemption'],
              ['CHNA', 'Conduct every 3 years, adopt implementation strategy', 'Must make CHNA publicly available'],
            ],
          },
          keyTakeaway:
            '501(r) non-compliance risks the hospital\'s tax-exempt status, worth millions in property tax, income tax, and bond financing advantages.',
        },
        {
          kind: 'slide',
          id: 'd4-ar-s04',
          title: 'Collection Agency Management',
          content:
            'Hospitals typically use external collection agencies for patient accounts that have exhausted internal collection efforts (usually 120-180 days). Agency selection should consider compliance history, recovery rates, patient experience approach, and CFPB compliance. Agencies typically charge 15-25% of amounts collected (contingency fee) or a flat fee per account. Performance-based contracts with multiple agencies competing on the same inventory drive better results.',
          visual: {
            type: 'table',
            headers: ['Agency Metric', 'Benchmark', 'Monitoring Frequency'],
            rows: [
              ['Recovery rate (% of placed dollars)', '8-15%', 'Monthly'],
              ['Liquidation rate (% of accounts resolved)', '15-25%', 'Monthly'],
              ['Patient complaint rate', '< 1 per 1,000 accounts', 'Monthly'],
              ['Compliance audit score', '100% pass rate', 'Annually'],
              ['Average time to first contact', '< 5 business days', 'Weekly'],
              ['Return rate (accounts returned unworked)', '< 10%', 'Monthly'],
            ],
          },
          keyTakeaway:
            'Collection agency management requires ongoing performance monitoring, compliance auditing, and competitive benchmarking to balance recovery with patient experience.',
        },
        {
          kind: 'slide',
          id: 'd4-ar-s05',
          title: 'Payment Plan Programs',
          content:
            'Payment plan programs allow patients to pay balances over time through structured monthly installments. Effective programs offer multiple plan lengths (3, 6, 12, 24 months), reasonable minimum payments, interest-free options below certain thresholds, and automated payment enrollment. Payment plans reduce bad debt, improve patient satisfaction, and provide predictable cash flow. Digital enrollment and auto-pay features increase plan adherence rates from 60% to 85%.',
          visual: {
            type: 'table',
            headers: ['Balance Range', 'Recommended Plan Length', 'Monthly Payment', 'Interest'],
            rows: [
              ['$100-$500', '3-6 months', '$35-$85', 'Interest-free'],
              ['$500-$2,000', '6-12 months', '$50-$170', 'Interest-free'],
              ['$2,000-$5,000', '12-18 months', '$115-$280', '0-6% APR'],
              ['$5,000-$10,000', '18-24 months', '$210-$420', '0-6% APR'],
              ['$10,000+', '24-36 months', 'Custom', 'Market rate or 0% with approval'],
            ],
          },
          keyTakeaway:
            'Flexible payment plans with auto-pay enrollment reduce bad debt by 20-30% and improve patient financial experience while providing predictable cash flow.',
        },
        {
          kind: 'slide',
          id: 'd4-ar-s06',
          title: 'Cash Acceleration Strategies',
          content:
            'Cash acceleration focuses on reducing the time between service delivery and cash receipt. Key strategies include reducing DNFB days, improving clean claim rate, accelerating payment posting, increasing POS collections, deploying electronic payment methods, and negotiating faster payer payment terms. Each day of cash acceleration equals one day of daily revenue in working capital improvement.',
          visual: {
            type: 'list',
            items: [
              'Reduce DNFB from 7 to 4 days = 3 days of accelerated cash',
              'Improve clean claim rate from 92% to 97% = fewer resubmission delays',
              'Deploy automated payment posting (same-day posting of 835s)',
              'Increase POS collections from 60% to 85% = immediate cash capture',
              'Negotiate 15-day payer payment terms for clean claims',
              'Implement patient text-to-pay and online payment portals',
              'Use lockbox services for check processing (same-day deposit)',
              'Consider AR securitization or factoring for immediate cash needs',
            ],
          },
          keyTakeaway:
            'For a hospital with $3M daily revenue, accelerating cash collections by 5 days frees $15M in working capital.',
        },
        {
          kind: 'slide',
          id: 'd4-ar-s07',
          title: 'Write-Off Policies and Procedures',
          content:
            'Write-off policies define when and how uncollectible accounts are removed from AR. Common write-off categories include contractual adjustments (per payer contract), charity care (per FAP), bad debt (exhausted collection efforts), small balance write-offs (below cost to collect), and administrative adjustments. Write-off authority levels, documentation requirements, and timing thresholds should be clearly defined in policy.',
          visual: {
            type: 'table',
            headers: ['Write-Off Type', 'Timing', 'Authority Level', 'Documentation'],
            rows: [
              ['Contractual adjustment', 'At payment posting', 'Automated per contract', 'Contract terms on file'],
              ['Charity care', 'After FAP determination', 'Patient Financial Services director', 'FAP application and determination'],
              ['Bad debt', 'After 120-180 days of collection effort', 'CFO or VP Revenue Cycle', 'Collection effort documentation'],
              ['Small balance', 'After 2 billing cycles below threshold ($10-$25)', 'Billing supervisor', 'Cost-to-collect analysis'],
              ['Administrative', 'Case-by-case', 'VP or above', 'Detailed justification memo'],
            ],
          },
          keyTakeaway:
            'Clear write-off policies with defined authority levels and documentation requirements prevent premature write-offs while ensuring timely removal of truly uncollectible accounts.',
        },
        {
          kind: 'slide',
          id: 'd4-ar-s08',
          title: 'AR Allowance and Reserve Estimation',
          content:
            'The allowance for doubtful accounts (AR reserve) estimates the portion of AR that will not be collected. Accurate estimation is critical for financial statement reliability and bond covenant compliance. Methods include aging-based analysis (applying historical collection rates to each aging bucket), hindsight analysis (comparing prior estimates to actual collections), and payer-specific analysis. External auditors closely scrutinize AR reserves.',
          visual: {
            type: 'formula',
            expression: 'AR Reserve = Σ (AR in Each Bucket × Historical Uncollectible Rate for That Bucket)',
            variables: {
              'AR in Each Bucket': 'Outstanding AR balance in each aging category (0-30, 31-60, etc.)',
              'Historical Uncollectible Rate': 'Percentage of AR in each bucket that historically was not collected',
            },
          },
          keyTakeaway:
            'AR reserve accuracy directly impacts financial statement reliability; under-reserving inflates reported revenue while over-reserving understates financial performance.',
        },
        {
          kind: 'slide',
          id: 'd4-ar-s09',
          title: 'Patient Financial Engagement Technology',
          content:
            'Modern patient financial engagement leverages technology to improve the collection experience and outcomes. Text-to-pay, online portals, mobile payment apps, and automated payment plans reduce friction in the payment process. Digital engagement platforms can send personalized payment communications, offer real-time chat support, and provide self-service payment plan enrollment. Organizations deploying these technologies report 20-40% improvement in patient collection rates.',
          visual: {
            type: 'table',
            headers: ['Technology', 'Patient Benefit', 'Hospital Benefit'],
            rows: [
              ['Text-to-pay', 'Pay from phone in seconds', '35% higher response rate than paper bills'],
              ['Online payment portal', 'Pay anytime, view statements', '24/7 collection capability'],
              ['Automated payment plans', 'Self-service enrollment', '85% adherence vs. 60% manual'],
              ['AI chatbots', 'Instant answers to billing questions', 'Reduced call center volume'],
              ['Personalized communications', 'Relevant, timely messages', 'Higher engagement and conversion'],
              ['Propensity-to-pay scoring', 'Appropriate payment options offered', 'Optimized collection strategy per patient'],
            ],
          },
          keyTakeaway:
            'Digital patient financial engagement technology can improve patient collection rates by 20-40% while reducing collection costs and improving patient satisfaction.',
        },
        {
          kind: 'slide',
          id: 'd4-ar-s10',
          title: 'Payer AR Management',
          content:
            'Payer AR management requires a different approach than patient AR. Payer accounts are worked through claim follow-up, denial appeals, and payment variance resolution. Effective payer AR management segments worklists by payer, dollar value, and aging to prioritize high-value, actionable accounts. Productivity standards for AR follow-up staff typically target 50-80 accounts worked per day per FTE, with emphasis on quality of follow-up over quantity.',
          visual: {
            type: 'list',
            items: [
              'Segment AR worklists by payer, aging, and dollar value',
              'Prioritize high-dollar accounts within each aging bucket',
              'Set productivity standards: 50-80 accounts per day per FTE',
              'Track resolution rate: percentage of worked accounts resolved',
              'Automate claim status checks (276/277) before manual follow-up',
              'Maintain payer representative contact lists and escalation paths',
              'Weekly team huddles on payer-specific trending issues',
              'Monthly payer scorecard shared with contracting team',
            ],
          },
          keyTakeaway:
            'Effective payer AR management prioritizes high-dollar, actionable accounts and uses automated tools to eliminate manual effort on claims that can be resolved electronically.',
        },
        {
          kind: 'slide',
          id: 'd4-ar-s11',
          title: 'Cash Flow Forecasting and Treasury Management',
          content:
            'Hospital treasury management connects revenue cycle cash collections to organizational cash flow needs. Daily cash forecasting uses historical collection patterns, payer payment cycles, and known large payments to predict short-term cash position. Longer-term forecasting incorporates payer mix trends, volume projections, and contract changes. Effective cash management ensures sufficient liquidity for operations, debt service, and capital investment without holding excess idle cash.',
          visual: {
            type: 'formula',
            expression: 'Days Cash on Hand = (Cash + Short-Term Investments) / ((Operating Expenses − Depreciation) / 365)',
            variables: {
              'Cash + Short-Term Investments': 'Liquid assets available for operations',
              'Operating Expenses': 'Total operating expenses for the period',
              'Depreciation': 'Excluded as it is a non-cash expense',
            },
          },
          keyTakeaway:
            'Days cash on hand is a critical metric for bond covenants and credit ratings; revenue cycle performance directly determines the organization\'s liquidity position.',
        },
      ],
    },
    {
      id: 'd4-ar-cash-management-practice',
      topicId: 'd4-ar-cash-management',
      title: 'AR & Cash Management Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd4-ar-q01',
          type: 'multiple-choice',
          prompt: 'What percentage of AR should be in the 0-30 day aging bucket for best-in-class performance?',
          options: ['50%', '60%', '70%+', '90%'],
          correctAnswer: 2,
          explanation:
            'Best-in-class organizations have 70%+ of their AR in the 0-30 day bucket. This indicates that claims are being submitted promptly and payers are paying within normal adjudication timeframes.',
          difficulty: 1,
          tags: ['AR-management', 'aging', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q02',
          type: 'true-false',
          prompt: 'Under IRS 501(r), tax-exempt hospitals may pursue extraordinary collection actions (liens, lawsuits) against patients without first determining financial assistance eligibility.',
          correctAnswer: 'false',
          explanation:
            'Section 501(r) requires tax-exempt hospitals to make reasonable efforts to determine FAP eligibility and allow at least 240 days for patients to apply before pursuing extraordinary collection actions. Pursuing ECAs without this process jeopardizes tax-exempt status.',
          difficulty: 2,
          tags: ['AR-management', '501r', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q03',
          type: 'scenario',
          scenarioContext:
            'A hospital has $150 million in total AR with the following distribution: 0-30 days = $90M, 31-60 days = $25M, 61-90 days = $15M, 91-120 days = $10M, 121+ days = $10M. Historical uncollectible rates by bucket: 0-30 = 2%, 31-60 = 5%, 61-90 = 10%, 91-120 = 30%, 121+ = 50%.',
          prompt: 'What is the estimated AR reserve (allowance for doubtful accounts)?',
          options: [
            '$8.05 million',
            '$12.55 million',
            '$15.30 million',
            '$22.50 million',
          ],
          correctAnswer: 1,
          explanation:
            'Reserve calculation: ($90M x 2%) + ($25M x 5%) + ($15M x 10%) + ($10M x 30%) + ($10M x 50%) = $1.8M + $1.25M + $1.5M + $3.0M + $5.0M = $12.55M. The key concept is that aging-based reserves apply increasing uncollectible percentages to older buckets, so the bulk of the allowance is driven by the smaller but higher-risk aged balances.',
          difficulty: 3,
          tags: ['AR-management', 'reserve', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q04',
          type: 'matching',
          prompt: 'Match each write-off type with its financial reporting treatment.',
          matchPairs: [
            { term: 'Contractual adjustment', definition: 'Reduces gross revenue to arrive at net revenue' },
            { term: 'Charity care', definition: 'Reduces gross revenue; disclosed in financial statement notes' },
            { term: 'Bad debt', definition: 'Deducted from patient revenue as an implicit price concession (ASU 2011-07 / ASC 606)' },
            { term: 'Small balance write-off', definition: 'Administrative expense when below cost-to-collect threshold' },
          ],
          correctAnswer: ['Reduces gross revenue to arrive at net revenue', 'Reduces gross revenue; disclosed in financial statement notes', 'Deducted from patient revenue as an implicit price concession (ASU 2011-07 / ASC 606)', 'Administrative expense when below cost-to-collect threshold'],
          explanation:
            'The financial reporting treatment differs by write-off type: contractual adjustments and charity care reduce gross revenue, and under ASU 2011-07 (later reinforced by ASC 606) bad debt from patient care is treated as an implicit price concession that reduces net patient service revenue rather than as an operating expense. Proper classification affects key financial metrics and ratios.',
          difficulty: 2,
          tags: ['AR-management', 'write-offs', 'financial-reporting'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q05',
          type: 'fill-blank',
          prompt: 'Collection agencies typically charge ___-___% of amounts collected on a contingency fee basis.',
          correctAnswer: '15-25',
          explanation:
            'Collection agency contingency fees typically range from 15-25% of amounts collected, depending on the age of accounts and difficulty of collection. Some hospitals use flat per-account fees instead, especially for early-stage collections.',
          difficulty: 1,
          tags: ['AR-management', 'collections', 'agency-fees'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q06',
          type: 'multiple-choice',
          prompt: 'What is the primary purpose of the amounts generally billed (AGB) limitation under 501(r)?',
          options: [
            'To set minimum charges for all patients',
            'To ensure FAP-eligible patients are not charged more than insured patients for the same services',
            'To establish Medicare payment rates as the maximum charge',
            'To require all hospitals to publish their chargemaster',
          ],
          correctAnswer: 1,
          explanation:
            'The AGB limitation ensures that patients who qualify for financial assistance are not charged more than the amounts generally billed to insured patients. Hospitals can calculate AGB using either the prospective Medicare method or the look-back method (average of all insurance payments).',
          difficulty: 2,
          tags: ['AR-management', '501r', 'AGB', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q07',
          type: 'drag-drop',
          prompt: 'Categorize each action as either a cash acceleration strategy or a collection optimization strategy.',
          categories: [
            { name: 'Cash Acceleration', items: ['Reduce DNFB days', 'Same-day payment posting', 'POS collections', 'Lockbox services for check deposit'] },
            { name: 'Collection Optimization', items: ['Payment plan programs', 'Collection agency placement', 'Propensity-to-pay scoring', 'Text-to-pay outreach'] },
          ],
          correctAnswer: ['Reduce DNFB days', 'Same-day payment posting', 'POS collections', 'Lockbox services for check deposit', 'Payment plan programs', 'Collection agency placement', 'Propensity-to-pay scoring', 'Text-to-pay outreach'],
          explanation:
            'Cash acceleration strategies speed the billing-to-cash timeline (DNFB reduction, faster posting, upfront collection). Collection optimization strategies improve the recovery rate on outstanding balances (payment plans, agencies, digital engagement).',
          difficulty: 2,
          tags: ['AR-management', 'cash-acceleration', 'collections'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q08',
          type: 'scenario',
          scenarioContext:
            'A hospital has average daily net revenue of $3 million. Current AR days are 48. The revenue cycle team implements initiatives that reduce AR days to 42. The hospital has a line of credit at 5% annual interest rate that it uses to cover working capital shortfalls.',
          prompt: 'How much working capital is freed, and what is the annual interest savings?',
          options: [
            '$6M freed; $300K annual interest savings',
            '$12M freed; $600K annual interest savings',
            '$18M freed; $900K annual interest savings',
            '$24M freed; $1.2M annual interest savings',
          ],
          correctAnswer: 2,
          explanation:
            'Working capital freed = Daily revenue x Days reduced = $3M x 6 days = $18M. Annual interest savings = $18M x 5% = $900,000. This demonstrates the significant financial impact of AR days improvement beyond just the collection metric — it directly reduces borrowing costs and improves cash position.',
          difficulty: 3,
          tags: ['AR-management', 'working-capital', 'interest-savings', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q09',
          type: 'true-false',
          prompt: 'Digital payment plan enrollment with auto-pay achieves 85% adherence rates compared to 60% for manual enrollment.',
          correctAnswer: 'true',
          explanation:
            'Automated/digital payment plan enrollment with auto-pay features achieves approximately 85% plan adherence compared to 60% for manually enrolled plans. Auto-pay eliminates the friction of patients having to remember and actively make monthly payments.',
          difficulty: 1,
          tags: ['AR-management', 'payment-plans', 'digital'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q10',
          type: 'multiple-choice',
          prompt: 'What is the collection probability for accounts that have aged beyond 120 days?',
          options: ['70-80%', '50-60%', '30-40%', '< 20%'],
          correctAnswer: 2,
          explanation:
            'Collection probability drops to 30-40% for accounts in the 121-180 day aging bucket. Beyond 180 days, it falls below 20%. This steep decline underscores the importance of aggressive follow-up within the first 90 days when collection probability remains above 70%.',
          difficulty: 2,
          tags: ['AR-management', 'aging', 'collection-probability'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q11',
          type: 'fill-blank',
          prompt: 'Under 501(r), hospitals must allow at least ___ days for patients to apply for financial assistance before pursuing extraordinary collection actions.',
          correctAnswer: '240',
          tolerance: 0,
          explanation:
            'Section 501(r) requires hospitals to provide patients at least 240 days from the first post-discharge billing statement to apply for financial assistance before pursuing extraordinary collection actions such as liens, lawsuits, or credit reporting.',
          difficulty: 2,
          tags: ['AR-management', '501r', 'timeline', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q12',
          type: 'scenario',
          scenarioContext:
            'A hospital is evaluating two collection agency bids. Agency A charges 18% contingency fee and has a historical recovery rate of 12% on placed dollars. Agency B charges 22% contingency fee and has a historical recovery rate of 16%. The hospital plans to place $20 million in patient bad debt accounts annually.',
          prompt: 'Which agency provides better net recovery to the hospital?',
          options: [
            'Agency A: $1,968,000 net recovery',
            'Agency B: $2,496,000 net recovery',
            'Both provide the same net recovery',
            'Cannot determine without more data',
          ],
          correctAnswer: 1,
          explanation:
            'Agency A: Recovery = $20M x 12% = $2.4M. Fee = $2.4M x 18% = $432K. Net = $1.968M. Agency B: Recovery = $20M x 16% = $3.2M. Fee = $3.2M x 22% = $704K. Net = $2.496M. Agency B provides $528K more in net recovery despite the higher fee rate, because its higher recovery rate more than compensates for the higher fee percentage.',
          difficulty: 3,
          tags: ['AR-management', 'collections', 'agency-analysis', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q13',
          type: 'matching',
          prompt: 'Match each 501(r) extraordinary collection action with its description.',
          matchPairs: [
            { term: 'Lien on property', definition: 'Legal claim against patient\'s real estate for unpaid medical debt' },
            { term: 'Wage garnishment', definition: 'Court-ordered deduction from patient\'s paycheck' },
            { term: 'Credit reporting', definition: 'Reporting unpaid medical debt to credit bureaus' },
            { term: 'Civil lawsuit', definition: 'Filing legal action to recover unpaid balance' },
          ],
          correctAnswer: ['Legal claim against patient\'s real estate for unpaid medical debt', 'Court-ordered deduction from patient\'s paycheck', 'Reporting unpaid medical debt to credit bureaus', 'Filing legal action to recover unpaid balance'],
          explanation:
            'All of these are classified as extraordinary collection actions (ECAs) under 501(r). Tax-exempt hospitals must complete the financial assistance eligibility process and wait 240 days before pursuing any ECAs.',
          difficulty: 2,
          tags: ['AR-management', '501r', 'ECAs'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q14',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a patient AR management technique or a payer AR management technique.',
          categories: [
            { name: 'Patient AR', items: ['Payment plan enrollment', 'Text-to-pay outreach', 'Financial assistance screening', 'Collection agency referral'] },
            { name: 'Payer AR', items: ['276/277 claim status inquiry', 'Denial appeal submission', 'Contract variance analysis', 'Underpayment recovery'] },
          ],
          correctAnswer: ['Payment plan enrollment', 'Text-to-pay outreach', 'Financial assistance screening', 'Collection agency referral', '276/277 claim status inquiry', 'Denial appeal submission', 'Contract variance analysis', 'Underpayment recovery'],
          explanation:
            'Patient AR and payer AR require fundamentally different approaches. Patient AR focuses on engagement, payment facilitation, and financial assistance. Payer AR focuses on follow-up, appeals, and contract compliance.',
          difficulty: 1,
          tags: ['AR-management', 'patient-vs-payer'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q15',
          type: 'multiple-choice',
          prompt: 'Which formula calculates days cash on hand?',
          options: [
            '(Cash + Investments) / Daily Operating Revenue',
            '(Cash + Short-Term Investments) / ((Operating Expenses - Depreciation) / 365)',
            'Total AR / Average Daily Net Revenue',
            'Net Income / Total Revenue x 365',
          ],
          correctAnswer: 1,
          explanation:
            'Days cash on hand = (Cash + Short-Term Investments) / ((Operating Expenses - Depreciation) / 365). Depreciation is excluded because it is a non-cash expense. This metric measures how many days the organization could continue operations using only liquid assets.',
          difficulty: 2,
          tags: ['AR-management', 'days-cash-on-hand', 'formula'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q16',
          type: 'true-false',
          prompt: 'Propensity-to-pay scoring uses patient demographic and financial data to predict the likelihood of payment, enabling tailored collection strategies.',
          correctAnswer: 'true',
          explanation:
            'Propensity-to-pay scoring uses credit bureau data, demographic information, and historical payment patterns to predict each patient\'s likelihood of paying. This enables hospitals to tailor their approach — offering payment plans to willing payers, financial assistance to those who qualify, and more intensive collection efforts for those with ability but unwillingness to pay.',
          difficulty: 2,
          tags: ['AR-management', 'propensity-to-pay', 'technology'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q17',
          type: 'scenario',
          scenarioContext:
            'A hospital CFO discovers that the revenue cycle team has been writing off patient balances under $50 without documenting collection efforts, classifying them as "small balance adjustments." The total annual volume of these write-offs is $2.8 million across 85,000 accounts. The cost to generate and mail a patient statement is $3.50.',
          prompt: 'Is the small balance write-off policy appropriate?',
          options: [
            'Yes — the cost to collect exceeds the balance on each account',
            'No — $2.8M is too much to write off regardless of individual account size',
            'The policy needs refinement: set the threshold based on cost-to-collect analysis ($10-$15 may be more appropriate than $50), require at least one billing attempt before write-off, and track the total annually',
            'Small balance write-offs should never be allowed at tax-exempt hospitals',
          ],
          correctAnswer: 2,
          explanation:
            'The policy needs refinement. While small balance write-offs are appropriate when below cost-to-collect thresholds, the $50 threshold may be too high. At $3.50 per statement with digital payment options that cost pennies, many of these accounts could be collected via text-to-pay or email at minimal cost. A lower threshold ($10-$15) with at least one digital collection attempt would be more appropriate and could recover a significant portion of the $2.8M.',
          difficulty: 3,
          tags: ['AR-management', 'small-balance', 'write-off-policy', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-ar-q18',
          type: 'multiple-choice',
          prompt: 'What is the recommended productivity standard for payer AR follow-up staff?',
          options: [
            '20-30 accounts per day',
            '50-80 accounts per day',
            '100-150 accounts per day',
            '200+ accounts per day',
          ],
          correctAnswer: 1,
          explanation:
            'The recommended productivity standard for payer AR follow-up staff is 50-80 accounts per day per FTE. This balances volume with quality of follow-up. Higher numbers typically indicate superficial follow-up that does not resolve accounts, while lower numbers may indicate inefficiency.',
          difficulty: 2,
          tags: ['AR-management', 'productivity', 'payer-follow-up'],
        },
      ],
    },
  ],
};
