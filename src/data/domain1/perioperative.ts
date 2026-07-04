import type { Topic } from '../../types';

export const perioperative: Topic = {
  id: 'd1-perioperative',
  domainId: 'clinical-operations',
  title: 'Perioperative Services Management',
  description:
    'Pre-operative assessment, intra-operative workflows, PACU management, sterile processing, and anesthesia coordination.',
  lessons: [
    {
      id: 'd1-po-learn',
      topicId: 'd1-perioperative',
      title: 'Perioperative Services Management',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd1-po-s1',
          title: 'The Perioperative Continuum',
          content:
            'Perioperative services span three distinct phases: pre-operative, intra-operative, and post-operative. Each phase requires coordinated workflows among surgeons, anesthesiologists, nurses, and support staff. Failures at any point in the continuum can lead to surgical delays, cancellations, or adverse patient outcomes.',
          visual: {
            type: 'list',
            items: [
              'Pre-operative: patient assessment, optimization, and preparation',
              'Intra-operative: surgical procedure and anesthesia management',
              'Post-operative: PACU recovery, pain management, and disposition',
              'Each phase has distinct quality and safety metrics',
              'Coordination across phases is key to preventing delays',
            ],
            ordered: true,
          },
          keyTakeaway:
            'The perioperative continuum requires seamless coordination across pre-op, intra-op, and post-op phases to optimize outcomes.',
        },
        {
          kind: 'slide',
          id: 'd1-po-s2',
          title: 'Pre-Operative Assessment and Optimization',
          content:
            'Pre-operative assessment clinics evaluate patients days to weeks before surgery to identify and manage risk factors. Effective pre-op assessment reduces day-of-surgery cancellations by 40-60%. Key elements include medical history review, medication management, laboratory screening, and anesthesia evaluation.',
          visual: {
            type: 'table',
            headers: ['Assessment Element', 'Purpose', 'Timing'],
            rows: [
              ['H&P / Medical History', 'Identify comorbidities and surgical risk', '7-30 days before surgery'],
              ['Medication Review', 'Manage anticoagulants, diabetic meds, supplements', '7-14 days before surgery'],
              ['Lab Work & Imaging', 'Baseline values and pre-surgical screening', '7-14 days before surgery'],
              ['Anesthesia Evaluation', 'Airway assessment, anesthesia plan, consent', '1-14 days before surgery'],
              ['Patient Education', 'NPO instructions, arrival time, expectations', '1-7 days before surgery'],
            ],
          },
          keyTakeaway:
            'Pre-operative assessment clinics reduce day-of-surgery cancellations by 40-60% through early identification of risk factors.',
        },
        {
          kind: 'slide',
          id: 'd1-po-s3',
          title: 'Day-of-Surgery Workflow',
          content:
            'The day-of-surgery workflow begins with patient arrival in the pre-op holding area and ends when the patient enters the operating room. Standardized checklists, such as the WHO Surgical Safety Checklist, ensure critical safety steps are not missed. Time-outs performed immediately before incision verify patient identity, procedure, and site.',
          visual: {
            type: 'list',
            items: [
              'Patient arrives at pre-op holding area',
              'Nursing assessment: vitals, allergies, consent verification',
              'Surgical site marking confirmed by surgeon',
              'IV access and pre-operative medications administered',
              'WHO Surgical Safety Checklist: Sign-In phase',
              'Time-Out: verify patient, procedure, site, implants',
              'Patient transported to OR suite',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Standardized checklists and time-outs are essential safety practices that prevent wrong-site surgery and other errors.',
        },
        {
          kind: 'slide',
          id: 'd1-po-s4',
          title: 'Intra-Operative Workflow Management',
          content:
            'Intra-operative management focuses on maintaining surgical team efficiency, managing supplies and equipment, and ensuring patient safety during the procedure. Circulating nurses coordinate supply needs, specimen handling, and documentation. Scrub technicians manage the sterile field and instrument counts.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Circulating Nurse Role',
              items: [
                'Patient positioning and safety',
                'Supply and equipment coordination',
                'Specimen labeling and handling',
                'Documentation and charting',
                'Communication with external teams',
              ],
            },
            right: {
              label: 'Scrub Technician Role',
              items: [
                'Sterile field management',
                'Instrument passing and anticipation',
                'Sponge and instrument counts',
                'Sharps management and safety',
                'Surgical assist as directed',
              ],
            },
          },
          keyTakeaway:
            'Clear role delineation between circulating nurses and scrub technicians is essential for OR safety and efficiency.',
        },
        {
          kind: 'slide',
          id: 'd1-po-s5',
          title: 'PACU Management',
          content:
            'The Post-Anesthesia Care Unit (PACU) monitors patients recovering from anesthesia until they meet discharge criteria. PACU throughput is critical because PACU holds delay subsequent OR cases. The Aldrete scoring system is the standard tool for assessing PACU discharge readiness based on activity, respiration, circulation, consciousness, and oxygen saturation.',
          visual: {
            type: 'table',
            headers: ['Aldrete Criterion', 'Score 2', 'Score 1', 'Score 0'],
            rows: [
              ['Activity', 'Moves all extremities', 'Moves 2 extremities', 'Unable to move'],
              ['Respiration', 'Deep breath and cough', 'Dyspnea or limited', 'Apneic'],
              ['Circulation', 'BP ± 20% of pre-op', 'BP ± 20-50% of pre-op', 'BP ± 50%+ of pre-op'],
              ['Consciousness', 'Fully awake', 'Arousable on calling', 'Not responding'],
              ['SpO2', '> 92% on room air', 'Needs O2 to maintain > 90%', 'SpO2 < 90% with O2'],
            ],
          },
          keyTakeaway:
            'The Aldrete scoring system provides objective criteria for PACU discharge readiness, with a score of 9-10 indicating safe discharge.',
        },
        {
          kind: 'slide',
          id: 'd1-po-s6',
          title: 'Sterile Processing Department (SPD)',
          content:
            'The Sterile Processing Department is responsible for cleaning, sterilizing, and assembling surgical instrument trays. SPD turnaround time directly impacts OR scheduling and case start times. A single missing instrument can delay a case by 30-60 minutes. Modern SPDs use instrument tracking systems to ensure complete tray assembly.',
          visual: {
            type: 'list',
            items: [
              'Decontamination: manual and automated cleaning of instruments',
              'Inspection: verification of instrument integrity and cleanliness',
              'Assembly: building trays per surgeon preference cards',
              'Sterilization: steam autoclave or low-temperature sterilization',
              'Storage: organized storage with lot tracking and expiration dates',
              'Distribution: delivery to OR suites timed to case schedule',
            ],
            ordered: true,
          },
          keyTakeaway:
            'SPD efficiency directly impacts OR throughput; a single missing instrument can delay surgery by 30-60 minutes.',
        },
        {
          kind: 'slide',
          id: 'd1-po-s7',
          title: 'Anesthesia Coordination and Resources',
          content:
            'Anesthesia services are a critical dependency for OR operations. The care team model may include anesthesiologists, CRNAs, and anesthesia assistants. Effective scheduling requires matching anesthesia resources to the surgical schedule and ensuring adequate coverage for emergencies, obstetrics, and off-site locations.',
          visual: {
            type: 'formula',
            expression: 'Anesthesia FTEs Needed = (OR Rooms × Hours/Day) / Provider Productivity Hours + Coverage Factor',
            variables: {
              'OR Rooms': 'Number of simultaneously running operating rooms',
              'Hours/Day': 'Daily OR operating hours per room',
              'Provider Productivity Hours': 'Billable hours per anesthesia provider per day',
              'Coverage Factor': 'Additional FTEs for breaks, call, non-OR coverage',
            },
          },
          keyTakeaway:
            'Anesthesia staffing must account for OR room count, daily hours, productivity standards, and non-OR coverage needs.',
        },
        {
          kind: 'slide',
          id: 'd1-po-s8',
          title: 'Perioperative Quality and Safety Metrics',
          content:
            'Perioperative quality is measured through a comprehensive set of clinical and operational metrics. The Surgical Care Improvement Project (SCIP) established core measures for infection prevention, VTE prophylaxis, and appropriate antibiotic timing. These metrics are publicly reported and affect hospital reimbursement.',
          visual: {
            type: 'table',
            headers: ['Metric Category', 'Key Measures', 'Target'],
            rows: [
              ['Infection Prevention', 'Antibiotic within 60 min of incision, normothermia', '> 95% compliance'],
              ['Safety', 'Wrong-site surgery rate, retained foreign body rate', 'Zero events (never events)'],
              ['Efficiency', 'First-case on-time starts, turnover time', '> 85% on time, < 35 min turnover'],
              ['Patient Experience', 'Pain management, communication, discharge readiness', 'Top quartile HCAHPS'],
            ],
          },
          keyTakeaway:
            'Perioperative quality metrics spanning infection prevention, safety, efficiency, and experience drive continuous improvement.',
        },
      ],
    },
    {
      id: 'd1-po-practice',
      topicId: 'd1-perioperative',
      title: 'Perioperative Services Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd1-po-q1',
          type: 'multiple-choice',
          prompt: 'By what percentage can effective pre-operative assessment clinics reduce day-of-surgery cancellations?',
          options: ['40-60%', '10-20%', '70-80%', '5-10%'],
          correctAnswer: '40-60%',
          explanation:
            'Studies consistently show that well-run pre-operative assessment clinics reduce day-of-surgery cancellations by 40-60% by identifying and addressing risk factors before the day of surgery.',
          difficulty: 1,
          tags: ['pre-op', 'cancellations', 'assessment'],
        },
        {
          kind: 'question',
          id: 'd1-po-q2',
          type: 'multiple-choice',
          prompt: 'What scoring system is the standard for assessing PACU discharge readiness?',
          options: ['Aldrete Score', 'Glasgow Coma Scale', 'APACHE Score', 'Braden Scale'],
          correctAnswer: 'Aldrete Score',
          explanation:
            'The Aldrete scoring system assesses five criteria (activity, respiration, circulation, consciousness, and SpO2) to determine when a patient is ready for PACU discharge.',
          difficulty: 1,
          tags: ['pacu', 'aldrete', 'assessment'],
        },
        {
          kind: 'question',
          id: 'd1-po-q3',
          type: 'multiple-choice',
          prompt: 'Which phase of the WHO Surgical Safety Checklist includes the pre-incision "Time-Out"?',
          options: [
            'The Time-Out phase (before skin incision)',
            'The Sign-In phase (before anesthesia)',
            'The Sign-Out phase (before patient leaves OR)',
            'The Pre-Op phase (in holding area)',
          ],
          correctAnswer: 'The Time-Out phase (before skin incision)',
          explanation:
            'The WHO checklist has three phases: Sign-In (before anesthesia induction), Time-Out (before skin incision), and Sign-Out (before the patient leaves the OR). The Time-Out verifies patient, procedure, and site.',
          difficulty: 2,
          tags: ['who-checklist', 'safety', 'time-out'],
        },
        {
          kind: 'question',
          id: 'd1-po-q4',
          type: 'multiple-choice',
          prompt: 'What is the recommended timing for prophylactic antibiotic administration before surgical incision?',
          options: [
            'Within 60 minutes before incision',
            'Within 120 minutes before incision',
            'Immediately after incision',
            'Within 30 minutes after incision',
          ],
          correctAnswer: 'Within 60 minutes before incision',
          explanation:
            'SCIP guidelines recommend prophylactic antibiotics within 60 minutes of incision (120 minutes for vancomycin and fluoroquinolones) to achieve therapeutic tissue levels at the time of surgery.',
          difficulty: 2,
          tags: ['scip', 'antibiotics', 'infection-prevention'],
        },
        {
          kind: 'question',
          id: 'd1-po-q5',
          type: 'multiple-choice',
          prompt: 'A patient in PACU has an Aldrete score of 7 out of 10. What is the appropriate action?',
          options: [
            'Continue monitoring in PACU until score reaches 9 or 10',
            'Discharge the patient to the floor immediately',
            'Transfer the patient back to the OR',
            'Discharge the patient home',
          ],
          correctAnswer: 'Continue monitoring in PACU until score reaches 9 or 10',
          explanation:
            'An Aldrete score of 9-10 is generally required for PACU discharge. A score of 7 indicates the patient has not yet met discharge criteria and needs continued monitoring.',
          difficulty: 2,
          tags: ['pacu', 'aldrete', 'discharge-criteria'],
        },
        {
          kind: 'question',
          id: 'd1-po-q6',
          type: 'true-false',
          prompt: 'The Sterile Processing Department (SPD) is responsible only for sterilization, not for instrument assembly.',
          correctAnswer: 'false',
          explanation:
            'SPD is responsible for the full cycle: decontamination, inspection, assembly (building trays per surgeon preference cards), sterilization, storage, and distribution.',
          difficulty: 1,
          tags: ['spd', 'sterile-processing', 'responsibilities'],
        },
        {
          kind: 'question',
          id: 'd1-po-q7',
          type: 'true-false',
          prompt: 'Wrong-site surgery is classified as a "never event" with a target rate of zero.',
          correctAnswer: 'true',
          explanation:
            'Wrong-site, wrong-patient, and wrong-procedure surgeries are classified as "never events" by CMS and The Joint Commission. The target is zero occurrences.',
          difficulty: 1,
          tags: ['safety', 'never-events', 'wrong-site'],
        },
        {
          kind: 'question',
          id: 'd1-po-q8',
          type: 'fill-blank',
          prompt: 'A single missing surgical instrument can delay an OR case by ____-____ minutes.',
          correctAnswer: '30-60',
          explanation:
            'A missing instrument can delay a case by 30-60 minutes while staff locate the item, retrieve a replacement, or re-sterilize instruments. This underscores the importance of SPD accuracy.',
          difficulty: 1,
          tags: ['spd', 'delays', 'instruments'],
        },
        {
          kind: 'question',
          id: 'd1-po-q9',
          type: 'matching',
          prompt: 'Match each perioperative phase with its primary activities.',
          matchPairs: [
            { term: 'Pre-operative', definition: 'Patient assessment, medical optimization, and surgical planning' },
            { term: 'Intra-operative', definition: 'Surgical procedure, anesthesia management, and sterile field maintenance' },
            { term: 'Post-operative (PACU)', definition: 'Anesthesia recovery, pain management, and Aldrete scoring' },
            { term: 'Sterile Processing', definition: 'Decontamination, assembly, and sterilization of instruments' },
          ],
          correctAnswer: ['Pre-operative', 'Intra-operative', 'Post-operative (PACU)', 'Sterile Processing'],
          explanation:
            'Each phase of the perioperative continuum has distinct activities and responsibilities that must be coordinated for optimal outcomes.',
          difficulty: 1,
          tags: ['perioperative-phases', 'matching', 'definitions'],
        },
        {
          kind: 'question',
          id: 'd1-po-q10',
          type: 'drag-drop',
          prompt: 'Categorize each role as belonging to either the circulating nurse or scrub technician.',
          categories: [
            {
              name: 'Circulating Nurse',
              items: ['Patient positioning and safety', 'Supply coordination with central supply', 'Surgical documentation and charting'],
            },
            {
              name: 'Scrub Technician',
              items: ['Sterile field management', 'Instrument passing to the surgeon', 'Sponge and instrument counts'],
            },
          ],
          correctAnswer: ['Circulating Nurse', 'Scrub Technician'],
          explanation:
            'Clear role delineation ensures patient safety and OR efficiency. The circulating nurse manages the non-sterile environment while the scrub tech manages the sterile field.',
          difficulty: 2,
          tags: ['or-roles', 'circulating', 'scrub-tech'],
        },
        {
          kind: 'question',
          id: 'd1-po-q11',
          type: 'scenario',
          prompt: 'What is the most likely root cause and the best corrective action?',
          scenarioContext:
            'Your hospital has experienced 3 surgical site infections (SSIs) in the past month on orthopedic total joint replacement cases. Investigation reveals that antibiotic administration timing data shows 68% compliance with the 60-minute pre-incision window. The national benchmark is > 95% compliance. Pre-op nurses report confusion about which antibiotic to give and when.',
          options: [
            'Implement a standardized antibiotic protocol with automated EHR reminders triggered 60 minutes before scheduled incision time',
            'Increase the dose of prophylactic antibiotics for all surgical patients',
            'Switch to a different antibiotic for all orthopedic cases',
            'Add an additional round of post-operative antibiotics for 48 hours',
          ],
          correctAnswer: 'Implement a standardized antibiotic protocol with automated EHR reminders triggered 60 minutes before scheduled incision time',
          explanation:
            'The root cause is poor compliance with antibiotic timing (68% vs. 95% target), driven by nursing confusion. A standardized protocol with automated EHR reminders addresses both the knowledge gap and the timing compliance issue.',
          difficulty: 3,
          tags: ['scenario', 'ssi', 'antibiotics', 'quality-improvement'],
        },
        {
          kind: 'question',
          id: 'd1-po-q12',
          type: 'multiple-choice',
          prompt: 'Which of the five Aldrete criteria assesses a patient\'s blood pressure relative to their pre-operative baseline?',
          options: ['Circulation', 'Activity', 'Respiration', 'Consciousness'],
          correctAnswer: 'Circulation',
          explanation:
            'The circulation criterion in the Aldrete score compares the patient\'s blood pressure to their pre-operative baseline: score 2 for BP within 20%, score 1 for 20-50% deviation, and score 0 for > 50% deviation.',
          difficulty: 2,
          tags: ['aldrete', 'pacu', 'assessment'],
        },
      ],
    },
  ],
};
