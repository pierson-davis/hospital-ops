import type { Topic } from '../../types';

export const patientSafetyCulture: Topic = {
  id: 'd6-patient-safety-culture',
  domainId: 'quality-safety',
  title: 'Patient Safety Culture & Just Culture',
  description:
    'Safety culture assessment, just culture principles, event reporting systems, high reliability principles applied to culture, and safety huddles.',
  lessons: [
    {
      id: 'd6-patient-safety-culture-learn',
      topicId: 'd6-patient-safety-culture',
      title: 'Patient Safety Culture & Just Culture',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd6-psc-s1',
          title: 'What Is Patient Safety Culture?',
          content:
            'Patient safety culture reflects the shared values, beliefs, and behavioral norms that determine how an organization approaches safety. A strong safety culture empowers staff to speak up, report errors without fear of punishment, and actively participate in preventing harm. Culture is shaped by leadership behaviors, communication patterns, teamwork, and organizational policies.',
          visual: {
            type: 'list',
            items: [
              'Safety culture is "how we do things when no one is watching"',
              'Leadership commitment is the strongest culture driver',
              'Psychological safety enables open error reporting',
              'Culture eats strategy for breakfast (Drucker)',
              'Measurement enables targeted culture improvement',
            ],
          },
          keyTakeaway:
            'Safety culture is the shared mindset about safety that drives everyday behavior and must be actively cultivated by leadership.',
        },
        {
          kind: 'slide',
          id: 'd6-psc-s2',
          title: 'AHRQ Survey on Patient Safety (SOPS)',
          content:
            'The AHRQ Surveys on Patient Safety Culture (SOPS) are the most widely used tools for measuring safety culture in healthcare. The Hospital Survey assesses 12 composites across individual, unit, and hospital levels. Results are benchmarked against a national database. Surveys should be administered every 12-18 months to track trends.',
          visual: {
            type: 'table',
            headers: ['Level', 'Composites Measured'],
            rows: [
              ['Unit Level', 'Teamwork, staffing, supervisor expectations, organizational learning, error feedback'],
              ['Hospital Level', 'Management support, handoffs/transitions, teamwork across units'],
              ['Outcome', 'Overall safety perceptions, frequency of event reporting, patient safety grade'],
            ],
          },
          keyTakeaway:
            'The AHRQ SOPS Hospital Survey measures 12 safety culture composites and enables benchmarking against a national database.',
        },
        {
          kind: 'slide',
          id: 'd6-psc-s3',
          title: 'Just Culture Algorithm',
          content:
            'Just Culture, developed by David Marx, provides a framework for evaluating individual accountability after an error. It distinguishes three types of behavior: human error (inadvertent, blameless), at-risk behavior (drift from best practice, coaching needed), and reckless behavior (conscious disregard for risk, requires disciplinary action). The algorithm shifts focus from "who made the error" to "why did the behavior make sense at the time."',
          visual: {
            type: 'comparison',
            left: {
              label: 'Punitive Culture',
              items: [
                'Focuses on who made the error',
                'Blame and discipline for all mistakes',
                'Staff hide errors and near-misses',
                'Low reporting rates',
                'No system learning',
              ],
            },
            right: {
              label: 'Just Culture',
              items: [
                'Focuses on why the error occurred',
                'Response matched to behavior type',
                'Staff report openly and learn',
                'High reporting rates',
                'Continuous system improvement',
              ],
            },
          },
          keyTakeaway:
            'Just Culture classifies behaviors as human error (console), at-risk (coach), or reckless (discipline), replacing blame with proportionate accountability.',
        },
        {
          kind: 'slide',
          id: 'd6-psc-s4',
          title: 'Event Reporting Systems',
          content:
            'Event reporting is the foundation of organizational learning. Voluntary reporting systems capture near-misses and unsafe conditions. Mandatory reporting to state agencies or The Joint Commission is required for serious events. Effective systems are non-punitive, confidential, timely, and system-oriented. The goal is to generate actionable data, not to count errors.',
          visual: {
            type: 'table',
            headers: ['Feature', 'Voluntary Reporting', 'Mandatory Reporting'],
            rows: [
              ['Scope', 'Near-misses, unsafe conditions, minor events', 'Serious injuries, deaths, sentinel events'],
              ['Reporter', 'Any staff member', 'Organization to regulatory body'],
              ['Purpose', 'Learning and system improvement', 'Public accountability and oversight'],
              ['Confidentiality', 'Typically protected', 'May be publicly disclosed'],
              ['Example', 'Internal safety reporting system', 'State adverse event reporting, TJC sentinel events'],
            ],
          },
          keyTakeaway:
            'Effective event reporting combines voluntary near-miss capture for learning with mandatory serious event reporting for accountability.',
        },
        {
          kind: 'slide',
          id: 'd6-psc-s5',
          title: 'High Reliability Principles in Culture Building',
          content:
            'High Reliability Organizations (HROs) embed safety into their culture through five principles. In practice, this means leaders round on safety, near-misses are celebrated as learning opportunities, frontline workers are empowered to stop the line, and complex situations receive nuanced analysis rather than simple explanations.',
          visual: {
            type: 'list',
            items: [
              'Preoccupation with failure: Near-miss reporting is rewarded',
              'Reluctance to simplify: Root cause analysis goes beyond obvious answers',
              'Sensitivity to operations: Leaders are visible on the frontline',
              'Commitment to resilience: Simulation and training prepare for the unexpected',
              'Deference to expertise: Hierarchy is flattened in safety conversations',
            ],
            ordered: true,
          },
          keyTakeaway:
            'HRO principles are operationalized through visible leadership, near-miss celebration, empowered frontline staff, and deep analysis.',
        },
        {
          kind: 'slide',
          id: 'd6-psc-s6',
          title: 'Safety Huddles',
          content:
            'Safety huddles are brief, focused, stand-up meetings (typically 10-15 minutes) where teams identify and escalate safety risks in real time. They occur daily at unit, department, and organizational levels. Effective huddles use a structured format, have clear escalation pathways, and result in same-day action on identified risks.',
          visual: {
            type: 'list',
            items: [
              'Duration: 10-15 minutes, standing up',
              'Frequency: Daily (often tiered: unit, department, executive)',
              'Content: Safety concerns, near-misses, staffing gaps, high-risk patients',
              'Escalation: Issues flow up through tiered huddle structure',
              'Action: Same-day mitigation of identified risks',
              'Documentation: Brief record of concerns and actions taken',
            ],
          },
          keyTakeaway:
            'Safety huddles are brief daily stand-ups that surface real-time risks and drive same-day mitigation through tiered escalation.',
        },
        {
          kind: 'slide',
          id: 'd6-psc-s7',
          title: 'Building and Sustaining Safety Culture',
          content:
            'Transforming safety culture is a multi-year journey. It requires leadership commitment, investment in reporting infrastructure, just culture training for all managers, regular measurement, and visible action on reported concerns. Organizations progress through stages: pathological (information is hidden), reactive (respond after incidents), calculative (systems in place), proactive (active risk seeking), to generative (safety is integral to identity).',
          visual: {
            type: 'table',
            headers: ['Culture Stage', 'Characteristic'],
            rows: [
              ['Pathological', 'Information is hidden; messengers are punished'],
              ['Reactive', 'Safety addressed only after incidents'],
              ['Calculative', 'Systems exist but are compliance-driven'],
              ['Proactive', 'Organization actively seeks risks before harm'],
              ['Generative', 'Safety is integral to organizational identity'],
            ],
          },
          keyTakeaway:
            'Safety culture matures through five stages from pathological to generative, requiring sustained leadership commitment and investment.',
        },
      ],
    },
    {
      id: 'd6-patient-safety-culture-practice',
      topicId: 'd6-patient-safety-culture',
      title: 'Patient Safety Culture Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd6-psc-q1',
          type: 'multiple-choice',
          prompt:
            'According to Just Culture, a nurse who inadvertently administers the wrong dose due to a confusing medication label has committed which type of behavior?',
          options: [
            'At-risk behavior',
            'Human error',
            'Reckless behavior',
            'Negligent behavior',
          ],
          correctAnswer: 1,
          explanation:
            'Human error is an inadvertent action where the person did not intend the outcome. A confusing label that leads to a wrong dose is a system-influenced human error, warranting consolation and system redesign.',
          difficulty: 1,
          tags: ['just-culture', 'human-error'],
        },
        {
          kind: 'question',
          id: 'd6-psc-q2',
          type: 'multiple-choice',
          prompt:
            'How many composites does the AHRQ Hospital Survey on Patient Safety Culture (SOPS) measure?',
          options: ['8', '10', '12', '15'],
          correctAnswer: 2,
          explanation:
            'The AHRQ SOPS Hospital Survey measures 12 composites spanning unit-level, hospital-level, and outcome dimensions of safety culture.',
          difficulty: 2,
          tags: ['ahrq', 'sops'],
        },
        {
          kind: 'question',
          id: 'd6-psc-q3',
          type: 'true-false',
          prompt:
            'In a Just Culture, all errors should be treated identically regardless of the type of behavior involved.',
          options: ['True', 'False'],
          correctAnswer: 1,
          explanation:
            'Just Culture distinguishes between human error (console), at-risk behavior (coach), and reckless behavior (discipline). The response must be proportionate to the behavior type.',
          difficulty: 1,
          tags: ['just-culture', 'accountability'],
        },
        {
          kind: 'question',
          id: 'd6-psc-q4',
          type: 'matching',
          prompt: 'Match each Just Culture behavior type with the appropriate response.',
          matchPairs: [
            { term: 'Human error', definition: 'Console the individual; fix the system' },
            { term: 'At-risk behavior', definition: 'Coach to increase awareness of risk' },
            { term: 'Reckless behavior', definition: 'Remedial or disciplinary action' },
          ],
          correctAnswer: [
            'Console the individual; fix the system',
            'Coach to increase awareness of risk',
            'Remedial or disciplinary action',
          ],
          explanation:
            'Just Culture matches the response to the behavior: console for inadvertent error, coach for unrecognized risk-taking, and discipline for conscious disregard of substantial risk.',
          difficulty: 2,
          tags: ['just-culture', 'response'],
        },
        {
          kind: 'question',
          id: 'd6-psc-q5',
          type: 'multiple-choice',
          prompt: 'Which safety culture stage is characterized by "information is hidden and messengers are punished"?',
          options: ['Reactive', 'Pathological', 'Calculative', 'Proactive'],
          correctAnswer: 1,
          explanation:
            'The pathological stage is the lowest level of safety culture maturity, where information is actively suppressed and those who report problems are punished.',
          difficulty: 2,
          tags: ['culture-stages', 'pathological'],
        },
        {
          kind: 'question',
          id: 'd6-psc-q6',
          type: 'multiple-choice',
          prompt: 'Safety huddles should typically last how long?',
          options: ['5 minutes', '10-15 minutes', '30 minutes', '60 minutes'],
          correctAnswer: 1,
          explanation:
            'Safety huddles are designed to be brief (10-15 minutes), focused, stand-up meetings that quickly surface and escalate safety concerns.',
          difficulty: 1,
          tags: ['safety-huddles', 'operations'],
        },
        {
          kind: 'question',
          id: 'd6-psc-q7',
          type: 'true-false',
          prompt:
            'Voluntary event reporting systems typically focus on capturing near-misses and unsafe conditions rather than only serious adverse events.',
          options: ['True', 'False'],
          correctAnswer: 0,
          explanation:
            'Voluntary systems are designed to capture the broader base of near-misses and unsafe conditions. Mandatory systems handle serious events like sentinel events and deaths.',
          difficulty: 1,
          tags: ['event-reporting', 'voluntary'],
        },
        {
          kind: 'question',
          id: 'd6-psc-q8',
          type: 'scenario',
          scenarioContext:
            'A surgeon routinely bypasses the surgical time-out because he believes it wastes time. He has been reminded multiple times that the time-out is required policy. No patient harm has occurred yet.',
          prompt: 'Under Just Culture principles, this behavior is best classified as:',
          options: [
            'Human error',
            'At-risk behavior',
            'Reckless behavior',
            'System failure',
          ],
          correctAnswer: 2,
          explanation:
            'Reckless behavior involves conscious disregard of a substantial and unjustifiable risk. Repeatedly bypassing a known safety requirement after reminders constitutes reckless behavior.',
          difficulty: 3,
          tags: ['just-culture', 'reckless', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd6-psc-q9',
          type: 'fill-blank',
          prompt:
            'The AHRQ Surveys on Patient Safety Culture are commonly known by the acronym ________.',
          correctAnswer: 'SOPS',
          explanation:
            'SOPS stands for Surveys on Patient Safety Culture, the suite of safety culture measurement tools developed by AHRQ.',
          difficulty: 1,
          tags: ['ahrq', 'sops'],
        },
        {
          kind: 'question',
          id: 'd6-psc-q10',
          type: 'multiple-choice',
          prompt:
            'Which of the following is NOT a characteristic of an effective event reporting system?',
          options: [
            'Non-punitive for reporters',
            'Confidential',
            'Focused on individual blame assignment',
            'System-oriented',
          ],
          correctAnswer: 2,
          explanation:
            'Effective event reporting systems are non-punitive, confidential, timely, and system-oriented. They focus on system improvement, not individual blame assignment.',
          difficulty: 1,
          tags: ['event-reporting', 'characteristics'],
        },
        {
          kind: 'question',
          id: 'd6-psc-q11',
          type: 'drag-drop',
          prompt:
            'Arrange the safety culture maturity stages from lowest to highest.',
          categories: [
            {
              name: 'Lowest to Highest',
              items: ['Pathological', 'Reactive', 'Calculative', 'Proactive', 'Generative'],
            },
          ],
          correctAnswer: ['Pathological', 'Reactive', 'Calculative', 'Proactive', 'Generative'],
          explanation:
            'Safety culture progresses from pathological (hiding information) through reactive, calculative, proactive, to generative (safety as identity).',
          difficulty: 2,
          tags: ['culture-stages', 'maturity'],
        },
      ],
    },
  ],
};
