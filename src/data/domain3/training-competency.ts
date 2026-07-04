import type { Topic } from '../../types';

export const trainingCompetency: Topic = {
  id: 'd3-training-competency',
  domainId: 'workforce-management',
  title: 'Training & Competency Assessment',
  description: 'Orientation programs, annual competencies, continuing education, simulation training, and competency validation methods for hospital staff.',
  lessons: [
    {
      id: 'd3-tc-learn',
      topicId: 'd3-training-competency',
      title: 'Training & Competency Assessment',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd3-tc-s1',
          title: 'Orientation Program Structure',
          content: 'Hospital orientation programs combine general organization-wide orientation with department-specific and role-specific training. General orientation covers mission, safety, infection control, HIPAA, and emergency codes. Department orientation includes unit-specific policies, equipment, and workflows. A structured timeline with competency checkpoints ensures readiness.',
          visual: {
            type: 'table',
            headers: ['Phase', 'Duration', 'Content Focus'],
            rows: [
              ['General Orientation', '1-3 days', 'Organization culture, compliance, safety'],
              ['Department Orientation', '1-2 weeks', 'Unit policies, equipment, documentation'],
              ['Precepted Practice', '4-12 weeks', 'Supervised clinical practice with preceptor'],
              ['Independent Practice', 'Ongoing', 'Full duties with resource support available']
            ]
          },
          keyTakeaway: 'Effective orientation programs progress from general knowledge through supervised practice to independent competence over a structured timeline.'
        },
        {
          kind: 'slide',
          id: 'd3-tc-s2',
          title: 'Competency Validation Methods',
          content: 'Competency validation confirms that staff can safely perform their job duties. Methods include direct observation, skills demonstration, written testing, simulation, and peer review. The validation method should match the skill being assessed. High-risk, low-frequency skills require more rigorous validation methods such as simulation.',
          visual: {
            type: 'list',
            items: [
              'Direct observation: watch employee perform skill in clinical setting',
              'Skills demonstration: return demonstration in lab or simulation center',
              'Written assessment: test knowledge of policies, procedures, protocols',
              'Simulation: high-fidelity scenarios for complex or emergency skills',
              'Peer review: colleague evaluation of clinical practice',
              'Exemplar/case study: written narrative demonstrating competence'
            ],
            ordered: false
          },
          keyTakeaway: 'The competency validation method should be matched to the complexity and risk level of the skill being assessed.'
        },
        {
          kind: 'slide',
          id: 'd3-tc-s3',
          title: 'Annual Competency Requirements',
          content: 'Joint Commission and CMS require ongoing competency assessment for all clinical staff. Annual competencies typically focus on high-risk, problem-prone, or low-frequency skills relevant to the role. Departments must identify required competencies based on population served, equipment used, and regulatory requirements. Documentation must be maintained in employee files.',
          visual: {
            type: 'comparison',
            left: { label: 'Common Annual Competencies', items: ['BLS/ACLS recertification', 'Blood product administration', 'Medication administration safety', 'Restraint application and monitoring', 'Patient assessment skills'] },
            right: { label: 'Unit-Specific Examples', items: ['ICU: ventilator management', 'OR: surgical counts and timeout', 'ED: triage acuity assessment', 'OB: fetal monitoring interpretation', 'Peds: weight-based dosing'] }
          },
          keyTakeaway: 'Annual competencies must target high-risk, problem-prone, and low-frequency skills specific to each role and department.'
        },
        {
          kind: 'slide',
          id: 'd3-tc-s4',
          title: 'Continuing Education Requirements',
          content: 'Healthcare professionals must complete continuing education (CE) to maintain licensure and certification. Requirements vary by state and discipline. Hospitals typically support CE through tuition reimbursement, in-house education programs, and online learning platforms. Tracking CE compliance across hundreds of staff requires robust learning management systems.',
          visual: {
            type: 'table',
            headers: ['Discipline', 'Typical CE Requirement', 'Renewal Cycle'],
            rows: [
              ['Registered Nurse', '20-40 hours', 'Every 2 years (varies by state)'],
              ['Physician', '50 CME credits/year', 'MOC cycle (every 10 years)'],
              ['Pharmacist', '30 hours', 'Every 2 years'],
              ['Respiratory Therapist', '30 hours', 'Every 2 years'],
              ['Physical Therapist', '20-40 hours', 'Every 2 years']
            ]
          },
          keyTakeaway: 'Hospitals must track and support continuing education requirements across all disciplines to maintain regulatory compliance.'
        },
        {
          kind: 'slide',
          id: 'd3-tc-s5',
          title: 'Simulation-Based Training',
          content: 'Simulation training uses realistic clinical scenarios with mannequins, standardized patients, or virtual reality to develop and assess skills without patient risk. High-fidelity simulation is especially valuable for emergency response, surgical skills, and interdisciplinary team training. Debriefing after simulation is essential for learning transfer.',
          visual: {
            type: 'list',
            items: [
              '1. Pre-briefing: set learning objectives and ground rules',
              '2. Scenario execution: realistic clinical simulation',
              '3. Debriefing: guided reflection on performance (most critical phase)',
              '4. Evaluation: assess individual and team competencies',
              '5. Follow-up: address gaps and plan reinforcement'
            ],
            ordered: true
          },
          keyTakeaway: 'Simulation provides safe, repeatable practice for high-risk scenarios, with structured debriefing being the most critical learning phase.'
        },
        {
          kind: 'slide',
          id: 'd3-tc-s6',
          title: 'Preceptor Programs and Development',
          content: 'Preceptors are experienced clinicians who guide new employees through orientation and skill development. Effective preceptor programs require formal selection criteria, preceptor training, workload adjustment, and recognition. Research shows preceptor quality is the strongest predictor of new nurse retention. Most programs train preceptors in adult learning principles and feedback techniques.',
          visual: {
            type: 'comparison',
            left: { label: 'Preceptor Qualities', items: ['Clinical expertise (3+ years)', 'Strong communication skills', 'Patience and teaching ability', 'Positive role modeling', 'Commitment to development'] },
            right: { label: 'Program Elements', items: ['Formal preceptor training course', 'Reduced patient assignments', 'Structured feedback tools', 'Recognition and compensation', 'Performance evaluation of preceptors'] }
          },
          keyTakeaway: 'Preceptor quality is the strongest predictor of new employee retention, making preceptor development a high-priority investment.'
        },
        {
          kind: 'slide',
          id: 'd3-tc-s7',
          title: 'Learning Management Systems (LMS)',
          content: 'A Learning Management System centralizes assignment, delivery, tracking, and reporting of all education and competency activities. Key features include automated assignment based on role and department, deadline tracking with escalation, compliance reporting, and integration with HR systems. An effective LMS reduces administrative burden and ensures no staff member falls through compliance gaps.',
          visual: {
            type: 'list',
            items: [
              'Automated course assignment based on job role and department',
              'Deadline tracking with reminder notifications and escalation',
              'Real-time compliance dashboards for managers and leadership',
              'Online course delivery with testing and documentation',
              'Integration with credentialing and HR information systems',
              'Regulatory reporting for Joint Commission, CMS, and state surveys'
            ],
            ordered: false
          },
          keyTakeaway: 'An LMS is essential infrastructure for managing education compliance across large hospital workforces with diverse role requirements.'
        }
      ]
    },
    {
      id: 'd3-tc-practice',
      topicId: 'd3-training-competency',
      title: 'Training & Competency Assessment Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd3-tc-q1',
          type: 'multiple-choice',
          prompt: 'Which phase of simulation-based training is considered the most critical for learning transfer?',
          options: ['Pre-briefing', 'Scenario execution', 'Debriefing', 'Written evaluation'],
          correctAnswer: 'Debriefing',
          explanation: 'Debriefing is the most critical phase of simulation because it provides structured reflection on performance, enabling participants to analyze their decisions and identify areas for improvement.',
          difficulty: 1,
          tags: ['simulation', 'debriefing', 'education']
        },
        {
          kind: 'question',
          id: 'd3-tc-q2',
          type: 'multiple-choice',
          prompt: 'Annual competency assessments should primarily focus on which types of skills?',
          options: [
            'Skills the employee performs every day',
            'High-risk, problem-prone, and low-frequency skills',
            'Only skills required for certification renewal',
            'Administrative and documentation skills'
          ],
          correctAnswer: 'High-risk, problem-prone, and low-frequency skills',
          explanation: 'Joint Commission and CMS standards require annual competencies to focus on high-risk, problem-prone, and low-frequency skills because these carry the greatest potential for patient harm if performed incorrectly.',
          difficulty: 2,
          tags: ['annual-competency', 'joint-commission', 'assessment']
        },
        {
          kind: 'question',
          id: 'd3-tc-q3',
          type: 'true-false',
          prompt: 'Research shows that preceptor quality is the strongest predictor of new nurse retention during the first year.',
          correctAnswer: 'true',
          explanation: 'Multiple studies have demonstrated that the quality of the precepting experience, including preceptor skill, availability, and supportiveness, is the single strongest predictor of whether new nurses stay beyond their first year.',
          difficulty: 1,
          tags: ['preceptor', 'retention', 'evidence']
        },
        {
          kind: 'question',
          id: 'd3-tc-q4',
          type: 'matching',
          prompt: 'Match each competency validation method to its best use case.',
          matchPairs: [
            { term: 'Direct observation', definition: 'Assessing routine clinical skills in the work environment' },
            { term: 'High-fidelity simulation', definition: 'Practicing emergency response or complex team scenarios' },
            { term: 'Written assessment', definition: 'Testing knowledge of policies, protocols, and guidelines' },
            { term: 'Exemplar/case study', definition: 'Demonstrating clinical reasoning through narrative analysis' }
          ],
          correctAnswer: ['Direct observation:Assessing routine clinical skills in the work environment', 'High-fidelity simulation:Practicing emergency response or complex team scenarios', 'Written assessment:Testing knowledge of policies, protocols, and guidelines', 'Exemplar/case study:Demonstrating clinical reasoning through narrative analysis'],
          explanation: 'Each validation method has strengths suited to specific skill types, and the method should match the complexity and nature of the competency being assessed.',
          difficulty: 2,
          tags: ['validation-methods', 'competency', 'assessment']
        },
        {
          kind: 'question',
          id: 'd3-tc-q5',
          type: 'multiple-choice',
          prompt: 'What is the typical duration of the precepted practice phase for a new graduate nurse orientation?',
          options: ['1-2 days', '1-2 weeks', '4-12 weeks', '6-12 months'],
          correctAnswer: '4-12 weeks',
          explanation: 'The precepted practice phase for new graduate nurses typically lasts 4-12 weeks depending on the specialty and complexity of the unit, with ICU and specialty units generally requiring longer orientation periods.',
          difficulty: 2,
          tags: ['orientation', 'preceptor', 'timeline']
        },
        {
          kind: 'question',
          id: 'd3-tc-q6',
          type: 'fill-blank',
          prompt: 'Physicians must complete approximately ____ CME credits per year to maintain their medical license and board certification.',
          correctAnswer: '50',
          explanation: 'Most physician specialties require approximately 50 CME (Continuing Medical Education) credits per year, though specific requirements vary by specialty board and state licensing requirements.',
          difficulty: 2,
          tags: ['cme', 'continuing-education', 'physicians']
        },
        {
          kind: 'question',
          id: 'd3-tc-q7',
          type: 'multiple-choice',
          prompt: 'Which LMS feature is most critical for maintaining regulatory compliance across a large hospital workforce?',
          options: [
            'Video streaming capability',
            'Social learning forums',
            'Automated assignment based on role with deadline tracking and escalation',
            'Gamification and badge rewards'
          ],
          correctAnswer: 'Automated assignment based on role with deadline tracking and escalation',
          explanation: 'Automated role-based assignment with deadline tracking ensures every employee receives required training and that non-compliance is escalated before regulatory risk materializes.',
          difficulty: 2,
          tags: ['lms', 'compliance', 'technology']
        },
        {
          kind: 'question',
          id: 'd3-tc-q8',
          type: 'true-false',
          prompt: 'General hospital orientation is sufficient to prepare a new nurse for independent clinical practice on a specialty unit.',
          correctAnswer: 'false',
          explanation: 'General orientation covers organization-wide topics but must be followed by department-specific orientation and a supervised precepted practice period before a nurse is cleared for independent clinical practice.',
          difficulty: 1,
          tags: ['orientation', 'preparation', 'practice']
        },
        {
          kind: 'question',
          id: 'd3-tc-q9',
          type: 'drag-drop',
          prompt: 'Categorize each item as belonging to general orientation or department-specific orientation.',
          categories: [
            { name: 'General Orientation', items: ['HIPAA privacy training', 'Fire safety and emergency codes', 'Infection control basics', 'Organizational mission and values'] },
            { name: 'Department-Specific', items: ['Unit-specific medication protocols', 'Specialized equipment training', 'Department documentation systems', 'Population-specific assessment skills'] }
          ],
          correctAnswer: ['HIPAA privacy training:General Orientation', 'Fire safety and emergency codes:General Orientation', 'Infection control basics:General Orientation', 'Organizational mission and values:General Orientation', 'Unit-specific medication protocols:Department-Specific', 'Specialized equipment training:Department-Specific', 'Department documentation systems:Department-Specific', 'Population-specific assessment skills:Department-Specific'],
          explanation: 'General orientation covers universal organizational requirements, while department-specific orientation addresses the unique knowledge and skills needed for each clinical area.',
          difficulty: 1,
          tags: ['orientation', 'general-vs-specific', 'training']
        },
        {
          kind: 'question',
          id: 'd3-tc-q10',
          type: 'scenario',
          prompt: 'Your education department reports that 35% of nursing staff on the night shift are overdue on annual competencies. The deadline for Joint Commission survey readiness is 60 days away. What is the most effective approach?',
          scenarioContext: 'The hospital has 400 night-shift nurses across 12 units. The LMS shows competency modules are available online, but many night-shift nurses report they cannot access computers during their shifts due to patient care demands. Unit managers have not been enforcing completion deadlines.',
          options: [
            'Send an email reminding all night-shift nurses to complete their competencies',
            'Implement a targeted plan with dedicated computer time, manager accountability, mobile-accessible modules, and weekly progress tracking',
            'Allow the competencies to lapse and address during the next annual cycle',
            'Convert all competencies to written tests that can be completed during breaks'
          ],
          correctAnswer: 'Implement a targeted plan with dedicated computer time, manager accountability, mobile-accessible modules, and weekly progress tracking',
          explanation: 'A multi-pronged approach addresses both the access barrier (dedicated time, mobile access) and the accountability gap (manager responsibility, progress tracking), ensuring completion before the survey deadline.',
          difficulty: 3,
          tags: ['compliance', 'competency', 'night-shift', 'management']
        },
        {
          kind: 'question',
          id: 'd3-tc-q11',
          type: 'multiple-choice',
          prompt: 'Which of the following is NOT a recommended criterion for selecting preceptors?',
          options: [
            'Minimum of 3 years clinical experience',
            'Demonstrated teaching and communication skills',
            'Highest seniority on the unit regardless of teaching ability',
            'Positive role modeling and commitment to professional development'
          ],
          correctAnswer: 'Highest seniority on the unit regardless of teaching ability',
          explanation: 'Seniority alone does not qualify someone as an effective preceptor. Selection should be based on clinical expertise, teaching ability, communication skills, and willingness to mentor, not simply years of experience.',
          difficulty: 2,
          tags: ['preceptor', 'selection', 'criteria']
        },
        {
          kind: 'question',
          id: 'd3-tc-q12',
          type: 'multiple-choice',
          prompt: 'For a high-risk, low-frequency skill like malignant hyperthermia response, which competency validation method is most appropriate?',
          options: [
            'Written multiple-choice test',
            'Self-assessment questionnaire',
            'High-fidelity simulation with team-based debriefing',
            'Annual policy review and signature'
          ],
          correctAnswer: 'High-fidelity simulation with team-based debriefing',
          explanation: 'High-risk, low-frequency emergencies like malignant hyperthermia require realistic practice through simulation because staff rarely encounter them in actual clinical practice and the consequences of errors are severe.',
          difficulty: 3,
          tags: ['simulation', 'high-risk', 'competency', 'emergency']
        }
      ]
    }
  ]
};
