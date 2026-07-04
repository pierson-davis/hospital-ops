import type { Topic } from '../../types';

export const denialManagement: Topic = {
  id: 'd4-denial-management',
  domainId: 'revenue-cycle',
  title: 'Denial Management & Appeals',
  description:
    'Denial taxonomy (clinical, technical, authorization), root cause analysis, Medicare appeal levels, prevention strategies, and denial rate benchmarks.',
  lessons: [
    {
      id: 'd4-denial-management-learn',
      topicId: 'd4-denial-management',
      title: 'Denial Management & Appeals',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd4-dm-s01',
          title: 'The Cost of Denials',
          content:
            'Claim denials cost hospitals an estimated $262 billion annually in rework, lost revenue, and administrative burden. The average cost to rework a single denied claim ranges from $25 to $118 depending on complexity. Industry benchmarks target a denial rate below 5% of total claims, but the national average has risen to 10-15% in recent years. Up to 65% of denied claims are never reworked or appealed, representing permanent revenue loss.',
          visual: {
            type: 'table',
            headers: ['Denial Metric', 'Benchmark', 'Industry Average', 'Red Flag'],
            rows: [
              ['Initial denial rate', '< 5%', '10-15%', '> 15%'],
              ['Denial overturn rate', '> 65%', '50-60%', '< 40%'],
              ['Appeal submission rate', '> 90%', '35-50%', '< 35%'],
              ['Denial write-off rate', '< 3%', '5-8%', '> 10%'],
              ['Time to appeal', '< 15 days', '20-30 days', '> 45 days'],
              ['Cost per denial rework', '$25-$50', '$50-$118', '> $118'],
            ],
          },
          keyTakeaway:
            'With 65% of denials never appealed and overturn rates above 50%, the biggest denial management opportunity is simply working more denied claims through the appeals process.',
        },
        {
          kind: 'slide',
          id: 'd4-dm-s02',
          title: 'Denial Taxonomy',
          content:
            'Denials are classified into categories that determine the appropriate response and prevention strategy. Clinical denials challenge medical necessity or level of care. Technical denials stem from data errors, missing information, or filing issues. Authorization denials occur when prior approval was not obtained or expired. Understanding the denial taxonomy enables targeted root cause analysis and prevention.',
          visual: {
            type: 'table',
            headers: ['Category', 'Common Causes', '% of Total Denials'],
            rows: [
              ['Clinical / Medical Necessity', 'Level of care, experimental treatment, lack of documentation', '25-30%'],
              ['Technical / Administrative', 'Wrong ID, duplicate claim, missing data, invalid codes', '30-35%'],
              ['Authorization / Eligibility', 'No prior auth, expired auth, wrong payer, inactive coverage', '20-25%'],
              ['Contractual', 'Non-covered service, out of network, bundling', '10-15%'],
              ['Timely Filing', 'Claim submitted after payer deadline', '3-5%'],
            ],
          },
          keyTakeaway:
            'Technical and authorization denials (50-60% of total) are the most preventable through front-end process improvements, while clinical denials require CDI and utilization management collaboration.',
        },
        {
          kind: 'slide',
          id: 'd4-dm-s03',
          title: 'Root Cause Analysis for Denials',
          content:
            'Effective denial management begins with systematic root cause analysis (RCA) that identifies why denials occur, not just resolving individual claims. RCA should segment denials by payer, reason code, department of origin, service type, and dollar value. Pareto analysis typically reveals that 20% of denial reasons account for 80% of denial volume or dollars. Prevention strategies should target the highest-impact root causes first.',
          visual: {
            type: 'list',
            items: [
              'Track denials by CARC/RARC code to identify patterns',
              'Map denial root cause to originating department (registration, coding, billing)',
              'Segment by payer to identify payer-specific issues',
              'Calculate cost per denial category (volume x rework cost + lost revenue)',
              'Conduct monthly denial review meetings with cross-functional team',
              'Implement corrective action plans with measurable targets',
              'Monitor prevention effectiveness through trend analysis',
            ],
          },
          keyTakeaway:
            'Denial root cause analysis using Pareto methodology identifies the 20% of causes that drive 80% of denial volume, enabling focused prevention efforts.',
        },
        {
          kind: 'slide',
          id: 'd4-dm-s04',
          title: 'Medicare Appeal Level 1: Redetermination',
          content:
            'The first level of Medicare appeal is a Redetermination by the Medicare Administrative Contractor (MAC). The provider has 120 days from receipt of the Medicare Remittance Notice to file. The MAC conducts a completely new review of the claim by a different reviewer. Approximately 60-75% of claims are overturned at this level. The appeal should include a detailed letter, supporting medical records, and any additional documentation that addresses the denial reason.',
          visual: {
            type: 'table',
            headers: ['Element', 'Detail'],
            rows: [
              ['Filed with', 'Medicare Administrative Contractor (MAC)'],
              ['Deadline', '120 days from remittance notice receipt'],
              ['Minimum amount', 'No minimum'],
              ['Decision timeframe', '60 days'],
              ['Overturn rate', '60-75%'],
              ['Key strategy', 'Submit complete medical records and detailed appeal letter addressing specific denial reason'],
            ],
          },
          keyTakeaway:
            'Level 1 Redetermination has the highest overturn rate and should be pursued for virtually all Medicare denials given the 60-75% success rate.',
        },
        {
          kind: 'slide',
          id: 'd4-dm-s05',
          title: 'Medicare Appeal Level 2: QIC Reconsideration',
          content:
            'If the Redetermination is unfavorable, the provider can request a Reconsideration from a Qualified Independent Contractor (QIC) within 180 days. The QIC is independent from the MAC and conducts a de novo review. Additional evidence may be submitted. The overturn rate at QIC is approximately 40-50%, lower than Level 1 but still significant enough to justify pursuing.',
          visual: {
            type: 'table',
            headers: ['Element', 'Detail'],
            rows: [
              ['Filed with', 'Qualified Independent Contractor (QIC)'],
              ['Deadline', '180 days from Level 1 decision'],
              ['Minimum amount', 'No minimum'],
              ['Decision timeframe', '60 days'],
              ['Overturn rate', '40-50%'],
              ['Key strategy', 'Submit additional evidence and expert clinical opinion not available at Level 1'],
            ],
          },
          keyTakeaway:
            'QIC Reconsideration provides an independent review; submitting additional clinical evidence or expert opinions not available at Level 1 improves overturn chances.',
        },
        {
          kind: 'slide',
          id: 'd4-dm-s06',
          title: 'Medicare Appeal Levels 3-5',
          content:
            'Level 3 is a hearing before an Administrative Law Judge (ALJ) at the Office of Medicare Hearings and Appeals (OMHA), requiring a minimum amount in controversy ($180+ in 2024). Level 4 is review by the Medicare Appeals Council (MAC Review). Level 5 is federal district court review requiring $1,760+ in controversy. Each successive level has longer timelines and higher costs, so cost-benefit analysis is essential before escalating.',
          visual: {
            type: 'table',
            headers: ['Level', 'Decision Maker', 'Amount in Controversy', 'Timeline', 'Overturn Rate'],
            rows: [
              ['3 - ALJ Hearing', 'Administrative Law Judge (OMHA)', '$180+', '90 days (often delayed)', '60-70%'],
              ['4 - Council Review', 'Medicare Appeals Council', 'No minimum', '90 days', '20-30%'],
              ['5 - Federal Court', 'Federal District Court', '$1,760+', 'Varies (months-years)', 'Varies'],
            ],
          },
          keyTakeaway:
            'ALJ hearings (Level 3) have high overturn rates of 60-70%, but significant backlogs mean waits of 1-3 years; cost-benefit analysis should guide escalation decisions.',
        },
        {
          kind: 'slide',
          id: 'd4-dm-s07',
          title: 'Commercial Payer Appeals',
          content:
            'Commercial payer appeal processes vary by contract and state regulation but typically include internal appeals (1-2 levels), external review by an independent review organization (IRO), and state insurance department complaints. Managed care contracts should specify appeal rights, timelines, and processes. State prompt payment laws often require payers to process claims within 30-45 days and provide specific denial reasons.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Internal Appeals',
              items: [
                '1-2 levels within the payer organization',
                'Typically 30-60 day deadline to file',
                'Payer reviews its own decision',
                'May require peer-to-peer review',
                'Contract terms govern process',
              ],
            },
            right: {
              label: 'External Review',
              items: [
                'Independent Review Organization (IRO)',
                'Required by most state laws for clinical denials',
                'IRO decision is typically binding on the payer',
                'Patient or provider can request',
                'State insurance department oversight',
              ],
            },
          },
          keyTakeaway:
            'Commercial appeal strategies should leverage contract provisions, state prompt payment laws, and external review options to maximize overturn rates.',
        },
        {
          kind: 'slide',
          id: 'd4-dm-s08',
          title: 'Clinical Denial Prevention',
          content:
            'Clinical denials for medical necessity are the most expensive to manage because they require clinical review, peer-to-peer discussions, and medical record documentation. Prevention strategies include concurrent utilization management review, CDI alignment with payer medical necessity criteria (InterQual or Milliman Care Guidelines), physician advisor programs, and real-time admission status monitoring. The shift from inpatient to observation status is a major driver of clinical denials.',
          visual: {
            type: 'list',
            items: [
              'Concurrent UM review using InterQual or Milliman criteria',
              'Physician advisor review for complex admission decisions',
              'Real-time patient status management (inpatient vs. observation)',
              'Peer-to-peer review before accepting clinical denials',
              'CDI-UM alignment for documentation that supports medical necessity',
              'Condition Code 44 for status changes during the stay',
              'Two-midnight rule compliance for Medicare inpatient admissions',
            ],
          },
          keyTakeaway:
            'Preventing clinical denials requires real-time collaboration between utilization management, CDI, physician advisors, and clinical teams during the patient stay.',
        },
        {
          kind: 'slide',
          id: 'd4-dm-s09',
          title: 'Technical Denial Prevention',
          content:
            'Technical denials from data errors, missing information, and filing issues are the most preventable denial category. Prevention strategies include real-time eligibility verification, registration accuracy audits, claim scrubbing with payer-specific edits, automated timely filing alerts, and duplicate claim detection. A 1% improvement in clean claim rate can prevent thousands of technical denials annually.',
          visual: {
            type: 'table',
            headers: ['Technical Denial Type', 'Root Cause', 'Prevention Tool'],
            rows: [
              ['Invalid patient ID', 'Registration error', 'Real-time eligibility verification'],
              ['Duplicate claim', 'Billing system error', 'Duplicate detection algorithm'],
              ['Missing authorization', 'Front-end process gap', 'Automated auth status checking'],
              ['Invalid code', 'Coding or CDM error', 'Claim scrubber with code validation'],
              ['Timely filing', 'Billing backlog', 'Automated deadline alerts'],
              ['Missing/invalid NPI', 'Provider data error', 'Provider enrollment management'],
            ],
          },
          keyTakeaway:
            'Technical denials are 100% preventable with proper front-end processes and claim scrubbing technology; they should be the first target of any denial reduction initiative.',
        },
        {
          kind: 'slide',
          id: 'd4-dm-s10',
          title: 'Denial Management Workflow',
          content:
            'An effective denial management workflow includes identification (automated 835 denial extraction), categorization (reason code mapping to taxonomy), prioritization (by dollar value, overturn likelihood, and filing deadline), work assignment (specialized teams by denial type), appeal submission (with supporting documentation), and tracking (outcome monitoring and prevention feedback). Automation can handle 30-40% of denials through auto-submission of corrected claims.',
          visual: {
            type: 'list',
            items: [
              'Step 1: Automated extraction and categorization of denials from 835',
              'Step 2: Priority scoring (dollar value x overturn probability / time to appeal deadline)',
              'Step 3: Routing to specialized denial teams (clinical vs. technical vs. auth)',
              'Step 4: Investigation and root cause determination',
              'Step 5: Appeal preparation with supporting documentation',
              'Step 6: Appeal submission with deadline tracking',
              'Step 7: Outcome recording and prevention feedback loop',
            ],
            ordered: true,
          },
          keyTakeaway:
            'A systematic denial management workflow with priority scoring ensures the highest-value, most winnable denials are worked first within appeal deadlines.',
        },
        {
          kind: 'slide',
          id: 'd4-dm-s11',
          title: 'Denial Prevention Program',
          content:
            'A comprehensive denial prevention program includes a cross-functional denial committee, weekly denial trending reports, root cause analysis by top denial codes, corrective action plans with accountability, and prevention metrics tracking. The most effective programs are proactive rather than reactive, using predictive analytics to identify claims at high risk of denial before submission. Prevention ROI far exceeds appeal ROI.',
          visual: {
            type: 'formula',
            expression: 'Prevention ROI = (Denials Prevented × Avg Denial Value) / Prevention Program Cost',
            variables: {
              'Denials Prevented': 'Reduction in denial volume compared to baseline',
              'Avg Denial Value': 'Average billed amount of prevented denials',
              'Prevention Program Cost': 'Staff, technology, and process change investment',
            },
          },
          keyTakeaway:
            'Denial prevention typically returns $10-$15 for every $1 invested, far exceeding the $3-$5 return from denial management (working denials after they occur).',
        },
        {
          kind: 'slide',
          id: 'd4-dm-s12',
          title: 'AI and Predictive Analytics in Denial Management',
          content:
            'Advanced organizations are deploying AI and machine learning to predict which claims are likely to be denied before submission, enabling proactive intervention. Predictive models analyze historical denial patterns, payer behavior, claim characteristics, and clinical documentation to assign a denial probability score. Claims flagged as high-risk can be reviewed and corrected before submission, shifting denial management from reactive to predictive.',
          visual: {
            type: 'list',
            items: [
              'ML models trained on historical denial data and claim attributes',
              'Real-time denial risk scoring during claim scrubbing',
              'Automated routing of high-risk claims for pre-submission review',
              'Payer behavior pattern recognition for denial trend prediction',
              'Natural language processing for clinical denial documentation analysis',
              'Predictive analytics dashboard for denial rate forecasting',
            ],
          },
          keyTakeaway:
            'AI-powered predictive denial management shifts the paradigm from reactive appeals to proactive prevention by flagging high-risk claims before submission.',
        },
      ],
    },
    {
      id: 'd4-denial-management-practice',
      topicId: 'd4-denial-management',
      title: 'Denial Management & Appeals Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd4-dm-q01',
          type: 'multiple-choice',
          prompt: 'What percentage of denied claims are never reworked or appealed, resulting in permanent revenue loss?',
          options: ['25%', '45%', '65%', '85%'],
          correctAnswer: 2,
          explanation:
            'Studies indicate that up to 65% of denied claims are never reworked or appealed, representing permanent revenue loss. Given that overturn rates exceed 50% at most appeal levels, this represents a massive revenue recovery opportunity.',
          difficulty: 1,
          tags: ['denials', 'statistics', 'revenue-loss'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q02',
          type: 'matching',
          prompt: 'Match each denial category with its most common root cause.',
          matchPairs: [
            { term: 'Clinical denial', definition: 'Medical necessity or level of care not supported by documentation' },
            { term: 'Technical denial', definition: 'Data errors, missing information, or invalid codes' },
            { term: 'Authorization denial', definition: 'Prior approval not obtained or expired before service' },
            { term: 'Timely filing denial', definition: 'Claim submitted after payer deadline' },
          ],
          correctAnswer: ['Medical necessity or level of care not supported by documentation', 'Data errors, missing information, or invalid codes', 'Prior approval not obtained or expired before service', 'Claim submitted after payer deadline'],
          explanation:
            'Each denial category has distinct root causes requiring different prevention strategies. Clinical denials need UM/CDI, technical denials need data quality, auth denials need front-end process, and timely filing needs billing workflow management.',
          difficulty: 1,
          tags: ['denials', 'taxonomy', 'root-cause'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q03',
          type: 'scenario',
          scenarioContext:
            'A hospital has 200,000 annual claims with a 12% initial denial rate. The average denied claim value is $8,500. Currently, only 40% of denials are appealed, with a 55% overturn rate. The denial management team has capacity to work an additional 5,000 denials per year with existing staff.',
          prompt: 'What is the annual revenue opportunity from increasing the appeal submission rate?',
          options: [
            '$23.4 million if all additional denials are overturned',
            '$12.9 million from 5,000 additional appeals at 55% overturn',
            '$23.4 million from 5,000 additional appeals at 55% overturn',
            '$79.6 million from overturning all denied claims',
          ],
          correctAnswer: 2,
          explanation:
            'Total denials = 200,000 x 12% = 24,000. Currently worked = 40% x 24,000 = 9,600, leaving 14,400 unworked. The team has capacity for 5,000 additional appeals, so the realistic incremental opportunity is capacity-constrained: 5,000 x 55% overturn x $8,500 = $23.4 million. For context, appealing all 14,400 unworked denials at the same overturn rate would represent $67.3 million (14,400 x 55% x $8,500), but that exceeds available staffing capacity. The keyed answer reflects the achievable $23.4 million from the 5,000 additional appeals.',
          difficulty: 3,
          tags: ['denials', 'revenue-opportunity', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q04',
          type: 'true-false',
          prompt: 'The first level of Medicare appeal (Redetermination) must be filed within 60 days of the remittance notice.',
          correctAnswer: 'false',
          explanation:
            'Medicare Level 1 Redetermination must be filed within 120 days of receipt of the Medicare Remittance Notice, not 60 days. This relatively generous timeline allows for thorough appeal preparation with supporting documentation.',
          difficulty: 2,
          tags: ['denials', 'Medicare-appeals', 'Level-1', 'deadlines'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q05',
          type: 'drag-drop',
          prompt: 'Arrange the five levels of Medicare appeals in the correct order.',
          categories: [
            { name: 'Appeal Levels (1-5)', items: ['Redetermination by MAC', 'QIC Reconsideration', 'ALJ Hearing (OMHA)', 'Medicare Appeals Council Review', 'Federal District Court'] },
          ],
          correctAnswer: ['Redetermination by MAC', 'QIC Reconsideration', 'ALJ Hearing (OMHA)', 'Medicare Appeals Council Review', 'Federal District Court'],
          explanation:
            'The five Medicare appeal levels progress from: (1) MAC Redetermination, (2) QIC Reconsideration, (3) ALJ Hearing at OMHA, (4) Medicare Appeals Council Review, to (5) Federal District Court. Each level requires an unfavorable decision at the prior level.',
          difficulty: 2,
          tags: ['denials', 'Medicare-appeals', 'levels'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q06',
          type: 'multiple-choice',
          prompt: 'Which Medicare appeal level has the highest overturn rate?',
          options: [
            'Level 1 - Redetermination (60-75%)',
            'Level 2 - QIC Reconsideration (40-50%)',
            'Level 3 - ALJ Hearing (60-70%)',
            'Level 4 - Medicare Appeals Council (20-30%)',
          ],
          correctAnswer: 0,
          explanation:
            'Level 1 Redetermination has the highest overturn rate at 60-75%. This is because many initial denials result from incomplete information, and the appeal provides an opportunity to submit additional documentation. Level 3 ALJ also has a high rate (60-70%) but involves significantly more time and cost.',
          difficulty: 2,
          tags: ['denials', 'Medicare-appeals', 'overturn-rates'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q07',
          type: 'fill-blank',
          prompt: 'The industry benchmark for initial denial rate is below ___% of total claims.',
          correctAnswer: '5',
          tolerance: 0,
          explanation:
            'The benchmark for initial denial rate is below 5% of total claims. The national average has risen to 10-15%, meaning most hospitals are well above benchmark and have significant denial reduction opportunities.',
          difficulty: 1,
          tags: ['denials', 'benchmarks', 'denial-rate'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q08',
          type: 'scenario',
          scenarioContext:
            'A hospital conducts a Pareto analysis of its top denial reasons. The results show: (1) No prior authorization = 22% of denials, (2) Eligibility/coverage issues = 18%, (3) Medical necessity = 15%, (4) Duplicate claim = 12%, (5) Missing/invalid information = 10%, (6) All other reasons = 23%. The hospital has budget for one major process improvement initiative.',
          prompt: 'Which initiative would address the largest portion of preventable denials?',
          options: [
            'Implement AI-powered medical necessity prediction',
            'Deploy automated prior authorization and real-time eligibility verification (addresses reasons 1 and 2 = 40% of denials)',
            'Hire additional denial management staff to work more appeals',
            'Implement duplicate claim detection software',
          ],
          correctAnswer: 1,
          explanation:
            'Prior authorization (22%) and eligibility/coverage (18%) together represent 40% of all denials and are front-end process failures that are highly preventable through automation. This single initiative addresses the two largest denial categories and would have the highest impact on overall denial rate reduction.',
          difficulty: 2,
          tags: ['denials', 'Pareto', 'prevention', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q09',
          type: 'true-false',
          prompt: 'External review by an Independent Review Organization (IRO) for commercial payer denials is typically binding on the payer.',
          correctAnswer: 'true',
          explanation:
            'In most states, external review by an IRO is binding on the health plan/payer for clinical denial disputes. This makes external review a powerful tool when internal appeals have been exhausted, particularly for medical necessity and level of care denials.',
          difficulty: 2,
          tags: ['denials', 'external-review', 'IRO', 'commercial'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q10',
          type: 'multiple-choice',
          prompt: 'What is Condition Code 44 used for in the context of denial management?',
          options: [
            'To indicate a claim is being resubmitted after correction',
            'To indicate an inpatient admission was changed to outpatient observation during the stay',
            'To indicate the patient has no insurance coverage',
            'To indicate the claim is being appealed',
          ],
          correctAnswer: 1,
          explanation:
            'Condition Code 44 is used when a physician concurs with utilization review that an inpatient admission does not meet medical necessity criteria, and the patient status is changed to outpatient observation before discharge. This prevents an inpatient claim denial by proactively converting the status.',
          difficulty: 3,
          tags: ['denials', 'condition-code-44', 'observation', 'prevention'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q11',
          type: 'matching',
          prompt: 'Match each denial prevention strategy with the denial type it addresses.',
          matchPairs: [
            { term: 'Real-time eligibility verification', definition: 'Eligibility and coverage denials' },
            { term: 'Concurrent UM review with InterQual', definition: 'Medical necessity and level of care denials' },
            { term: 'Automated timely filing alerts', definition: 'Timely filing denials' },
            { term: 'Claim scrubber with NCCI edits', definition: 'Technical coding and bundling denials' },
          ],
          correctAnswer: ['Eligibility and coverage denials', 'Medical necessity and level of care denials', 'Timely filing denials', 'Technical coding and bundling denials'],
          explanation:
            'Each prevention strategy targets a specific denial type: eligibility verification prevents coverage denials, UM review prevents clinical denials, filing alerts prevent deadline misses, and claim scrubbers prevent coding errors.',
          difficulty: 2,
          tags: ['denials', 'prevention', 'strategies'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q12',
          type: 'scenario',
          scenarioContext:
            'A hospital receives a clinical denial from a major commercial payer for an inpatient admission, stating that the case did not meet inpatient criteria and should have been observation. The case involves a 72-year-old with chest pain, elevated troponin, and a 2-night stay. The hospital utilized InterQual criteria at admission and the case met inpatient criteria at that time.',
          prompt: 'What is the most effective appeal strategy?',
          options: [
            'Accept the denial and rebill as observation',
            'File a peer-to-peer review request citing the InterQual criteria met at admission, elevated troponin, and clinical documentation supporting inpatient medical necessity',
            'File a complaint with the state insurance department immediately',
            'Appeal with a letter stating disagreement without clinical documentation',
          ],
          correctAnswer: 1,
          explanation:
            'A peer-to-peer review between the hospital physician advisor and the payer medical director is the most effective strategy for clinical denials. The appeal should cite specific clinical criteria met (InterQual), objective findings (elevated troponin), and clinical documentation supporting the inpatient level of care decision. This approach addresses the payer\'s specific concern with clinical evidence.',
          difficulty: 3,
          tags: ['denials', 'clinical-denial', 'peer-to-peer', 'appeal', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q13',
          type: 'fill-blank',
          prompt: 'Denial prevention typically returns $___-$___ for every $1 invested.',
          correctAnswer: '10-15',
          explanation:
            'Denial prevention returns $10-$15 for every dollar invested, compared to $3-$5 for denial management (appealing after the fact). This dramatic ROI difference underscores why prevention should be prioritized over appeals.',
          difficulty: 2,
          tags: ['denials', 'prevention', 'ROI'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q14',
          type: 'drag-drop',
          prompt: 'Categorize each action as either denial prevention or denial management.',
          categories: [
            { name: 'Prevention (Proactive)', items: ['Real-time eligibility checking', 'Prior auth automation', 'Claim scrubbing', 'Concurrent UM review'] },
            { name: 'Management (Reactive)', items: ['Appeal letter writing', 'Peer-to-peer review', 'Corrected claim resubmission', 'External review request'] },
          ],
          correctAnswer: ['Real-time eligibility checking', 'Prior auth automation', 'Claim scrubbing', 'Concurrent UM review', 'Appeal letter writing', 'Peer-to-peer review', 'Corrected claim resubmission', 'External review request'],
          explanation:
            'Prevention activities occur before claim submission to avoid denials. Management activities occur after a denial to recover revenue. Both are necessary, but prevention yields higher ROI.',
          difficulty: 1,
          tags: ['denials', 'prevention-vs-management'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q15',
          type: 'multiple-choice',
          prompt: 'Which of the following is the Medicare two-midnight rule?',
          options: [
            'Medicare claims must be submitted within two days of discharge',
            'Inpatient admission is appropriate when the physician expects the patient to require two or more midnights of hospital care',
            'All observation patients must be seen by a physician within two hours of midnight',
            'Medicare denials must be appealed within two business days',
          ],
          correctAnswer: 1,
          explanation:
            'The two-midnight rule provides that inpatient admission is generally appropriate when the admitting physician expects the patient will require hospital care spanning at least two midnights. Cases not meeting this benchmark are expected to be treated as outpatient/observation unless they involve certain excepted procedures.',
          difficulty: 2,
          tags: ['denials', 'two-midnight-rule', 'Medicare', 'inpatient'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q16',
          type: 'true-false',
          prompt: 'AI-powered predictive denial models can flag claims likely to be denied before they are submitted, enabling proactive correction.',
          correctAnswer: 'true',
          explanation:
            'Machine learning models trained on historical denial data can predict denial probability for claims before submission. High-risk claims can be routed for pre-submission review and correction, shifting denial management from reactive to predictive.',
          difficulty: 2,
          tags: ['denials', 'AI', 'predictive-analytics'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q17',
          type: 'scenario',
          scenarioContext:
            'A hospital just received an unfavorable Level 1 Medicare Redetermination decision on a $45,000 surgical case. The MAC upheld the denial citing insufficient documentation of medical necessity. The hospital has additional operative notes and a letter of medical necessity from the attending surgeon that were not included in the initial appeal.',
          prompt: 'What should the hospital do next?',
          options: [
            'Write off the $45,000 as the MAC has final authority',
            'File a Level 2 QIC Reconsideration within 180 days, including the operative notes and letter of medical necessity as new evidence',
            'Refile the Level 1 appeal with the additional documentation',
            'File directly to ALJ hearing to save time',
          ],
          correctAnswer: 1,
          explanation:
            'The next step is filing a Level 2 QIC Reconsideration within 180 days of the Level 1 decision. The QIC conducts an independent review and will consider the additional evidence (operative notes and letter of medical necessity) that was not available at Level 1. You cannot skip levels in the Medicare appeals process, and you cannot refile at the same level.',
          difficulty: 3,
          tags: ['denials', 'Medicare-appeals', 'QIC', 'Level-2', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-dm-q18',
          type: 'multiple-choice',
          prompt: 'What is the minimum amount in controversy required for a Medicare Level 3 ALJ hearing?',
          options: ['No minimum', '$100', '$180', '$1,760'],
          correctAnswer: 2,
          explanation:
            'Medicare Level 3 ALJ hearings at OMHA require a minimum amount in controversy of approximately $180 (adjusted annually for inflation). Level 5 federal court review requires approximately $1,760. Level 1 and Level 2 have no minimum amount requirements.',
          difficulty: 2,
          tags: ['denials', 'Medicare-appeals', 'ALJ', 'amount-in-controversy'],
        },
      ],
    },
  ],
};
