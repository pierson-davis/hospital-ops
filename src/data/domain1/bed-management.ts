import type { Topic } from '../../types';

export const bedManagement: Topic = {
  id: 'd1-bed-management',
  domainId: 'clinical-operations',
  title: 'Bed Management & Capacity Planning',
  description:
    'Census management, bed assignment algorithms, capacity forecasting, and surge protocols for effective hospital bed utilization.',
  lessons: [
    {
      id: 'd1-bm-learn',
      topicId: 'd1-bed-management',
      title: 'Bed Management & Capacity Planning',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd1-bm-s1',
          title: 'Fundamentals of Bed Management',
          content:
            'Bed management is the process of matching patient demand with available beds to ensure timely access to care. Effective bed management balances occupancy targets with patient safety and staff workload. Centralized bed management through a command center or dedicated team is the modern best practice.',
          visual: {
            type: 'list',
            items: [
              'Match patient acuity with appropriate bed type',
              'Minimize time beds remain empty between patients',
              'Balance occupancy across units to prevent overload',
              'Coordinate with EVS for rapid bed turnaround',
              'Ensure isolation rooms are reserved for appropriate patients',
            ],
          },
          keyTakeaway:
            'Centralized bed management ensures optimal matching of patients to beds and minimizes wasted capacity.',
        },
        {
          kind: 'slide',
          id: 'd1-bm-s2',
          title: 'Census Management',
          content:
            'Census is the count of patients occupying hospital beds at a given time. Midnight census is the standard measurement point for reporting and benchmarking. Hospitals track census by unit, service line, and payer mix to inform staffing and financial decisions.',
          visual: {
            type: 'table',
            headers: ['Census Type', 'Description', 'Use'],
            rows: [
              ['Midnight Census', 'Patient count at 00:00', 'Official daily reporting and benchmarks'],
              ['Real-Time Census', 'Live count at any moment', 'Operational decision-making'],
              ['Average Daily Census', 'Mean patients per day over a period', 'Capacity planning and budgeting'],
              ['Unit Census', 'Count by nursing unit', 'Staffing assignments and workload balancing'],
            ],
          },
          keyTakeaway:
            'Tracking multiple census measures enables both strategic planning and real-time operational decisions.',
        },
        {
          kind: 'slide',
          id: 'd1-bm-s3',
          title: 'Bed Assignment Algorithms',
          content:
            'Modern hospitals use algorithmic or rule-based systems to assign beds. These systems consider clinical acuity, isolation needs, gender, anticipated length of stay, and proximity to required services. Automated bed assignment reduces manual coordination errors and speeds placement.',
          visual: {
            type: 'list',
            items: [
              'Clinical acuity level and required monitoring',
              'Isolation requirements (airborne, contact, droplet)',
              'Gender and age-appropriate placement',
              'Service line alignment (cardiology patients near cath lab)',
              'Anticipated length of stay for discharge planning',
              'Patient preference when clinically appropriate',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Bed assignment algorithms prioritize clinical appropriateness while optimizing unit workload and throughput.',
        },
        {
          kind: 'slide',
          id: 'd1-bm-s4',
          title: 'Capacity Forecasting',
          content:
            'Capacity forecasting uses historical data, seasonal trends, and predictive models to anticipate future bed demand. Accurate forecasting helps hospitals plan staffing, schedule elective procedures, and prepare for surges. Most models forecast 24 to 72 hours ahead with increasing uncertainty over longer horizons.',
          visual: {
            type: 'formula',
            expression: 'Projected Census = Current Census + Expected Admissions − Expected Discharges ± Transfers',
            variables: {
              'Current Census': 'Number of patients currently in beds',
              'Expected Admissions': 'Forecasted admissions from ED, OR, and direct admits',
              'Expected Discharges': 'Predicted discharges based on LOS models and physician input',
              Transfers: 'Net transfers in or out of the facility',
            },
          },
          keyTakeaway:
            'Capacity forecasting combines current census data with admission and discharge predictions to plan ahead.',
        },
        {
          kind: 'slide',
          id: 'd1-bm-s5',
          title: 'Bed Types and Classifications',
          content:
            'Hospitals maintain multiple bed types to serve different patient populations and acuity levels. Mismatches between bed type and patient need create inefficiency and safety risks. Understanding the hierarchy of bed types is essential for operations leaders.',
          visual: {
            type: 'table',
            headers: ['Bed Type', 'Acuity Level', 'Nurse Ratio', 'Examples'],
            rows: [
              ['ICU', 'Critical', '1:1 or 1:2', 'Ventilated patients, hemodynamic instability'],
              ['Step-Down/PCU', 'High', '1:3 or 1:4', 'Telemetry, post-ICU patients'],
              ['Med-Surg', 'Moderate', '1:4 to 1:6', 'General medical and surgical patients'],
              ['Observation', 'Low-Moderate', '1:4 to 1:6', 'Chest pain rule-outs, short-stay'],
              ['Rehab', 'Moderate', '1:5 to 1:8', 'Stroke recovery, joint replacement rehab'],
            ],
          },
          keyTakeaway:
            'Matching patient acuity to the correct bed type is fundamental to both patient safety and efficient capacity use.',
        },
        {
          kind: 'slide',
          id: 'd1-bm-s6',
          title: 'Environmental Services and Bed Turnaround',
          content:
            'The time between a patient discharge and the next admission is bed turnaround time, heavily dependent on Environmental Services (EVS). Best-practice hospitals achieve turnaround times under 60 minutes through automated notifications, dedicated EVS teams, and parallel processing of tasks.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Sequential Process (Slow)',
              items: [
                'Nurse notifies unit clerk',
                'Unit clerk calls EVS',
                'EVS adds to queue',
                'EVS cleans when available',
                'Nurse inspects room',
              ],
            },
            right: {
              label: 'Parallel Process (Fast)',
              items: [
                'Discharge triggers automatic EVS alert',
                'Dedicated zone-based EVS team responds',
                'Cleaning begins within 10 minutes',
                'Automated clean-complete notification',
                'Bed status updates in real time',
              ],
            },
          },
          keyTakeaway:
            'Automating EVS notifications and using zone-based teams can reduce bed turnaround time to under 60 minutes.',
        },
        {
          kind: 'slide',
          id: 'd1-bm-s7',
          title: 'Surge Capacity Protocols',
          content:
            'Surge protocols define escalating responses as hospital occupancy rises past defined thresholds. Each level activates specific actions such as accelerated discharges, opening overflow beds, canceling elective cases, or requesting mutual aid. Clearly defined triggers prevent decision paralysis during crises.',
          visual: {
            type: 'table',
            headers: ['Surge Level', 'Occupancy Trigger', 'Actions'],
            rows: [
              ['Green', '< 85%', 'Normal operations, standard processes'],
              ['Yellow', '85-90%', 'Expedite discharges, review elective schedule'],
              ['Orange', '90-95%', 'Open overflow beds, activate discharge teams'],
              ['Red', '> 95%', 'Cancel elective cases, request mutual aid, diversion'],
            ],
          },
          keyTakeaway:
            'Tiered surge protocols with clear occupancy triggers ensure a coordinated, scalable response to capacity crises.',
        },
      ],
    },
    {
      id: 'd1-bm-practice',
      topicId: 'd1-bed-management',
      title: 'Bed Management & Capacity Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd1-bm-q1',
          type: 'multiple-choice',
          prompt: 'What is the standard time point for measuring midnight census?',
          options: ['12:00 AM (00:00)', '6:00 AM', '11:59 PM', '7:00 AM shift change'],
          correctAnswer: '12:00 AM (00:00)',
          explanation:
            'Midnight census is the official patient count taken at 00:00 (12:00 AM) and is the standard measure used for daily reporting and benchmarking across hospitals.',
          difficulty: 1,
          tags: ['census', 'definitions', 'reporting'],
        },
        {
          kind: 'question',
          id: 'd1-bm-q2',
          type: 'multiple-choice',
          prompt: 'Which bed type is most appropriate for a patient requiring continuous telemetry monitoring after ICU step-down?',
          options: [
            'Progressive Care Unit (PCU)/Step-Down',
            'Med-Surg unit',
            'Observation unit',
            'Rehabilitation unit',
          ],
          correctAnswer: 'Progressive Care Unit (PCU)/Step-Down',
          explanation:
            'PCU/Step-Down units provide an intermediate level of monitoring between ICU and Med-Surg, making them ideal for patients stepping down from ICU who still require telemetry.',
          difficulty: 1,
          tags: ['bed-types', 'acuity', 'placement'],
        },
        {
          kind: 'question',
          id: 'd1-bm-q3',
          type: 'multiple-choice',
          prompt: 'A hospital has a current census of 280 patients, expects 45 admissions and 52 discharges today. What is the projected end-of-day census?',
          options: ['273', '280', '277', '325'],
          correctAnswer: '273',
          explanation:
            'Projected Census = 280 + 45 − 52 = 273. This basic capacity forecasting formula helps operations teams plan staffing and bed availability.',
          difficulty: 2,
          tags: ['forecasting', 'calculations', 'census'],
        },
        {
          kind: 'question',
          id: 'd1-bm-q4',
          type: 'multiple-choice',
          prompt: 'What is the best-practice target for bed turnaround time (discharge to next admission)?',
          options: [
            'Less than 60 minutes',
            'Less than 30 minutes',
            'Less than 120 minutes',
            'Less than 180 minutes',
          ],
          correctAnswer: 'Less than 60 minutes',
          explanation:
            'Best-practice hospitals target bed turnaround times under 60 minutes by automating EVS notifications and using zone-based cleaning teams.',
          difficulty: 1,
          tags: ['evs', 'turnaround', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd1-bm-q5',
          type: 'multiple-choice',
          prompt: 'At what surge level should a hospital consider canceling elective surgical cases?',
          options: ['Red (> 95% occupancy)', 'Yellow (85-90%)', 'Orange (90-95%)', 'Green (< 85%)'],
          correctAnswer: 'Red (> 95% occupancy)',
          explanation:
            'Canceling elective cases is a last-resort action reserved for the highest surge level (Red, > 95% occupancy). This frees OR recovery beds and staff for emergency patients.',
          difficulty: 2,
          tags: ['surge', 'protocols', 'elective-cases'],
        },
        {
          kind: 'question',
          id: 'd1-bm-q6',
          type: 'true-false',
          prompt: 'Average Daily Census (ADC) is calculated using the midnight census over a defined period.',
          correctAnswer: 'true',
          explanation:
            'ADC is the sum of midnight census counts over a period divided by the number of days. It is the standard metric for capacity planning and budgeting.',
          difficulty: 1,
          tags: ['census', 'adc', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd1-bm-q7',
          type: 'true-false',
          prompt: 'Decentralized bed management, where each unit manages its own bed assignments, is considered the modern best practice.',
          correctAnswer: 'false',
          explanation:
            'Centralized bed management through a command center or dedicated bed management team is the modern best practice, as it provides a system-wide view and prevents suboptimal placement.',
          difficulty: 1,
          tags: ['bed-management', 'centralized', 'best-practice'],
        },
        {
          kind: 'question',
          id: 'd1-bm-q8',
          type: 'fill-blank',
          prompt: 'The typical nurse-to-patient ratio in an ICU setting is 1:____ or 1:____.',
          correctAnswer: '1 or 1:2',
          explanation:
            'ICU patients require intensive monitoring, so the nurse-to-patient ratio is typically 1:1 for the most critical patients or 1:2 for stable ICU patients.',
          difficulty: 2,
          tags: ['staffing', 'icu', 'ratios'],
        },
        {
          kind: 'question',
          id: 'd1-bm-q9',
          type: 'matching',
          prompt: 'Match each surge level color with its corresponding occupancy threshold.',
          matchPairs: [
            { term: 'Green', definition: 'Less than 85% occupancy' },
            { term: 'Yellow', definition: '85-90% occupancy' },
            { term: 'Orange', definition: '90-95% occupancy' },
            { term: 'Red', definition: 'Greater than 95% occupancy' },
          ],
          correctAnswer: ['Green', 'Yellow', 'Orange', 'Red'],
          explanation:
            'Color-coded surge levels provide clear, universally understood triggers for escalating capacity responses.',
          difficulty: 2,
          tags: ['surge', 'protocols', 'thresholds'],
        },
        {
          kind: 'question',
          id: 'd1-bm-q10',
          type: 'drag-drop',
          prompt: 'Categorize each factor as either a bed assignment criterion or a capacity forecasting input.',
          categories: [
            {
              name: 'Bed Assignment Criteria',
              items: ['Patient acuity level', 'Isolation requirements', 'Gender-appropriate placement'],
            },
            {
              name: 'Capacity Forecasting Inputs',
              items: ['Historical admission trends', 'Scheduled surgical cases', 'Seasonal volume patterns'],
            },
          ],
          correctAnswer: ['Bed Assignment Criteria', 'Capacity Forecasting Inputs'],
          explanation:
            'Bed assignment focuses on individual patient needs, while capacity forecasting uses aggregate data to predict demand.',
          difficulty: 2,
          tags: ['bed-assignment', 'forecasting', 'categorization'],
        },
        {
          kind: 'question',
          id: 'd1-bm-q11',
          type: 'scenario',
          prompt: 'What is the best immediate action to address this capacity crisis?',
          scenarioContext:
            'A 300-bed hospital is at 94% occupancy (282 patients). It is Monday morning and the OR has 18 elective cases scheduled. The hospitalist team identifies 15 patients who are medically ready for discharge but awaiting social work evaluations. The ED has 8 patients boarding for inpatient beds.',
          options: [
            'Deploy additional social workers to expedite discharge evaluations for the 15 pending patients',
            'Cancel all 18 elective surgical cases immediately',
            'Transfer the 8 boarding ED patients to hallway beds',
            'Place all units on diversion and stop accepting new patients',
          ],
          correctAnswer: 'Deploy additional social workers to expedite discharge evaluations for the 15 pending patients',
          explanation:
            'At 94% occupancy (Orange level), the fastest path to creating capacity is resolving the discharge barriers for the 15 medically ready patients. This avoids the financial and clinical impact of canceling elective cases.',
          difficulty: 3,
          tags: ['scenario', 'surge', 'decision-making', 'discharge'],
        },
        {
          kind: 'question',
          id: 'd1-bm-q12',
          type: 'multiple-choice',
          prompt: 'Which of the following is the primary benefit of zone-based EVS staffing for bed management?',
          options: [
            'Faster response times because EVS staff are already near the discharged room',
            'Lower overall EVS staffing costs',
            'Elimination of the need for bed tracking technology',
            'Reduced need for infection control protocols',
          ],
          correctAnswer: 'Faster response times because EVS staff are already near the discharged room',
          explanation:
            'Zone-based EVS assigns cleaning staff to specific areas of the hospital, reducing travel time and enabling faster response to discharge notifications.',
          difficulty: 2,
          tags: ['evs', 'zone-based', 'turnaround'],
        },
      ],
    },
  ],
};
