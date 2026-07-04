import type { Topic } from '../../types';

export const orScheduling: Topic = {
  id: 'd1-or-scheduling',
  domainId: 'clinical-operations',
  title: 'Operating Room Scheduling & Utilization',
  description:
    'Block scheduling, turnover time optimization, first-case starts, OR utilization metrics, and case scheduling best practices.',
  lessons: [
    {
      id: 'd1-or-learn',
      topicId: 'd1-or-scheduling',
      title: 'Operating Room Scheduling & Utilization',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd1-or-s1',
          title: 'Why OR Efficiency Matters',
          content:
            'The operating room is the largest revenue generator in most hospitals, accounting for 40-60% of total hospital revenue. Each minute of OR time costs $20-$100 depending on the facility and case type. Optimizing OR operations directly impacts financial performance, surgeon satisfaction, and patient access to surgical care.',
          visual: {
            type: 'list',
            items: [
              'OR generates 40-60% of total hospital revenue',
              'OR costs $20-$100 per minute of operating time',
              'Inefficiency leads to surgeon dissatisfaction and attrition',
              'Delayed surgeries increase patient morbidity and mortality',
              'OR utilization is a key metric for hospital boards',
            ],
          },
          keyTakeaway:
            'The OR is the hospital\'s largest revenue center, making scheduling efficiency critical to financial and clinical success.',
        },
        {
          kind: 'slide',
          id: 'd1-or-s2',
          title: 'Block Scheduling Fundamentals',
          content:
            'Block scheduling allocates specific OR time to surgeons or service lines on a recurring basis. Surgeons "own" their blocks and are responsible for filling them. Blocks that are consistently underutilized may be reallocated through a governance process. This model provides predictability for surgeons while enabling the hospital to optimize room utilization.',
          visual: {
            type: 'table',
            headers: ['Block Attribute', 'Description', 'Example'],
            rows: [
              ['Block Owner', 'Surgeon or service line assigned the time', 'Dr. Smith - Orthopedics, Tuesdays 7:30-15:30'],
              ['Block Utilization', 'Percentage of allocated time actually used', 'Target: > 80%'],
              ['Release Window', 'Deadline to release unused block time', '72 hours before the scheduled date'],
              ['Open Time', 'Unblocked OR time available to any surgeon', 'Typically 10-20% of total OR capacity'],
            ],
          },
          keyTakeaway:
            'Block scheduling balances surgeon predictability with hospital utilization goals through structured allocation and release rules.',
        },
        {
          kind: 'slide',
          id: 'd1-or-s3',
          title: 'Turnover Time Optimization',
          content:
            'Turnover time is the interval between one patient leaving the OR and the next patient entering. It includes room cleaning, setup for the next case, and patient preparation. Best-practice turnover times are 25-35 minutes, though many hospitals average 40-60 minutes.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Sequential Turnover (Slow)',
              items: [
                'Patient exits → cleaning begins',
                'Cleaning complete → setup begins',
                'Setup complete → next patient called',
                'Patient arrives → anesthesia prep begins',
                'Average: 45-60 minutes',
              ],
            },
            right: {
              label: 'Parallel Turnover (Fast)',
              items: [
                'Patient exits → cleaning + next patient called simultaneously',
                'Pre-positioned supplies reduce setup time',
                'Next patient prepped in pre-op during turnover',
                'Anesthesia begins upon room entry',
                'Average: 25-35 minutes',
              ],
            },
          },
          keyTakeaway:
            'Parallel processing of turnover activities can reduce turnover time by 30-50%, enabling more cases per room per day.',
        },
        {
          kind: 'slide',
          id: 'd1-or-s4',
          title: 'First-Case On-Time Starts',
          content:
            'First-case on-time starts measure whether the first surgical case of the day begins at the scheduled time. Delays in the first case cascade throughout the day, affecting all subsequent cases. Industry best practice targets an on-time start rate of 85% or higher, with "on time" typically defined as within 5-10 minutes of the scheduled start.',
          visual: {
            type: 'list',
            items: [
              'Late surgeon arrival is the most common cause of first-case delays',
              'Incomplete patient preparation in pre-op creates downstream delays',
              'Missing equipment or instruments delay room readiness',
              'Anesthesia team delays from inadequate pre-assessment',
              'Best practice: wheels-in within 5 minutes of scheduled time',
            ],
            ordered: false,
          },
          keyTakeaway:
            'First-case delays cascade throughout the OR schedule; targeting 85%+ on-time starts is critical to daily efficiency.',
        },
        {
          kind: 'slide',
          id: 'd1-or-s5',
          title: 'OR Utilization Metrics',
          content:
            'OR utilization measures how effectively allocated surgical time is used. Raw utilization counts all time the room is in use, while adjusted utilization excludes turnover and setup. Prime-time utilization (typically 7:30 AM - 3:30 PM) is the most watched metric, with targets of 75-85%.',
          visual: {
            type: 'formula',
            expression: 'OR Utilization = (Total Case Time / Available Block Time) × 100',
            variables: {
              'Total Case Time': 'Sum of wheels-in to wheels-out for all cases',
              'Available Block Time': 'Total allocated prime-time hours for the OR suite',
              'OR Utilization': 'Target: 75-85% for prime-time hours',
            },
          },
          keyTakeaway:
            'Prime-time OR utilization of 75-85% balances efficiency with the flexibility needed for add-on cases and emergencies.',
        },
        {
          kind: 'slide',
          id: 'd1-or-s6',
          title: 'Case Scheduling and Sequencing',
          content:
            'Effective case scheduling considers surgeon preference, case complexity, equipment needs, and patient factors. Scheduling the longest case first can reduce the risk of day-end cancellations. Case sequencing also accounts for sterile processing turnover for specialty instrument trays.',
          visual: {
            type: 'table',
            headers: ['Scheduling Factor', 'Consideration', 'Impact'],
            rows: [
              ['Case Duration', 'Accurate time estimates based on surgeon history', 'Prevents overbooking and underutilization'],
              ['Equipment Needs', 'Specialty trays, robots, imaging equipment', 'Prevents delays from unavailable equipment'],
              ['Patient Factors', 'NPO status, pre-op clearance, anesthesia needs', 'Prevents day-of cancellations'],
              ['Sequence', 'Clean before dirty, longest case first', 'Optimizes room turnover and reduces risk'],
            ],
          },
          keyTakeaway:
            'Accurate case duration estimates and thoughtful sequencing prevent cancellations and maximize OR throughput.',
        },
        {
          kind: 'slide',
          id: 'd1-or-s7',
          title: 'OR Governance and Block Reallocation',
          content:
            'OR governance committees oversee block allocation, utilization standards, and conflict resolution. Effective governance uses data-driven policies to reallocate underutilized blocks, typically triggered when utilization falls below 70-75% for a sustained period. Transparency and fairness are essential to maintaining surgeon trust.',
          visual: {
            type: 'list',
            items: [
              'Monthly utilization scorecards for each block owner',
              'Reallocation triggered below 70-75% utilization over 3-6 months',
              'Open time pools for surgeons without blocks',
              'Governance committee includes surgical, anesthesia, and nursing leaders',
              'Appeal process for surgeons facing block reduction',
              'Annual block review with strategic service line alignment',
            ],
          },
          keyTakeaway:
            'Data-driven OR governance with transparent policies ensures equitable access while maintaining high utilization.',
        },
      ],
    },
    {
      id: 'd1-or-practice',
      topicId: 'd1-or-scheduling',
      title: 'Operating Room Scheduling Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd1-or-q1',
          type: 'multiple-choice',
          prompt: 'What percentage of total hospital revenue does the operating room typically generate?',
          options: ['40-60%', '10-20%', '20-30%', '70-80%'],
          correctAnswer: '40-60%',
          explanation:
            'The OR is the largest revenue generator in most hospitals, accounting for 40-60% of total revenue through surgical procedures, implants, and related services.',
          difficulty: 1,
          tags: ['or-finance', 'revenue'],
        },
        {
          kind: 'question',
          id: 'd1-or-q2',
          type: 'multiple-choice',
          prompt: 'What is the typical release window for unused block time?',
          options: ['72 hours before the scheduled date', '24 hours', '1 week', 'Same day'],
          correctAnswer: '72 hours before the scheduled date',
          explanation:
            'Most hospitals require surgeons to release unused block time 72 hours before the scheduled date, giving the hospital time to fill the time with other cases.',
          difficulty: 2,
          tags: ['block-scheduling', 'release-window'],
        },
        {
          kind: 'question',
          id: 'd1-or-q3',
          type: 'multiple-choice',
          prompt: 'What is the best-practice target for OR turnover time?',
          options: ['25-35 minutes', '10-15 minutes', '45-60 minutes', '60-90 minutes'],
          correctAnswer: '25-35 minutes',
          explanation:
            'Best-practice hospitals achieve turnover times of 25-35 minutes through parallel processing, pre-positioned supplies, and efficient team coordination.',
          difficulty: 1,
          tags: ['turnover', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd1-or-q4',
          type: 'multiple-choice',
          prompt: 'An OR suite has 8 rooms running from 7:30 AM to 3:30 PM (8 hours each). Total case time for the day was 48 hours. What is the prime-time utilization?',
          options: ['75%', '80%', '60%', '85%'],
          correctAnswer: '75%',
          explanation:
            'Utilization = Total Case Time / Available Block Time × 100 = 48 / (8 × 8) × 100 = 48/64 × 100 = 75%. This is at the lower end of the target range.',
          difficulty: 2,
          tags: ['utilization', 'calculations', 'metrics'],
        },
        {
          kind: 'question',
          id: 'd1-or-q5',
          type: 'multiple-choice',
          prompt: 'What is the most common cause of first-case delays in the OR?',
          options: [
            'Late surgeon arrival',
            'Equipment malfunction',
            'Nursing shortage',
            'Patient cancellation',
          ],
          correctAnswer: 'Late surgeon arrival',
          explanation:
            'Studies consistently show that late surgeon arrival is the most frequent cause of first-case delays, followed by patient preparation issues and missing equipment.',
          difficulty: 1,
          tags: ['first-case', 'delays', 'causes'],
        },
        {
          kind: 'question',
          id: 'd1-or-q6',
          type: 'multiple-choice',
          prompt: 'Below what utilization threshold is block reallocation typically triggered?',
          options: ['70-75%', '50-55%', '85-90%', '60-65%'],
          correctAnswer: '70-75%',
          explanation:
            'Most OR governance policies trigger block reallocation review when a surgeon consistently utilizes less than 70-75% of their allocated block time over a 3-6 month period.',
          difficulty: 2,
          tags: ['governance', 'reallocation', 'utilization'],
        },
        {
          kind: 'question',
          id: 'd1-or-q7',
          type: 'true-false',
          prompt: 'Scheduling the longest surgical case first in the day can reduce the risk of end-of-day cancellations.',
          correctAnswer: 'true',
          explanation:
            'Placing the longest case first ensures it is completed even if subsequent delays occur, reducing the likelihood that a complex case must be canceled at the end of the day.',
          difficulty: 1,
          tags: ['scheduling', 'sequencing', 'best-practice'],
        },
        {
          kind: 'question',
          id: 'd1-or-q8',
          type: 'true-false',
          prompt: 'OR utilization of 95% or higher is considered optimal because it maximizes revenue.',
          correctAnswer: 'false',
          explanation:
            'Utilization above 85% leaves insufficient buffer for add-on cases, emergencies, and normal variability. The optimal range is 75-85% to balance efficiency with flexibility.',
          difficulty: 2,
          tags: ['utilization', 'targets', 'best-practice'],
        },
        {
          kind: 'question',
          id: 'd1-or-q9',
          type: 'fill-blank',
          prompt: 'The target first-case on-time start rate for operating rooms is ____% or higher.',
          correctAnswer: '85',
          explanation:
            'Industry best practice targets an 85% or higher first-case on-time start rate. On-time is typically defined as wheels-in within 5-10 minutes of the scheduled time.',
          difficulty: 1,
          tags: ['first-case', 'benchmarks', 'metrics'],
        },
        {
          kind: 'question',
          id: 'd1-or-q10',
          type: 'matching',
          prompt: 'Match each OR metric with its definition.',
          matchPairs: [
            { term: 'Turnover Time', definition: 'Time between one patient leaving and the next entering the OR' },
            { term: 'Block Utilization', definition: 'Percentage of allocated surgical time actually used for cases' },
            { term: 'First-Case On-Time Start', definition: 'Whether the first case begins within 5-10 minutes of schedule' },
            { term: 'Case Duration Accuracy', definition: 'How closely actual case time matches the scheduled estimate' },
          ],
          correctAnswer: ['Turnover Time', 'Block Utilization', 'First-Case On-Time Start', 'Case Duration Accuracy'],
          explanation:
            'These four metrics are the foundation of OR performance measurement and are tracked by perioperative leadership.',
          difficulty: 2,
          tags: ['metrics', 'definitions', 'matching'],
        },
        {
          kind: 'question',
          id: 'd1-or-q11',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a cause of OR inefficiency or a solution to improve OR throughput.',
          categories: [
            {
              name: 'Causes of OR Inefficiency',
              items: ['Inaccurate case duration estimates', 'Sequential turnover processes', 'Missing specialty instrument trays'],
            },
            {
              name: 'Solutions for OR Throughput',
              items: ['Parallel turnover activities', 'Surgeon-specific historical scheduling data', 'Pre-positioned supply carts'],
            },
          ],
          correctAnswer: ['Causes of OR Inefficiency', 'Solutions for OR Throughput'],
          explanation:
            'Identifying root causes of OR inefficiency and matching them with targeted solutions drives measurable improvement.',
          difficulty: 2,
          tags: ['efficiency', 'solutions', 'categorization'],
        },
        {
          kind: 'question',
          id: 'd1-or-q12',
          type: 'scenario',
          prompt: 'What is the most appropriate recommendation for the OR governance committee?',
          scenarioContext:
            'Dr. Johnson has a standing Tuesday block from 7:30 AM to 3:30 PM (8 hours). Over the past 6 months, her average block utilization has been 55%. She performs an average of 2 short cases (1.5 hours total) per block day. The orthopedic service line has a 3-week wait for surgical appointments and no available block time.',
          options: [
            'Reduce Dr. Johnson\'s block to 4 hours and reallocate 4 hours to the orthopedic service line',
            'Remove Dr. Johnson\'s block entirely and give it to orthopedics',
            'Maintain the current allocation and ask Dr. Johnson to try harder',
            'Add a new OR room for orthopedics without changing Dr. Johnson\'s block',
          ],
          correctAnswer: 'Reduce Dr. Johnson\'s block to 4 hours and reallocate 4 hours to the orthopedic service line',
          explanation:
            'With 55% utilization well below the 70-75% threshold, reallocation is warranted. Reducing to 4 hours still accommodates Dr. Johnson\'s case volume (1.5 hours average) while addressing orthopedic access needs.',
          difficulty: 3,
          tags: ['scenario', 'governance', 'reallocation', 'decision-making'],
        },
      ],
    },
  ],
};
