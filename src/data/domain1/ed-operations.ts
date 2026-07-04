import type { Topic } from '../../types';

export const edOperations: Topic = {
  id: 'd1-ed-operations',
  domainId: 'clinical-operations',
  title: 'Emergency Department Operations',
  description:
    'ED throughput, ESI triage, boarding management, LWBS reduction, and door-to-provider time optimization.',
  lessons: [
    {
      id: 'd1-ed-learn',
      topicId: 'd1-ed-operations',
      title: 'Emergency Department Operations',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd1-ed-s1',
          title: 'The ED as the Hospital Front Door',
          content:
            'The Emergency Department serves as the primary entry point for unscheduled patients and accounts for over 50% of hospital admissions in most facilities. ED performance directly impacts patient satisfaction, hospital revenue, and downstream operations. Effective ED operations require coordinating triage, treatment, and disposition efficiently.',
          visual: {
            type: 'list',
            items: [
              'Over 150 million ED visits annually in the United States',
              'ED admissions typically account for 50-70% of inpatient volume',
              'ED operations affect hospital-wide flow and capacity',
              'CMS tracks ED metrics for value-based reimbursement',
            ],
          },
          keyTakeaway:
            'The ED is the largest source of hospital admissions and a critical driver of overall hospital performance.',
        },
        {
          kind: 'slide',
          id: 'd1-ed-s2',
          title: 'Emergency Severity Index (ESI) Triage',
          content:
            'The Emergency Severity Index (ESI) is a five-level triage system that categorizes patients by both acuity and expected resource needs. ESI helps prioritize care and predict resource consumption. Consistent application requires trained triage nurses and regular inter-rater reliability testing.',
          visual: {
            type: 'table',
            headers: ['ESI Level', 'Acuity', 'Expected Resources', 'Examples'],
            rows: [
              ['ESI 1', 'Resuscitation', 'Immediate', 'Cardiac arrest, active seizure'],
              ['ESI 2', 'Emergent', 'High risk, confused, severe pain', 'Chest pain, stroke symptoms'],
              ['ESI 3', 'Urgent', '2+ resources expected', 'Abdominal pain with labs and imaging'],
              ['ESI 4', 'Less Urgent', '1 resource expected', 'Simple laceration, UTI symptoms'],
              ['ESI 5', 'Non-Urgent', '0 resources expected', 'Prescription refill, minor complaint'],
            ],
          },
          keyTakeaway:
            'ESI is a validated five-level triage system that categorizes patients by acuity and anticipated resource needs.',
        },
        {
          kind: 'slide',
          id: 'd1-ed-s3',
          title: 'Door-to-Provider Time',
          content:
            'Door-to-provider time measures the interval from patient arrival to first contact with a qualified medical provider. CMS and most accreditation bodies target this metric. Reducing door-to-provider time improves clinical outcomes, patient satisfaction, and LWBS rates.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Traditional Model',
              items: [
                'Arrive → register → triage → wait → room → provider',
                'Average 60-90 minute door-to-provider',
                'Sequential processing creates delays',
                'Waiting room congestion',
              ],
            },
            right: {
              label: 'Split-Flow / Rapid Triage',
              items: [
                'Arrive → quick registration → immediate provider contact',
                'Target < 30 minute door-to-provider',
                'Parallel processing of triage and treatment',
                'Reduced waiting room volume',
              ],
            },
          },
          keyTakeaway:
            'Split-flow and rapid triage models can reduce door-to-provider times from 60-90 minutes to under 30 minutes.',
        },
        {
          kind: 'slide',
          id: 'd1-ed-s4',
          title: 'ED Boarding and Its Impact',
          content:
            'ED boarding occurs when admitted patients remain in the ED waiting for inpatient beds. Boarding is the single largest cause of ED crowding and is associated with increased mortality, longer treatment times, and higher LWBS rates. Reducing boarding requires hospital-wide solutions, not just ED interventions.',
          visual: {
            type: 'list',
            items: [
              'Boarding patients consume ED beds needed for new arrivals',
              'Studies show increased mortality with ED boarding > 6 hours',
              'Boarding increases nursing workload and reduces ED throughput',
              'CMS tracks ED boarding as a quality measure',
              'Solutions require upstream discharge improvement, not just ED changes',
            ],
          },
          keyTakeaway:
            'ED boarding is a hospital-wide problem requiring system-level solutions; it cannot be solved by the ED alone.',
        },
        {
          kind: 'slide',
          id: 'd1-ed-s5',
          title: 'Left Without Being Seen (LWBS)',
          content:
            'LWBS measures the percentage of patients who leave the ED before receiving medical evaluation. A high LWBS rate indicates excessive wait times and represents both a patient safety risk and lost revenue. Each LWBS patient represents approximately $1,000-$3,000 in lost revenue.',
          visual: {
            type: 'formula',
            expression: 'LWBS Rate = (Patients Who Left / Total ED Arrivals) × 100',
            variables: {
              'Patients Who Left': 'Number of patients who left before being evaluated by a provider',
              'Total ED Arrivals': 'Total number of patients who presented to the ED',
              'LWBS Rate': 'Target is less than 2%',
            },
          },
          keyTakeaway:
            'LWBS rates above 2% signal excessive wait times and represent significant safety risks and lost revenue.',
        },
        {
          kind: 'slide',
          id: 'd1-ed-s6',
          title: 'ED Throughput Metrics',
          content:
            'ED operations are measured through a comprehensive set of time-based metrics that track each phase of the patient visit. These metrics are reported to CMS, accreditation bodies, and hospital boards. Benchmarking against national data helps identify improvement opportunities.',
          visual: {
            type: 'table',
            headers: ['Metric', 'Definition', 'CMS Target'],
            rows: [
              ['ED-1', 'Median time from arrival to departure for admitted patients', '< 282 minutes'],
              ['ED-2', 'Admit decision to ED departure', '< 109 minutes'],
              ['OP-18', 'Median time from arrival to departure for discharged patients', '< 170 minutes'],
              ['OP-20', 'Door-to-diagnostic evaluation', '< 28 minutes'],
              ['OP-22', 'Patient left without being seen', '< 2%'],
            ],
          },
          keyTakeaway:
            'CMS-mandated ED metrics provide standardized benchmarks that drive quality improvement and affect reimbursement.',
        },
        {
          kind: 'slide',
          id: 'd1-ed-s7',
          title: 'Vertical Patient Flow and Fast Track',
          content:
            'Vertical patient flow keeps lower-acuity patients upright in chairs rather than placing them in beds, preserving bed capacity for higher-acuity patients. Fast-track areas dedicated to ESI 4-5 patients with advanced practice providers can process 3-4 patients per hour. These models reduce overall ED length of stay by 20-30%.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Standard ED Flow',
              items: [
                'All patients placed in beds',
                'One patient per room',
                'Provider sees patients sequentially',
                'Long waits for low-acuity patients',
              ],
            },
            right: {
              label: 'Vertical / Fast-Track Flow',
              items: [
                'Low-acuity patients remain in chairs',
                'Dedicated fast-track area for ESI 4-5',
                'APPs handle fast-track volume',
                'Beds reserved for ESI 1-3 patients',
              ],
            },
          },
          keyTakeaway:
            'Vertical patient flow and fast-track models significantly reduce ED length of stay by matching resources to acuity.',
        },
        {
          kind: 'slide',
          id: 'd1-ed-s8',
          title: 'ED Staffing Models',
          content:
            'ED staffing must align with patient arrival patterns, which typically peak between 10 AM and 10 PM. Flexible staffing models use overlapping shifts, on-call providers, and variable nurse staffing to match demand curves. Understaffing during peak hours is the most common cause of prolonged wait times.',
          visual: {
            type: 'table',
            headers: ['Staffing Strategy', 'Description', 'Best For'],
            rows: [
              ['Overlapping Shifts', 'Stagger start times to increase coverage during peaks', 'High-volume EDs'],
              ['Flex Staffing', 'Call in additional staff when volume exceeds thresholds', 'Variable-volume EDs'],
              ['Provider-in-Triage', 'Place physician/APP at triage for immediate evaluation', 'High LWBS rates'],
              ['Fast-Track Staffing', 'Dedicated APP for ESI 4-5 patients', 'EDs with high low-acuity volume'],
            ],
          },
          keyTakeaway:
            'ED staffing must be aligned with patient arrival patterns, using flexible models to match supply with demand.',
        },
      ],
    },
    {
      id: 'd1-ed-practice',
      topicId: 'd1-ed-operations',
      title: 'Emergency Department Operations Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd1-ed-q1',
          type: 'multiple-choice',
          prompt: 'A patient presents to the ED with chest pain, diaphoresis, and shortness of breath. Which ESI level should the triage nurse assign?',
          options: ['ESI 2', 'ESI 1', 'ESI 3', 'ESI 4'],
          correctAnswer: 'ESI 2',
          explanation:
            'Chest pain with diaphoresis and shortness of breath is a high-risk presentation suggesting possible acute coronary syndrome. This is ESI 2 (Emergent) unless the patient is in cardiac arrest (ESI 1).',
          difficulty: 2,
          tags: ['esi', 'triage', 'clinical'],
        },
        {
          kind: 'question',
          id: 'd1-ed-q2',
          type: 'multiple-choice',
          prompt: 'What is the CMS target for ED-2 (time from admission decision to ED departure)?',
          options: [
            'Less than 109 minutes',
            'Less than 60 minutes',
            'Less than 282 minutes',
            'Less than 180 minutes',
          ],
          correctAnswer: 'Less than 109 minutes',
          explanation:
            'CMS ED-2 targets the time from the decision to admit to ED departure at less than 109 minutes. This metric directly addresses ED boarding.',
          difficulty: 2,
          tags: ['cms', 'metrics', 'ed-2'],
        },
        {
          kind: 'question',
          id: 'd1-ed-q3',
          type: 'multiple-choice',
          prompt: 'Which model places a physician or APP at the triage area for immediate patient evaluation?',
          options: [
            'Provider-in-Triage',
            'Fast-Track',
            'Vertical Patient Flow',
            'Split-Flow',
          ],
          correctAnswer: 'Provider-in-Triage',
          explanation:
            'Provider-in-Triage (PIT) stations a physician or APP at triage to begin medical screening exams immediately, reducing door-to-provider time and LWBS rates.',
          difficulty: 1,
          tags: ['staffing', 'triage', 'models'],
        },
        {
          kind: 'question',
          id: 'd1-ed-q4',
          type: 'multiple-choice',
          prompt: 'Fast-track areas in the ED are designed for which ESI levels?',
          options: ['ESI 4 and 5', 'ESI 1 and 2', 'ESI 2 and 3', 'ESI 3 and 4'],
          correctAnswer: 'ESI 4 and 5',
          explanation:
            'Fast-track areas handle low-acuity patients (ESI 4-5) who require minimal resources, allowing main ED beds to be reserved for higher-acuity patients.',
          difficulty: 1,
          tags: ['fast-track', 'esi', 'ed-design'],
        },
        {
          kind: 'question',
          id: 'd1-ed-q5',
          type: 'multiple-choice',
          prompt: 'An ED had 4,200 patient arrivals last month. Of those, 126 left without being seen. What is the LWBS rate?',
          options: ['3.0%', '2.0%', '1.5%', '3.5%'],
          correctAnswer: '3.0%',
          explanation:
            'LWBS Rate = (126 / 4,200) × 100 = 3.0%. This exceeds the 2% benchmark and indicates a need for process improvement.',
          difficulty: 2,
          tags: ['lwbs', 'calculations', 'metrics'],
        },
        {
          kind: 'question',
          id: 'd1-ed-q6',
          type: 'true-false',
          prompt: 'ED boarding is primarily an ED problem and can be solved through ED-only interventions.',
          correctAnswer: 'false',
          explanation:
            'ED boarding is a hospital-wide problem caused by inpatient bed unavailability. It requires system-level solutions including improved discharge processes, better bed management, and hospital-wide flow initiatives.',
          difficulty: 1,
          tags: ['boarding', 'system-thinking'],
        },
        {
          kind: 'question',
          id: 'd1-ed-q7',
          type: 'true-false',
          prompt: 'ESI Level 3 patients are expected to require two or more resources during their ED visit.',
          correctAnswer: 'true',
          explanation:
            'ESI 3 patients are urgent and expected to need two or more resources (labs, imaging, IV medications, etc.). This distinguishes them from ESI 4 (one resource) and ESI 5 (zero resources).',
          difficulty: 2,
          tags: ['esi', 'triage', 'resources'],
        },
        {
          kind: 'question',
          id: 'd1-ed-q8',
          type: 'fill-blank',
          prompt: 'The CMS target for OP-20 (door-to-diagnostic evaluation) is less than ____ minutes.',
          correctAnswer: '28',
          explanation:
            'CMS OP-20 targets a door-to-diagnostic evaluation time of less than 28 minutes. This is a publicly reported measure that affects hospital quality scores.',
          difficulty: 2,
          tags: ['cms', 'op-20', 'metrics'],
        },
        {
          kind: 'question',
          id: 'd1-ed-q9',
          type: 'matching',
          prompt: 'Match each ESI level with the correct patient example.',
          matchPairs: [
            { term: 'ESI 1', definition: 'Patient in cardiac arrest requiring resuscitation' },
            { term: 'ESI 2', definition: 'Patient with acute stroke symptoms within 2 hours of onset' },
            { term: 'ESI 3', definition: 'Patient with abdominal pain requiring labs and CT scan' },
            { term: 'ESI 4', definition: 'Patient with a simple laceration requiring sutures' },
            { term: 'ESI 5', definition: 'Patient requesting a prescription refill' },
          ],
          correctAnswer: ['ESI 1', 'ESI 2', 'ESI 3', 'ESI 4', 'ESI 5'],
          explanation:
            'ESI levels progress from immediate life threats (1) to non-urgent complaints (5), guiding resource allocation and prioritization.',
          difficulty: 2,
          tags: ['esi', 'triage', 'matching'],
        },
        {
          kind: 'question',
          id: 'd1-ed-q10',
          type: 'drag-drop',
          prompt: 'Categorize each strategy by whether it primarily reduces door-to-provider time or reduces boarding.',
          categories: [
            {
              name: 'Reduces Door-to-Provider Time',
              items: ['Provider-in-Triage', 'Split-flow model', 'Immediate bedding'],
            },
            {
              name: 'Reduces ED Boarding',
              items: ['Discharge before noon initiatives', 'Real-time bed management', 'Full-capacity protocols'],
            },
          ],
          correctAnswer: ['Reduces Door-to-Provider Time', 'Reduces ED Boarding'],
          explanation:
            'Door-to-provider strategies focus on ED front-end processes, while boarding reduction requires hospital-wide interventions.',
          difficulty: 2,
          tags: ['strategies', 'throughput', 'categorization'],
        },
        {
          kind: 'question',
          id: 'd1-ed-q11',
          type: 'scenario',
          prompt: 'What is the most effective strategy to address this situation?',
          scenarioContext:
            'Your 45-bed ED has a LWBS rate of 5.2% (national benchmark < 2%). Analysis shows the average door-to-provider time is 78 minutes. Peak volume occurs between 11 AM and 9 PM. Current staffing uses fixed 12-hour shifts (7A-7P and 7P-7A) with no overlap. ESI 4-5 patients account for 42% of volume.',
          options: [
            'Implement overlapping shifts during peak hours and open a fast-track area for ESI 4-5 patients',
            'Add more beds to the waiting room',
            'Hire additional registration clerks to speed up check-in',
            'Reduce the number of ESI 4-5 patients by referring them to urgent care',
          ],
          correctAnswer: 'Implement overlapping shifts during peak hours and open a fast-track area for ESI 4-5 patients',
          explanation:
            'The root cause is a mismatch between staffing and demand. Overlapping shifts address the peak-hour gap, and a fast-track for the 42% low-acuity volume frees main ED beds for higher-acuity patients, reducing door-to-provider time and LWBS.',
          difficulty: 3,
          tags: ['scenario', 'lwbs', 'staffing', 'fast-track'],
        },
        {
          kind: 'question',
          id: 'd1-ed-q12',
          type: 'multiple-choice',
          prompt: 'Which of the following ED throughput improvements typically has the greatest impact on reducing overall ED length of stay?',
          options: [
            'Vertical patient flow for low-acuity patients',
            'Adding more chairs to the waiting room',
            'Increasing the number of triage categories',
            'Reducing visiting hours for ED patients',
          ],
          correctAnswer: 'Vertical patient flow for low-acuity patients',
          explanation:
            'Vertical patient flow keeps low-acuity patients in chairs rather than beds, preserving bed capacity for higher-acuity patients and reducing overall ED length of stay by 20-30%.',
          difficulty: 2,
          tags: ['vertical-flow', 'throughput', 'los'],
        },
      ],
    },
  ],
};
