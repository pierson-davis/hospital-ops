import type { Topic } from '../../types';

export const jointCommission: Topic = {
  id: 'd2-joint-commission',
  domainId: 'regulatory-compliance',
  title: 'Joint Commission (TJC) Standards & Accreditation',
  description:
    'Understand the Joint Commission accreditation process, National Patient Safety Goals, tracer methodology, survey readiness, and deemed status.',
  lessons: [
    {
      id: 'd2-jc-learn',
      topicId: 'd2-joint-commission',
      title: 'Joint Commission Standards & Accreditation',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd2-jc-s1',
          title: 'What Is The Joint Commission?',
          content:
            'The Joint Commission (TJC) is an independent, nonprofit organization that accredits and certifies more than 22,000 healthcare organizations in the United States. Founded in 1951, TJC sets performance standards that focus on patient safety and quality of care. Accreditation is voluntary but widely pursued because it confers deemed status for Medicare and Medicaid participation.',
          visual: {
            type: 'list',
            items: [
              'Independent nonprofit accrediting body',
              'Accredits hospitals, ambulatory care, behavioral health, and more',
              'Standards updated annually',
              'Accreditation cycle is every 3 years',
            ],
          },
          keyTakeaway:
            'The Joint Commission is the leading accreditation body for U.S. healthcare organizations, with a 3-year accreditation cycle.',
        },
        {
          kind: 'slide',
          id: 'd2-jc-s2',
          title: 'Deemed Status & CMS Recognition',
          content:
            'Hospitals accredited by TJC are granted "deemed status," meaning they are deemed to meet most Medicare Conditions of Participation (CoPs) without a separate CMS survey. This saves significant resources and streamlines regulatory compliance. However, CMS retains the right to conduct validation surveys to verify that TJC-accredited hospitals truly meet CoPs.',
          visual: {
            type: 'comparison',
            left: {
              label: 'With Deemed Status',
              items: [
                'TJC survey substitutes for CMS survey',
                'Streamlined compliance process',
                'Recognized by most payers',
              ],
            },
            right: {
              label: 'Without Deemed Status',
              items: [
                'Must undergo separate state/CMS survey',
                'Additional administrative burden',
                'May face longer survey timelines',
              ],
            },
          },
          keyTakeaway:
            'Deemed status from TJC accreditation allows hospitals to bypass separate CMS certification surveys for Medicare participation.',
        },
        {
          kind: 'slide',
          id: 'd2-jc-s3',
          title: 'National Patient Safety Goals (NPSGs)',
          content:
            'NPSGs are updated annually and represent the most critical patient safety priorities identified by TJC. Each goal includes specific evidence-based requirements that hospitals must implement. Goals address areas like patient identification, communication, medication safety, infection prevention, and fall reduction. Compliance with NPSGs is a major focus during accreditation surveys.',
          visual: {
            type: 'table',
            headers: ['NPSG Area', 'Example Requirement'],
            rows: [
              ['Patient Identification', 'Use at least two patient identifiers'],
              ['Communication', 'Report critical results of tests and procedures on a timely basis'],
              ['Medication Safety', 'Label all medications and solutions on and off the sterile field'],
              ['Infection Prevention', 'Implement evidence-based practices for hand hygiene'],
              ['Fall Reduction', 'Reduce the risk of patient harm from falls'],
              ['Safety Risks', 'Identify patients at risk for suicide'],
            ],
          },
          keyTakeaway:
            'National Patient Safety Goals are annually updated, evidence-based requirements that address the most pressing patient safety concerns.',
        },
        {
          kind: 'slide',
          id: 'd2-jc-s4',
          title: 'The Accreditation Survey Process',
          content:
            'TJC surveys are unannounced and occur during an 18-month window following the midpoint of the accreditation cycle. Surveys typically last 3-5 days depending on hospital size and complexity. Surveyors review documentation, interview staff and patients, and observe clinical processes. Findings are categorized as Requirements for Improvement (RFIs) that must be addressed.',
          visual: {
            type: 'list',
            items: [
              'Unannounced surveys within 18-month eligibility window',
              'Duration: 3-5 days for most hospitals',
              'Includes document review, staff interviews, and patient observation',
              'Findings classified as Requirements for Improvement (RFIs)',
              'Evidence of Standards Compliance (ESC) required for resolution',
            ],
            ordered: true,
          },
          keyTakeaway:
            'TJC surveys are unannounced, last 3-5 days, and produce Requirements for Improvement that hospitals must resolve.',
        },
        {
          kind: 'slide',
          id: 'd2-jc-s5',
          title: 'Tracer Methodology',
          content:
            'Tracer methodology is TJC\'s primary survey approach, where surveyors follow a patient\'s experience through the hospital to evaluate care processes. Individual tracers follow one patient\'s journey, while system tracers evaluate organization-wide systems such as medication management or infection control. This method reveals how standards are applied at the point of care rather than just on paper.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Individual Tracer',
              items: [
                'Follows one patient\'s care path',
                'Reviews medical record in real time',
                'Interviews clinical staff involved',
                'Evaluates handoffs and transitions',
              ],
            },
            right: {
              label: 'System Tracer',
              items: [
                'Evaluates organization-wide systems',
                'Medication management focus',
                'Infection prevention focus',
                'Data use and performance improvement',
              ],
            },
          },
          keyTakeaway:
            'Tracer methodology follows patient journeys and organization-wide systems to evaluate how standards are applied in real practice.',
        },
        {
          kind: 'slide',
          id: 'd2-jc-s6',
          title: 'Survey Readiness & Continuous Compliance',
          content:
            'Hospitals must maintain continuous compliance rather than preparing only for surveys. Best practices include conducting regular mock surveys, maintaining a survey readiness committee, performing environment of care rounds, and ensuring staff education is current. The shift from episodic preparation to continuous readiness reflects TJC\'s emphasis on sustained quality improvement.',
          visual: {
            type: 'table',
            headers: ['Readiness Strategy', 'Frequency', 'Responsible Party'],
            rows: [
              ['Mock tracer rounds', 'Monthly', 'Quality department'],
              ['Environment of care rounds', 'Weekly-Monthly', 'Safety officer / managers'],
              ['Staff competency verification', 'Annually', 'Education department'],
              ['Policy and procedure review', 'Annually or as needed', 'Compliance team'],
              ['NPSG compliance audits', 'Quarterly', 'Quality / nursing leadership'],
            ],
          },
          keyTakeaway:
            'Continuous compliance through regular mock tracers, EOC rounds, and staff education is essential for survey readiness.',
        },
        {
          kind: 'slide',
          id: 'd2-jc-s7',
          title: 'Accreditation Decisions & Follow-Up',
          content:
            'After the survey, TJC issues an accreditation decision ranging from Accredited to Preliminary Denial of Accreditation. Hospitals receiving RFIs must submit an Evidence of Standards Compliance (ESC) within 60 days. Failure to resolve findings can result in escalating actions including Conditional Accreditation. Sentinel event review and focused surveys may also trigger follow-up actions.',
          visual: {
            type: 'list',
            items: [
              'Accredited — meets all standards',
              'Accredited with Requirements for Improvement — must submit ESC',
              'Conditional Accreditation — significant compliance concerns',
              'Preliminary Denial of Accreditation — serious or sustained noncompliance',
              'ESC must be submitted within 60 days of survey',
            ],
          },
          keyTakeaway:
            'Accreditation decisions range from full accreditation to denial, with a 60-day window to submit evidence resolving any findings.',
        },
        {
          kind: 'slide',
          id: 'd2-jc-s8',
          title: 'Sentinel Events & Root Cause Analysis',
          content:
            'A sentinel event is an unexpected occurrence involving death or serious physical or psychological injury. TJC expects hospitals to conduct a thorough root cause analysis (RCA) within 45 days and develop an action plan. While reporting sentinel events to TJC is voluntary, hospitals that do report receive consultation and support. Failure to respond appropriately may trigger a for-cause survey.',
          visual: {
            type: 'formula',
            expression: 'Sentinel Event → RCA (within 45 days) → Action Plan → Measure Effectiveness',
            variables: {
              'Sentinel Event': 'Unexpected death or serious harm',
              RCA: 'Root cause analysis to identify contributing factors',
              'Action Plan': 'Specific steps to prevent recurrence',
              'Measure Effectiveness': 'Ongoing monitoring of implemented changes',
            },
          },
          keyTakeaway:
            'Sentinel events require a root cause analysis within 45 days and an action plan to prevent recurrence.',
        },
      ],
    },
    {
      id: 'd2-jc-practice',
      topicId: 'd2-joint-commission',
      title: 'Joint Commission Practice Questions',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd2-jc-q1',
          type: 'multiple-choice',
          prompt: 'What is the standard accreditation cycle length for Joint Commission accreditation?',
          options: ['1 year', '2 years', '3 years', '5 years'],
          correctAnswer: '3 years',
          explanation:
            'The Joint Commission accreditation cycle is 3 years, with unannounced surveys occurring during an 18-month eligibility window.',
          difficulty: 1,
          tags: ['joint-commission', 'accreditation-cycle'],
        },
        {
          kind: 'question',
          id: 'd2-jc-q2',
          type: 'multiple-choice',
          prompt: 'What does "deemed status" mean for a TJC-accredited hospital?',
          options: [
            'The hospital is exempt from all federal regulations',
            'The hospital is deemed to meet most Medicare Conditions of Participation',
            'The hospital automatically receives Magnet designation',
            'The hospital is exempt from state licensure requirements',
          ],
          correctAnswer: 'The hospital is deemed to meet most Medicare Conditions of Participation',
          explanation:
            'Deemed status means the hospital is considered to meet most CMS Conditions of Participation without needing a separate CMS survey.',
          difficulty: 1,
          tags: ['joint-commission', 'deemed-status', 'cms'],
        },
        {
          kind: 'question',
          id: 'd2-jc-q3',
          type: 'multiple-choice',
          prompt: 'Which survey methodology involves following a patient\'s journey through the hospital?',
          options: [
            'Systems analysis',
            'Tracer methodology',
            'Root cause analysis',
            'Failure mode analysis',
          ],
          correctAnswer: 'Tracer methodology',
          explanation:
            'Tracer methodology is TJC\'s primary survey approach where surveyors follow a patient\'s experience through the organization to evaluate care processes.',
          difficulty: 1,
          tags: ['joint-commission', 'tracer-methodology'],
        },
        {
          kind: 'question',
          id: 'd2-jc-q4',
          type: 'multiple-choice',
          prompt: 'How many patient identifiers does the Joint Commission require for patient identification?',
          options: ['At least one', 'At least two', 'At least three', 'Exactly four'],
          correctAnswer: 'At least two',
          explanation:
            'NPSG.01.01.01 requires the use of at least two patient identifiers when providing care, treatment, or services.',
          difficulty: 1,
          tags: ['joint-commission', 'npsg', 'patient-identification'],
        },
        {
          kind: 'question',
          id: 'd2-jc-q5',
          type: 'multiple-choice',
          prompt: 'Within how many days must a hospital submit Evidence of Standards Compliance (ESC) after a survey?',
          options: ['30 days', '45 days', '60 days', '90 days'],
          correctAnswer: '60 days',
          explanation:
            'Hospitals must submit their Evidence of Standards Compliance within 60 days of the survey to address Requirements for Improvement.',
          difficulty: 2,
          tags: ['joint-commission', 'esc', 'follow-up'],
        },
        {
          kind: 'question',
          id: 'd2-jc-q6',
          type: 'true-false',
          prompt: 'Joint Commission surveys are always announced at least 30 days in advance.',
          correctAnswer: 'false',
          explanation:
            'TJC surveys are unannounced. They occur during an 18-month eligibility window, but hospitals do not receive advance notice of the exact survey date.',
          difficulty: 1,
          tags: ['joint-commission', 'survey-process'],
        },
        {
          kind: 'question',
          id: 'd2-jc-q7',
          type: 'true-false',
          prompt: 'Reporting sentinel events to The Joint Commission is mandatory for accredited hospitals.',
          correctAnswer: 'false',
          explanation:
            'Reporting sentinel events to TJC is voluntary, though hospitals are expected to conduct a root cause analysis and develop an action plan regardless.',
          difficulty: 2,
          tags: ['joint-commission', 'sentinel-events'],
        },
        {
          kind: 'question',
          id: 'd2-jc-q8',
          type: 'fill-blank',
          prompt: 'A root cause analysis must be completed within ___ days of a sentinel event.',
          correctAnswer: '45',
          explanation:
            'TJC expects hospitals to complete a thorough root cause analysis within 45 days of a sentinel event and develop a corrective action plan.',
          difficulty: 2,
          tags: ['joint-commission', 'sentinel-events', 'rca'],
        },
        {
          kind: 'question',
          id: 'd2-jc-q9',
          type: 'matching',
          prompt: 'Match each tracer type with its description.',
          matchPairs: [
            { term: 'Individual Tracer', definition: 'Follows one patient\'s care path through the organization' },
            { term: 'System Tracer', definition: 'Evaluates organization-wide systems like medication management' },
            { term: 'Program-Specific Tracer', definition: 'Focuses on specific programs such as stroke or cardiac care' },
            { term: 'Environment of Care Tracer', definition: 'Assesses the physical environment and life safety systems' },
          ],
          correctAnswer: ['Individual Tracer', 'System Tracer', 'Program-Specific Tracer', 'Environment of Care Tracer'],
          explanation:
            'TJC uses multiple tracer types to evaluate different aspects of hospital operations during accreditation surveys.',
          difficulty: 2,
          tags: ['joint-commission', 'tracer-methodology'],
        },
        {
          kind: 'question',
          id: 'd2-jc-q10',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a National Patient Safety Goal area or an accreditation decision type.',
          categories: [
            {
              name: 'National Patient Safety Goals',
              items: ['Patient Identification', 'Medication Safety', 'Infection Prevention', 'Fall Reduction'],
            },
            {
              name: 'Accreditation Decisions',
              items: ['Accredited', 'Conditional Accreditation', 'Preliminary Denial'],
            },
          ],
          correctAnswer: ['Patient Identification', 'Medication Safety', 'Infection Prevention', 'Fall Reduction', 'Accredited', 'Conditional Accreditation', 'Preliminary Denial'],
          explanation:
            'NPSGs address clinical safety areas, while accreditation decisions reflect overall compliance determinations made after a survey.',
          difficulty: 2,
          tags: ['joint-commission', 'npsg', 'accreditation-decisions'],
        },
        {
          kind: 'question',
          id: 'd2-jc-q11',
          type: 'scenario',
          prompt: 'During a Joint Commission survey, a surveyor follows a surgical patient from pre-op through discharge. The surveyor discovers that time-out verification is inconsistent across surgical teams. What type of finding would this generate?',
          scenarioContext:
            'A 250-bed hospital is undergoing its triennial TJC survey. The surgical department performs approximately 8,000 procedures per year.',
          correctAnswer: 'Requirement for Improvement (RFI)',
          options: [
            'Recommendation for Excellence',
            'Requirement for Improvement (RFI)',
            'Immediate Threat to Life',
            'Observation only — no formal finding',
          ],
          explanation:
            'Inconsistent time-out verification is a compliance gap with the Universal Protocol and would be cited as a Requirement for Improvement (RFI) that the hospital must address in their ESC.',
          difficulty: 3,
          tags: ['joint-commission', 'survey-findings', 'universal-protocol'],
        },
        {
          kind: 'question',
          id: 'd2-jc-q12',
          type: 'multiple-choice',
          prompt: 'Which of the following best describes a "system tracer" during a Joint Commission survey?',
          options: [
            'A surveyor following one patient through the care continuum',
            'An evaluation of organization-wide processes such as data management or infection control',
            'A review of the hospital\'s financial systems',
            'An assessment of the hospital\'s IT infrastructure',
          ],
          correctAnswer: 'An evaluation of organization-wide processes such as data management or infection control',
          explanation:
            'System tracers evaluate how organization-wide systems function across departments, focusing on areas like medication management, infection prevention, and data use.',
          difficulty: 2,
          tags: ['joint-commission', 'tracer-methodology', 'system-tracer'],
        },
      ],
    },
  ],
};
