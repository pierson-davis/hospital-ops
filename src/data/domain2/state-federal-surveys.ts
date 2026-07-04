import type { Topic } from '../../types';

export const stateFederalSurveys: Topic = {
  id: 'd2-state-federal-surveys',
  domainId: 'regulatory-compliance',
  title: 'State & Federal Survey Processes',
  description:
    'Learn about state survey agencies, complaint-driven surveys, immediate jeopardy determinations, plans of correction, and CMS enforcement actions.',
  lessons: [
    {
      id: 'd2-sfs-learn',
      topicId: 'd2-state-federal-surveys',
      title: 'State & Federal Survey Processes',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd2-sfs-s1',
          title: 'Overview of the Survey System',
          content:
            'The hospital survey system involves a partnership between CMS and State Survey Agencies (SAs). CMS contracts with each state\'s designated SA to conduct certification surveys, complaint investigations, and follow-up inspections on behalf of CMS. Separately, accrediting organizations like The Joint Commission conduct deemed status surveys. This multi-layered system ensures ongoing compliance with federal and state requirements.',
          visual: {
            type: 'table',
            headers: ['Survey Entity', 'Authority', 'Primary Function'],
            rows: [
              ['CMS', 'Federal', 'Sets CoPs, oversees survey system, final enforcement authority'],
              ['State Survey Agency', 'State (CMS contract)', 'Conducts surveys, complaint investigations, licensure inspections'],
              ['Accrediting Organizations', 'CMS-approved', 'Deemed status surveys substituting for CMS certification'],
              ['CMS Regional Office', 'Federal', 'Oversees SA performance, handles escalated enforcement'],
            ],
          },
          keyTakeaway:
            'The survey system involves CMS, state survey agencies, and accrediting organizations working together to ensure hospital compliance.',
        },
        {
          kind: 'slide',
          id: 'd2-sfs-s2',
          title: 'State Survey Agency (SA) Functions',
          content:
            'State Survey Agencies serve as the primary inspection workforce for CMS. They conduct initial certification surveys for new hospitals, periodic recertification surveys, complaint investigations, and validation surveys of deemed hospitals. SAs employ teams of surveyors with clinical and regulatory expertise. They also enforce state licensure requirements, which may exceed federal CoPs. SA findings are reported to CMS for enforcement decisions.',
          visual: {
            type: 'list',
            items: [
              'Initial certification surveys for new Medicare applicants',
              'Recertification surveys (every 3-6 years for non-deemed hospitals)',
              'Complaint investigations — must investigate within designated timeframes',
              'Validation surveys of accredited (deemed) hospitals',
              'State licensure inspections (separate from federal surveys)',
              'Follow-up surveys to verify correction of deficiencies',
            ],
          },
          keyTakeaway:
            'State survey agencies conduct certification, complaint, validation, and follow-up surveys on behalf of CMS and for state licensure.',
        },
        {
          kind: 'slide',
          id: 'd2-sfs-s3',
          title: 'Complaint-Driven Surveys',
          content:
            'Anyone can file a complaint against a hospital with the state survey agency or CMS. Complaints are triaged by severity: immediate jeopardy complaints must be investigated within 2 working days, while non-immediate jeopardy complaints are investigated within 45 days. CMS prioritizes complaints alleging patient harm, EMTALA violations, and immediate threats to safety. The identity of complainants is protected by law.',
          visual: {
            type: 'table',
            headers: ['Priority Level', 'Investigation Timeline', 'Examples'],
            rows: [
              ['Immediate Jeopardy', 'Within 2 working days', 'Patient death from neglect, imminent harm situations'],
              ['High Priority', 'Within 10 working days', 'Serious patient harm, repeat deficiencies'],
              ['Medium Priority', 'Within 45 calendar days', 'Systemic care concerns, non-life-threatening issues'],
              ['Administrative Review', 'Within 45 calendar days', 'Policy disputes, non-clinical complaints'],
            ],
          },
          keyTakeaway:
            'Complaint severity determines investigation timelines, with immediate jeopardy complaints requiring investigation within 2 working days.',
        },
        {
          kind: 'slide',
          id: 'd2-sfs-s4',
          title: 'Immediate Jeopardy (IJ)',
          content:
            'Immediate jeopardy is the most serious survey finding, defined as a situation where the provider\'s noncompliance has caused, or is likely to cause, serious injury, harm, impairment, or death to a patient. When IJ is identified, the hospital must take immediate action to remove the jeopardy. The SA must notify CMS within 2 working days, and the hospital faces an accelerated termination timeline of 23 calendar days if the jeopardy is not removed.',
          visual: {
            type: 'formula',
            expression: 'IJ Found → Immediate Notification → Hospital Must Remove Jeopardy → 23-Day Termination Clock',
            variables: {
              'IJ Found': 'Surveyor identifies situation causing or likely to cause serious harm',
              'Immediate Notification': 'SA notifies CMS and hospital administration immediately',
              'Hospital Must Remove Jeopardy': 'Immediate corrective actions required',
              '23-Day Termination Clock': 'Medicare termination if jeopardy not removed within 23 days',
            },
          },
          keyTakeaway:
            'Immediate jeopardy triggers a 23-day termination clock, requiring hospitals to take immediate action to remove the threat to patient safety.',
        },
        {
          kind: 'slide',
          id: 'd2-sfs-s5',
          title: 'Statement of Deficiencies & Plans of Correction',
          content:
            'After a survey identifies noncompliance, the SA issues a Statement of Deficiencies (Form CMS-2567) detailing each deficient practice. The hospital must submit a Plan of Correction (PoC) within 10 calendar days, specifying corrective actions, responsible parties, implementation dates, and monitoring mechanisms. The PoC is a legally binding document, and all corrections must be completed within the timeframe specified. The SA conducts a follow-up survey to verify correction.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Statement of Deficiencies',
              items: [
                'Form CMS-2567',
                'Lists each deficient practice',
                'Includes specific regulatory citations',
                'Documents evidence from survey',
              ],
            },
            right: {
              label: 'Plan of Correction',
              items: [
                'Due within 10 calendar days',
                'Specific corrective actions for each deficiency',
                'Named responsible parties and target dates',
                'Monitoring plan to prevent recurrence',
              ],
            },
          },
          keyTakeaway:
            'Hospitals must submit a Plan of Correction within 10 days of receiving a Statement of Deficiencies, with specific actions and timelines.',
        },
        {
          kind: 'slide',
          id: 'd2-sfs-s6',
          title: 'CMS Enforcement Actions',
          content:
            'CMS has a range of enforcement remedies for hospitals that fail to maintain CoP compliance. These escalate from less to more severe: directed plan of correction, state monitoring, civil monetary penalties, denial of payment for new admissions, temporary management, and ultimately termination from the Medicare program. The specific remedy depends on the severity and duration of noncompliance. CMS may also impose a directed in-service training requirement.',
          visual: {
            type: 'list',
            items: [
              'Directed Plan of Correction — CMS specifies the required corrective actions',
              'State Monitoring — SA conducts frequent unannounced visits',
              'Civil Monetary Penalties — per day or per instance fines',
              'Denial of Payment for New Admissions — no Medicare payment for new patients',
              'Directed In-Service Training — mandatory education on deficient areas',
              'Temporary Management — CMS appoints interim management',
              'Termination from Medicare — loss of Medicare provider agreement',
            ],
            ordered: true,
          },
          keyTakeaway:
            'CMS enforcement ranges from directed corrections and monitoring to civil penalties, payment denial, and Medicare termination.',
        },
        {
          kind: 'slide',
          id: 'd2-sfs-s7',
          title: 'Survey Outcomes & Public Reporting',
          content:
            'Survey results are publicly available on the CMS Care Compare website and state health department portals. Hospitals can dispute survey findings through an Informal Dispute Resolution (IDR) process before the PoC deadline. Consistent compliance builds a positive survey history, while repeated deficiencies escalate enforcement actions. Hospitals should maintain a survey readiness program that includes staff education, mock surveys, and continuous environment-of-care monitoring.',
          visual: {
            type: 'table',
            headers: ['Outcome', 'Description', 'Hospital Action'],
            rows: [
              ['No deficiencies', 'Full compliance found', 'Maintain current practices'],
              ['Deficiencies cited', 'Noncompliance identified', 'Submit PoC within 10 days'],
              ['Immediate jeopardy', 'Serious patient safety threat', 'Immediate corrective action required'],
              ['Repeat deficiency', 'Same deficiency found again', 'Escalated enforcement, additional scrutiny'],
              ['Condition-level deficiency', 'Entire CoP not met', 'Accelerated enforcement timeline'],
            ],
          },
          keyTakeaway:
            'Survey results are publicly reported, and hospitals can dispute findings through IDR while maintaining continuous survey readiness.',
        },
      ],
    },
    {
      id: 'd2-sfs-practice',
      topicId: 'd2-state-federal-surveys',
      title: 'State & Federal Survey Processes Practice Questions',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd2-sfs-q1',
          type: 'multiple-choice',
          prompt: 'Within how many working days must an immediate jeopardy complaint be investigated?',
          options: ['1 working day', '2 working days', '5 working days', '10 working days'],
          correctAnswer: '2 working days',
          explanation:
            'Immediate jeopardy complaints — those alleging situations that have caused or are likely to cause serious harm — must be investigated within 2 working days.',
          difficulty: 2,
          tags: ['surveys', 'immediate-jeopardy', 'complaints'],
        },
        {
          kind: 'question',
          id: 'd2-sfs-q2',
          type: 'multiple-choice',
          prompt: 'What CMS form is used to document survey deficiencies?',
          options: ['CMS-1500', 'CMS-2567', 'CMS-855', 'CMS-1450'],
          correctAnswer: 'CMS-2567',
          explanation:
            'Form CMS-2567 is the Statement of Deficiencies issued after a survey, documenting each deficient practice with regulatory citations and evidence.',
          difficulty: 2,
          tags: ['surveys', 'deficiencies', 'cms-forms'],
        },
        {
          kind: 'question',
          id: 'd2-sfs-q3',
          type: 'multiple-choice',
          prompt: 'How many calendar days does a hospital have to submit a Plan of Correction after receiving a Statement of Deficiencies?',
          options: ['5 days', '10 days', '15 days', '30 days'],
          correctAnswer: '10 days',
          explanation:
            'Hospitals must submit their Plan of Correction within 10 calendar days of receiving the Statement of Deficiencies (CMS-2567).',
          difficulty: 1,
          tags: ['surveys', 'plan-of-correction'],
        },
        {
          kind: 'question',
          id: 'd2-sfs-q4',
          type: 'multiple-choice',
          prompt: 'What is the accelerated termination timeline when immediate jeopardy is identified and not removed?',
          options: ['7 calendar days', '14 calendar days', '23 calendar days', '30 calendar days'],
          correctAnswer: '23 calendar days',
          explanation:
            'When immediate jeopardy is identified, the hospital faces a 23-calendar-day termination timeline from Medicare if the jeopardy is not removed.',
          difficulty: 2,
          tags: ['surveys', 'immediate-jeopardy', 'termination'],
        },
        {
          kind: 'question',
          id: 'd2-sfs-q5',
          type: 'multiple-choice',
          prompt: 'Which entity has final enforcement authority over Medicare Conditions of Participation?',
          options: [
            'State Survey Agency',
            'The Joint Commission',
            'CMS',
            'State Health Department',
          ],
          correctAnswer: 'CMS',
          explanation:
            'While state survey agencies conduct inspections and accrediting organizations provide deemed status, CMS holds final enforcement authority over CoPs.',
          difficulty: 1,
          tags: ['surveys', 'enforcement', 'cms'],
        },
        {
          kind: 'question',
          id: 'd2-sfs-q6',
          type: 'multiple-choice',
          prompt: 'Which of the following is the most severe CMS enforcement action?',
          options: [
            'Civil monetary penalties',
            'Denial of payment for new admissions',
            'Directed Plan of Correction',
            'Termination from the Medicare program',
          ],
          correctAnswer: 'Termination from the Medicare program',
          explanation:
            'Termination from Medicare is the most severe enforcement action, resulting in complete loss of the hospital\'s Medicare provider agreement and reimbursement.',
          difficulty: 1,
          tags: ['surveys', 'enforcement', 'termination'],
        },
        {
          kind: 'question',
          id: 'd2-sfs-q7',
          type: 'true-false',
          prompt: 'The identity of individuals who file complaints against hospitals is protected by law.',
          correctAnswer: 'true',
          explanation:
            'Federal law protects the identity of complainants. State survey agencies and CMS do not disclose who filed the complaint to the hospital being investigated.',
          difficulty: 1,
          tags: ['surveys', 'complaints', 'confidentiality'],
        },
        {
          kind: 'question',
          id: 'd2-sfs-q8',
          type: 'true-false',
          prompt: 'Hospitals with deemed status from an accrediting organization are exempt from state complaint investigations.',
          correctAnswer: 'false',
          explanation:
            'Deemed status only substitutes for the routine certification survey. State survey agencies can still investigate complaints and conduct validation surveys of deemed hospitals.',
          difficulty: 2,
          tags: ['surveys', 'deemed-status', 'complaints'],
        },
        {
          kind: 'question',
          id: 'd2-sfs-q9',
          type: 'fill-blank',
          prompt: 'Non-immediate jeopardy complaints must generally be investigated within ___ calendar days.',
          correctAnswer: '45',
          explanation:
            'Medium-priority and administrative complaints are generally investigated within 45 calendar days, though high-priority complaints have a 10-working-day timeline.',
          difficulty: 2,
          tags: ['surveys', 'complaints', 'timelines'],
        },
        {
          kind: 'question',
          id: 'd2-sfs-q10',
          type: 'matching',
          prompt: 'Match each CMS enforcement remedy with its description.',
          matchPairs: [
            { term: 'Directed Plan of Correction', definition: 'CMS specifies the exact corrective actions the hospital must take' },
            { term: 'State Monitoring', definition: 'Frequent unannounced SA visits to verify ongoing compliance' },
            { term: 'Denial of Payment', definition: 'No Medicare reimbursement for newly admitted patients' },
            { term: 'Temporary Management', definition: 'CMS appoints interim leadership to manage the hospital' },
          ],
          correctAnswer: ['Directed Plan of Correction', 'State Monitoring', 'Denial of Payment', 'Temporary Management'],
          explanation:
            'CMS enforcement remedies escalate in severity, from directed corrections to temporary management and ultimately termination.',
          difficulty: 2,
          tags: ['surveys', 'enforcement', 'remedies'],
        },
        {
          kind: 'question',
          id: 'd2-sfs-q11',
          type: 'drag-drop',
          prompt: 'Categorize each survey type by who conducts it.',
          categories: [
            {
              name: 'State Survey Agency',
              items: ['Initial certification survey', 'Complaint investigation', 'State licensure inspection', 'Validation survey of deemed hospital'],
            },
            {
              name: 'Accrediting Organization',
              items: ['Deemed status survey', 'Triennial accreditation survey', 'For-cause survey'],
            },
          ],
          correctAnswer: ['Initial certification survey', 'Complaint investigation', 'State licensure inspection', 'Validation survey of deemed hospital', 'Deemed status survey', 'Triennial accreditation survey', 'For-cause survey'],
          explanation:
            'State survey agencies handle government certification and complaint functions, while accrediting organizations conduct their own survey programs for deemed status.',
          difficulty: 2,
          tags: ['surveys', 'survey-types', 'entities'],
        },
        {
          kind: 'question',
          id: 'd2-sfs-q12',
          type: 'scenario',
          prompt: 'What is the most likely enforcement trajectory for this hospital?',
          scenarioContext:
            'During a complaint investigation, state surveyors find that a hospital\'s ICU has been operating with dangerously low nurse-to-patient ratios for the past month, and two patients have experienced preventable adverse events as a direct result. The surveyors determine this constitutes immediate jeopardy.',
          correctAnswer: 'The hospital must take immediate corrective action, and a 23-day termination clock begins; failure to remove the jeopardy results in Medicare termination',
          options: [
            'The hospital receives a warning letter and has 90 days to improve staffing',
            'The hospital must take immediate corrective action, and a 23-day termination clock begins; failure to remove the jeopardy results in Medicare termination',
            'The state survey agency closes the ICU until staffing improves',
            'CMS appoints temporary management immediately and takes over hospital operations',
          ],
          explanation:
            'Immediate jeopardy findings trigger an accelerated 23-day termination timeline. The hospital must take immediate action to remove the jeopardy. If not removed, the Medicare provider agreement is terminated.',
          difficulty: 3,
          tags: ['surveys', 'immediate-jeopardy', 'enforcement', 'scenario'],
        },
      ],
    },
  ],
};
