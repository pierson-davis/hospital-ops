import type { Topic } from '../../types';

export const patientExperience: Topic = {
  id: 'd6-patient-experience',
  domainId: 'quality-safety',
  title: 'Patient Experience & HCAHPS',
  description:
    'HCAHPS survey domains, patient experience drivers, service recovery frameworks (AIDET, HEART), hourly rounding, and the linkage between patient experience and CMS Star Ratings.',
  lessons: [
    {
      id: 'd6-patient-experience-learn',
      topicId: 'd6-patient-experience',
      title: 'Patient Experience & HCAHPS',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd6-pe-s1',
          title: 'HCAHPS Survey Overview',
          content:
            'The Hospital Consumer Assessment of Healthcare Providers and Systems (HCAHPS) is the first national, standardized, publicly reported survey of patients\' perspectives of hospital care. Administered to a random sample of adult inpatients 48 hours to 6 weeks post-discharge, it enables valid comparisons across hospitals. Results are publicly reported on Hospital Compare and factor into CMS VBP payments.',
          visual: {
            type: 'list',
            items: [
              'First national standardized patient experience survey (launched 2006)',
              'Administered 48 hours to 6 weeks post-discharge',
              'Random sample of adult medical/surgical/maternity inpatients',
              'Results publicly reported on CMS Hospital Compare',
              '25% of Hospital VBP score tied to HCAHPS performance',
              'Survey available in mail, phone, mixed-mode, and IVR formats',
            ],
          },
          keyTakeaway:
            'HCAHPS is the national standardized patient experience survey, publicly reported and tied to 25% of Hospital VBP payment.',
        },
        {
          kind: 'slide',
          id: 'd6-pe-s2',
          title: 'HCAHPS Survey Domains',
          content:
            'HCAHPS measures patient experience across multiple composite domains and individual items. Each composite captures a critical dimension of the inpatient experience. Scores are reported as top-box percentages (proportion of patients giving the most positive response). The survey was updated in 2025 to reflect evolving care models.',
          visual: {
            type: 'table',
            headers: ['Domain', 'What It Measures'],
            rows: [
              ['Nurse Communication', 'Courtesy, respect, listening, explaining'],
              ['Doctor Communication', 'Courtesy, respect, listening, explaining'],
              ['Responsiveness of Staff', 'Help received promptly after call button'],
              ['Communication About Medicines', 'Side effects explained, purpose of medications'],
              ['Cleanliness & Quietness', 'Room cleanliness, nighttime quiet'],
              ['Discharge Information', 'Written info on symptoms, help after discharge'],
              ['Care Transitions', 'Understanding care plan, preferences considered'],
              ['Overall Rating', '0-10 scale overall hospital rating'],
              ['Recommend Hospital', 'Would recommend to friends and family'],
            ],
          },
          keyTakeaway:
            'HCAHPS covers nurse/doctor communication, responsiveness, medications, environment, discharge, transitions, and overall rating.',
        },
        {
          kind: 'slide',
          id: 'd6-pe-s3',
          title: 'Drivers of Patient Experience',
          content:
            'Research consistently shows that nurse communication and responsiveness are the strongest drivers of overall patient experience scores. Staff empathy, managing expectations, keeping patients informed, involving patients in decisions, and effective pain management also significantly influence perception. The physical environment matters, but interpersonal interactions matter more.',
          visual: {
            type: 'list',
            items: [
              'Nurse communication: strongest single driver of overall satisfaction',
              'Responsiveness: how quickly help arrives after a request',
              'Empathy: patients feeling their concerns are heard',
              'Managing expectations: explaining what will happen and when',
              'Shared decision-making: involving patients in their care plan',
              'Pain management: addressing pain promptly and effectively',
              'Environment: cleanliness and noise control support but do not drive scores',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Nurse communication and staff responsiveness are the strongest drivers of overall HCAHPS scores.',
        },
        {
          kind: 'slide',
          id: 'd6-pe-s4',
          title: 'AIDET Communication Framework',
          content:
            'AIDET is a structured communication framework used to standardize patient interactions. It stands for Acknowledge, Introduce, Duration, Explanation, and Thank You. AIDET reduces patient anxiety, sets expectations, and improves perceptions of communication quality. Every patient-facing staff member can use AIDET regardless of role.',
          visual: {
            type: 'list',
            items: [
              'Acknowledge: Greet the patient by name, make eye contact',
              'Introduce: State your name, role, and what you will be doing',
              'Duration: Tell the patient how long a procedure or wait will take',
              'Explanation: Explain what you are doing and why, answer questions',
              'Thank You: Thank the patient for choosing the facility or for their patience',
            ],
            ordered: true,
          },
          keyTakeaway:
            'AIDET (Acknowledge, Introduce, Duration, Explanation, Thank You) standardizes communication to reduce anxiety and improve experience.',
        },
        {
          kind: 'slide',
          id: 'd6-pe-s5',
          title: 'Service Recovery: The HEART Framework',
          content:
            'Service recovery is the process of responding when patient expectations are not met. The HEART framework provides a structured approach: Hear the concern, Empathize, Apologize, Respond with action, and Thank the patient. Effective service recovery can actually improve patient loyalty above pre-failure levels (the "service recovery paradox"). Speed of response is critical.',
          visual: {
            type: 'comparison',
            left: {
              label: 'HEART Framework',
              items: [
                'Hear: Listen actively without interrupting',
                'Empathize: Acknowledge the patient\'s feelings',
                'Apologize: Take responsibility sincerely',
                'Respond: Take concrete action to resolve',
                'Thank: Thank for bringing the issue forward',
              ],
            },
            right: {
              label: 'Service Recovery Principles',
              items: [
                'Respond within minutes, not hours',
                'Empower frontline staff to resolve issues',
                'Escalate unresolved issues immediately',
                'Document and track for pattern identification',
                'Follow up to confirm resolution',
              ],
            },
          },
          keyTakeaway:
            'HEART (Hear, Empathize, Apologize, Respond, Thank) enables rapid service recovery that can paradoxically increase patient loyalty.',
        },
        {
          kind: 'slide',
          id: 'd6-pe-s6',
          title: 'Hourly Rounding',
          content:
            'Purposeful hourly rounding (also called intentional rounding) involves nurses proactively checking on patients every one to two hours using a structured protocol. Research shows it reduces call light use by up to 40%, decreases falls, reduces pressure injuries, and improves HCAHPS scores. The protocol addresses the "4 Ps": pain, positioning, potty (toileting), and possessions within reach.',
          visual: {
            type: 'table',
            headers: ['The 4 Ps', 'Rounding Action'],
            rows: [
              ['Pain', 'Assess pain level, offer medication if due'],
              ['Positioning', 'Reposition patient, assess skin integrity'],
              ['Potty', 'Offer toileting assistance proactively'],
              ['Possessions', 'Ensure call light, phone, water within reach'],
            ],
          },
          keyTakeaway:
            'Hourly rounding on the 4 Ps (Pain, Positioning, Potty, Possessions) reduces call lights by 40%, falls, and improves HCAHPS.',
        },
        {
          kind: 'slide',
          id: 'd6-pe-s7',
          title: 'Patient Experience & CMS Star Ratings Linkage',
          content:
            'Patient experience (HCAHPS) is one of five groups in the CMS Overall Hospital Star Rating and accounts for 25% of the Hospital VBP program score. Hospitals with higher HCAHPS scores tend to also perform better on clinical quality and safety measures. The connection between experience and outcomes reflects the underlying quality of care delivery, communication, and coordination.',
          visual: {
            type: 'formula',
            expression: 'VBP Total Performance Score = Clinical (25%) + Safety (25%) + Engagement (25%) + Efficiency (25%)',
            variables: {
              'Engagement (25%)': 'Derived entirely from HCAHPS survey composites',
              'Star Ratings': 'Patient experience is 1 of 5 equal groups in Overall Star Rating',
              'Correlation': 'Higher HCAHPS scores correlate with better clinical outcomes',
            },
          },
          keyTakeaway:
            'HCAHPS performance drives 25% of VBP score and is one of five Star Rating groups, linking experience directly to finances.',
        },
      ],
    },
    {
      id: 'd6-patient-experience-practice',
      topicId: 'd6-patient-experience',
      title: 'Patient Experience Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd6-pe-q1',
          type: 'multiple-choice',
          prompt: 'What percentage of the Hospital VBP score is determined by HCAHPS performance?',
          options: ['10%', '15%', '25%', '50%'],
          correctAnswer: 2,
          explanation:
            'The Person and Community Engagement domain, based on HCAHPS, accounts for 25% of the Hospital VBP Total Performance Score.',
          difficulty: 1,
          tags: ['hcahps', 'vbp'],
        },
        {
          kind: 'question',
          id: 'd6-pe-q2',
          type: 'multiple-choice',
          prompt: 'Which HCAHPS domain is consistently the strongest driver of overall hospital ratings?',
          options: [
            'Cleanliness and quietness',
            'Nurse communication',
            'Discharge information',
            'Communication about medicines',
          ],
          correctAnswer: 1,
          explanation:
            'Research consistently identifies nurse communication as the strongest single driver of overall HCAHPS scores and hospital ratings.',
          difficulty: 1,
          tags: ['hcahps', 'drivers'],
        },
        {
          kind: 'question',
          id: 'd6-pe-q3',
          type: 'true-false',
          prompt: 'HCAHPS surveys are administered to patients while they are still hospitalized.',
          options: ['True', 'False'],
          correctAnswer: 1,
          explanation:
            'HCAHPS surveys are administered 48 hours to 6 weeks after discharge, not during the hospital stay.',
          difficulty: 1,
          tags: ['hcahps', 'administration'],
        },
        {
          kind: 'question',
          id: 'd6-pe-q4',
          type: 'fill-blank',
          prompt: 'In the AIDET framework, the "D" stands for ________.',
          correctAnswer: 'Duration',
          explanation:
            'AIDET stands for Acknowledge, Introduce, Duration, Explanation, and Thank You. Duration means telling the patient how long something will take.',
          difficulty: 1,
          tags: ['aidet', 'communication'],
        },
        {
          kind: 'question',
          id: 'd6-pe-q5',
          type: 'matching',
          prompt: 'Match each HEART framework step to the correct action.',
          matchPairs: [
            { term: 'Hear', definition: 'Listen actively without interrupting' },
            { term: 'Empathize', definition: 'Acknowledge the patient\'s feelings' },
            { term: 'Apologize', definition: 'Take sincere responsibility' },
            { term: 'Respond', definition: 'Take concrete action to resolve the issue' },
            { term: 'Thank', definition: 'Express gratitude for bringing the concern forward' },
          ],
          correctAnswer: [
            'Listen actively without interrupting',
            'Acknowledge the patient\'s feelings',
            'Take sincere responsibility',
            'Take concrete action to resolve the issue',
            'Express gratitude for bringing the concern forward',
          ],
          explanation:
            'The HEART framework provides a structured five-step approach to service recovery after a patient experience failure.',
          difficulty: 2,
          tags: ['heart', 'service-recovery'],
        },
        {
          kind: 'question',
          id: 'd6-pe-q6',
          type: 'multiple-choice',
          prompt: 'Hourly rounding has been shown to reduce call light use by up to:',
          options: ['10%', '20%', '40%', '60%'],
          correctAnswer: 2,
          explanation:
            'Studies demonstrate that purposeful hourly rounding can reduce call light use by up to 40% by proactively addressing patient needs.',
          difficulty: 2,
          tags: ['hourly-rounding', 'outcomes'],
        },
        {
          kind: 'question',
          id: 'd6-pe-q7',
          type: 'multiple-choice',
          prompt: 'The "4 Ps" of hourly rounding include pain, positioning, potty, and:',
          options: ['Privacy', 'Possessions', 'Plan of care', 'Pharmacy'],
          correctAnswer: 1,
          explanation:
            'The 4 Ps are Pain, Positioning, Potty (toileting), and Possessions (ensuring items are within reach).',
          difficulty: 1,
          tags: ['hourly-rounding', '4-ps'],
        },
        {
          kind: 'question',
          id: 'd6-pe-q8',
          type: 'true-false',
          prompt:
            'The "service recovery paradox" suggests that effective service recovery can make patients MORE loyal than if no failure had occurred.',
          options: ['True', 'False'],
          correctAnswer: 0,
          explanation:
            'The service recovery paradox is a well-documented phenomenon where swift, empathetic recovery from a failure can elevate patient loyalty above pre-failure levels.',
          difficulty: 2,
          tags: ['service-recovery', 'paradox'],
        },
        {
          kind: 'question',
          id: 'd6-pe-q9',
          type: 'scenario',
          scenarioContext:
            'A patient calls the nurse station complaining that her call light went unanswered for 20 minutes, she is in pain, and no one told her when her medication would arrive. The charge nurse responds.',
          prompt: 'Using the HEART framework, which is the CORRECT first step?',
          options: [
            'Apologize immediately for the delay',
            'Hear the patient out by listening without interrupting',
            'Respond by administering pain medication',
            'Thank the patient for being understanding',
          ],
          correctAnswer: 1,
          explanation:
            'The first step in HEART is Hear -- listen actively and completely before moving to empathize, apologize, respond, and thank.',
          difficulty: 2,
          tags: ['heart', 'scenario', 'service-recovery'],
        },
        {
          kind: 'question',
          id: 'd6-pe-q10',
          type: 'multiple-choice',
          prompt: 'How soon after discharge can a patient receive the HCAHPS survey?',
          options: ['Immediately', '24 hours', '48 hours', '1 week'],
          correctAnswer: 2,
          explanation:
            'HCAHPS surveys can be administered no earlier than 48 hours after discharge and no later than 6 weeks after discharge.',
          difficulty: 2,
          tags: ['hcahps', 'timing'],
        },
        {
          kind: 'question',
          id: 'd6-pe-q11',
          type: 'drag-drop',
          prompt: 'Place the AIDET steps in the correct order.',
          categories: [
            {
              name: 'Correct Order',
              items: ['Acknowledge', 'Introduce', 'Duration', 'Explanation', 'Thank You'],
            },
          ],
          correctAnswer: ['Acknowledge', 'Introduce', 'Duration', 'Explanation', 'Thank You'],
          explanation:
            'AIDET follows a specific sequence: Acknowledge the patient, Introduce yourself, state Duration, provide Explanation, and say Thank You.',
          difficulty: 1,
          tags: ['aidet', 'order'],
        },
      ],
    },
  ],
};
