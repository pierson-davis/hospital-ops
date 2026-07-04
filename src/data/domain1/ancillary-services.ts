import type { Topic } from '../../types';

export const ancillaryServices: Topic = {
  id: 'd1-ancillary-services',
  domainId: 'clinical-operations',
  title: 'Ancillary & Support Services',
  description:
    'Laboratory turnaround times, radiology workflows, pharmacy operations, and respiratory therapy management.',
  lessons: [
    {
      id: 'd1-as-learn',
      topicId: 'd1-ancillary-services',
      title: 'Ancillary & Support Services',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd1-as-s1',
          title: 'Role of Ancillary Services in Hospital Operations',
          content:
            'Ancillary services are clinical support departments that do not provide direct patient care but are essential for diagnosis and treatment. Delays in ancillary services cascade throughout the hospital, extending length of stay and delaying discharges. Operational excellence in these departments is a major lever for improving hospital throughput.',
          visual: {
            type: 'list',
            items: [
              'Laboratory: diagnostic testing and blood bank services',
              'Radiology/Imaging: diagnostic and interventional imaging',
              'Pharmacy: medication dispensing and clinical pharmacy',
              'Respiratory Therapy: ventilator management and breathing treatments',
              'Rehabilitation Services: PT, OT, and speech therapy',
              'Nutrition Services: dietary assessment and meal delivery',
            ],
          },
          keyTakeaway:
            'Ancillary service delays directly impact hospital throughput, length of stay, and patient outcomes.',
        },
        {
          kind: 'slide',
          id: 'd1-as-s2',
          title: 'Laboratory Turnaround Time (TAT)',
          content:
            'Laboratory turnaround time measures the interval from specimen collection to result availability. TAT is one of the most impactful ancillary metrics because many clinical decisions depend on lab results. Emergency labs, such as troponin and lactate, have aggressive TAT targets to support time-sensitive clinical decisions.',
          visual: {
            type: 'table',
            headers: ['Lab Type', 'TAT Target', 'Impact of Delays'],
            rows: [
              ['STAT Labs (ED)', '30-60 minutes', 'Delays disposition decisions, increases ED LOS'],
              ['Routine Inpatient', '1-2 hours', 'Delays treatment adjustments and discharge'],
              ['Blood Bank / Crossmatch', '30-60 minutes', 'Delays surgical cases and transfusions'],
              ['Microbiology Cultures', '24-72 hours (preliminary)', 'Delays targeted antibiotic therapy'],
              ['Point-of-Care Testing', '< 15 minutes', 'Rapid results at the bedside'],
            ],
          },
          keyTakeaway:
            'Lab TAT directly affects clinical decision-making; STAT lab targets of 30-60 minutes are critical for ED and surgical operations.',
        },
        {
          kind: 'slide',
          id: 'd1-as-s3',
          title: 'Radiology Workflow and Throughput',
          content:
            'Radiology workflows span from order entry to final report availability. Key bottlenecks include scheduling delays, patient transport, technologist availability, and radiologist interpretation backlogs. Portable imaging and point-of-care ultrasound can reduce transport-related delays for critically ill patients.',
          visual: {
            type: 'list',
            items: [
              'Order placed in EHR by provider',
              'Scheduling and protocoling by radiology staff',
              'Patient transport to imaging department',
              'Image acquisition by technologist',
              'Image interpretation by radiologist',
              'Final report dictated and signed',
              'Critical results communicated to ordering provider',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Radiology throughput depends on optimizing every step from order entry to final report, with transport being a frequent bottleneck.',
        },
        {
          kind: 'slide',
          id: 'd1-as-s4',
          title: 'Pharmacy Operations',
          content:
            'Hospital pharmacy operations encompass medication dispensing, clinical pharmacy services, and formulary management. Automated dispensing cabinets (ADCs) such as Pyxis machines provide unit-based medication access. Clinical pharmacists participate in rounding, medication reconciliation, and antibiotic stewardship programs.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Centralized Pharmacy',
              items: [
                'Main pharmacy prepares and verifies all orders',
                'Medications delivered via pneumatic tube or courier',
                'Higher pharmacist oversight of each order',
                'Longer time to medication availability',
              ],
            },
            right: {
              label: 'Decentralized + ADC Model',
              items: [
                'ADCs on each unit for common medications',
                'Pharmacist verifies orders remotely',
                'Nurses access medications immediately after verification',
                'Faster time to first dose',
              ],
            },
          },
          keyTakeaway:
            'Decentralized pharmacy with automated dispensing cabinets reduces time to first dose while maintaining safety verification.',
        },
        {
          kind: 'slide',
          id: 'd1-as-s5',
          title: 'Respiratory Therapy Services',
          content:
            'Respiratory therapy manages ventilator patients, administers breathing treatments, and supports critical care operations. Ventilator management protocols, including daily spontaneous breathing trials (SBTs), reduce ventilator days and ICU length of stay. Respiratory therapists also play key roles in rapid response teams and code blue teams.',
          visual: {
            type: 'formula',
            expression: 'Ventilator Utilization Rate = (Ventilator Days / Patient Days) × 1000',
            variables: {
              'Ventilator Days': 'Total days patients are on mechanical ventilation',
              'Patient Days': 'Total patient days in the ICU for the period',
              'Ventilator Utilization Rate': 'Expressed per 1,000 patient days; used to benchmark VAE rates',
            },
          },
          keyTakeaway:
            'Respiratory therapy-driven ventilator management protocols reduce ventilator days and associated complications.',
        },
        {
          kind: 'slide',
          id: 'd1-as-s6',
          title: 'Critical Result Notification',
          content:
            'Critical result notification ensures that life-threatening lab values, imaging findings, or pathology results are communicated to the responsible provider within defined timeframes. The Joint Commission requires documented critical result communication with read-back verification. Failure in this process is a top cause of adverse events.',
          visual: {
            type: 'table',
            headers: ['Result Type', 'Notification Timeframe', 'Method'],
            rows: [
              ['Critical Lab Value', 'Within 30 minutes of result', 'Direct provider call with read-back'],
              ['Critical Imaging Finding', 'Within 60 minutes of interpretation', 'Direct provider call with read-back'],
              ['Critical Pathology', 'Within 24 hours of result', 'Direct provider notification'],
              ['Significant Unexpected Finding', 'As soon as identified', 'Documented communication to ordering provider'],
            ],
          },
          keyTakeaway:
            'Timely critical result notification with read-back verification is a Joint Commission requirement that prevents adverse events.',
        },
        {
          kind: 'slide',
          id: 'd1-as-s7',
          title: 'Performance Improvement in Ancillary Services',
          content:
            'Continuous performance improvement in ancillary services uses Lean, Six Sigma, and process mapping to reduce waste and variation. Key improvement targets include reducing unnecessary testing, automating routine workflows, and implementing standard work. Cross-departmental collaboration is essential because ancillary delays often originate upstream.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Common Waste in Ancillary Services',
              items: [
                'Duplicate or unnecessary orders',
                'Specimen collection errors requiring recollection',
                'Manual processes that could be automated',
                'Batching of tests instead of continuous processing',
              ],
            },
            right: {
              label: 'Improvement Strategies',
              items: [
                'Clinical decision support to reduce unnecessary orders',
                'Barcode specimen labeling at the bedside',
                'Automated interfaces between EHR and lab/radiology systems',
                'Continuous-flow processing for STAT specimens',
              ],
            },
          },
          keyTakeaway:
            'Lean and Six Sigma methods applied to ancillary services reduce waste, improve turnaround times, and enhance patient safety.',
        },
      ],
    },
    {
      id: 'd1-as-practice',
      topicId: 'd1-ancillary-services',
      title: 'Ancillary & Support Services Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd1-as-q1',
          type: 'multiple-choice',
          prompt: 'What is the target turnaround time for STAT laboratory tests in the emergency department?',
          options: ['30-60 minutes', '5-10 minutes', '2-4 hours', '15-20 minutes'],
          correctAnswer: '30-60 minutes',
          explanation:
            'STAT lab TAT targets are typically 30-60 minutes from specimen collection to result availability. Faster results enable quicker clinical decisions in the ED.',
          difficulty: 1,
          tags: ['lab', 'tat', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd1-as-q2',
          type: 'multiple-choice',
          prompt: 'What is the primary advantage of automated dispensing cabinets (ADCs) like Pyxis machines on nursing units?',
          options: [
            'Faster time to first dose by providing unit-based medication access',
            'Elimination of the need for pharmacist order verification',
            'Lower medication costs through bulk purchasing',
            'Removal of the need for medication reconciliation',
          ],
          correctAnswer: 'Faster time to first dose by providing unit-based medication access',
          explanation:
            'ADCs provide immediate access to verified medications on the nursing unit, significantly reducing time to first dose. Pharmacist verification is still required before the ADC releases the medication.',
          difficulty: 2,
          tags: ['pharmacy', 'adc', 'medication-safety'],
        },
        {
          kind: 'question',
          id: 'd1-as-q3',
          type: 'multiple-choice',
          prompt: 'Which process has been shown to reduce ventilator days and ICU length of stay?',
          options: [
            'Daily spontaneous breathing trials (SBTs)',
            'Increasing sedation to prevent self-extubation',
            'Delaying weaning until all infections resolve',
            'Scheduled ventilator changes every 48 hours',
          ],
          correctAnswer: 'Daily spontaneous breathing trials (SBTs)',
          explanation:
            'Daily SBTs assess whether patients can breathe independently. This evidence-based practice reduces ventilator days, ICU LOS, and ventilator-associated events.',
          difficulty: 2,
          tags: ['respiratory', 'ventilator', 'sbt'],
        },
        {
          kind: 'question',
          id: 'd1-as-q4',
          type: 'multiple-choice',
          prompt: 'Which timeframe is the most commonly used institutional target for communicating critical laboratory values to the responsible provider?',
          options: ['Within 30 minutes', 'Within 60 minutes', 'Within 2 hours', 'Within 15 minutes'],
          correctAnswer: 'Within 30 minutes',
          explanation:
            'Joint Commission NPSG.02.03.01 requires each organization to define its own acceptable timeframe for reporting critical results; it does not mandate a fixed number. Within 30 minutes of the result becoming available, with documented read-back verification, is the most commonly adopted institutional target for critical lab values.',
          difficulty: 2,
          tags: ['critical-results', 'joint-commission', 'notification'],
        },
        {
          kind: 'question',
          id: 'd1-as-q5',
          type: 'multiple-choice',
          prompt: 'What is the most common bottleneck in the radiology workflow that delays patient imaging results?',
          options: [
            'Patient transport to the imaging department',
            'Image acquisition by the technologist',
            'Order entry by the physician',
            'Film printing and distribution',
          ],
          correctAnswer: 'Patient transport to the imaging department',
          explanation:
            'Patient transport is frequently the biggest bottleneck in radiology workflows because it depends on transport staff availability, patient readiness, and elevator access. Portable imaging can bypass this bottleneck.',
          difficulty: 2,
          tags: ['radiology', 'bottleneck', 'transport'],
        },
        {
          kind: 'question',
          id: 'd1-as-q6',
          type: 'true-false',
          prompt: 'Point-of-care testing (POCT) can provide laboratory results in less than 15 minutes at the bedside.',
          correctAnswer: 'true',
          explanation:
            'POCT devices such as i-STAT and glucometers provide rapid results (typically under 15 minutes) at the bedside, enabling faster clinical decisions for critical patients.',
          difficulty: 1,
          tags: ['poct', 'lab', 'rapid-testing'],
        },
        {
          kind: 'question',
          id: 'd1-as-q7',
          type: 'true-false',
          prompt: 'Automated dispensing cabinets eliminate the need for pharmacist verification of medication orders.',
          correctAnswer: 'false',
          explanation:
            'ADCs still require pharmacist verification of orders before medications are released (with limited exceptions for emergency overrides). The ADC provides faster physical access, not a bypass of safety checks.',
          difficulty: 1,
          tags: ['pharmacy', 'adc', 'safety'],
        },
        {
          kind: 'question',
          id: 'd1-as-q8',
          type: 'fill-blank',
          prompt: 'A common institutional target is to communicate critical imaging findings to the ordering provider within ____ minutes of interpretation.',
          correctAnswer: '60',
          explanation:
            'Joint Commission NPSG.02.03.01 requires each organization to define its own acceptable critical-result reporting timeframe rather than setting a universal number. Within 60 minutes of radiologist interpretation, with documented read-back verification, is a widely used institutional target for critical imaging findings.',
          difficulty: 2,
          tags: ['radiology', 'critical-results', 'notification'],
        },
        {
          kind: 'question',
          id: 'd1-as-q9',
          type: 'matching',
          prompt: 'Match each ancillary department with its primary operational metric.',
          matchPairs: [
            { term: 'Laboratory', definition: 'Turnaround time (TAT) from collection to result' },
            { term: 'Radiology', definition: 'Report turnaround time from order to final interpretation' },
            { term: 'Pharmacy', definition: 'Time to first dose after order verification' },
            { term: 'Respiratory Therapy', definition: 'Ventilator utilization rate per 1,000 patient days' },
          ],
          correctAnswer: ['Laboratory', 'Radiology', 'Pharmacy', 'Respiratory Therapy'],
          explanation:
            'Each ancillary department has specific operational metrics that drive performance improvement and are benchmarked against national standards.',
          difficulty: 2,
          tags: ['metrics', 'departments', 'matching'],
        },
        {
          kind: 'question',
          id: 'd1-as-q10',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a source of waste or an improvement strategy in ancillary services.',
          categories: [
            {
              name: 'Sources of Waste',
              items: ['Duplicate laboratory orders', 'Specimen collection errors requiring recollection', 'Batching STAT specimens with routine tests'],
            },
            {
              name: 'Improvement Strategies',
              items: ['Barcode specimen labeling at bedside', 'Clinical decision support for order entry', 'Continuous-flow processing for STAT tests'],
            },
          ],
          correctAnswer: ['Sources of Waste', 'Improvement Strategies'],
          explanation:
            'Identifying waste and implementing targeted improvement strategies reduces turnaround times and improves patient safety in ancillary services.',
          difficulty: 2,
          tags: ['lean', 'waste', 'improvement'],
        },
        {
          kind: 'question',
          id: 'd1-as-q11',
          type: 'scenario',
          prompt: 'What is the most effective intervention to address this problem?',
          scenarioContext:
            'Your hospital\'s ED physicians report that STAT troponin results are taking an average of 85 minutes (target: 60 minutes). Root cause analysis reveals: 22% of specimens are hemolyzed and require recollection, pneumatic tube transport takes 8 minutes, and the lab batches STAT specimens with routine tests for analyzer loading. The ED has 48,000 annual visits.',
          options: [
            'Implement continuous-flow STAT processing and bedside specimen collection training to reduce hemolysis',
            'Purchase a point-of-care troponin analyzer for the ED',
            'Hire additional lab technicians for the night shift',
            'Change to a less hemolysis-sensitive troponin assay',
          ],
          correctAnswer: 'Implement continuous-flow STAT processing and bedside specimen collection training to reduce hemolysis',
          explanation:
            'Two root causes are identified: batching (causing processing delays) and hemolysis (causing 22% recollection). Continuous-flow STAT processing eliminates batching delays, and collection training reduces hemolysis. Together, these address the systemic issues.',
          difficulty: 3,
          tags: ['scenario', 'lab', 'tat', 'root-cause'],
        },
        {
          kind: 'question',
          id: 'd1-as-q12',
          type: 'multiple-choice',
          prompt: 'Which of the following best describes the role of clinical pharmacists on inpatient rounding teams?',
          options: [
            'Medication reconciliation, dosing optimization, and antibiotic stewardship',
            'Dispensing medications directly to patients at the bedside',
            'Managing automated dispensing cabinet inventory levels',
            'Ordering laboratory tests to monitor medication levels',
          ],
          correctAnswer: 'Medication reconciliation, dosing optimization, and antibiotic stewardship',
          explanation:
            'Clinical pharmacists on rounding teams provide expertise in medication reconciliation, dose adjustments based on renal/hepatic function, drug interaction management, and antibiotic stewardship.',
          difficulty: 1,
          tags: ['pharmacy', 'clinical-pharmacist', 'rounding'],
        },
      ],
    },
  ],
};
