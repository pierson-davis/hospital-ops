import type { Topic } from '../../types';

export const patientFlow: Topic = {
  id: 'd1-patient-flow',
  domainId: 'clinical-operations',
  title: 'Patient Flow & Throughput Management',
  description:
    'ADT processes, bottleneck identification, throughput optimization, and patient flow metrics essential to hospital operations.',
  lessons: [
    {
      id: 'd1-pf-learn',
      topicId: 'd1-patient-flow',
      title: 'Patient Flow & Throughput Management',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd1-pf-s1',
          title: 'What Is Patient Flow?',
          content:
            'Patient flow refers to the movement of patients through a healthcare facility from admission to discharge. Efficient flow ensures timely access to care, reduces wait times, and optimizes resource utilization. Poor patient flow leads to overcrowding, delays in treatment, and decreased patient satisfaction.',
          visual: {
            type: 'list',
            items: [
              'Admission: entry into the healthcare system',
              'Assessment & triage: clinical evaluation and prioritization',
              'Treatment: diagnostic and therapeutic interventions',
              'Disposition: decision to admit, observe, or discharge',
              'Discharge: safe transition out of the facility',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Patient flow encompasses every step from arrival to discharge, and optimizing each transition is critical to hospital performance.',
        },
        {
          kind: 'slide',
          id: 'd1-pf-s2',
          title: 'ADT Processes',
          content:
            'ADT stands for Admission, Discharge, and Transfer — the three core transactions in patient movement. Accurate ADT data drives bed management, staffing decisions, and revenue cycle operations. Delays or errors in any ADT step cascade throughout the hospital, causing bottlenecks and lost revenue.',
          visual: {
            type: 'table',
            headers: ['ADT Event', 'Key Actions', 'Common Delays'],
            rows: [
              ['Admission', 'Registration, insurance verification, bed assignment', 'Incomplete orders, no bed available'],
              ['Discharge', 'Discharge order, patient education, transport', 'Pending results, pharmacy delays'],
              ['Transfer', 'Accepting physician, bed coordination, handoff', 'Communication gaps, bed unavailability'],
            ],
          },
          keyTakeaway:
            'ADT transactions are the backbone of patient flow; delays in any one event create downstream bottlenecks.',
        },
        {
          kind: 'slide',
          id: 'd1-pf-s3',
          title: 'Identifying Bottlenecks',
          content:
            'Bottlenecks occur when demand exceeds capacity at any point in the patient journey. The Theory of Constraints teaches that improving a non-bottleneck step does not improve overall throughput. Common bottleneck locations include the ED, diagnostic imaging, and inpatient bed availability.',
          visual: {
            type: 'list',
            items: [
              'ED boarding: patients waiting for inpatient beds',
              'Diagnostic delays: long turnaround for labs or imaging',
              'Discharge delays: patients medically ready but not discharged',
              'Transport delays: slow patient movement between units',
              'Consult delays: waiting for specialist evaluations',
            ],
          },
          keyTakeaway:
            'Identifying the true constraint in the system is essential — fixing non-bottleneck areas will not improve overall throughput.',
        },
        {
          kind: 'slide',
          id: 'd1-pf-s4',
          title: 'Throughput Optimization Strategies',
          content:
            'Throughput optimization aims to move patients through the system more efficiently without compromising care quality. Lean and Six Sigma methodologies are widely used to eliminate waste and reduce variation. Successful programs combine process redesign with technology and culture change.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Push Model (Traditional)',
              items: [
                'Patients wait for next available step',
                'Batch processing of orders',
                'Reactive staffing adjustments',
                'Siloed department operations',
              ],
            },
            right: {
              label: 'Pull Model (Optimized)',
              items: [
                'Downstream steps signal readiness',
                'Real-time order processing',
                'Proactive demand-based staffing',
                'Integrated cross-departmental flow',
              ],
            },
          },
          keyTakeaway:
            'Shifting from a push-based to a pull-based model significantly improves throughput by aligning capacity with real-time demand.',
        },
        {
          kind: 'slide',
          id: 'd1-pf-s5',
          title: 'Key Patient Flow Metrics',
          content:
            'Measuring patient flow requires tracking time-based metrics at each transition point. These metrics establish baselines, identify trends, and measure the impact of improvement initiatives. Benchmarking against peer hospitals helps set realistic targets.',
          visual: {
            type: 'table',
            headers: ['Metric', 'Definition', 'Benchmark'],
            rows: [
              ['Length of Stay (LOS)', 'Total hours from admission to discharge', 'Varies by DRG; typically 4-5 days avg'],
              ['Door-to-Bed Time', 'Time from ED arrival to inpatient bed', '< 4 hours target'],
              ['Discharge Before Noon', '% of discharges completed by 12:00 PM', '> 40% target'],
              ['Bed Turnover Time', 'Time from discharge to next admission', '< 60 minutes target'],
              ['LWBS Rate', '% of ED patients who leave without being seen', '< 2% target'],
            ],
          },
          keyTakeaway:
            'Tracking time-based flow metrics at each transition point enables data-driven improvement and benchmarking.',
        },
        {
          kind: 'slide',
          id: 'd1-pf-s6',
          title: 'Technology and Real-Time Locating Systems',
          content:
            'Real-Time Locating Systems (RTLS) use badges, tags, or sensors to track patients, staff, and equipment throughout the facility. Combined with electronic health records and command centers, RTLS enables real-time visibility into patient flow. Predictive analytics can forecast surges and trigger proactive interventions.',
          visual: {
            type: 'list',
            items: [
              'RTLS badges track patient location in real time',
              'Automated bed-status boards update EVS and nursing',
              'Predictive dashboards forecast ED volume 4-8 hours ahead',
              'Automated alerts for patients exceeding time thresholds',
            ],
          },
          keyTakeaway:
            'Technology such as RTLS and predictive analytics transforms patient flow management from reactive to proactive.',
        },
        {
          kind: 'slide',
          id: 'd1-pf-s7',
          title: 'Full-Capacity and Surge Protocols',
          content:
            'Full-capacity protocols activate when hospital occupancy exceeds safe thresholds, typically above 90-95%. These protocols redistribute patients, accelerate discharges, and open additional capacity. Effective surge planning requires pre-defined triggers, clear escalation paths, and regular drills.',
          visual: {
            type: 'formula',
            expression: 'Occupancy Rate = (Census / Staffed Beds) × 100',
            variables: {
              Census: 'Current number of patients occupying beds',
              'Staffed Beds': 'Total beds with assigned nursing staff',
              'Occupancy Rate': 'Percentage of available beds in use',
            },
          },
          keyTakeaway:
            'Full-capacity protocols with pre-defined triggers and escalation paths are essential for managing surges safely.',
        },
        {
          kind: 'slide',
          id: 'd1-pf-s8',
          title: 'Building a Culture of Flow',
          content:
            'Sustainable patient flow improvement requires a culture shift where every staff member understands their role in throughput. Daily huddles, multidisciplinary rounding, and shared metrics create accountability. Leadership commitment and frontline engagement are both necessary for lasting change.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Barriers to Flow Culture',
              items: [
                'Departmental silos',
                'Blame-oriented communication',
                'Lack of shared metrics',
                'Resistance to process change',
              ],
            },
            right: {
              label: 'Enablers of Flow Culture',
              items: [
                'Cross-functional teams',
                'Transparent data sharing',
                'Shared accountability metrics',
                'Continuous improvement mindset',
              ],
            },
          },
          keyTakeaway:
            'A culture of flow requires shared accountability, transparent metrics, and engagement from both leadership and frontline staff.',
        },
      ],
    },
    {
      id: 'd1-pf-practice',
      topicId: 'd1-patient-flow',
      title: 'Patient Flow & Throughput Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd1-pf-q1',
          type: 'multiple-choice',
          prompt: 'What does ADT stand for in hospital operations?',
          options: [
            'Admission, Discharge, and Transfer',
            'Assessment, Diagnosis, and Treatment',
            'Arrival, Departure, and Triage',
            'Admission, Diagnosis, and Therapy',
          ],
          correctAnswer: 'Admission, Discharge, and Transfer',
          explanation:
            'ADT refers to Admission, Discharge, and Transfer — the three core patient movement transactions that drive bed management and capacity planning.',
          difficulty: 1,
          tags: ['adt', 'patient-flow', 'definitions'],
        },
        {
          kind: 'question',
          id: 'd1-pf-q2',
          type: 'multiple-choice',
          prompt: 'According to the Theory of Constraints, what is the most effective way to improve overall patient throughput?',
          options: [
            'Improve efficiency at the system bottleneck',
            'Increase staffing across all departments equally',
            'Reduce documentation requirements system-wide',
            'Implement new technology in every department simultaneously',
          ],
          correctAnswer: 'Improve efficiency at the system bottleneck',
          explanation:
            'The Theory of Constraints states that the throughput of a system is limited by its single greatest constraint. Improving non-bottleneck areas does not increase overall throughput.',
          difficulty: 2,
          tags: ['bottleneck', 'theory-of-constraints', 'throughput'],
        },
        {
          kind: 'question',
          id: 'd1-pf-q3',
          type: 'multiple-choice',
          prompt: 'What is the recommended benchmark target for the "Discharge Before Noon" metric?',
          options: [
            'Greater than 40%',
            'Greater than 80%',
            'Greater than 25%',
            'Greater than 60%',
          ],
          correctAnswer: 'Greater than 40%',
          explanation:
            'The widely accepted benchmark for Discharge Before Noon is greater than 40%. This helps free up beds earlier in the day to accommodate new admissions and reduce ED boarding.',
          difficulty: 2,
          tags: ['metrics', 'discharge', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd1-pf-q4',
          type: 'multiple-choice',
          prompt: 'Which technology tracks the real-time location of patients, staff, and equipment within a hospital?',
          options: [
            'Real-Time Locating System (RTLS)',
            'Electronic Health Record (EHR)',
            'Computerized Physician Order Entry (CPOE)',
            'Health Information Exchange (HIE)',
          ],
          correctAnswer: 'Real-Time Locating System (RTLS)',
          explanation:
            'RTLS uses badges, tags, or sensors to provide real-time visibility into the location of patients, staff, and equipment throughout a facility.',
          difficulty: 1,
          tags: ['technology', 'rtls', 'patient-tracking'],
        },
        {
          kind: 'question',
          id: 'd1-pf-q5',
          type: 'multiple-choice',
          prompt: 'A hospital has 350 staffed beds and a current census of 322 patients. What is the occupancy rate?',
          options: ['92%', '88%', '95%', '80%'],
          correctAnswer: '92%',
          explanation:
            'Occupancy Rate = (Census / Staffed Beds) × 100 = (322 / 350) × 100 = 92%. This level is approaching the threshold where full-capacity protocols may be activated.',
          difficulty: 2,
          tags: ['metrics', 'occupancy', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd1-pf-q6',
          type: 'true-false',
          prompt: 'Improving efficiency at a non-bottleneck step will always improve overall patient throughput.',
          correctAnswer: 'false',
          explanation:
            'According to the Theory of Constraints, improving a non-bottleneck step does not improve overall throughput. Only improvements at the actual constraint will increase system-wide flow.',
          difficulty: 1,
          tags: ['theory-of-constraints', 'throughput'],
        },
        {
          kind: 'question',
          id: 'd1-pf-q7',
          type: 'true-false',
          prompt: 'Full-capacity protocols are typically activated when hospital occupancy exceeds 90-95%.',
          correctAnswer: 'true',
          explanation:
            'Full-capacity protocols are generally triggered when occupancy exceeds 90-95%, as this level strains resources and increases the risk of adverse events.',
          difficulty: 1,
          tags: ['surge', 'full-capacity', 'protocols'],
        },
        {
          kind: 'question',
          id: 'd1-pf-q8',
          type: 'fill-blank',
          prompt: 'The target Left Without Being Seen (LWBS) rate for an emergency department is less than ____%.',
          correctAnswer: '2',
          explanation:
            'The benchmark LWBS rate is less than 2%. Higher rates indicate excessive wait times and are associated with patient safety risks and lost revenue.',
          difficulty: 2,
          tags: ['metrics', 'ed', 'lwbs'],
        },
        {
          kind: 'question',
          id: 'd1-pf-q9',
          type: 'matching',
          prompt: 'Match each patient flow concept with its description.',
          matchPairs: [
            { term: 'Pull Model', definition: 'Downstream steps signal readiness to receive patients' },
            { term: 'Push Model', definition: 'Patients wait for the next available step' },
            { term: 'Bed Turnover Time', definition: 'Time from discharge to next admission in the same bed' },
            { term: 'ED Boarding', definition: 'Admitted patients waiting in the ED for an inpatient bed' },
          ],
          correctAnswer: ['Pull Model', 'Push Model', 'Bed Turnover Time', 'ED Boarding'],
          explanation:
            'Understanding these concepts is essential for analyzing and improving patient flow throughout the hospital.',
          difficulty: 2,
          tags: ['patient-flow', 'definitions', 'concepts'],
        },
        {
          kind: 'question',
          id: 'd1-pf-q10',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a bottleneck cause or a throughput solution.',
          categories: [
            {
              name: 'Bottleneck Causes',
              items: ['Slow lab turnaround times', 'Discharge delays from pending results', 'Transport unavailability'],
            },
            {
              name: 'Throughput Solutions',
              items: ['Predictive discharge planning', 'Multidisciplinary rounding', 'Automated bed status boards'],
            },
          ],
          correctAnswer: ['Bottleneck Causes', 'Throughput Solutions'],
          explanation:
            'Identifying bottleneck causes and pairing them with appropriate solutions is key to improving hospital throughput.',
          difficulty: 2,
          tags: ['bottleneck', 'throughput', 'solutions'],
        },
        {
          kind: 'question',
          id: 'd1-pf-q11',
          type: 'scenario',
          prompt:
            'Your hospital occupancy is at 96% and the ED has 14 patients boarding for inpatient beds. What is the most appropriate immediate action?',
          scenarioContext:
            'It is 2:00 PM on a Tuesday. The hospital has 400 staffed beds with 384 occupied. The ED has 14 admitted patients boarding. Average discharge time today has been 3:30 PM. The hospitalist team reports 22 patients are medically ready for discharge.',
          options: [
            'Activate the full-capacity protocol and expedite discharges for medically ready patients',
            'Open an overflow unit and hire temporary nurses',
            'Divert all ambulances to other hospitals',
            'Wait until the evening shift to address the issue',
          ],
          correctAnswer: 'Activate the full-capacity protocol and expedite discharges for medically ready patients',
          explanation:
            'With 96% occupancy and 14 boarding patients, activating the full-capacity protocol is the most appropriate immediate action. With 22 patients medically ready for discharge, expediting those discharges is the fastest way to create capacity.',
          difficulty: 3,
          tags: ['surge', 'full-capacity', 'scenario', 'decision-making'],
        },
        {
          kind: 'question',
          id: 'd1-pf-q12',
          type: 'multiple-choice',
          prompt: 'Which of the following best describes the purpose of daily multidisciplinary huddles in patient flow management?',
          options: [
            'To review anticipated admissions, discharges, and barriers across departments',
            'To assign blame for the previous day\'s flow failures',
            'To reduce the number of staff required on each shift',
            'To replace electronic bed tracking systems',
          ],
          correctAnswer: 'To review anticipated admissions, discharges, and barriers across departments',
          explanation:
            'Daily huddles bring together key stakeholders to proactively identify flow barriers, anticipate demand, and coordinate discharge activities across departments.',
          difficulty: 1,
          tags: ['huddles', 'culture', 'multidisciplinary'],
        },
      ],
    },
  ],
};
