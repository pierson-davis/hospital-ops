import type { Topic } from '../../types';

export const qualityFrameworks: Topic = {
  id: 'd6-quality-frameworks',
  domainId: 'quality-safety',
  title: 'Quality Improvement Frameworks',
  description:
    'Core QI methodologies including Lean, Six Sigma, PDSA cycles, the Model for Improvement, Baldrige Performance Excellence, IHI methodology, and High Reliability Organizations.',
  lessons: [
    {
      id: 'd6-quality-frameworks-learn',
      topicId: 'd6-quality-frameworks',
      title: 'Quality Improvement Frameworks',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd6-qf-s1',
          title: 'Overview of Quality Improvement in Healthcare',
          content:
            'Quality improvement (QI) is the systematic use of data-driven methods to enhance patient outcomes, safety, and operational efficiency. Healthcare organizations apply structured frameworks to identify problems, test changes, and sustain gains. Selecting the right framework depends on the nature of the problem, organizational readiness, and desired outcomes.',
          visual: {
            type: 'list',
            items: [
              'QI is data-driven and systematic, not ad hoc',
              'Frameworks provide repeatable structure for improvement',
              'Different problems may call for different methodologies',
              'Success requires leadership support and frontline engagement',
              'Sustainability demands measurement and feedback loops',
            ],
          },
          keyTakeaway:
            'Quality improvement uses structured, data-driven frameworks to systematically enhance care delivery and patient outcomes.',
        },
        {
          kind: 'slide',
          id: 'd6-qf-s2',
          title: 'Lean Methodology',
          content:
            'Lean focuses on eliminating waste (muda) and maximizing value from the patient perspective. Originally developed in manufacturing by Toyota, Lean identifies eight types of waste: defects, overproduction, waiting, non-utilized talent, transportation, inventory, motion, and extra-processing (DOWNTIME). Value stream mapping visualizes the flow of materials and information to pinpoint inefficiencies.',
          visual: {
            type: 'table',
            headers: ['Waste Type', 'Healthcare Example'],
            rows: [
              ['Defects', 'Medication errors requiring rework'],
              ['Overproduction', 'Unnecessary lab tests ordered'],
              ['Waiting', 'Patient waiting for discharge orders'],
              ['Non-utilized talent', 'RNs performing clerical tasks'],
              ['Transportation', 'Moving specimens across campus'],
              ['Inventory', 'Excess supply stockpiling on units'],
              ['Motion', 'Nurses walking to distant supply rooms'],
              ['Extra-processing', 'Redundant documentation'],
            ],
          },
          keyTakeaway:
            'Lean eliminates eight types of waste (DOWNTIME) and uses value stream mapping to optimize patient-centered flow.',
        },
        {
          kind: 'slide',
          id: 'd6-qf-s3',
          title: 'Six Sigma & DMAIC',
          content:
            'Six Sigma aims to reduce process variation and defects to fewer than 3.4 per million opportunities. The DMAIC cycle (Define, Measure, Analyze, Improve, Control) provides a rigorous, data-intensive approach. Six Sigma projects use statistical tools such as process capability analysis, hypothesis testing, and regression to identify root causes and validate solutions.',
          visual: {
            type: 'list',
            items: [
              'Define: Charter the project, identify CTQs (Critical to Quality)',
              'Measure: Collect baseline data, map the current process',
              'Analyze: Identify root causes using statistical tools',
              'Improve: Design and pilot solutions',
              'Control: Sustain gains with control plans and monitoring',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Six Sigma uses the DMAIC cycle and statistical rigor to reduce variation, targeting fewer than 3.4 defects per million opportunities.',
        },
        {
          kind: 'slide',
          id: 'd6-qf-s4',
          title: 'PDSA Cycles & the Model for Improvement',
          content:
            'The Model for Improvement, developed by Associates in Process Improvement (API) and championed by IHI, combines three fundamental questions with rapid-cycle PDSA (Plan-Do-Study-Act) testing. Teams ask: What are we trying to accomplish? How will we know a change is an improvement? What change can we make that will result in improvement? Small tests of change are scaled up as evidence of success accumulates.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Three Fundamental Questions',
              items: [
                'What are we trying to accomplish? (Aim)',
                'How will we know a change is an improvement? (Measures)',
                'What change can we make? (Changes)',
              ],
            },
            right: {
              label: 'PDSA Cycle',
              items: [
                'Plan: Design the test and predictions',
                'Do: Carry out the test, collect data',
                'Study: Analyze results vs. predictions',
                'Act: Adopt, adapt, or abandon',
              ],
            },
          },
          keyTakeaway:
            'The Model for Improvement pairs three guiding questions with rapid PDSA cycles to test and scale changes incrementally.',
        },
        {
          kind: 'slide',
          id: 'd6-qf-s5',
          title: 'Baldrige Performance Excellence Framework',
          content:
            'The Malcolm Baldrige National Quality Award framework evaluates organizational excellence across seven categories. It is a comprehensive management framework, not just a QI tool. Healthcare organizations use it to align strategy, operations, and results. The criteria emphasize leadership, strategy, customers, measurement, workforce, operations, and results.',
          visual: {
            type: 'table',
            headers: ['Category', 'Focus Area'],
            rows: [
              ['1. Leadership', 'Senior leadership and governance'],
              ['2. Strategy', 'Strategic planning and deployment'],
              ['3. Customers', 'Voice of the customer and engagement'],
              ['4. Measurement', 'Knowledge management and analytics'],
              ['5. Workforce', 'Workforce environment and engagement'],
              ['6. Operations', 'Work processes and operational effectiveness'],
              ['7. Results', 'Healthcare, customer, financial, workforce outcomes'],
            ],
          },
          keyTakeaway:
            'The Baldrige framework evaluates organizational excellence across seven interdependent categories, driving system-wide alignment.',
        },
        {
          kind: 'slide',
          id: 'd6-qf-s6',
          title: 'IHI Methodology & the Triple Aim',
          content:
            'The Institute for Healthcare Improvement (IHI) promotes the Triple Aim framework: improving the patient experience of care, improving population health, and reducing per capita cost. IHI uses Breakthrough Series Collaboratives to spread improvement across multiple organizations. The approach combines subject-matter expertise with the Model for Improvement, learning sessions, and action periods.',
          visual: {
            type: 'list',
            items: [
              'Triple Aim: Experience, Population Health, Per Capita Cost',
              'Quadruple Aim adds: Clinician well-being',
              'Breakthrough Series: Multi-org collaborative learning model',
              'Learning sessions alternate with action periods',
              'IHI Open School provides free QI education globally',
            ],
          },
          keyTakeaway:
            'IHI advances the Triple (now Quadruple) Aim through collaborative learning models and widespread QI education.',
        },
        {
          kind: 'slide',
          id: 'd6-qf-s7',
          title: 'High Reliability Organizations (HROs)',
          content:
            'High Reliability Organizations operate in high-hazard environments yet experience fewer than expected adverse events. Healthcare has adopted HRO principles from aviation and nuclear power. The five principles defined by Weick and Sutcliffe guide organizations toward consistently safe operations even amid complexity and uncertainty.',
          visual: {
            type: 'list',
            items: [
              'Preoccupation with failure: Treat near-misses as system vulnerabilities',
              'Reluctance to simplify: Resist easy explanations; seek deeper understanding',
              'Sensitivity to operations: Maintain situational awareness of frontline work',
              'Commitment to resilience: Develop capacity to detect and recover from errors',
              'Deference to expertise: Decisions migrate to the person with the most knowledge',
            ],
            ordered: true,
          },
          keyTakeaway:
            'HROs apply five core principles to achieve ultra-safe operations despite working in complex, high-risk environments.',
        },
        {
          kind: 'slide',
          id: 'd6-qf-s8',
          title: 'Choosing the Right Framework',
          content:
            'No single framework fits every situation. Lean is ideal for flow and waste problems, Six Sigma for variation reduction, PDSA for rapid small-scale tests, and HRO principles for culture transformation. Many organizations blend approaches (e.g., Lean Six Sigma). The key is matching the methodology to the problem and organizational maturity.',
          visual: {
            type: 'table',
            headers: ['Framework', 'Best For', 'Key Tool'],
            rows: [
              ['Lean', 'Waste elimination & flow', 'Value stream map'],
              ['Six Sigma', 'Variation reduction', 'DMAIC / statistical analysis'],
              ['PDSA', 'Rapid, small-scale testing', 'Run charts'],
              ['Baldrige', 'System-wide alignment', 'Criteria self-assessment'],
              ['HRO', 'Safety culture transformation', 'Five principles'],
            ],
          },
          keyTakeaway:
            'Match the QI framework to the problem type; many organizations blend Lean, Six Sigma, PDSA, and HRO approaches.',
        },
      ],
    },
    {
      id: 'd6-quality-frameworks-practice',
      topicId: 'd6-quality-frameworks',
      title: 'Quality Improvement Frameworks Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd6-qf-q1',
          type: 'multiple-choice',
          prompt: 'Which QI methodology uses the DMAIC cycle?',
          options: ['Lean', 'Six Sigma', 'PDSA', 'Baldrige'],
          correctAnswer: 1,
          explanation:
            'Six Sigma uses the Define-Measure-Analyze-Improve-Control (DMAIC) cycle as its core improvement methodology.',
          difficulty: 1,
          tags: ['six-sigma', 'dmaic'],
        },
        {
          kind: 'question',
          id: 'd6-qf-q2',
          type: 'multiple-choice',
          prompt:
            'In Lean methodology, the acronym DOWNTIME represents the eight types of waste. What does the "N" stand for?',
          options: [
            'Non-compliance',
            'Non-utilized talent',
            'Negligence',
            'Non-standardization',
          ],
          correctAnswer: 1,
          explanation:
            'DOWNTIME stands for Defects, Overproduction, Waiting, Non-utilized talent, Transportation, Inventory, Motion, and Extra-processing.',
          difficulty: 2,
          tags: ['lean', 'waste'],
        },
        {
          kind: 'question',
          id: 'd6-qf-q3',
          type: 'true-false',
          prompt:
            'The Model for Improvement was developed by the Institute for Healthcare Improvement (IHI).',
          options: ['True', 'False'],
          correctAnswer: 1,
          explanation:
            'The Model for Improvement was developed by Associates in Process Improvement (API). IHI adopted and popularized it but did not develop it.',
          difficulty: 2,
          tags: ['model-for-improvement', 'ihi'],
        },
        {
          kind: 'question',
          id: 'd6-qf-q4',
          type: 'multiple-choice',
          prompt:
            'Which of the five HRO principles involves allowing decisions to migrate to the person with the most relevant knowledge?',
          options: [
            'Preoccupation with failure',
            'Sensitivity to operations',
            'Commitment to resilience',
            'Deference to expertise',
          ],
          correctAnswer: 3,
          explanation:
            'Deference to expertise means decisions flow to the person with the most knowledge, regardless of rank or hierarchy.',
          difficulty: 1,
          tags: ['hro', 'high-reliability'],
        },
        {
          kind: 'question',
          id: 'd6-qf-q5',
          type: 'matching',
          prompt: 'Match each framework to its primary focus.',
          matchPairs: [
            { term: 'Lean', definition: 'Waste elimination and flow optimization' },
            { term: 'Six Sigma', definition: 'Reducing process variation and defects' },
            { term: 'PDSA', definition: 'Rapid small-scale tests of change' },
            { term: 'Baldrige', definition: 'System-wide organizational excellence' },
          ],
          correctAnswer: ['Waste elimination and flow optimization', 'Reducing process variation and defects', 'Rapid small-scale tests of change', 'System-wide organizational excellence'],
          explanation:
            'Each framework has a distinct primary purpose: Lean targets waste, Six Sigma targets variation, PDSA enables rapid testing, and Baldrige drives comprehensive organizational excellence.',
          difficulty: 2,
          tags: ['frameworks', 'comparison'],
        },
        {
          kind: 'question',
          id: 'd6-qf-q6',
          type: 'multiple-choice',
          prompt: 'Six Sigma targets a defect rate of fewer than how many defects per million opportunities?',
          options: ['1.0', '3.4', '5.0', '10.0'],
          correctAnswer: 1,
          explanation:
            'Six Sigma quality corresponds to 3.4 defects per million opportunities (DPMO), representing a 99.99966% yield.',
          difficulty: 1,
          tags: ['six-sigma', 'defect-rate'],
        },
        {
          kind: 'question',
          id: 'd6-qf-q7',
          type: 'fill-blank',
          prompt:
            'The three fundamental questions of the Model for Improvement address aim, ________, and changes.',
          correctAnswer: 'measures',
          explanation:
            'The three questions are: What are we trying to accomplish (aim)? How will we know a change is an improvement (measures)? What change can we make (changes)?',
          difficulty: 2,
          tags: ['model-for-improvement', 'pdsa'],
        },
        {
          kind: 'question',
          id: 'd6-qf-q8',
          type: 'true-false',
          prompt:
            'The Quadruple Aim adds clinician well-being to the original Triple Aim dimensions.',
          options: ['True', 'False'],
          correctAnswer: 0,
          explanation:
            'The original Triple Aim (patient experience, population health, per capita cost) was expanded to include clinician/provider well-being as the fourth aim.',
          difficulty: 1,
          tags: ['ihi', 'triple-aim'],
        },
        {
          kind: 'question',
          id: 'd6-qf-q9',
          type: 'scenario',
          scenarioContext:
            'A hospital ED has long patient wait times due to inefficient triage flow, excessive patient transport, and redundant documentation. Leadership wants a rapid improvement.',
          prompt:
            'Which QI framework is MOST appropriate for addressing this ED flow problem?',
          options: [
            'Six Sigma DMAIC',
            'Lean with value stream mapping',
            'Baldrige Performance Excellence',
            'IHI Breakthrough Series',
          ],
          correctAnswer: 1,
          explanation:
            'Lean is ideal here because the problems are waste-related (waiting, transportation, extra-processing). Value stream mapping will visualize the flow and identify non-value-added steps.',
          difficulty: 2,
          tags: ['lean', 'application'],
        },
        {
          kind: 'question',
          id: 'd6-qf-q10',
          type: 'multiple-choice',
          prompt:
            'How many categories does the Baldrige Performance Excellence Framework evaluate?',
          options: ['5', '6', '7', '8'],
          correctAnswer: 2,
          explanation:
            'Baldrige evaluates seven categories: Leadership, Strategy, Customers, Measurement, Workforce, Operations, and Results.',
          difficulty: 1,
          tags: ['baldrige', 'framework'],
        },
        {
          kind: 'question',
          id: 'd6-qf-q11',
          type: 'drag-drop',
          prompt: 'Place the DMAIC phases in the correct order.',
          categories: [
            {
              name: 'Correct Order',
              items: ['Define', 'Measure', 'Analyze', 'Improve', 'Control'],
            },
          ],
          correctAnswer: ['Define', 'Measure', 'Analyze', 'Improve', 'Control'],
          explanation:
            'DMAIC proceeds sequentially: Define the problem, Measure baseline data, Analyze root causes, Improve the process, and Control to sustain gains.',
          difficulty: 1,
          tags: ['six-sigma', 'dmaic'],
        },
        {
          kind: 'question',
          id: 'd6-qf-q12',
          type: 'multiple-choice',
          prompt:
            'Which Lean tool provides a visual representation of all steps in a process to identify value-added versus non-value-added activities?',
          options: [
            'Fishbone diagram',
            'Control chart',
            'Value stream map',
            'Pareto chart',
          ],
          correctAnswer: 2,
          explanation:
            'A value stream map visualizes every step in a process, distinguishing value-added from non-value-added activities to highlight waste and improvement opportunities.',
          difficulty: 2,
          tags: ['lean', 'value-stream'],
        },
      ],
    },
  ],
};
