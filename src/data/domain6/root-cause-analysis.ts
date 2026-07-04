import type { Topic } from '../../types';

export const rootCauseAnalysis: Topic = {
  id: 'd6-root-cause-analysis',
  domainId: 'quality-safety',
  title: 'Root Cause Analysis & Event Investigation',
  description:
    'Sentinel event definitions, RCA methodology including fishbone diagrams, 5 whys, and timeline analysis, FMEA for proactive risk assessment, apparent cause analysis, and action plan development.',
  lessons: [
    {
      id: 'd6-root-cause-analysis-learn',
      topicId: 'd6-root-cause-analysis',
      title: 'Root Cause Analysis & Event Investigation',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd6-rca-s1',
          title: 'Sentinel Events & TJC Requirements',
          content:
            'The Joint Commission defines a sentinel event as a patient safety event (not primarily related to the natural course of illness) that reaches a patient and results in death, permanent harm, or severe temporary harm. TJC expects organizations to conduct a thorough and credible root cause analysis within 45 business days and develop an action plan. Not all adverse events are sentinel events, but all sentinel events require investigation.',
          visual: {
            type: 'list',
            items: [
              'Must reach the patient (near-misses are not sentinel events)',
              'Results in death, permanent harm, or severe temporary harm',
              'Includes events like wrong-site surgery, retained foreign objects, suicide in care setting',
              'TJC expects RCA completed within 45 business days',
              'Self-reporting to TJC is encouraged but voluntary',
              'Action plan must address root causes identified',
            ],
          },
          keyTakeaway:
            'Sentinel events cause death or serious harm, require RCA within 45 business days, and demand corrective action plans.',
        },
        {
          kind: 'slide',
          id: 'd6-rca-s2',
          title: 'Root Cause Analysis Methodology',
          content:
            'RCA is a systematic process to identify the fundamental reasons why an event occurred. It moves beyond proximate causes (what happened) to root causes (why it happened). An effective RCA examines human factors, communication, environment, equipment, policies, and organizational culture. The goal is system redesign, not individual blame.',
          visual: {
            type: 'list',
            items: [
              'Focus on systems and processes, not individual blame',
              'Interdisciplinary team including frontline staff involved in the event',
              'Timeline reconstruction of the event sequence',
              'Identification of contributing factors and root causes',
              'Action plan with measurable outcomes',
              'Follow-up to verify effectiveness of changes',
            ],
            ordered: true,
          },
          keyTakeaway:
            'RCA systematically identifies why events happen by examining systems and processes, not assigning individual blame.',
        },
        {
          kind: 'slide',
          id: 'd6-rca-s3',
          title: 'RCA Tools: Fishbone Diagram (Ishikawa)',
          content:
            'The fishbone (Ishikawa or cause-and-effect) diagram organizes potential causes into categories branching off a central spine. In healthcare, common categories include people, processes, equipment, environment, policies, and communication. The team brainstorms causes within each category, then investigates which contributed to the event.',
          visual: {
            type: 'table',
            headers: ['Category', 'Example Contributing Factors'],
            rows: [
              ['People', 'Staffing levels, training, fatigue, competency'],
              ['Process', 'Workflow design, handoffs, standardization'],
              ['Equipment', 'Device failure, maintenance, availability'],
              ['Environment', 'Lighting, noise, layout, interruptions'],
              ['Policies', 'Outdated protocols, unclear guidelines'],
              ['Communication', 'Handoff failures, unclear orders, missing information'],
            ],
          },
          keyTakeaway:
            'Fishbone diagrams organize potential causes into categories (people, process, equipment, environment, policies, communication) for systematic investigation.',
        },
        {
          kind: 'slide',
          id: 'd6-rca-s4',
          title: 'RCA Tools: 5 Whys & Timeline Analysis',
          content:
            'The 5 Whys technique drills deeper by repeatedly asking "why" until the root cause is uncovered. Typically 3-5 iterations reveal systemic issues beneath surface causes. Timeline analysis reconstructs the chronological sequence of events, identifying critical decision points and deviations from expected practice. Together, these tools build a comprehensive picture of causation.',
          visual: {
            type: 'comparison',
            left: {
              label: '5 Whys Example',
              items: [
                'Why was wrong medication given? Wrong vial selected',
                'Why was wrong vial selected? Look-alike packaging',
                'Why were look-alikes stored together? No tall-man lettering policy',
                'Why no policy? Pharmacy never assessed LASA risks',
                'Root cause: No systematic LASA risk assessment process',
              ],
            },
            right: {
              label: 'Timeline Analysis Steps',
              items: [
                'Establish the full sequence of events',
                'Identify decision points and actions taken',
                'Note deviations from expected practice',
                'Map contributing factors to timeline points',
                'Identify where intervention could have prevented harm',
              ],
            },
          },
          keyTakeaway:
            'The 5 Whys drills to systemic root causes while timeline analysis maps the event sequence and critical decision points.',
        },
        {
          kind: 'slide',
          id: 'd6-rca-s5',
          title: 'Failure Mode & Effects Analysis (FMEA)',
          content:
            'FMEA is a proactive risk assessment tool that identifies potential failure modes before they cause harm. Teams systematically evaluate each process step for what could go wrong (failure mode), why (cause), and what would happen (effect). Each failure mode is scored for severity, probability, and detectability to calculate a Risk Priority Number (RPN). High-RPN items are prioritized for redesign.',
          visual: {
            type: 'formula',
            expression: 'RPN = Severity x Probability x Detectability',
            variables: {
              Severity: 'Impact on patient if failure occurs (1-10)',
              Probability: 'Likelihood of the failure occurring (1-10)',
              Detectability: 'Likelihood failure will NOT be detected before reaching patient (1-10)',
              RPN: 'Risk Priority Number; higher = greater priority for action',
            },
          },
          keyTakeaway:
            'FMEA proactively identifies potential failures and prioritizes them using RPN = Severity x Probability x Detectability.',
        },
        {
          kind: 'slide',
          id: 'd6-rca-s6',
          title: 'Apparent Cause Analysis',
          content:
            'Not every event requires a full RCA. Apparent Cause Analysis (ACA) is a streamlined investigation for less severe events that identifies obvious contributing factors and implements corrective actions. ACA is appropriate when the event is moderate-severity, the cause is relatively clear, and a full RCA team would be disproportionate to the event magnitude.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Full RCA',
              items: [
                'Sentinel events and serious safety events',
                'Interdisciplinary team of 6-10 members',
                'Multiple meetings over 2-6 weeks',
                'Deep investigation with multiple tools',
                'Comprehensive action plan',
              ],
            },
            right: {
              label: 'Apparent Cause Analysis',
              items: [
                'Moderate-severity events',
                'Small team of 2-4 members',
                'Single meeting, 1-2 hours',
                'Focused review of obvious factors',
                'Targeted corrective actions',
              ],
            },
          },
          keyTakeaway:
            'Apparent cause analysis is a streamlined alternative to full RCA for moderate-severity events with relatively clear contributing factors.',
        },
        {
          kind: 'slide',
          id: 'd6-rca-s7',
          title: 'Action Plan Development & Monitoring',
          content:
            'An RCA is only as good as its action plan. Effective action plans address root causes (not just proximate causes), prioritize stronger actions over weaker ones, assign accountability, set timelines, and include measures of effectiveness. The hierarchy of action strength ranges from weaker actions (training, policy changes) to stronger actions (forcing functions, physical barriers, standardization).',
          visual: {
            type: 'table',
            headers: ['Action Strength', 'Examples', 'Effectiveness'],
            rows: [
              ['Strongest', 'Forcing functions, physical barriers, automation', 'Highly reliable; reduces reliance on human memory'],
              ['Intermediate', 'Standardization, checklists, redundancies', 'Moderately reliable; supports correct behavior'],
              ['Weakest', 'Training, policy changes, warnings', 'Least reliable; depends on human compliance'],
            ],
          },
          keyTakeaway:
            'Effective action plans prioritize stronger interventions (forcing functions, standardization) over weaker ones (training, policies).',
        },
      ],
    },
    {
      id: 'd6-root-cause-analysis-practice',
      topicId: 'd6-root-cause-analysis',
      title: 'Root Cause Analysis Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd6-rca-q1',
          type: 'multiple-choice',
          prompt:
            'According to The Joint Commission, how many business days does an organization have to complete a root cause analysis after a sentinel event?',
          options: ['15', '30', '45', '60'],
          correctAnswer: 2,
          explanation:
            'TJC expects organizations to complete a thorough and credible RCA within 45 business days of becoming aware of a sentinel event.',
          difficulty: 1,
          tags: ['sentinel-event', 'tjc', 'timeline'],
        },
        {
          kind: 'question',
          id: 'd6-rca-q2',
          type: 'multiple-choice',
          prompt: 'Which RCA tool organizes potential causes into categories such as people, process, equipment, and environment?',
          options: ['5 Whys', 'Fishbone diagram', 'Pareto chart', 'Run chart'],
          correctAnswer: 1,
          explanation:
            'The fishbone (Ishikawa) diagram organizes contributing factors into categorical branches for systematic investigation.',
          difficulty: 1,
          tags: ['fishbone', 'rca-tools'],
        },
        {
          kind: 'question',
          id: 'd6-rca-q3',
          type: 'true-false',
          prompt: 'FMEA is a reactive tool used only after a serious adverse event has occurred.',
          options: ['True', 'False'],
          correctAnswer: 1,
          explanation:
            'FMEA is a proactive risk assessment tool used to identify and mitigate potential failure modes BEFORE they cause harm. RCA is the reactive tool used after events.',
          difficulty: 1,
          tags: ['fmea', 'proactive'],
        },
        {
          kind: 'question',
          id: 'd6-rca-q4',
          type: 'fill-blank',
          prompt: 'The FMEA Risk Priority Number is calculated as Severity x Probability x ________.',
          correctAnswer: 'Detectability',
          explanation:
            'RPN = Severity x Probability x Detectability. Higher detectability scores mean the failure is LESS likely to be caught before reaching the patient.',
          difficulty: 2,
          tags: ['fmea', 'rpn'],
        },
        {
          kind: 'question',
          id: 'd6-rca-q5',
          type: 'multiple-choice',
          prompt:
            'Which of the following is considered the STRONGEST type of corrective action in an RCA action plan?',
          options: [
            'Staff education and training',
            'New written policy',
            'Forcing function or physical barrier',
            'Warning label',
          ],
          correctAnswer: 2,
          explanation:
            'Forcing functions and physical barriers are the strongest corrective actions because they prevent the error from occurring regardless of human behavior.',
          difficulty: 2,
          tags: ['action-strength', 'corrective-actions'],
        },
        {
          kind: 'question',
          id: 'd6-rca-q6',
          type: 'matching',
          prompt: 'Match each investigation tool to its primary purpose.',
          matchPairs: [
            { term: 'RCA', definition: 'Investigate events that have already occurred' },
            { term: 'FMEA', definition: 'Proactively assess risk before harm occurs' },
            { term: 'Apparent Cause Analysis', definition: 'Streamlined review for moderate-severity events' },
            { term: '5 Whys', definition: 'Drill deeper to uncover root causes beneath surface issues' },
          ],
          correctAnswer: [
            'Investigate events that have already occurred',
            'Proactively assess risk before harm occurs',
            'Streamlined review for moderate-severity events',
            'Drill deeper to uncover root causes beneath surface issues',
          ],
          explanation:
            'RCA is reactive (post-event), FMEA is proactive (pre-event), ACA is a lighter investigation for less severe events, and 5 Whys drills iteratively to root causes.',
          difficulty: 2,
          tags: ['tools', 'comparison'],
        },
        {
          kind: 'question',
          id: 'd6-rca-q7',
          type: 'multiple-choice',
          prompt:
            'A near-miss event that does NOT reach the patient is classified as which of the following under TJC definitions?',
          options: [
            'Sentinel event',
            'Adverse event',
            'Close call / good catch',
            'Hazardous condition',
          ],
          correctAnswer: 2,
          explanation:
            'By TJC definition, sentinel events must reach the patient. Near-misses that are caught before reaching the patient are classified as close calls or good catches.',
          difficulty: 2,
          tags: ['sentinel-event', 'near-miss'],
        },
        {
          kind: 'question',
          id: 'd6-rca-q8',
          type: 'true-false',
          prompt:
            'Self-reporting of sentinel events to The Joint Commission is mandatory for accredited hospitals.',
          options: ['True', 'False'],
          correctAnswer: 1,
          explanation:
            'Self-reporting sentinel events to TJC is encouraged but voluntary. However, organizations are expected to conduct an RCA and develop an action plan regardless of whether they report to TJC.',
          difficulty: 2,
          tags: ['sentinel-event', 'tjc', 'reporting'],
        },
        {
          kind: 'question',
          id: 'd6-rca-q9',
          type: 'scenario',
          scenarioContext:
            'During an RCA of a wrong-site surgery, the team identifies that the surgeon did not mark the operative site, the pre-op nurse did not verify the site, and the OR team skipped the time-out. The action plan proposes mandatory re-education for all three staff members.',
          prompt: 'What is the primary weakness of this action plan?',
          options: [
            'Too many staff members are included',
            'It relies on weak actions (education) rather than stronger system-level changes',
            'Wrong-site surgery does not require an RCA',
            'The timeline for re-education is not specified',
          ],
          correctAnswer: 1,
          explanation:
            'Education alone is a weak corrective action. Stronger actions would include forcing functions (e.g., EMR-based hard stops requiring site verification), standardized checklists, and redundant verification processes.',
          difficulty: 3,
          tags: ['action-plan', 'scenario', 'action-strength'],
        },
        {
          kind: 'question',
          id: 'd6-rca-q10',
          type: 'multiple-choice',
          prompt:
            'In the FMEA scoring system, a high "detectability" score means:',
          options: [
            'The failure is very easy to detect',
            'The failure is very difficult to detect before reaching the patient',
            'The failure has been detected many times before',
            'Detection equipment is readily available',
          ],
          correctAnswer: 1,
          explanation:
            'In FMEA, detectability is scored inversely: a HIGH detectability score means the failure is LESS likely to be caught, making it more dangerous and increasing the RPN.',
          difficulty: 3,
          tags: ['fmea', 'detectability'],
        },
        {
          kind: 'question',
          id: 'd6-rca-q11',
          type: 'drag-drop',
          prompt: 'Rank these corrective actions from weakest to strongest.',
          categories: [
            {
              name: 'Weakest to Strongest',
              items: [
                'Staff training/education',
                'New written policy',
                'Checklist standardization',
                'Automated alert in EMR',
                'Physical barrier or forcing function',
              ],
            },
          ],
          correctAnswer: [
            'Staff training/education',
            'New written policy',
            'Checklist standardization',
            'Automated alert in EMR',
            'Physical barrier or forcing function',
          ],
          explanation:
            'The hierarchy of action strength moves from weak (training, policies) to intermediate (checklists, alerts) to strong (forcing functions and physical barriers).',
          difficulty: 2,
          tags: ['action-strength', 'hierarchy'],
        },
      ],
    },
  ],
};
