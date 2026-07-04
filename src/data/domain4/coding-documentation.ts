import type { Topic } from '../../types';

export const codingDocumentation: Topic = {
  id: 'd4-coding-documentation',
  domainId: 'revenue-cycle',
  title: 'Clinical Documentation & Coding',
  description:
    'CDI program structure, DRG assignment (MS-DRG, APR-DRG), ICD-10-CM/PCS coding, CPT/HCPCS coding, HCC risk adjustment, coder productivity metrics, and the physician query process.',
  lessons: [
    {
      id: 'd4-coding-documentation-learn',
      topicId: 'd4-coding-documentation',
      title: 'Clinical Documentation & Coding',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd4-cd-s01',
          title: 'The Documentation-Coding-Reimbursement Connection',
          content:
            'Clinical documentation drives coding, coding drives DRG and APC assignment, and DRG/APC assignment drives reimbursement. Incomplete or vague documentation leads to non-specific codes, lower DRG weights, and reduced payment. The documentation also impacts quality reporting, risk adjustment scores, severity of illness (SOI), and risk of mortality (ROM) metrics that affect public reporting and value-based payment.',
          visual: {
            type: 'list',
            items: [
              'Physician documents clinical findings and treatment',
              'CDI specialist reviews for specificity and completeness',
              'Coder assigns ICD-10-CM/PCS and CPT/HCPCS codes',
              'Grouper software assigns MS-DRG or APC',
              'DRG/APC determines base payment amount',
              'Quality metrics and risk scores are derived from same codes',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Documentation quality is the single greatest determinant of accurate coding, appropriate reimbursement, and reliable quality and risk adjustment data.',
        },
        {
          kind: 'slide',
          id: 'd4-cd-s02',
          title: 'Clinical Documentation Improvement (CDI)',
          content:
            'CDI programs deploy clinical specialists (typically nurses or HIM professionals with clinical backgrounds) to review medical records concurrently during the patient stay. CDI specialists identify opportunities where the documentation does not reflect the true severity or complexity of the case. A mature CDI program can increase case mix index by 5-15% and capture millions in additional appropriate reimbursement annually.',
          visual: {
            type: 'table',
            headers: ['CDI Metric', 'Benchmark', 'Impact'],
            rows: [
              ['Review rate', '> 80% of inpatient records', 'Coverage of high-value cases'],
              ['Query rate', '20-30% of reviewed records', 'Appropriate documentation clarification'],
              ['Query response rate', '> 85% within 48 hours', 'Timely coding and billing'],
              ['Query agreement rate', '> 80%', 'Quality of queries and physician engagement'],
              ['CC/MCC capture rate', 'Varies by facility', 'DRG weight and severity accuracy'],
              ['CMI impact', '5-15% improvement', 'Revenue per discharge'],
            ],
          },
          keyTakeaway:
            'A mature CDI program is one of the highest-ROI investments in the revenue cycle, typically returning $5-$10 for every $1 invested.',
        },
        {
          kind: 'slide',
          id: 'd4-cd-s03',
          title: 'MS-DRG and APR-DRG Systems',
          content:
            'Medicare Severity Diagnosis Related Groups (MS-DRGs) classify inpatient stays into clinically coherent groups with similar resource consumption. Each MS-DRG has a relative weight that determines payment. There are three severity tiers: base DRG (no CC/MCC), CC (complication/comorbidity), and MCC (major complication/comorbidity). APR-DRGs, used by many Medicaid and commercial payers, add four subclasses each for SOI and ROM.',
          visual: {
            type: 'table',
            headers: ['System', 'Used By', 'Severity Levels', 'Example'],
            rows: [
              ['MS-DRG', 'Medicare', '3 tiers (base, CC, MCC)', 'DRG 291 (Heart Failure w/ MCC) = weight 1.2340'],
              ['APR-DRG', 'Medicaid, commercial', '4 SOI x 4 ROM = 16 combos', 'APR-DRG 194 SOI 3 ROM 2'],
              ['AP-DRG', 'Some commercial', '3 severity levels', 'Legacy system being phased out'],
            ],
          },
          keyTakeaway:
            'MS-DRGs determine Medicare inpatient payment through relative weights, with CC and MCC documentation driving the difference between base and elevated payment tiers.',
        },
        {
          kind: 'slide',
          id: 'd4-cd-s04',
          title: 'ICD-10-CM and ICD-10-PCS',
          content:
            'ICD-10-CM (Clinical Modification) contains approximately 70,000 diagnosis codes used for all healthcare settings. ICD-10-PCS (Procedure Coding System) contains approximately 78,000 procedure codes used only for inpatient hospital procedures. The specificity of ICD-10 allows for laterality, episode of care, and complication tracking that ICD-9 could not capture. Accurate code selection requires detailed documentation of location, severity, etiology, and laterality.',
          visual: {
            type: 'comparison',
            left: {
              label: 'ICD-10-CM (Diagnosis)',
              items: [
                '~70,000 codes',
                'All healthcare settings',
                '3-7 characters',
                'Alpha-numeric format',
                'Captures laterality, severity, episode',
                'Updated annually (Oct 1)',
              ],
            },
            right: {
              label: 'ICD-10-PCS (Procedure)',
              items: [
                '~78,000 codes',
                'Inpatient hospital only',
                '7 characters always',
                'Multiaxial structure',
                'Root operation defines intent',
                'Updated annually (Oct 1)',
              ],
            },
          },
          keyTakeaway:
            'ICD-10 specificity enables precise DRG assignment and quality reporting, but requires equally specific clinical documentation to support code selection.',
        },
        {
          kind: 'slide',
          id: 'd4-cd-s05',
          title: 'CPT and HCPCS Coding',
          content:
            'Current Procedural Terminology (CPT) codes, maintained by the AMA, describe medical procedures and services for physician and outpatient billing. HCPCS Level II codes cover supplies, durable medical equipment, drugs, and non-physician services not in CPT. Together, they form the basis for outpatient and professional fee reimbursement under OPPS (APC) and the physician fee schedule (RBRVS).',
          visual: {
            type: 'table',
            headers: ['Code Set', 'Format', 'Used For', 'Maintained By'],
            rows: [
              ['CPT Category I', '5-digit numeric (e.g., 99213)', 'Physician services, outpatient procedures', 'AMA'],
              ['CPT Category II', '4 digits + F (e.g., 3006F)', 'Performance tracking', 'AMA'],
              ['CPT Category III', '4 digits + T (e.g., 0071T)', 'Emerging technology', 'AMA'],
              ['HCPCS Level II', 'Letter + 4 digits (e.g., J1234)', 'DME, drugs, supplies, ambulance', 'CMS'],
            ],
          },
          keyTakeaway:
            'CPT codes drive outpatient and professional reimbursement while HCPCS Level II covers items and services outside the CPT system.',
        },
        {
          kind: 'slide',
          id: 'd4-cd-s06',
          title: 'HCC Risk Adjustment Coding',
          content:
            'Hierarchical Condition Categories (HCC) are used by CMS to risk-adjust Medicare Advantage capitation payments and are increasingly used in ACO and value-based payment models. Each HCC maps to specific ICD-10-CM diagnosis codes and carries a risk adjustment factor (RAF). Higher RAF scores mean higher capitation payments, reflecting sicker populations. Accurate HCC coding requires annual recapture of all chronic conditions and documentation of specificity.',
          visual: {
            type: 'formula',
            expression: 'Risk-Adjusted Payment = Base Rate × (Demographic Score + HCC Score)',
            variables: {
              'Base Rate': 'CMS-determined per-member-per-month payment',
              'Demographic Score': 'Age, gender, Medicaid dual-eligibility factors',
              'HCC Score': 'Sum of all applicable HCC risk adjustment factors for documented conditions',
            },
          },
          keyTakeaway:
            'HCC coding accuracy directly impacts Medicare Advantage revenue; a 0.1 increase in average RAF score can mean millions in additional annual capitation payments.',
        },
        {
          kind: 'slide',
          id: 'd4-cd-s07',
          title: 'The Physician Query Process',
          content:
            'Physician queries are formal requests from CDI specialists or coders to clarify or add documentation that may affect code assignment. Compliant queries must be clinically relevant, non-leading, and reference clinical indicators in the record. Leading queries that suggest a specific diagnosis without clinical support are considered compliance risks. ACDIS and AHIMA joint guidelines establish best practices for query construction and tracking.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Compliant Query',
              items: [
                'References specific clinical indicators in the chart',
                'Presents multiple answer options including "unable to determine"',
                'Does not suggest a specific diagnosis',
                'Is clinically valid and relevant',
                'Includes supporting lab values or findings',
              ],
            },
            right: {
              label: 'Non-Compliant Query',
              items: [
                'Leads physician to a specific diagnosis',
                'States financial impact of documentation',
                'Lacks clinical support from the record',
                'Offers only yes/no answer options',
                'Queries for conditions not supported by evidence',
              ],
            },
          },
          keyTakeaway:
            'Physician queries must be clinically grounded and non-leading to maintain compliance while capturing documentation that reflects true patient acuity.',
        },
        {
          kind: 'slide',
          id: 'd4-cd-s08',
          title: 'Case Mix Index (CMI)',
          content:
            'Case Mix Index is the average relative DRG weight for all cases in a given time period. It reflects the clinical complexity and resource intensity of the patient population. CMI directly impacts inpatient revenue because payment is proportional to DRG weight. CMI also influences CMS wage index calculations, DSH payment eligibility, and medical education payments. A hospital CMI typically ranges from 1.4 to 2.2 depending on service mix.',
          visual: {
            type: 'formula',
            expression: 'CMI = Sum of All DRG Relative Weights / Total Number of Discharges',
            variables: {
              'DRG Relative Weights': 'The CMS-assigned weight for each MS-DRG based on resource consumption',
              'Total Discharges': 'Count of all inpatient discharges in the measurement period',
            },
          },
          keyTakeaway:
            'A 0.05 increase in CMI on 15,000 annual discharges at $6,000 base rate translates to approximately $4.5 million in additional annual revenue.',
        },
        {
          kind: 'slide',
          id: 'd4-cd-s09',
          title: 'Coder Productivity & Quality Metrics',
          content:
            'Coding departments are measured on both productivity (volume) and quality (accuracy). Inpatient coder productivity benchmarks range from 1.5-2.5 charts per hour depending on complexity, while outpatient ranges from 4-8 per hour. Coding accuracy should exceed 95% on both internal and external audits. Balancing speed and accuracy requires ongoing education, feedback loops, and technology support through CAC engines.',
          visual: {
            type: 'table',
            headers: ['Metric', 'Inpatient Benchmark', 'Outpatient Benchmark'],
            rows: [
              ['Charts per hour', '1.5-2.5', '4-8'],
              ['Coding accuracy rate', '> 95%', '> 95%'],
              ['DRG accuracy rate', '> 95%', 'N/A'],
              ['Coding lag (discharge to code)', '< 2 days', '< 24 hours'],
              ['Unbilled coding backlog', '< 2 days of volume', '< 1 day of volume'],
              ['Query response turnaround', '< 48 hours', '< 24 hours'],
            ],
          },
          keyTakeaway:
            'Coder productivity and accuracy must be balanced; high-volume coding without quality controls leads to incorrect DRG assignments, compliance risk, and revenue leakage.',
        },
        {
          kind: 'slide',
          id: 'd4-cd-s10',
          title: 'Computer-Assisted Coding (CAC)',
          content:
            'CAC uses natural language processing (NLP) to read clinical documentation and suggest appropriate ICD-10-CM, ICD-10-PCS, and CPT codes. CAC reduces coder effort by 20-30% and improves consistency, but requires human review and validation. Advanced CAC platforms incorporate machine learning to improve accuracy over time based on coder acceptance patterns. CAC is a productivity tool, not a replacement for skilled coders.',
          visual: {
            type: 'list',
            items: [
              'NLP engine reads discharge summaries, op notes, and progress notes',
              'Suggested codes presented to coder for review and validation',
              'Coders accept, modify, or reject suggestions',
              'ML algorithms learn from coder decisions to improve accuracy',
              'Reduces coding lag and DNFB days',
              'Enables coders to focus on complex cases requiring judgment',
            ],
          },
          keyTakeaway:
            'CAC is a productivity multiplier that augments human coders, typically reducing coding time by 20-30% while improving consistency across the coding team.',
        },
        {
          kind: 'slide',
          id: 'd4-cd-s11',
          title: 'Coding Compliance & Auditing',
          content:
            'Coding compliance programs include internal audits, external audits, OIG Work Plan awareness, and coder education. The OIG publishes an annual Work Plan identifying focus areas for Medicare audits. Common audit findings include upcoding (assigning higher-severity codes than documented), unbundling (billing separately for bundled services), and DRG creep (gradual CMI increases without clinical justification). Organizations should audit a minimum of 10% of coded records quarterly.',
          visual: {
            type: 'table',
            headers: ['Audit Type', 'Frequency', 'Purpose'],
            rows: [
              ['Internal prospective', 'Concurrent (during coding)', 'Real-time quality feedback'],
              ['Internal retrospective', 'Quarterly (10% sample)', 'Accuracy trending and education'],
              ['External audit', 'Annual', 'Independent validation of coding accuracy'],
              ['OIG-focused review', 'As indicated by Work Plan', 'Proactive compliance with federal focus areas'],
              ['RAC/MAC audit response', 'As needed', 'Defend against overpayment determinations'],
            ],
          },
          keyTakeaway:
            'A robust coding audit program protects against compliance risk while identifying revenue opportunities from under-coded records.',
        },
        {
          kind: 'slide',
          id: 'd4-cd-s12',
          title: 'CDI-Coding Alignment and Emerging Trends',
          content:
            'Aligning CDI and coding teams through shared metrics, joint education, and integrated workflows maximizes documentation quality and coding accuracy. Emerging trends include outpatient CDI (extending traditional inpatient programs to observation and outpatient settings), ambient clinical documentation using AI voice capture, and CDI for quality measure alignment. The shift to value-based care makes CDI increasingly important for risk adjustment and quality reporting accuracy.',
          visual: {
            type: 'list',
            items: [
              'Outpatient CDI programs for HCC capture and observation management',
              'AI-powered ambient documentation (voice-to-text with auto-coding suggestions)',
              'CDI quality alignment for CMS star ratings and Leapfrog grades',
              'Integrated CDI-coder workflows with shared worklists',
              'Remote and offshore coding with quality oversight',
              'CDI for social determinants of health (SDOH) code capture',
            ],
          },
          keyTakeaway:
            'CDI is evolving from a revenue-focused inpatient function to a comprehensive program that drives quality reporting, risk adjustment, and value-based payment performance.',
        },
      ],
    },
    {
      id: 'd4-coding-documentation-practice',
      topicId: 'd4-coding-documentation',
      title: 'Clinical Documentation & Coding Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd4-cd-q01',
          type: 'multiple-choice',
          prompt: 'In the MS-DRG system, what determines the difference between a base DRG, CC, and MCC tier?',
          options: [
            'The principal diagnosis only',
            'The presence of secondary diagnoses classified as complications or comorbidities',
            'The length of stay',
            'The total charges for the case',
          ],
          correctAnswer: 1,
          explanation:
            'MS-DRG severity tiers are determined by the presence of secondary diagnosis codes classified as CCs (complications/comorbidities) or MCCs (major complications/comorbidities). The same principal diagnosis and procedure can result in different DRGs based on whether CCs or MCCs are documented and coded.',
          difficulty: 1,
          tags: ['coding', 'MS-DRG', 'CC-MCC'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q02',
          type: 'true-false',
          prompt: 'ICD-10-PCS procedure codes are used for both inpatient and outpatient hospital procedures.',
          correctAnswer: 'false',
          explanation:
            'ICD-10-PCS codes are used exclusively for inpatient hospital procedure coding. Outpatient and ambulatory procedures are coded using CPT and HCPCS Level II codes.',
          difficulty: 1,
          tags: ['coding', 'ICD-10-PCS', 'code-sets'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q03',
          type: 'scenario',
          scenarioContext:
            'A hospital has 15,000 annual discharges with a current CMI of 1.65. A new CDI program is projected to increase CMI by 0.08 through improved MCC capture. The Medicare payment rate is $6,200 per unit of DRG weight. Medicare accounts for 45% of discharges.',
          prompt: 'What is the estimated annual revenue impact of the CDI program on Medicare cases alone?',
          options: [
            '$334,800',
            '$744,000',
            '$3,348,000',
            '$7,440,000',
          ],
          correctAnswer: 2,
          explanation:
            'Medicare discharges = 15,000 x 45% = 6,750. The CDI program raises the case mix index by 0.08, so each Medicare discharge gains 0.08 additional units of DRG weight. At $6,200 per weight unit, the incremental payment per case is 0.08 x $6,200 = $496. Annual revenue impact on Medicare cases = 6,750 x 0.08 x $6,200 = $3,348,000. The takeaway is that even a modest 0.08 CMI improvement produces multi-million-dollar incremental reimbursement once applied across the full Medicare discharge base.',
          difficulty: 3,
          tags: ['coding', 'CDI', 'CMI', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q04',
          type: 'matching',
          prompt: 'Match each code set with its correct description.',
          matchPairs: [
            { term: 'ICD-10-CM', definition: 'Approximately 70,000 diagnosis codes for all settings' },
            { term: 'ICD-10-PCS', definition: 'Approximately 78,000 inpatient procedure codes with 7-character structure' },
            { term: 'CPT', definition: 'Physician and outpatient procedure codes maintained by AMA' },
            { term: 'HCPCS Level II', definition: 'Codes for DME, drugs, supplies, and non-physician services' },
          ],
          correctAnswer: ['Approximately 70,000 diagnosis codes for all settings', 'Approximately 78,000 inpatient procedure codes with 7-character structure', 'Physician and outpatient procedure codes maintained by AMA', 'Codes for DME, drugs, supplies, and non-physician services'],
          explanation:
            'Each code set serves a distinct purpose: ICD-10-CM for diagnoses across all settings, ICD-10-PCS for inpatient procedures only, CPT for physician/outpatient procedures, and HCPCS Level II for items and services not covered by CPT.',
          difficulty: 2,
          tags: ['coding', 'code-sets', 'definitions'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q05',
          type: 'multiple-choice',
          prompt: 'Which of the following is an example of a NON-COMPLIANT physician query?',
          options: [
            'A query citing elevated WBC count and positive cultures asking if the patient has sepsis, SIRS, or another condition',
            'A query stating "Please document sepsis — it will increase the DRG weight from 0.7 to 1.8"',
            'A query referencing a creatinine of 4.2 asking if the patient has acute kidney injury, chronic kidney disease, or another condition',
            'A query noting a hemoglobin of 6.8 and blood transfusion asking if the patient has acute blood loss anemia',
          ],
          correctAnswer: 1,
          explanation:
            'A query that states the financial impact of documentation is non-compliant because it leads the physician to document for payment purposes rather than clinical accuracy. Compliant queries present clinical indicators and offer multiple diagnostic options without revealing financial implications.',
          difficulty: 2,
          tags: ['coding', 'CDI', 'queries', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q06',
          type: 'fill-blank',
          prompt: 'Coding accuracy for both inpatient and outpatient settings should exceed ___%.',
          correctAnswer: '95',
          tolerance: 1,
          explanation:
            'Coding accuracy should exceed 95% on both internal and external audits. This means at least 95% of records reviewed should have the correct principal diagnosis, all appropriate secondary diagnoses, and correct procedure codes.',
          difficulty: 1,
          tags: ['coding', 'accuracy', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q07',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a CDI metric or a coding productivity metric.',
          categories: [
            { name: 'CDI Metrics', items: ['Query rate', 'Query agreement rate', 'CC/MCC capture rate', 'CMI impact'] },
            { name: 'Coding Productivity', items: ['Charts per hour', 'Coding lag days', 'Unbilled backlog', 'DRG accuracy rate'] },
          ],
          correctAnswer: ['Query rate', 'Query agreement rate', 'CC/MCC capture rate', 'CMI impact', 'Charts per hour', 'Coding lag days', 'Unbilled backlog', 'DRG accuracy rate'],
          explanation:
            'CDI metrics focus on documentation quality and query effectiveness, while coding productivity metrics focus on coder throughput and accuracy. Both are essential for a well-functioning HIM department.',
          difficulty: 2,
          tags: ['coding', 'CDI', 'metrics', 'productivity'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q08',
          type: 'scenario',
          scenarioContext:
            'A CDI specialist reviews a chart for a Medicare patient admitted with pneumonia. The physician documented "pneumonia" without specifying organism or type. Chest X-ray shows bilateral infiltrates, sputum culture grew Streptococcus pneumoniae, and the patient is on IV antibiotics. Without a query, the coder would assign a non-specific pneumonia code (DRG 195, weight 0.7084). With organism-specific documentation, the coder could assign DRG 193 (weight 0.9283).',
          prompt: 'What should the CDI specialist do?',
          options: [
            'Code the organism-specific pneumonia based on the culture results without querying',
            'Query the physician citing the positive sputum culture asking to specify the organism causing the pneumonia',
            'Tell the physician that specifying the organism will increase payment by $1,400',
            'Wait until discharge to query since the patient is still being treated',
          ],
          correctAnswer: 1,
          explanation:
            'The CDI specialist should issue a concurrent (during the stay) query citing the clinical indicator (positive sputum culture for S. pneumoniae) and asking the physician to specify the causative organism. Coders cannot assign a code based solely on lab results — physician documentation must support the code. The query should not mention financial impact and should be issued during the stay for timely response.',
          difficulty: 3,
          tags: ['coding', 'CDI', 'queries', 'DRG', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q09',
          type: 'true-false',
          prompt: 'CAC (Computer-Assisted Coding) systems are designed to replace human coders for routine cases.',
          correctAnswer: 'false',
          explanation:
            'CAC is a productivity tool that augments human coders, not a replacement. CAC suggests codes using NLP, but all suggestions require human review and validation. The coder exercises professional judgment to accept, modify, or reject suggestions. Regulatory and compliance requirements mandate human oversight of the coding process.',
          difficulty: 2,
          tags: ['coding', 'CAC', 'technology'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q10',
          type: 'multiple-choice',
          prompt: 'HCC risk adjustment coding is most critical for revenue in which type of organization?',
          options: [
            'Fee-for-service Medicare hospital',
            'Medicare Advantage health plan',
            'Workers compensation insurer',
            'Self-insured employer',
          ],
          correctAnswer: 1,
          explanation:
            'HCC risk adjustment directly determines Medicare Advantage capitation payments. Higher RAF scores from accurate HCC coding mean higher per-member-per-month payments from CMS. While HCCs are increasingly relevant in ACO and value-based models, the direct revenue impact is greatest for Medicare Advantage plans.',
          difficulty: 2,
          tags: ['coding', 'HCC', 'risk-adjustment', 'Medicare-Advantage'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q11',
          type: 'fill-blank',
          prompt: 'Inpatient coder productivity benchmarks range from ___ to ___ charts per hour.',
          correctAnswer: '1.5 to 2.5',
          explanation:
            'Inpatient coder productivity benchmarks are 1.5-2.5 charts per hour, varying by facility complexity and case mix. Outpatient benchmarks are higher at 4-8 charts per hour due to lower complexity per encounter.',
          difficulty: 1,
          tags: ['coding', 'productivity', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q12',
          type: 'matching',
          prompt: 'Match each coding compliance concern with its definition.',
          matchPairs: [
            { term: 'Upcoding', definition: 'Assigning higher-severity codes than supported by documentation' },
            { term: 'Unbundling', definition: 'Billing separately for services that should be reported as a single bundled code' },
            { term: 'DRG creep', definition: 'Gradual increase in CMI without corresponding increase in clinical acuity' },
            { term: 'Cloning', definition: 'Copying forward prior documentation without updating to reflect current encounter' },
          ],
          correctAnswer: ['Assigning higher-severity codes than supported by documentation', 'Billing separately for services that should be reported as a single bundled code', 'Gradual increase in CMI without corresponding increase in clinical acuity', 'Copying forward prior documentation without updating to reflect current encounter'],
          explanation:
            'Each of these practices can trigger OIG scrutiny and False Claims Act liability. Upcoding and DRG creep inflate payment, unbundling fragments services for higher total reimbursement, and cloning creates documentation that may not reflect the actual encounter.',
          difficulty: 2,
          tags: ['coding', 'compliance', 'fraud-abuse'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q13',
          type: 'scenario',
          scenarioContext:
            'A hospital coding department currently has 12 inpatient coders averaging 2.0 charts per hour. The hospital has 18,000 annual inpatient discharges. The hospital is considering implementing a CAC system expected to increase productivity by 25%. Each coder costs $75,000 annually (fully loaded). The CAC system costs $200,000 per year.',
          prompt: 'How many FTE coders could potentially be redeployed after CAC implementation, and what would be the net annual savings?',
          options: [
            '2 FTEs redeployed; $50,000 net savings',
            '3 FTEs redeployed; $25,000 net savings',
            '2 FTEs redeployed; net cost of $50,000 (no savings)',
            '3 FTEs redeployed; net cost of $25,000 (no savings)',
          ],
          correctAnswer: 1,
          explanation:
            'Current capacity: 12 coders x 2.0 charts/hr x 2,080 hrs/yr = 49,920 charts (sufficient for 18,000). With 25% productivity gain: each coder handles 2.5 charts/hr. Required coders: 18,000 / (2.5 x 2,080) = 3.46, so need ~4 coders minimum, but practically need ~9 coders for quality and coverage. The realistic estimate: 25% gain means 12 coders do the work of 15, freeing 3 FTE equivalents. Net savings: (3 x $75K) - $200K = $225K - $200K = $25K, plus quality improvements.',
          difficulty: 3,
          tags: ['coding', 'CAC', 'ROI', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q14',
          type: 'multiple-choice',
          prompt: 'Which organization publishes joint guidelines for compliant physician query practices?',
          options: [
            'CMS and OIG',
            'AMA and CMS',
            'ACDIS and AHIMA',
            'The Joint Commission and CMS',
          ],
          correctAnswer: 2,
          explanation:
            'The Association of Clinical Documentation Integrity Specialists (ACDIS) and the American Health Information Management Association (AHIMA) jointly publish guidelines for compliant physician query practices, including query format, content requirements, and tracking standards.',
          difficulty: 2,
          tags: ['coding', 'CDI', 'queries', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q15',
          type: 'true-false',
          prompt: 'APR-DRGs are used exclusively by Medicare for inpatient payment.',
          correctAnswer: 'false',
          explanation:
            'APR-DRGs (All Patient Refined DRGs) are used primarily by Medicaid programs and commercial payers, not Medicare. Medicare uses MS-DRGs (Medicare Severity DRGs). APR-DRGs have a more granular severity classification with four levels each for SOI (Severity of Illness) and ROM (Risk of Mortality).',
          difficulty: 2,
          tags: ['coding', 'APR-DRG', 'MS-DRG', 'payers'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q16',
          type: 'drag-drop',
          prompt: 'Categorize each trend as either a current CDI practice or an emerging CDI trend.',
          categories: [
            { name: 'Current Practice', items: ['Inpatient concurrent review', 'Physician queries for CC/MCC capture', 'CMI monitoring'] },
            { name: 'Emerging Trend', items: ['Outpatient CDI for HCC capture', 'AI ambient documentation', 'CDI for SDOH code capture', 'CDI quality alignment for star ratings'] },
          ],
          correctAnswer: ['Inpatient concurrent review', 'Physician queries for CC/MCC capture', 'CMI monitoring', 'Outpatient CDI for HCC capture', 'AI ambient documentation', 'CDI for SDOH code capture', 'CDI quality alignment for star ratings'],
          explanation:
            'Traditional CDI focuses on inpatient concurrent review and CC/MCC capture. Emerging trends extend CDI into outpatient settings, leverage AI for documentation capture, and align CDI with quality reporting and social determinants coding.',
          difficulty: 2,
          tags: ['coding', 'CDI', 'trends'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q17',
          type: 'scenario',
          scenarioContext:
            'An external coding audit of 100 inpatient records reveals: 6 records with incorrect principal diagnosis, 12 records with missed secondary diagnoses (8 CCs, 4 MCCs), 3 records with incorrect procedure codes, and 4 records with DRG changes resulting in $48,000 in net underpayment. The hospital has 20,000 annual discharges.',
          prompt: 'What is the estimated annual revenue impact if these error patterns are consistent across all discharges?',
          options: [
            '$480,000',
            '$4,800,000',
            '$9,600,000',
            '$48,000,000',
          ],
          correctAnswer: 2,
          explanation:
            'The audit found $48,000 in underpayment across 100 records = $480 per record average. Extrapolated to 20,000 discharges: $480 x 20,000 = $9,600,000 annual impact. This illustrates why coding audits, even on small samples, can reveal massive revenue and compliance opportunities. However, audit samples often overweight complex cases, so the actual impact may be lower.',
          difficulty: 3,
          tags: ['coding', 'audit', 'revenue-impact', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cd-q18',
          type: 'multiple-choice',
          prompt: 'What is the primary purpose of CDI review rate targeting >80% of inpatient records?',
          options: [
            'To justify CDI staff headcount',
            'To ensure high-value cases with documentation improvement potential are identified and addressed',
            'To meet Joint Commission documentation requirements',
            'To provide 80% of physicians with query feedback',
          ],
          correctAnswer: 1,
          explanation:
            'Reviewing >80% of inpatient records ensures that the CDI team identifies the majority of cases where documentation improvement could affect DRG assignment, severity scoring, and quality metrics. Without broad coverage, high-value documentation opportunities are missed, leaving revenue and quality reporting on the table.',
          difficulty: 2,
          tags: ['coding', 'CDI', 'review-rate', 'metrics'],
        },
      ],
    },
  ],
};
