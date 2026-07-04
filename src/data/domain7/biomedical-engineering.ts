import type { Topic } from '../../types';

export const biomedicalEngineering: Topic = {
  id: 'd7-biomedical-engineering',
  domainId: 'facilities-technology',
  title: 'Biomedical Engineering & Medical Devices',
  description:
    'Equipment lifecycle management, preventive maintenance schedules, device integration with EHR, FDA equipment recalls, risk-based maintenance strategies, and capital equipment planning.',
  lessons: [
    {
      id: 'd7-be-learn',
      topicId: 'd7-biomedical-engineering',
      title: 'Biomedical Engineering & Medical Devices',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd7-be-s1',
          title: 'Equipment Lifecycle Management',
          content:
            'Medical equipment lifecycle management encompasses the entire journey of a device from initial planning through acquisition, deployment, maintenance, and eventual disposal. Each phase requires specific processes and documentation. The typical lifecycle of major medical equipment is 7-15 years depending on the technology type, clinical advancement rate, and maintenance costs. End-of-life planning must begin 2-3 years before anticipated replacement to allow for capital budgeting and procurement.',
          visual: {
            type: 'list',
            items: [
              'Planning: needs assessment, technology evaluation, clinical requirements',
              'Acquisition: capital approval, procurement, vendor selection',
              'Installation: site preparation, commissioning, acceptance testing',
              'Operation: staff training, clinical use, performance monitoring',
              'Maintenance: preventive maintenance, corrective repairs, calibration',
              'Disposal: decommissioning, data sanitization, environmental disposal',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Medical equipment lifecycle spans 7-15 years across six phases; end-of-life planning should begin 2-3 years before anticipated replacement.',
        },
        {
          kind: 'slide',
          id: 'd7-be-s2',
          title: 'Preventive Maintenance Programs',
          content:
            'Preventive maintenance (PM) is the systematic inspection, testing, and servicing of medical equipment at scheduled intervals to prevent failures and ensure safe operation. PM schedules are determined by manufacturer recommendations, regulatory requirements, equipment risk level, and historical performance data. Joint Commission standards require hospitals to maintain a documented PM program that covers all medical equipment included in the inventory.',
          visual: {
            type: 'table',
            headers: ['PM Element', 'Purpose', 'Frequency Example'],
            rows: [
              ['Visual inspection', 'Check for physical damage, wear, and labeling', 'Every PM cycle'],
              ['Functional testing', 'Verify equipment operates within specifications', 'Per manufacturer schedule'],
              ['Safety testing', 'Electrical leakage, grounding, and alarm checks', 'Annually or per risk level'],
              ['Calibration', 'Adjust measurements to reference standards', 'Annually or as specified'],
              ['Software updates', 'Install manufacturer-issued patches and updates', 'As released'],
            ],
          },
          keyTakeaway:
            'PM programs prevent equipment failures through scheduled inspection, testing, calibration, and servicing based on risk level and manufacturer guidance.',
        },
        {
          kind: 'slide',
          id: 'd7-be-s3',
          title: 'Risk-Based Maintenance Strategies',
          content:
            'Risk-based maintenance uses a scoring system to assign maintenance intensity based on each device\'s risk profile. The most common approach evaluates equipment function (therapeutic, diagnostic, analytical), physical risk to patients, and maintenance requirements. This allows hospitals to allocate limited biomedical engineering resources effectively — applying rigorous PM schedules to high-risk devices while using condition-based or run-to-failure strategies for low-risk equipment.',
          visual: {
            type: 'formula',
            expression: 'Equipment Risk Score = Function + Risk + Maintenance Requirement',
            variables: {
              Function: 'Equipment purpose score (therapeutic=10, diagnostic=7, analytical=4)',
              Risk: 'Physical risk if device fails (death=5, injury=3, none=1)',
              'Maintenance Requirement': 'Complexity of maintenance needed (extensive=5, moderate=3, minimal=1)',
            },
          },
          keyTakeaway:
            'Risk-based scoring prioritizes maintenance resources for high-risk devices while applying lighter strategies to low-risk equipment.',
        },
        {
          kind: 'slide',
          id: 'd7-be-s4',
          title: 'FDA Recalls & Safety Alerts',
          content:
            'The FDA classifies medical device recalls into three classes based on severity. Hospitals must have a process to receive, evaluate, and respond to recall notifications promptly. The biomedical engineering department typically manages recall tracking, identifying affected devices by serial number, removing or correcting affected units, and documenting compliance. Failure to respond to recalls can result in patient harm and regulatory citations.',
          visual: {
            type: 'table',
            headers: ['Recall Class', 'Risk Level', 'Example'],
            rows: [
              ['Class I', 'Reasonable probability of serious injury or death', 'Defective pacemaker lead prone to fracture'],
              ['Class II', 'Temporary or medically reversible adverse health consequences', 'Infusion pump with inaccurate dosing alarm'],
              ['Class III', 'Not likely to cause adverse health consequences', 'Mislabeled device packaging'],
            ],
          },
          keyTakeaway:
            'FDA Class I recalls indicate the highest risk (serious injury or death); hospitals must track and respond to all recall classes promptly.',
        },
        {
          kind: 'slide',
          id: 'd7-be-s5',
          title: 'Device Integration with the EHR',
          content:
            'Medical device integration (MDI) automates the flow of data from bedside devices (vital signs monitors, ventilators, infusion pumps) directly into the EHR. Integration reduces manual transcription errors, improves documentation timeliness, and supports clinical decision-making. Key standards for device integration include IEEE 11073 for device communication and HL7/FHIR for data exchange with the EHR. Challenges include device diversity, network connectivity, and cybersecurity concerns.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Manual Documentation',
              items: [
                'Nurse manually reads device display',
                'Transcribes values into EHR',
                'Prone to transcription errors',
                'Delayed data entry (minutes to hours)',
              ],
            },
            right: {
              label: 'Device Integration',
              items: [
                'Device transmits data automatically',
                'Values flow directly into EHR',
                'Eliminates transcription errors',
                'Near real-time data capture',
              ],
            },
          },
          keyTakeaway:
            'Medical device integration eliminates manual transcription errors and provides near real-time data in the EHR, improving patient safety.',
        },
        {
          kind: 'slide',
          id: 'd7-be-s6',
          title: 'Capital Equipment Planning',
          content:
            'Capital equipment planning is the systematic process of evaluating, prioritizing, and budgeting for medical equipment purchases. Capital items are typically defined as equipment costing above a threshold (commonly $5,000-$10,000) with a useful life exceeding one year. The planning process involves needs assessment, clinical justification, financial analysis (ROI, total cost of ownership), and alignment with strategic priorities. Requests are typically scored and ranked by a capital committee.',
          visual: {
            type: 'list',
            items: [
              'Needs assessment: clinical volume, equipment age, failure history',
              'Clinical justification: quality improvement, new service line, replacement',
              'Financial analysis: acquisition cost, installation, training, annual maintenance',
              'ROI calculation: revenue generation or cost avoidance over useful life',
              'Strategic alignment: consistency with organizational priorities and master plan',
              'Prioritization: capital committee scoring and ranking of all requests',
            ],
          },
          keyTakeaway:
            'Capital equipment planning requires clinical justification, financial analysis including total cost of ownership, and strategic alignment.',
        },
        {
          kind: 'slide',
          id: 'd7-be-s7',
          title: 'Biomedical Engineering Metrics & Performance',
          content:
            'Biomedical engineering departments track key performance indicators to measure effectiveness, efficiency, and compliance. PM completion rate measures the percentage of scheduled preventive maintenance completed on time. Mean time to repair (MTTR) measures responsiveness to equipment failures. Equipment uptime percentage measures availability for clinical use. These metrics support staffing decisions, outsourcing analysis, and capital replacement planning.',
          visual: {
            type: 'table',
            headers: ['Metric', 'Definition', 'Target'],
            rows: [
              ['PM Completion Rate', '% of scheduled PMs completed on time', '> 95%'],
              ['MTTR', 'Average time from failure report to repair completion', '< 4-8 hours'],
              ['Equipment Uptime', '% of time equipment is available for clinical use', '> 98%'],
              ['First-Time Fix Rate', '% of repairs completed on first service visit', '> 80%'],
              ['Cost Per Device', 'Annual maintenance cost divided by device count', 'Benchmark varies by device type'],
            ],
          },
          keyTakeaway:
            'Key biomed metrics include PM completion rate (>95%), MTTR (<4-8 hours), and equipment uptime (>98%) for effective performance management.',
        },
      ],
    },
    {
      id: 'd7-be-practice',
      topicId: 'd7-biomedical-engineering',
      title: 'Biomedical Engineering & Medical Devices Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd7-be-q1',
          type: 'multiple-choice',
          prompt: 'What is the typical useful lifecycle of major medical equipment?',
          options: ['1-3 years', '3-5 years', '7-15 years', '20-30 years'],
          correctAnswer: '7-15 years',
          explanation:
            'The typical lifecycle of major medical equipment ranges from 7-15 years depending on technology type, clinical advancement rate, and maintenance costs.',
          difficulty: 1,
          tags: ['lifecycle', 'equipment', 'planning'],
        },
        {
          kind: 'question',
          id: 'd7-be-q2',
          type: 'multiple-choice',
          prompt: 'Which FDA recall class indicates a reasonable probability of serious injury or death?',
          options: ['Class I', 'Class II', 'Class III', 'Class IV'],
          correctAnswer: 'Class I',
          explanation:
            'FDA Class I recalls represent the most serious level, indicating a reasonable probability that use of or exposure to the device will cause serious adverse health consequences or death.',
          difficulty: 1,
          tags: ['fda', 'recalls', 'classification'],
        },
        {
          kind: 'question',
          id: 'd7-be-q3',
          type: 'multiple-choice',
          prompt: 'What is the primary standard for medical device communication used in device-EHR integration?',
          options: ['IEEE 11073', 'ISO 9001', 'ASTM E1762', 'IEC 62443'],
          correctAnswer: 'IEEE 11073',
          explanation:
            'IEEE 11073 is the primary standard for point-of-care medical device communication, enabling interoperable data exchange between bedside devices and health information systems.',
          difficulty: 2,
          tags: ['integration', 'standards', 'ieee-11073'],
        },
        {
          kind: 'question',
          id: 'd7-be-q4',
          type: 'multiple-choice',
          prompt: 'In a risk-based maintenance model, which equipment function category receives the highest score?',
          options: ['Therapeutic', 'Diagnostic', 'Analytical', 'Administrative'],
          correctAnswer: 'Therapeutic',
          explanation:
            'Therapeutic equipment (devices that deliver treatment, such as ventilators and defibrillators) receives the highest function score because failure directly impacts patient treatment and safety.',
          difficulty: 2,
          tags: ['risk-based', 'maintenance', 'scoring'],
        },
        {
          kind: 'question',
          id: 'd7-be-q5',
          type: 'multiple-choice',
          prompt: 'What is the generally accepted target for preventive maintenance completion rate?',
          options: ['Greater than 80%', 'Greater than 85%', 'Greater than 90%', 'Greater than 95%'],
          correctAnswer: 'Greater than 95%',
          explanation:
            'The industry benchmark for PM completion rate is greater than 95%, ensuring that the vast majority of scheduled preventive maintenance is performed on time to prevent equipment failures.',
          difficulty: 2,
          tags: ['pm', 'metrics', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd7-be-q6',
          type: 'true-false',
          prompt: 'Medical device integration with the EHR eliminates manual transcription errors in vital signs documentation.',
          correctAnswer: 'true',
          explanation:
            'When medical devices transmit data directly to the EHR through integration, manual transcription is eliminated, removing the errors that occur when nurses manually read and re-enter device values. It does not eliminate every source of data error, however: interface and device-to-EHR mapping errors can still misroute or mislabel values, so integration removes manual transcription errors specifically rather than all data-integrity risk.',
          difficulty: 1,
          tags: ['device-integration', 'ehr', 'patient-safety'],
        },
        {
          kind: 'question',
          id: 'd7-be-q7',
          type: 'true-false',
          prompt: 'Low-risk medical equipment always requires the same preventive maintenance schedule as high-risk equipment.',
          correctAnswer: 'false',
          explanation:
            'Risk-based maintenance strategies assign different maintenance intensities based on equipment risk profiles. Low-risk equipment may use condition-based monitoring or even run-to-failure strategies, while high-risk equipment requires rigorous scheduled PM.',
          difficulty: 1,
          tags: ['risk-based', 'pm', 'maintenance'],
        },
        {
          kind: 'question',
          id: 'd7-be-q8',
          type: 'fill-blank',
          prompt: 'Capital equipment is typically defined as items costing above $____ to $10,000 with a useful life exceeding one year.',
          correctAnswer: '5000',
          explanation:
            'Most hospitals set the capital equipment threshold at $5,000 to $10,000. Items above this threshold are capitalized on the balance sheet and depreciated over their useful life rather than expensed immediately.',
          difficulty: 2,
          tags: ['capital', 'threshold', 'definitions'],
        },
        {
          kind: 'question',
          id: 'd7-be-q9',
          type: 'matching',
          prompt: 'Match each equipment lifecycle phase with the correct key activity.',
          matchPairs: [
            { term: 'Acquisition', definition: 'Capital approval and vendor selection' },
            { term: 'Installation', definition: 'Site preparation and acceptance testing' },
            { term: 'Maintenance', definition: 'Preventive maintenance and calibration' },
            { term: 'Disposal', definition: 'Decommissioning and data sanitization' },
          ],
          correctAnswer: ['Acquisition', 'Installation', 'Maintenance', 'Disposal'],
          explanation:
            'Each lifecycle phase has distinct activities that must be properly executed and documented for regulatory compliance and patient safety.',
          difficulty: 2,
          tags: ['lifecycle', 'phases', 'activities'],
        },
        {
          kind: 'question',
          id: 'd7-be-q10',
          type: 'drag-drop',
          prompt: 'Categorize each metric as either a biomedical engineering performance metric or a capital planning metric.',
          categories: [
            {
              name: 'Biomed Performance Metric',
              items: ['PM completion rate', 'Mean time to repair', 'First-time fix rate'],
            },
            {
              name: 'Capital Planning Metric',
              items: ['Return on investment (ROI)', 'Total cost of ownership', 'Equipment age vs. useful life'],
            },
          ],
          correctAnswer: ['Biomed Performance Metric', 'Capital Planning Metric'],
          explanation:
            'Biomed performance metrics measure maintenance effectiveness, while capital planning metrics evaluate the financial justification for equipment investment.',
          difficulty: 2,
          tags: ['metrics', 'biomed', 'capital-planning'],
        },
        {
          kind: 'question',
          id: 'd7-be-q11',
          type: 'scenario',
          prompt:
            'What should the biomedical engineering director do first?',
          scenarioContext:
            'The hospital receives an FDA Class I recall notification for a specific model of infusion pump. The recall identifies a software defect that can cause the pump to deliver medication at an incorrect rate. The hospital\'s inventory shows 145 units of this model deployed across all inpatient units. No patient harm events have been reported at this facility.',
          options: [
            'Immediately identify and remove all 145 affected pumps from clinical service and deploy backup inventory',
            'Continue using the pumps but add a warning label about the defect',
            'Wait for the manufacturer to ship the software update before taking action',
            'Remove pumps only from high-acuity units and monitor the rest',
          ],
          correctAnswer: 'Immediately identify and remove all 145 affected pumps from clinical service and deploy backup inventory',
          explanation:
            'A Class I recall indicates a reasonable probability of serious injury or death. All affected devices must be immediately removed from clinical service regardless of whether harm has occurred. The hospital must deploy backup pumps from par stock or rental to maintain patient care while the recall correction is implemented.',
          difficulty: 3,
          tags: ['scenario', 'recall', 'fda', 'patient-safety'],
        },
        {
          kind: 'question',
          id: 'd7-be-q12',
          type: 'multiple-choice',
          prompt: 'How many years before anticipated replacement should end-of-life planning begin for major medical equipment?',
          options: ['6 months', '1 year', '2-3 years', '5-7 years'],
          correctAnswer: '2-3 years',
          explanation:
            'End-of-life planning should begin 2-3 years before anticipated replacement to allow adequate time for capital budget requests, technology evaluation, procurement processes, and installation planning.',
          difficulty: 2,
          tags: ['lifecycle', 'planning', 'replacement'],
        },
      ],
    },
  ],
};
