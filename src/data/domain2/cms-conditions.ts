import type { Topic } from '../../types';

export const cmsConditions: Topic = {
  id: 'd2-cms-conditions',
  domainId: 'regulatory-compliance',
  title: 'CMS Conditions of Participation',
  description:
    'Learn about Medicare and Medicaid Conditions of Participation, deemed status, state licensure, QAPI requirements, and patient rights conditions.',
  lessons: [
    {
      id: 'd2-cms-learn',
      topicId: 'd2-cms-conditions',
      title: 'CMS Conditions of Participation',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd2-cms-s1',
          title: 'Overview of Conditions of Participation',
          content:
            'Conditions of Participation (CoPs) are the minimum health and safety standards that hospitals must meet to participate in Medicare and Medicaid programs. Established under 42 CFR Part 482, CoPs cover areas from governing body requirements to patient rights and quality assessment. Compliance is mandatory for any hospital receiving Medicare or Medicaid reimbursement.',
          visual: {
            type: 'list',
            items: [
              'Codified in 42 CFR Part 482 for hospitals',
              'Required for Medicare/Medicaid participation',
              'Cover organizational structure, patient care, and safety',
              'Enforced through surveys by CMS or state agencies',
              'Noncompliance can result in termination from Medicare',
            ],
          },
          keyTakeaway:
            'CoPs are the federal minimum standards hospitals must meet to receive Medicare and Medicaid reimbursement.',
        },
        {
          kind: 'slide',
          id: 'd2-cms-s2',
          title: 'Key CoP Categories',
          content:
            'CoPs are organized into several major categories that address different aspects of hospital operations. Each category contains specific standards and interpretive guidelines that surveyors use during inspections. Hospitals must demonstrate compliance across all categories, not just selected ones.',
          visual: {
            type: 'table',
            headers: ['CoP Category', 'CFR Reference', 'Key Focus'],
            rows: [
              ['Governing Body', '§482.12', 'Legal responsibility, medical staff oversight'],
              ['Patient Rights', '§482.13', 'Informed consent, privacy, grievances'],
              ['QAPI', '§482.21', 'Quality assessment and performance improvement'],
              ['Medical Staff', '§482.22', 'Credentialing, privileging, accountability'],
              ['Nursing Services', '§482.23', 'Adequate staffing, RN supervision'],
              ['Infection Prevention', '§482.42', 'Surveillance, prevention, control programs'],
              ['Discharge Planning', '§482.43', 'Post-discharge needs assessment'],
            ],
          },
          keyTakeaway:
            'CoPs span all major hospital functions including governance, patient rights, quality improvement, and clinical services.',
        },
        {
          kind: 'slide',
          id: 'd2-cms-s3',
          title: 'Deemed Status & Accrediting Organizations',
          content:
            'CMS recognizes certain accrediting organizations (AOs) whose standards meet or exceed CoP requirements. Hospitals accredited by a CMS-approved AO receive deemed status, meaning their accreditation survey substitutes for the CMS certification survey. Major AOs include The Joint Commission, DNV GL Healthcare, and HFAP. CMS may still conduct validation surveys.',
          visual: {
            type: 'comparison',
            left: {
              label: 'CMS-Approved Accreditors',
              items: [
                'The Joint Commission (TJC)',
                'DNV GL Healthcare',
                'HFAP (now Center for Improvement in Healthcare Quality)',
                'ACHC for specific programs',
              ],
            },
            right: {
              label: 'CMS Validation Process',
              items: [
                'Random validation surveys of deemed hospitals',
                'Complaint-triggered surveys regardless of status',
                'Can withdraw deemed status if AO standards insufficient',
                'Annual review of AO performance',
              ],
            },
          },
          keyTakeaway:
            'CMS-approved accrediting organizations can grant deemed status, but CMS retains oversight through validation surveys.',
        },
        {
          kind: 'slide',
          id: 'd2-cms-s4',
          title: 'State Licensure vs. Federal Certification',
          content:
            'State licensure and federal certification are separate but related requirements. State licensure is mandatory to operate as a hospital and is governed by state health departments. Federal certification through CoPs is required to bill Medicare/Medicaid. A hospital can be state-licensed but not federally certified, though most pursue both. State survey agencies (SAs) often conduct CoP surveys on behalf of CMS.',
          visual: {
            type: 'comparison',
            left: {
              label: 'State Licensure',
              items: [
                'Required to operate',
                'State-specific standards',
                'Governed by state health department',
                'Must be renewed periodically',
              ],
            },
            right: {
              label: 'Federal Certification (CoPs)',
              items: [
                'Required for Medicare/Medicaid',
                'National uniform standards',
                'Governed by CMS',
                'Maintained through ongoing compliance',
              ],
            },
          },
          keyTakeaway:
            'State licensure permits hospital operation while federal certification through CoPs enables Medicare and Medicaid billing.',
        },
        {
          kind: 'slide',
          id: 'd2-cms-s5',
          title: 'QAPI Requirements Under CoPs',
          content:
            'The Quality Assessment and Performance Improvement (QAPI) CoP requires hospitals to develop, implement, and maintain an effective organization-wide QAPI program. The program must use data to monitor effectiveness and safety, track adverse events, and implement preventive actions. The governing body is ultimately responsible for ensuring the QAPI program\'s effectiveness.',
          visual: {
            type: 'list',
            items: [
              'Must include clinical and administrative functions',
              'Data-driven approach to measuring performance',
              'Track, analyze, and address adverse patient events',
              'Set priorities using performance improvement indicators',
              'Governing body must ensure program adequacy and resource allocation',
              'Performance improvement projects must show measurable results',
            ],
            ordered: true,
          },
          keyTakeaway:
            'QAPI requires a data-driven, organization-wide approach to quality improvement with governing body oversight.',
        },
        {
          kind: 'slide',
          id: 'd2-cms-s6',
          title: 'Patient Rights Conditions',
          content:
            'The Patient Rights CoP (§482.13) is among the most heavily surveyed conditions. It requires hospitals to inform patients of their rights, establish a grievance process, obtain informed consent, protect patient privacy, and ensure freedom from restraints and seclusion except when clinically necessary. Patients must receive a copy of their rights upon admission.',
          visual: {
            type: 'table',
            headers: ['Right', 'Key Requirement'],
            rows: [
              ['Notice of Rights', 'Provided at admission in understandable language'],
              ['Grievance Process', 'Written response to formal grievances required'],
              ['Privacy', 'Personal privacy and confidentiality of records'],
              ['Informed Consent', 'Before procedures, in language patient understands'],
              ['Restraint/Seclusion', 'Only for clinical safety, with physician orders'],
              ['Advance Directives', 'Must be asked about and documented on admission'],
            ],
          },
          keyTakeaway:
            'Patient rights CoPs require notification of rights at admission, a formal grievance process, and strict restraint/seclusion protocols.',
        },
        {
          kind: 'slide',
          id: 'd2-cms-s7',
          title: 'Enforcement & Consequences of Noncompliance',
          content:
            'When a hospital is found noncompliant with CoPs, CMS initiates a progressive enforcement process. Hospitals receive a Statement of Deficiencies and must submit a Plan of Correction. If deficiencies are not corrected, CMS may impose sanctions including civil monetary penalties, denial of payment for new admissions, or ultimately termination from Medicare. Immediate jeopardy findings trigger accelerated enforcement timelines.',
          visual: {
            type: 'formula',
            expression: 'Deficiency Found → Statement of Deficiencies → Plan of Correction → Follow-up Survey → Resolution or Escalation',
            variables: {
              'Statement of Deficiencies': 'Official document listing noncompliant areas',
              'Plan of Correction': 'Hospital\'s written response with corrective actions and timelines',
              'Follow-up Survey': 'Verification that corrections are implemented',
              'Escalation': 'Civil penalties, payment denial, or termination if unresolved',
            },
          },
          keyTakeaway:
            'CoP noncompliance triggers a progressive enforcement process that can escalate to termination from Medicare if deficiencies are not corrected.',
        },
      ],
    },
    {
      id: 'd2-cms-practice',
      topicId: 'd2-cms-conditions',
      title: 'CMS Conditions of Participation Practice Questions',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd2-cms-q1',
          type: 'multiple-choice',
          prompt: 'Under which Code of Federal Regulations part are hospital Conditions of Participation found?',
          options: ['42 CFR Part 405', '42 CFR Part 482', '42 CFR Part 485', '42 CFR Part 488'],
          correctAnswer: '42 CFR Part 482',
          explanation:
            'Hospital CoPs are codified under 42 CFR Part 482. Part 485 covers Critical Access Hospitals, and Part 488 covers the survey and enforcement process.',
          difficulty: 2,
          tags: ['cms', 'cops', 'regulations'],
        },
        {
          kind: 'question',
          id: 'd2-cms-q2',
          type: 'multiple-choice',
          prompt: 'Which entity holds ultimate responsibility for the hospital\'s QAPI program under CMS CoPs?',
          options: [
            'Chief Medical Officer',
            'Chief Nursing Officer',
            'Governing Body',
            'Quality Department Director',
          ],
          correctAnswer: 'Governing Body',
          explanation:
            'Under §482.21, the governing body is ultimately responsible for ensuring the QAPI program is defined, implemented, and maintained effectively.',
          difficulty: 2,
          tags: ['cms', 'qapi', 'governing-body'],
        },
        {
          kind: 'question',
          id: 'd2-cms-q3',
          type: 'multiple-choice',
          prompt: 'Which of the following is NOT a CMS-approved accrediting organization that can grant deemed status?',
          options: [
            'The Joint Commission',
            'DNV GL Healthcare',
            'Magnet Recognition Program',
            'Center for Improvement in Healthcare Quality (CIHQ)',
          ],
          correctAnswer: 'Magnet Recognition Program',
          explanation:
            'The Magnet Recognition Program is a nursing excellence designation from ANCC, not a CMS-approved accrediting organization for deemed status purposes.',
          difficulty: 2,
          tags: ['cms', 'deemed-status', 'accrediting-organizations'],
        },
        {
          kind: 'question',
          id: 'd2-cms-q4',
          type: 'multiple-choice',
          prompt: 'What must a hospital provide to patients upon admission regarding their rights?',
          options: [
            'A verbal summary from the admitting nurse',
            'A copy of the hospital\'s financial policies',
            'Written notice of patient rights in understandable language',
            'A signed waiver acknowledging hospital policies',
          ],
          correctAnswer: 'Written notice of patient rights in understandable language',
          explanation:
            'Under §482.13, hospitals must provide patients with written notice of their rights in a language and manner they can understand upon admission.',
          difficulty: 1,
          tags: ['cms', 'patient-rights'],
        },
        {
          kind: 'question',
          id: 'd2-cms-q5',
          type: 'multiple-choice',
          prompt: 'What is the first step CMS takes when a hospital is found noncompliant with CoPs?',
          options: [
            'Immediate termination from Medicare',
            'Issuance of a Statement of Deficiencies',
            'Imposition of civil monetary penalties',
            'Denial of payment for new admissions',
          ],
          correctAnswer: 'Issuance of a Statement of Deficiencies',
          explanation:
            'The enforcement process begins with a Statement of Deficiencies, which documents the specific areas of noncompliance and triggers the hospital\'s obligation to submit a Plan of Correction.',
          difficulty: 2,
          tags: ['cms', 'enforcement', 'deficiencies'],
        },
        {
          kind: 'question',
          id: 'd2-cms-q6',
          type: 'true-false',
          prompt: 'A hospital can be state-licensed but not federally certified to participate in Medicare.',
          correctAnswer: 'true',
          explanation:
            'State licensure and federal certification are separate processes. A hospital can hold a state license to operate without being certified to participate in Medicare/Medicaid programs.',
          difficulty: 1,
          tags: ['cms', 'state-licensure', 'certification'],
        },
        {
          kind: 'question',
          id: 'd2-cms-q7',
          type: 'true-false',
          prompt: 'CMS cannot conduct surveys of hospitals that hold deemed status through an accrediting organization.',
          correctAnswer: 'false',
          explanation:
            'CMS retains the right to conduct validation surveys and complaint-triggered surveys of deemed hospitals to verify that accreditation standards meet CoP requirements.',
          difficulty: 1,
          tags: ['cms', 'deemed-status', 'validation-surveys'],
        },
        {
          kind: 'question',
          id: 'd2-cms-q8',
          type: 'fill-blank',
          prompt: 'The Patient Rights CoP is found in 42 CFR §482.___.',
          correctAnswer: '13',
          explanation:
            'Patient Rights are codified under §482.13 and cover notification of rights, grievance processes, privacy, informed consent, and restraint/seclusion rules.',
          difficulty: 3,
          tags: ['cms', 'patient-rights', 'cfr'],
        },
        {
          kind: 'question',
          id: 'd2-cms-q9',
          type: 'matching',
          prompt: 'Match each CoP category with its primary focus area.',
          matchPairs: [
            { term: '§482.12 — Governing Body', definition: 'Legal responsibility and medical staff oversight' },
            { term: '§482.21 — QAPI', definition: 'Data-driven performance improvement programs' },
            { term: '§482.23 — Nursing Services', definition: 'Adequate staffing and RN supervision' },
            { term: '§482.42 — Infection Prevention', definition: 'Surveillance, prevention, and control programs' },
          ],
          correctAnswer: ['§482.12 — Governing Body', '§482.21 — QAPI', '§482.23 — Nursing Services', '§482.42 — Infection Prevention'],
          explanation:
            'Each CoP section addresses a specific domain of hospital operations, and surveyors evaluate compliance within each area.',
          difficulty: 2,
          tags: ['cms', 'cops', 'categories'],
        },
        {
          kind: 'question',
          id: 'd2-cms-q10',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a State Licensure requirement or a Federal Certification (CoP) requirement.',
          categories: [
            {
              name: 'State Licensure',
              items: ['State-specific building codes', 'State health department oversight', 'Periodic renewal required'],
            },
            {
              name: 'Federal Certification (CoPs)',
              items: ['Required for Medicare billing', 'Uniform national standards', 'CMS survey or deemed status'],
            },
          ],
          correctAnswer: ['State-specific building codes', 'State health department oversight', 'Periodic renewal required', 'Required for Medicare billing', 'Uniform national standards', 'CMS survey or deemed status'],
          explanation:
            'State licensure and federal certification have different governing bodies, standards, and purposes, though both are essential for most hospitals.',
          difficulty: 2,
          tags: ['cms', 'state-licensure', 'certification'],
        },
        {
          kind: 'question',
          id: 'd2-cms-q11',
          type: 'scenario',
          prompt: 'A surveyor discovers that the hospital has no formal process for tracking adverse patient events and lacks evidence of data-driven performance improvement activities. Which CoP is most directly violated?',
          scenarioContext:
            'A 150-bed community hospital is undergoing a CMS certification survey. The survey team is reviewing the hospital\'s quality and safety infrastructure.',
          correctAnswer: 'QAPI (§482.21)',
          options: [
            'Patient Rights (§482.13)',
            'QAPI (§482.21)',
            'Governing Body (§482.12)',
            'Nursing Services (§482.23)',
          ],
          explanation:
            'The QAPI CoP (§482.21) specifically requires hospitals to track adverse events and use data for performance improvement. While the governing body oversees QAPI, the direct violation is of the QAPI condition itself.',
          difficulty: 3,
          tags: ['cms', 'qapi', 'survey-findings'],
        },
        {
          kind: 'question',
          id: 'd2-cms-q12',
          type: 'multiple-choice',
          prompt: 'What document must a hospital submit in response to a Statement of Deficiencies from CMS?',
          options: [
            'Evidence of Standards Compliance',
            'Plan of Correction',
            'Root Cause Analysis',
            'Corrective Action Report',
          ],
          correctAnswer: 'Plan of Correction',
          explanation:
            'Hospitals must submit a Plan of Correction (PoC) in response to a Statement of Deficiencies, detailing specific corrective actions and timelines for resolution.',
          difficulty: 2,
          tags: ['cms', 'enforcement', 'plan-of-correction'],
        },
      ],
    },
  ],
};
