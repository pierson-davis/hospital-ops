import type { Topic } from '../../types';

export const emtala: Topic = {
  id: 'd2-emtala',
  domainId: 'regulatory-compliance',
  title: 'EMTALA & Emergency Care Requirements',
  description:
    'Understand EMTALA obligations including medical screening exams, stabilization requirements, appropriate transfers, on-call obligations, and the 250-yard rule.',
  lessons: [
    {
      id: 'd2-emtala-learn',
      topicId: 'd2-emtala',
      title: 'EMTALA & Emergency Care Requirements',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd2-emtala-s1',
          title: 'What Is EMTALA?',
          content:
            'The Emergency Medical Treatment and Labor Act (EMTALA), enacted in 1986 as part of COBRA, is a federal law that requires Medicare-participating hospitals with emergency departments to provide a medical screening examination (MSE) to anyone who comes to the ED, regardless of ability to pay or insurance status. EMTALA is often called the "anti-dumping" law because it was designed to prevent hospitals from refusing or transferring patients based on financial considerations.',
          visual: {
            type: 'list',
            items: [
              'Enacted in 1986 as part of COBRA',
              'Applies to all Medicare-participating hospitals with EDs',
              'Requires medical screening exam for all who present',
              'Prohibits patient dumping based on insurance or ability to pay',
              'Enforced by CMS with penalties up to $50,000 per violation',
              'Also known as the "anti-dumping" statute',
            ],
          },
          keyTakeaway:
            'EMTALA requires Medicare-participating hospitals to provide a medical screening exam to anyone presenting at the ED regardless of ability to pay.',
        },
        {
          kind: 'slide',
          id: 'd2-emtala-s2',
          title: 'Medical Screening Examination (MSE)',
          content:
            'The MSE must be performed by a qualified medical person (QMP) as defined by hospital bylaws, typically a physician or advanced practice provider. The MSE must be adequate to determine whether an emergency medical condition (EMC) exists. It must be provided uniformly to all patients presenting with similar symptoms, regardless of financial status. The MSE is not a triage — it is a clinical evaluation sufficient to determine the presence or absence of an EMC.',
          visual: {
            type: 'comparison',
            left: {
              label: 'MSE Requirements',
              items: [
                'Performed by qualified medical person',
                'Adequate to detect emergency conditions',
                'Applied uniformly regardless of payer',
                'Documented in medical record',
              ],
            },
            right: {
              label: 'MSE Is NOT',
              items: [
                'A triage assessment alone',
                'Dependent on insurance verification',
                'Limited by ability to pay',
                'Deferrable until payment is confirmed',
              ],
            },
          },
          keyTakeaway:
            'The MSE must be a clinical evaluation adequate to determine if an emergency medical condition exists, applied uniformly to all patients.',
        },
        {
          kind: 'slide',
          id: 'd2-emtala-s3',
          title: 'Emergency Medical Conditions & Stabilization',
          content:
            'An emergency medical condition (EMC) is defined as a condition with acute symptoms severe enough that absence of immediate care could place the patient\'s health in serious jeopardy, cause serious body function impairment, or serious organ dysfunction. Once an EMC is identified, the hospital must stabilize the patient before discharge or transfer. For pregnant patients, EMCs include active labor.',
          visual: {
            type: 'table',
            headers: ['EMC Criteria', 'Description'],
            rows: [
              ['Serious jeopardy', 'Patient\'s health at serious risk without immediate care'],
              ['Impairment of function', 'Risk of serious impairment to bodily functions'],
              ['Organ dysfunction', 'Risk of serious dysfunction of any bodily organ'],
              ['Active labor', 'Pregnant patient with contractions and insufficient time for safe transfer'],
            ],
          },
          keyTakeaway:
            'Emergency medical conditions include any acute condition where delayed care could cause serious harm, and hospitals must stabilize before discharge or transfer.',
        },
        {
          kind: 'slide',
          id: 'd2-emtala-s4',
          title: 'Appropriate Transfer Requirements',
          content:
            'When a patient with an EMC cannot be stabilized at the presenting hospital, an appropriate transfer may be necessary. The transfer must meet specific EMTALA criteria: the patient (or representative) must provide informed consent, the transferring physician must certify that benefits outweigh risks, the receiving facility must agree and have capacity, medical records must accompany the patient, and transport must be by qualified personnel with appropriate equipment.',
          visual: {
            type: 'list',
            items: [
              'Informed consent from patient or representative',
              'Physician certification that benefits outweigh risks',
              'Receiving facility agrees and has capacity and capability',
              'Medical records sent with the patient',
              'Transfer by qualified personnel with appropriate equipment',
              'Transferring hospital remains responsible until patient received',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Appropriate transfers require consent, physician certification, receiving facility agreement, records transfer, and qualified transport.',
        },
        {
          kind: 'slide',
          id: 'd2-emtala-s5',
          title: 'On-Call Physician Obligations',
          content:
            'EMTALA requires hospitals to maintain an on-call list of physicians who can provide stabilizing treatment for EMCs. On-call physicians must respond within a reasonable time and provide necessary stabilization. Hospitals must have policies governing on-call responsibilities, response times, and coverage gaps. Physicians who fail to respond may face individual penalties of up to $50,000 per violation.',
          visual: {
            type: 'table',
            headers: ['On-Call Requirement', 'Details'],
            rows: [
              ['Maintain on-call list', 'Specialty coverage for ED patients with EMCs'],
              ['Response time', 'Must respond within reasonable time per hospital policy'],
              ['Coverage gaps', 'Hospital must have plan for simultaneous call situations'],
              ['Physician penalties', 'Up to $50,000 per violation for non-response'],
              ['Hospital responsibility', 'Must ensure adequate on-call coverage'],
            ],
          },
          keyTakeaway:
            'Hospitals must maintain on-call physician lists, and both hospitals and physicians face penalties for EMTALA on-call violations.',
        },
        {
          kind: 'slide',
          id: 'd2-emtala-s6',
          title: 'The 250-Yard Rule & Hospital Property',
          content:
            'EMTALA obligations are triggered when a patient "comes to the emergency department," which includes the ED itself and hospital property within 250 yards of the main buildings. This encompasses hospital-owned parking lots, sidewalks, and adjacent buildings. If a patient presents on hospital property within this zone requesting examination or treatment, EMTALA applies. Off-campus provider-based departments that are not EDs have different triggering criteria.',
          visual: {
            type: 'formula',
            expression: 'EMTALA Trigger = ED Presentation + Hospital Property (≤250 yards) + Request for Care',
            variables: {
              'ED Presentation': 'Patient arrives at the emergency department',
              'Hospital Property (≤250 yards)': 'Any hospital-owned land within 250 yards of main buildings',
              'Request for Care': 'Patient or someone on their behalf requests examination or treatment',
            },
          },
          keyTakeaway:
            'EMTALA obligations extend to the ED and all hospital property within 250 yards when a patient requests care.',
        },
        {
          kind: 'slide',
          id: 'd2-emtala-s7',
          title: 'EMTALA Penalties & Enforcement',
          content:
            'EMTALA violations carry significant consequences for both hospitals and physicians. CMS can impose civil monetary penalties of up to $50,000 per violation for hospitals with more than 100 beds ($25,000 for smaller hospitals). Individual physicians face penalties of up to $50,000 per violation and potential exclusion from Medicare. Hospitals may also face termination from the Medicare program for egregious or repeated violations.',
          visual: {
            type: 'table',
            headers: ['Entity', 'Civil Penalty', 'Additional Consequences'],
            rows: [
              ['Hospital (>100 beds)', 'Up to $50,000 per violation', 'Medicare termination, civil lawsuits'],
              ['Hospital (≤100 beds)', 'Up to $25,000 per violation', 'Medicare termination, civil lawsuits'],
              ['Physician', 'Up to $50,000 per violation', 'Medicare exclusion'],
              ['Receiving hospital', 'Up to $50,000 per violation', 'Penalty for refusing appropriate transfer'],
            ],
          },
          keyTakeaway:
            'EMTALA penalties reach $50,000 per violation for hospitals and physicians, with potential Medicare termination for repeated offenses.',
        },
      ],
    },
    {
      id: 'd2-emtala-practice',
      topicId: 'd2-emtala',
      title: 'EMTALA Practice Questions',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd2-emtala-q1',
          type: 'multiple-choice',
          prompt: 'What is the primary purpose of EMTALA?',
          options: [
            'To regulate insurance billing in emergency departments',
            'To prevent hospitals from refusing emergency care based on ability to pay',
            'To set staffing requirements for emergency departments',
            'To establish emergency department wait time standards',
          ],
          correctAnswer: 'To prevent hospitals from refusing emergency care based on ability to pay',
          explanation:
            'EMTALA is the "anti-dumping" law designed to ensure that patients receive emergency screening and stabilization regardless of their financial status.',
          difficulty: 1,
          tags: ['emtala', 'purpose'],
        },
        {
          kind: 'question',
          id: 'd2-emtala-q2',
          type: 'multiple-choice',
          prompt: 'What is the first obligation a hospital has under EMTALA when a patient presents to the ED?',
          options: [
            'Verify insurance coverage',
            'Provide a medical screening examination',
            'Obtain informed consent for treatment',
            'Contact the patient\'s primary care physician',
          ],
          correctAnswer: 'Provide a medical screening examination',
          explanation:
            'The MSE is the first EMTALA obligation — the hospital must determine whether an emergency medical condition exists before any other considerations.',
          difficulty: 1,
          tags: ['emtala', 'mse'],
        },
        {
          kind: 'question',
          id: 'd2-emtala-q3',
          type: 'multiple-choice',
          prompt: 'What is the maximum civil monetary penalty per EMTALA violation for a hospital with more than 100 beds?',
          options: ['$10,000', '$25,000', '$50,000', '$100,000'],
          correctAnswer: '$50,000',
          explanation:
            'Hospitals with more than 100 beds face civil monetary penalties of up to $50,000 per EMTALA violation. Smaller hospitals face up to $25,000.',
          difficulty: 2,
          tags: ['emtala', 'penalties'],
        },
        {
          kind: 'question',
          id: 'd2-emtala-q4',
          type: 'multiple-choice',
          prompt: 'Which of the following is NOT required for an appropriate EMTALA transfer?',
          options: [
            'Patient consent or physician certification',
            'Receiving facility agreement and capacity',
            'Prior authorization from the patient\'s insurance',
            'Medical records transferred with the patient',
          ],
          correctAnswer: 'Prior authorization from the patient\'s insurance',
          explanation:
            'Insurance authorization is not an EMTALA transfer requirement. Required elements include consent/certification, receiving facility agreement, records transfer, and qualified transport.',
          difficulty: 2,
          tags: ['emtala', 'transfer-requirements'],
        },
        {
          kind: 'question',
          id: 'd2-emtala-q5',
          type: 'multiple-choice',
          prompt: 'EMTALA obligations extend to hospital property within how many yards of the main hospital buildings?',
          options: ['100 yards', '150 yards', '250 yards', '500 yards'],
          correctAnswer: '250 yards',
          explanation:
            'The 250-yard rule means EMTALA applies on the ED and hospital property within 250 yards of the main buildings, including parking lots and adjacent facilities.',
          difficulty: 1,
          tags: ['emtala', '250-yard-rule'],
        },
        {
          kind: 'question',
          id: 'd2-emtala-q6',
          type: 'true-false',
          prompt: 'Under EMTALA, a hospital may delay the medical screening examination until insurance verification is complete.',
          correctAnswer: 'false',
          explanation:
            'EMTALA explicitly prohibits delaying the MSE for insurance verification. The screening must be provided regardless of payment or coverage status.',
          difficulty: 1,
          tags: ['emtala', 'mse', 'insurance'],
        },
        {
          kind: 'question',
          id: 'd2-emtala-q7',
          type: 'true-false',
          prompt: 'A receiving hospital can refuse an appropriate transfer of an EMTALA patient if it has the required capability and capacity.',
          correctAnswer: 'false',
          explanation:
            'Under EMTALA, a hospital with specialized capabilities or capacity that receives a transfer request cannot refuse to accept the patient. Refusal can result in penalties.',
          difficulty: 2,
          tags: ['emtala', 'receiving-hospital', 'transfers'],
        },
        {
          kind: 'question',
          id: 'd2-emtala-q8',
          type: 'fill-blank',
          prompt: 'EMTALA was enacted in ___ as part of COBRA.',
          correctAnswer: '1986',
          explanation:
            'EMTALA was enacted in 1986 as part of the Consolidated Omnibus Budget Reconciliation Act (COBRA) to address the problem of patient dumping.',
          difficulty: 1,
          tags: ['emtala', 'history'],
        },
        {
          kind: 'question',
          id: 'd2-emtala-q9',
          type: 'matching',
          prompt: 'Match each EMTALA concept with its correct definition.',
          matchPairs: [
            { term: 'Medical Screening Exam', definition: 'Clinical evaluation to determine if an emergency medical condition exists' },
            { term: 'Stabilization', definition: 'Treatment to ensure no material deterioration during or after transfer' },
            { term: 'Appropriate Transfer', definition: 'Transfer meeting all EMTALA criteria including consent and capability' },
            { term: '250-Yard Rule', definition: 'Geographic zone on hospital property where EMTALA obligations apply' },
          ],
          correctAnswer: ['Medical Screening Exam', 'Stabilization', 'Appropriate Transfer', '250-Yard Rule'],
          explanation:
            'Each EMTALA concept represents a distinct obligation or criterion that hospitals must understand and comply with.',
          difficulty: 2,
          tags: ['emtala', 'key-concepts'],
        },
        {
          kind: 'question',
          id: 'd2-emtala-q10',
          type: 'drag-drop',
          prompt: 'Categorize each item as either an EMTALA obligation of the transferring hospital or the receiving hospital.',
          categories: [
            {
              name: 'Transferring Hospital',
              items: ['Provide MSE and stabilization', 'Obtain patient consent', 'Certify benefits outweigh risks', 'Send medical records'],
            },
            {
              name: 'Receiving Hospital',
              items: ['Accept transfer if capable', 'Provide appropriate treatment upon arrival', 'Have available capacity'],
            },
          ],
          correctAnswer: ['Provide MSE and stabilization', 'Obtain patient consent', 'Certify benefits outweigh risks', 'Send medical records', 'Accept transfer if capable', 'Provide appropriate treatment upon arrival', 'Have available capacity'],
          explanation:
            'Both transferring and receiving hospitals have specific EMTALA obligations during patient transfers.',
          difficulty: 2,
          tags: ['emtala', 'transfer-obligations'],
        },
        {
          kind: 'question',
          id: 'd2-emtala-q11',
          type: 'scenario',
          prompt: 'What is the most significant EMTALA violation in this scenario?',
          scenarioContext:
            'A 45-year-old uninsured patient presents to the ED with severe chest pain. The triage nurse notifies the charge nurse, who asks registration to verify insurance before the patient is seen. After 30 minutes, registration confirms no coverage. The patient is then told to follow up with a free clinic and is not examined by a physician.',
          correctAnswer: 'Failure to provide a medical screening examination',
          options: [
            'Failure to provide a medical screening examination',
            'Failure to maintain an on-call list',
            'Inappropriate transfer to a free clinic',
            'Failure to obtain informed consent',
          ],
          explanation:
            'The most fundamental EMTALA violation is the failure to provide an MSE. The patient was never examined by a qualified medical person to determine if an emergency medical condition existed, and the delay for insurance verification compounds the violation.',
          difficulty: 2,
          tags: ['emtala', 'mse', 'violation'],
        },
        {
          kind: 'question',
          id: 'd2-emtala-q12',
          type: 'scenario',
          prompt: 'Is this transfer appropriate under EMTALA?',
          scenarioContext:
            'A patient presents to a small community hospital ED with signs of a stroke. The ED physician determines the patient needs neurosurgical intervention not available at this facility. The physician calls the regional medical center, which agrees to accept the transfer. The patient\'s spouse provides consent, records are copied, and the patient is transported by a paramedic crew with cardiac monitoring.',
          correctAnswer: 'Yes — all EMTALA transfer requirements have been met',
          options: [
            'No — the patient should have been stabilized first regardless',
            'No — the spouse cannot provide consent for transfer',
            'Yes — all EMTALA transfer requirements have been met',
            'No — the transferring hospital is liable if the patient deteriorates en route',
          ],
          explanation:
            'This transfer meets all EMTALA requirements: the patient cannot be stabilized locally, the receiving facility agreed and has capability, consent was obtained, records were transferred, and qualified transport with appropriate equipment was used.',
          difficulty: 3,
          tags: ['emtala', 'appropriate-transfer', 'scenario'],
        },
      ],
    },
  ],
};
