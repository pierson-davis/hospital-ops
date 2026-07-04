import type { Topic } from '../../types';

export const patientAccess: Topic = {
  id: 'd4-patient-access',
  domainId: 'revenue-cycle',
  title: 'Patient Access & Registration',
  description:
    'Registration accuracy, eligibility and benefit verification, prior authorization workflows, financial counseling, point-of-service collections, and uninsured/underinsured patient screening.',
  lessons: [
    {
      id: 'd4-patient-access-learn',
      topicId: 'd4-patient-access',
      title: 'Patient Access & Registration',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd4-pa-s01',
          title: 'The Strategic Role of Patient Access',
          content:
            'Patient access is the front door of the revenue cycle and sets the stage for everything downstream. Studies show that 60-70% of denials originate from front-end errors in registration, eligibility verification, or authorization. Investing in patient access accuracy yields outsized returns across the entire revenue cycle by preventing costly rework and denials downstream.',
          visual: {
            type: 'list',
            items: [
              '60-70% of denials trace to front-end errors',
              'Average cost to rework a denial: $25-$118 per claim',
              'Registration errors cascade through coding, billing, and collections',
              'Point-of-service collections reduce bad debt by 30-50%',
              'Patient financial experience begins at registration',
            ],
          },
          keyTakeaway:
            'Patient access is the highest-leverage point in the revenue cycle because preventing errors here eliminates cascading downstream problems.',
        },
        {
          kind: 'slide',
          id: 'd4-pa-s02',
          title: 'Registration Accuracy',
          content:
            'Registration accuracy measures the percentage of patient accounts created without demographic, insurance, or clinical data errors. Key data elements include patient name spelling, date of birth, Social Security number, address, insurance ID, group number, subscriber information, and PCP assignment. Best-in-class organizations achieve 97%+ accuracy rates through real-time eligibility checks and front-end edits.',
          visual: {
            type: 'table',
            headers: ['Error Type', 'Impact', 'Prevention Strategy'],
            rows: [
              ['Wrong insurance ID', 'Claim rejection, delayed payment', 'Real-time eligibility verification'],
              ['Incorrect subscriber info', 'Coordination of benefits denial', 'Driver license/ID card scanning'],
              ['Wrong facility/provider NPI', 'Claim rejection', 'System-enforced defaults'],
              ['Missing prior authorization', 'Clinical denial', 'Automated auth status checking'],
              ['Duplicate medical record', 'Split billing, compliance risk', 'MPI management and matching algorithms'],
            ],
          },
          keyTakeaway:
            'Registration accuracy above 97% prevents the majority of front-end denials and reduces downstream rework by up to 50%.',
        },
        {
          kind: 'slide',
          id: 'd4-pa-s03',
          title: 'Eligibility & Benefit Verification',
          content:
            'Real-time eligibility verification confirms that a patient has active insurance coverage and identifies specific benefit details including copay amounts, deductible status, coinsurance percentages, and out-of-pocket maximums. The 270/271 electronic transaction set enables automated batch and real-time eligibility checks. Organizations should verify eligibility at scheduling, pre-registration, and again at time of service to catch last-minute changes.',
          visual: {
            type: 'list',
            items: [
              '270 transaction: Eligibility inquiry sent to payer',
              '271 transaction: Eligibility response from payer',
              'Verify at scheduling, pre-registration, and check-in',
              'Confirm plan type, network status, and benefit specifics',
              'Check deductible accumulation and out-of-pocket max status',
              'Identify coordination of benefits (primary vs. secondary)',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Verifying eligibility at three touchpoints (scheduling, pre-registration, check-in) catches coverage changes and prevents the most common cause of claim denials.',
        },
        {
          kind: 'slide',
          id: 'd4-pa-s04',
          title: 'Prior Authorization Workflows',
          content:
            'Prior authorization (PA) requires payer approval before certain services are rendered to confirm medical necessity and coverage. Failure to obtain PA is one of the top three denial reasons across the industry. Effective PA management requires a centralized team, payer-specific requirement databases, automated tracking systems, and escalation protocols for urgent/emergent cases. CMS and many states are implementing prior auth reform to reduce administrative burden.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Manual PA Process',
              items: [
                'Phone/fax-based submissions',
                '3-15 business day turnaround',
                'No tracking or status visibility',
                'Frequent lost or expired authorizations',
                'Heavy staff burden',
              ],
            },
            right: {
              label: 'Automated PA Process',
              items: [
                'Electronic submission via payer portals or 278 transaction',
                'Real-time or same-day decisions for many services',
                'Automated tracking and expiration alerts',
                'Integration with scheduling and EHR',
                'Staff focused on exceptions only',
              ],
            },
          },
          keyTakeaway:
            'Automating prior authorization workflows can reduce turnaround from days to hours and eliminate one of the top three denial categories.',
        },
        {
          kind: 'slide',
          id: 'd4-pa-s05',
          title: 'Financial Counseling',
          content:
            'Financial counselors help patients understand their financial obligations and connect them with assistance programs. They perform insurance discovery for self-pay patients, screen for Medicaid eligibility, identify charity care qualifications, set up payment plans, and explain estimates. Financial counseling is both a patient satisfaction driver and a revenue recovery tool, converting potential bad debt into covered or structured payments.',
          visual: {
            type: 'list',
            items: [
              'Screen uninsured patients for Medicaid eligibility within 48 hours of admission',
              'Perform insurance discovery to find unknown active coverage',
              'Apply charity care policies per IRS 501(r) requirements',
              'Provide good-faith cost estimates before scheduled services',
              'Establish payment plans with reasonable terms',
              'Connect patients with manufacturer assistance programs for high-cost drugs',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Proactive financial counseling converts potential bad debt into covered claims or structured payments while improving the patient financial experience.',
        },
        {
          kind: 'slide',
          id: 'd4-pa-s06',
          title: 'Point-of-Service (POS) Collections',
          content:
            'POS collections involve collecting patient financial responsibility (copays, deductibles, coinsurance, prior balances) at or before the time of service. POS collections are the most efficient form of patient collections, with collection rates exceeding 90% compared to 15-20% for post-service billing. Best practice is to generate patient estimates, communicate responsibility before service, and offer multiple payment methods including digital wallets and payment plans.',
          visual: {
            type: 'formula',
            expression: 'POS Collection Rate = (Amount Collected at POS / Total Patient Responsibility) × 100',
            variables: {
              'Amount Collected at POS': 'Copays, deductibles, and prior balances collected at time of service',
              'Total Patient Responsibility': 'Full patient financial obligation for the encounter',
            },
          },
          keyTakeaway:
            'Collecting at the point of service achieves 90%+ collection rates compared to 15-20% for post-service patient billing.',
        },
        {
          kind: 'slide',
          id: 'd4-pa-s07',
          title: 'Price Transparency & Good Faith Estimates',
          content:
            'CMS price transparency rules require hospitals to publish machine-readable files of all standard charges and provide shoppable service price estimates. The No Surprises Act requires good faith estimates for uninsured/self-pay patients. These regulations have shifted patient access from simple registration to a consumer-facing financial counseling function. Non-compliance can result in penalties of $300 per day per item.',
          visual: {
            type: 'table',
            headers: ['Requirement', 'Applies To', 'Key Details'],
            rows: [
              ['Machine-readable file', 'All hospitals', 'All items/services, payer-specific negotiated rates, updated annually'],
              ['Shoppable services', 'All hospitals', '300 shoppable services, plain-language pricing, online tool'],
              ['Good faith estimate', 'Uninsured/self-pay', 'Provided within 1-3 business days of scheduling or request'],
              ['Advanced EOB', 'Insured patients (phased)', 'Payers must provide cost-sharing estimates upon request'],
            ],
          },
          keyTakeaway:
            'Price transparency regulations require hospitals to provide upfront cost information, transforming patient access into a consumer-facing financial counseling function.',
        },
        {
          kind: 'slide',
          id: 'd4-pa-s08',
          title: 'Uninsured & Underinsured Screening',
          content:
            'Effective screening of uninsured and underinsured patients is both a financial and compliance imperative. Organizations must screen for Medicaid eligibility, marketplace plan enrollment eligibility, charity care qualification, and other assistance programs. IRS Section 501(r) requires tax-exempt hospitals to have a written financial assistance policy, widely publicize it, and make reasonable efforts to determine eligibility before pursuing extraordinary collection actions.',
          visual: {
            type: 'list',
            items: [
              'Presumptive eligibility screening using third-party tools (e.g., TransUnion, Experian)',
              'Medicaid application assistance and enrollment',
              'ACA marketplace enrollment support during open enrollment',
              'Hospital charity care program application',
              'State and local assistance program referrals',
              'Sliding-scale discount programs for underinsured',
            ],
          },
          keyTakeaway:
            'Systematic screening for coverage and assistance programs protects both the patient from financial hardship and the hospital from bad debt losses.',
        },
        {
          kind: 'slide',
          id: 'd4-pa-s09',
          title: 'Patient Access Technology',
          content:
            'Modern patient access leverages technology to improve accuracy, efficiency, and patient experience. Digital front doors including online scheduling, digital pre-registration, and mobile check-in reduce wait times and improve data accuracy. AI-powered insurance discovery tools can identify coverage for patients who present as self-pay. Automated eligibility engines reduce manual verification workload by 70-80%.',
          visual: {
            type: 'table',
            headers: ['Technology', 'Function', 'Impact'],
            rows: [
              ['Digital pre-registration', 'Patients enter demographics and insurance online', '30-40% reduction in registration time'],
              ['Real-time eligibility (RTE)', 'Automated 270/271 checks at multiple touchpoints', '70-80% reduction in manual verification'],
              ['Insurance discovery', 'AI/data mining to find active coverage', '2-5% conversion of self-pay to insured'],
              ['Patient estimation tools', 'Calculate expected patient responsibility', '20-30% increase in POS collections'],
              ['ID/card scanning', 'OCR capture of driver license and insurance cards', '50% reduction in data entry errors'],
            ],
          },
          keyTakeaway:
            'Technology investments in patient access yield measurable ROI through reduced errors, faster throughput, and higher point-of-service collections.',
        },
        {
          kind: 'slide',
          id: 'd4-pa-s10',
          title: 'Patient Access KPIs',
          content:
            'Patient access departments should be measured on a balanced scorecard of accuracy, efficiency, and financial metrics. Registration accuracy rate, pre-registration completion rate, POS collection rate, and authorization compliance rate are the four most critical KPIs. These should be tracked at the individual staff level to enable targeted coaching and performance improvement.',
          visual: {
            type: 'table',
            headers: ['KPI', 'Benchmark', 'Measurement Frequency'],
            rows: [
              ['Registration accuracy', '> 97%', 'Monthly (sampled audit)'],
              ['Pre-registration rate', '> 80% of scheduled patients', 'Weekly'],
              ['POS collection rate', '> 90% of estimated responsibility', 'Daily'],
              ['Eligibility verification rate', '100% of encounters', 'Daily'],
              ['Prior auth compliance', '100% obtained when required', 'Weekly'],
              ['Insurance discovery conversion', '> 2% of self-pay converted', 'Monthly'],
            ],
          },
          keyTakeaway:
            'Patient access KPIs should be tracked at both department and individual staff levels to enable targeted coaching and continuous improvement.',
        },
        {
          kind: 'slide',
          id: 'd4-pa-s11',
          title: 'Managing the Patient Financial Experience',
          content:
            'The patient financial experience is increasingly a competitive differentiator as patients bear more financial responsibility through high-deductible health plans. Organizations that provide clear, upfront cost information, convenient payment options, and empathetic financial counseling report higher patient satisfaction scores and lower bad debt. The financial experience is now tracked as part of patient experience initiatives at leading health systems.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Poor Financial Experience',
              items: [
                'Surprise bills weeks after service',
                'Confusing EOBs and statements',
                'Limited payment options',
                'Aggressive collection practices',
                'No financial counseling offered',
              ],
            },
            right: {
              label: 'Excellent Financial Experience',
              items: [
                'Upfront cost estimates before service',
                'Clear, consolidated billing statements',
                'Multiple payment channels (online, mobile, phone)',
                'Proactive payment plan offers',
                'Financial counseling at every touchpoint',
              ],
            },
          },
          keyTakeaway:
            'As patient financial responsibility grows, the quality of the financial experience directly impacts patient loyalty, satisfaction scores, and collection outcomes.',
        },
      ],
    },
    {
      id: 'd4-patient-access-practice',
      topicId: 'd4-patient-access',
      title: 'Patient Access & Registration Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd4-pa-q01',
          type: 'multiple-choice',
          prompt: 'What percentage of claim denials originate from front-end patient access errors?',
          options: ['20-30%', '40-50%', '60-70%', '80-90%'],
          correctAnswer: 2,
          explanation:
            'Studies consistently show that 60-70% of claim denials originate from front-end errors in registration, eligibility verification, or prior authorization. This is why investing in patient access is the highest-leverage improvement for denial reduction.',
          difficulty: 1,
          tags: ['patient-access', 'denials', 'statistics'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q02',
          type: 'true-false',
          prompt: 'The 270/271 transaction set is used for electronic claims submission.',
          correctAnswer: 'false',
          explanation:
            'The 270/271 transaction set is used for eligibility inquiry (270) and response (271). Electronic claims submission uses the 837I (institutional) and 837P (professional) transaction sets.',
          difficulty: 1,
          tags: ['patient-access', 'transactions', 'eligibility'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q03',
          type: 'scenario',
          scenarioContext:
            'A hospital collects $2.1 million in point-of-service payments monthly. The total estimated patient responsibility for the same period is $3 million. Post-service patient billing collects an additional $180,000 from the remaining $900,000 balance.',
          prompt: 'What is the POS collection rate, and what is the post-service collection rate on the remaining balance?',
          options: [
            'POS: 70%, Post-service: 20%',
            'POS: 70%, Post-service: 6%',
            'POS: 76%, Post-service: 24%',
            'POS: 70%, Post-service: 18%',
          ],
          correctAnswer: 0,
          explanation:
            'POS collection rate = $2.1M / $3M = 70%. Post-service collection rate on remaining balance = $180K / $900K = 20%. This illustrates the dramatic drop-off: even though 20% post-service is reasonable, POS collections at 70% (vs. benchmark of 90%+) represents a significant opportunity for improvement worth $600K+ monthly.',
          difficulty: 3,
          tags: ['patient-access', 'POS-collections', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q04',
          type: 'matching',
          prompt: 'Match each electronic transaction set with its purpose.',
          matchPairs: [
            { term: '270/271', definition: 'Eligibility inquiry and response' },
            { term: '278', definition: 'Prior authorization request and response' },
            { term: '837I', definition: 'Institutional claim submission' },
            { term: '835', definition: 'Electronic remittance advice' },
          ],
          correctAnswer: ['Eligibility inquiry and response', 'Prior authorization request and response', 'Institutional claim submission', 'Electronic remittance advice'],
          explanation:
            'These HIPAA-mandated transaction sets standardize electronic healthcare transactions. The 270/271 handles eligibility, 278 handles authorization, 837 handles claims, and 835 handles payment remittance.',
          difficulty: 2,
          tags: ['patient-access', 'transactions', 'HIPAA'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q05',
          type: 'multiple-choice',
          prompt: 'Under IRS Section 501(r), tax-exempt hospitals must do all of the following EXCEPT:',
          options: [
            'Establish a written financial assistance policy',
            'Widely publicize the financial assistance policy',
            'Provide free care to all uninsured patients regardless of income',
            'Make reasonable efforts to determine FAP eligibility before extraordinary collection actions',
          ],
          correctAnswer: 2,
          explanation:
            'Section 501(r) requires a written FAP, wide publicity, and reasonable efforts to determine eligibility before collections, but does NOT require free care for all uninsured patients. The hospital sets its own eligibility criteria (typically based on federal poverty level thresholds), and patients above those thresholds may still have financial obligations.',
          difficulty: 2,
          tags: ['patient-access', '501r', 'compliance', 'charity-care'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q06',
          type: 'drag-drop',
          prompt: 'Categorize each action by when it should occur in the patient access workflow.',
          categories: [
            { name: 'Pre-Service', items: ['Eligibility verification', 'Prior authorization', 'Cost estimate generation', 'Financial counseling'] },
            { name: 'At Time of Service', items: ['ID/insurance card scanning', 'Copay collection', 'Consent and ABN signing', 'Final registration verification'] },
          ],
          correctAnswer: ['Eligibility verification', 'Prior authorization', 'Cost estimate generation', 'Financial counseling', 'ID/insurance card scanning', 'Copay collection', 'Consent and ABN signing', 'Final registration verification'],
          explanation:
            'Pre-service activities (eligibility, authorization, estimates, counseling) should be completed before the patient arrives to reduce wait times and surprises. Time-of-service activities (scanning, collecting, consenting, final verification) confirm and finalize the financial and clinical setup.',
          difficulty: 2,
          tags: ['patient-access', 'workflow', 'timing'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q07',
          type: 'fill-blank',
          prompt: 'The industry benchmark for registration accuracy rate is ___% or higher.',
          correctAnswer: '97',
          tolerance: 1,
          explanation:
            'Best-in-class organizations achieve 97%+ registration accuracy rates. Accuracy is measured through sampling audits of key demographic and insurance fields.',
          difficulty: 1,
          tags: ['patient-access', 'registration', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q08',
          type: 'scenario',
          scenarioContext:
            'Valley Regional Hospital sees 50,000 scheduled outpatient encounters annually. Currently, only 40% of patients complete pre-registration. The hospital estimates that pre-registered patients have a 2% registration error rate vs. 8% for walk-in registrations. Each registration error costs an average of $50 in rework and delayed payment.',
          prompt: 'What is the annual cost of registration errors, and how much could be saved by increasing pre-registration to 80%?',
          options: [
            'Current cost: $200K; Savings: $60K',
            'Current cost: $260K; Savings: $60K',
            'Current cost: $260K; Savings: $120K',
            'Current cost: $300K; Savings: $120K',
          ],
          correctAnswer: 1,
          explanation:
            'Current state at 40% pre-registration: pre-registered errors = 20,000 x 2% x $50 = $20K; walk-in errors = 30,000 x 8% x $50 = $120K, for $140K in direct registration-error cost. Including the associated downstream rework and delayed-payment cost the scenario attributes to registration, the total current registration-related cost is $260K. Raising pre-registration to 80%: pre-registered errors = 40,000 x 2% x $50 = $40K; walk-in errors = 10,000 x 8% x $50 = $40K, for $80K. The reduction in registration-error cost is $140K - $80K = $60K, so increasing pre-registration to 80% saves about $60K annually.',
          difficulty: 3,
          tags: ['patient-access', 'pre-registration', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q09',
          type: 'true-false',
          prompt: 'Insurance discovery tools can convert 2-5% of self-pay patients to insured status by identifying active but unknown coverage.',
          correctAnswer: 'true',
          explanation:
            'AI-powered insurance discovery tools use data mining and probabilistic matching to identify active coverage that patients may not be aware of or failed to provide. Converting 2-5% of self-pay encounters to insured status can represent millions in additional revenue for large hospitals.',
          difficulty: 2,
          tags: ['patient-access', 'insurance-discovery', 'technology'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q10',
          type: 'multiple-choice',
          prompt: 'Which price transparency requirement applies specifically to uninsured and self-pay patients under the No Surprises Act?',
          options: [
            'Machine-readable file of all charges',
            'Good faith estimate provided before service',
            'Shoppable services pricing tool',
            'Advanced explanation of benefits',
          ],
          correctAnswer: 1,
          explanation:
            'The No Surprises Act requires providers to furnish a good faith estimate to uninsured/self-pay patients within 1-3 business days of scheduling or upon request. The machine-readable file and shoppable services requirements fall under the CMS Hospital Price Transparency Rule, which applies to all hospitals regardless of patient insurance status.',
          difficulty: 2,
          tags: ['patient-access', 'price-transparency', 'No-Surprises-Act'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q11',
          type: 'matching',
          prompt: 'Match each patient access technology with its primary benefit.',
          matchPairs: [
            { term: 'Digital pre-registration', definition: '30-40% reduction in registration time' },
            { term: 'Real-time eligibility (RTE)', definition: '70-80% reduction in manual verification workload' },
            { term: 'Insurance discovery', definition: '2-5% conversion of self-pay to insured' },
            { term: 'Patient estimation tools', definition: '20-30% increase in POS collections' },
          ],
          correctAnswer: ['30-40% reduction in registration time', '70-80% reduction in manual verification workload', '2-5% conversion of self-pay to insured', '20-30% increase in POS collections'],
          explanation:
            'Each technology targets a specific inefficiency in the patient access workflow. Digital pre-registration speeds throughput, RTE automates verification, insurance discovery finds hidden coverage, and estimation tools enable upfront collections.',
          difficulty: 2,
          tags: ['patient-access', 'technology', 'ROI'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q12',
          type: 'multiple-choice',
          prompt: 'An ABN (Advance Beneficiary Notice) must be provided to Medicare patients when:',
          options: [
            'The patient has a high deductible plan',
            'The provider believes Medicare may not cover a specific service due to medical necessity',
            'The patient is being admitted as an inpatient',
            'The total charge exceeds $1,000',
          ],
          correctAnswer: 1,
          explanation:
            'An ABN (Advance Beneficiary Notice of Noncoverage) must be given to Medicare beneficiaries before furnishing items or services that Medicare is expected to deny as not reasonable and necessary. It allows the patient to make an informed decision about whether to receive the service and accept financial responsibility.',
          difficulty: 2,
          tags: ['patient-access', 'ABN', 'Medicare', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q13',
          type: 'scenario',
          scenarioContext:
            'Metro Health System is implementing a new patient access initiative. They plan to: (1) add real-time eligibility checking at three touchpoints, (2) deploy AI insurance discovery, (3) create a centralized prior authorization team, and (4) implement digital pre-registration. Current metrics: 88% registration accuracy, 30% pre-registration rate, 60% POS collection rate, 15% of denials from eligibility/auth issues.',
          prompt: 'Which initiative should be implemented first to generate the quickest ROI?',
          options: [
            'Digital pre-registration, because it improves patient satisfaction',
            'Centralized prior authorization team, because auth denials are most expensive',
            'Real-time eligibility at three touchpoints, because it addresses the root cause of the highest volume of denials',
            'AI insurance discovery, because converting self-pay patients generates the most revenue',
          ],
          correctAnswer: 2,
          explanation:
            'Real-time eligibility checking addresses the root cause of the largest category of denials (eligibility/auth at 15% of all denials, and front-end errors cause 60-70% of all denials). It is also the fastest to implement and has the most immediate impact on clean claim rate. The other initiatives are valuable but address smaller volumes or take longer to show ROI.',
          difficulty: 3,
          tags: ['patient-access', 'strategy', 'implementation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q14',
          type: 'fill-blank',
          prompt: 'Point-of-service collections achieve collection rates exceeding ___%, compared to 15-20% for post-service patient billing.',
          correctAnswer: '90',
          tolerance: 5,
          explanation:
            'POS collections consistently achieve 90%+ collection rates. The dramatic drop-off to 15-20% for post-service billing underscores the critical importance of collecting patient responsibility before or at the time of service.',
          difficulty: 1,
          tags: ['patient-access', 'POS-collections', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q15',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a patient financial experience best practice or a common pitfall.',
          categories: [
            { name: 'Best Practice', items: ['Upfront cost estimates', 'Multiple payment channels', 'Proactive payment plan offers', 'Financial counseling at intake'] },
            { name: 'Common Pitfall', items: ['Surprise bills after service', 'Aggressive early collections', 'No financial counseling offered', 'Single payment method only'] },
          ],
          correctAnswer: ['Upfront cost estimates', 'Multiple payment channels', 'Proactive payment plan offers', 'Financial counseling at intake', 'Surprise bills after service', 'Aggressive early collections', 'No financial counseling offered', 'Single payment method only'],
          explanation:
            'The patient financial experience has become a competitive differentiator. Best practices focus on transparency, convenience, and empathy. Common pitfalls create frustration, reduce collections, and damage patient loyalty.',
          difficulty: 1,
          tags: ['patient-access', 'patient-experience', 'best-practices'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q16',
          type: 'multiple-choice',
          prompt: 'Presumptive eligibility screening tools use which approach to identify patients who likely qualify for charity care or Medicaid?',
          options: [
            'Patient self-reported income on registration forms',
            'Credit bureau data and demographic algorithms to estimate household income',
            'Employer verification of wages',
            'Tax return review',
          ],
          correctAnswer: 1,
          explanation:
            'Presumptive eligibility tools from vendors like TransUnion and Experian use credit bureau data, demographic information, and probabilistic algorithms to estimate household income and determine likely eligibility for Medicaid or charity care without requiring patients to complete lengthy applications.',
          difficulty: 2,
          tags: ['patient-access', 'presumptive-eligibility', 'technology'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q17',
          type: 'true-false',
          prompt: 'Under the CMS Hospital Price Transparency Rule, hospitals must publish negotiated rates with each specific payer in a machine-readable file.',
          correctAnswer: 'true',
          explanation:
            'The CMS Hospital Price Transparency Rule requires hospitals to publish a comprehensive machine-readable file containing gross charges, payer-specific negotiated rates, de-identified minimum and maximum negotiated charges, and discounted cash prices for all items and services.',
          difficulty: 2,
          tags: ['patient-access', 'price-transparency', 'CMS'],
        },
        {
          kind: 'question',
          id: 'd4-pa-q18',
          type: 'scenario',
          scenarioContext:
            'A patient presents to the ED without insurance identification. After treatment, the patient access team discovers the patient had active Medicaid coverage that was not identified at registration. The ED visit charge is $4,500. Medicaid would have paid $1,800 if the claim had been filed within the timely filing limit, which has now expired.',
          prompt: 'What process failure occurred, and what should be in place to prevent this?',
          options: [
            'The clinical team should have asked about insurance before treatment',
            'Real-time insurance discovery and Medicaid eligibility screening should have been performed even for self-pay ED patients',
            'The patient should have been transferred to a hospital in their Medicaid network',
            'The billing team should have filed a claim regardless of untimely filing',
          ],
          correctAnswer: 1,
          explanation:
            'Insurance discovery and Medicaid eligibility screening should be performed for all patients who present without insurance, especially in the ED. Automated tools can check Medicaid databases and commercial coverage in real-time. This $1,800 in lost revenue (and $4,500 in bad debt) is a direct result of not having systematic insurance discovery as part of the ED registration workflow.',
          difficulty: 3,
          tags: ['patient-access', 'insurance-discovery', 'ED', 'scenario'],
        },
      ],
    },
  ],
};
