import type { Topic } from '../../types';

export const outpatientOperations: Topic = {
  id: 'd1-outpatient-operations',
  domainId: 'clinical-operations',
  title: 'Outpatient & Ambulatory Operations',
  description:
    'Clinic scheduling templates, access management, telehealth integration, cycle time optimization, and no-show rate reduction.',
  lessons: [
    {
      id: 'd1-oo-learn',
      topicId: 'd1-outpatient-operations',
      title: 'Outpatient & Ambulatory Operations',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd1-oo-s1',
          title: 'The Shift to Ambulatory Care',
          content:
            'Healthcare delivery is shifting from inpatient to outpatient settings, with ambulatory visits growing 3-5% annually. Over 70% of surgeries are now performed in outpatient settings. Hospitals must optimize ambulatory operations to capture market share, improve access, and manage costs.',
          visual: {
            type: 'list',
            items: [
              'Ambulatory visits growing 3-5% annually nationwide',
              'Over 70% of surgeries performed in outpatient settings',
              'Outpatient revenue now exceeds inpatient in many health systems',
              'Value-based care incentivizes shifting to lower-cost settings',
              'Patient preference favors convenient, accessible outpatient care',
            ],
          },
          keyTakeaway:
            'The ambulatory shift is accelerating, making outpatient operational excellence essential for health system competitiveness.',
        },
        {
          kind: 'slide',
          id: 'd1-oo-s2',
          title: 'Clinic Scheduling Templates',
          content:
            'Scheduling templates define the types, durations, and sequence of patient appointments for each provider. Well-designed templates balance new and return visits, procedure time, and administrative tasks. Templates should be built from actual visit duration data rather than arbitrary time blocks.',
          visual: {
            type: 'table',
            headers: ['Visit Type', 'Typical Duration', 'Template Considerations'],
            rows: [
              ['New Patient', '30-60 minutes', 'Requires longer slots; place early in session'],
              ['Return Visit', '15-20 minutes', 'Shorter slots; can be more tightly scheduled'],
              ['Procedure Visit', '30-90 minutes', 'Requires room setup and equipment availability'],
              ['Telehealth Visit', '15-30 minutes', 'No room needed; can increase provider productivity'],
              ['Administrative Time', '30-60 min/session', 'Inbox management, peer review, documentation'],
            ],
          },
          keyTakeaway:
            'Evidence-based scheduling templates built from actual visit data optimize provider productivity and patient access.',
        },
        {
          kind: 'slide',
          id: 'd1-oo-s3',
          title: 'Access Management and Third Next Available',
          content:
            'Access management ensures patients can get appointments within clinically appropriate timeframes. The third-next-available (TNA) appointment is the gold-standard metric for measuring access. TNA measures the average number of days until the third available appointment slot, smoothing out day-to-day variability.',
          visual: {
            type: 'formula',
            expression: 'TNA = Average Days to Third Available Appointment',
            variables: {
              TNA: 'Third-next-available appointment metric',
              Target: 'Same-day to 7 days for primary care; 14-30 days for specialty',
              Measurement: 'Calculated daily and trended weekly/monthly',
            },
          },
          keyTakeaway:
            'Third-next-available appointment is the standard measure of clinic access; lower TNA indicates better patient access.',
        },
        {
          kind: 'slide',
          id: 'd1-oo-s4',
          title: 'Telehealth Integration',
          content:
            'Telehealth extends ambulatory reach by enabling virtual visits for appropriate clinical scenarios. Successful telehealth programs require technology infrastructure, provider training, clinical protocols for visit-type determination, and workflow integration. Telehealth can increase provider panel capacity by 10-15% by eliminating room constraints.',
          visual: {
            type: 'comparison',
            left: {
              label: 'In-Person Visit',
              items: [
                'Requires physical exam room',
                'Patient travel and parking time',
                'Rooming and vitals by MA staff',
                'Higher no-show rates (10-20%)',
              ],
            },
            right: {
              label: 'Telehealth Visit',
              items: [
                'No room required; provider can be anywhere',
                'No patient travel; improved convenience',
                'Patient completes pre-visit questionnaire',
                'Lower no-show rates (5-10%)',
              ],
            },
          },
          keyTakeaway:
            'Telehealth increases provider capacity, reduces no-shows, and improves patient convenience when integrated into clinic workflows.',
        },
        {
          kind: 'slide',
          id: 'd1-oo-s5',
          title: 'Clinic Cycle Time',
          content:
            'Cycle time measures the total time a patient spends in the clinic from arrival to departure. Patients consistently report wait time as their top dissatisfaction driver. Reducing cycle time requires addressing check-in, rooming, provider readiness, and checkout processes.',
          visual: {
            type: 'table',
            headers: ['Cycle Time Phase', 'Target Duration', 'Common Delays'],
            rows: [
              ['Check-in', '< 5 minutes', 'Insurance verification, missing paperwork'],
              ['Wait to Rooming', '< 10 minutes', 'Room availability, MA staffing gaps'],
              ['MA/Nurse Work-up', '5-10 minutes', 'Vitals, medication reconciliation'],
              ['Wait for Provider', '< 10 minutes', 'Provider running behind schedule'],
              ['Provider Visit', '15-30 minutes', 'Complexity variation, documentation'],
              ['Checkout', '< 5 minutes', 'Scheduling follow-ups, referral processing'],
            ],
          },
          keyTakeaway:
            'Total clinic cycle time should target 45-60 minutes; wait time is the strongest predictor of patient dissatisfaction.',
        },
        {
          kind: 'slide',
          id: 'd1-oo-s6',
          title: 'No-Show Rate Management',
          content:
            'No-shows represent wasted capacity and lost revenue, typically costing $150-$300 per missed appointment. Average no-show rates range from 10-30% depending on specialty and patient population. Evidence-based interventions can reduce no-show rates by 30-50%.',
          visual: {
            type: 'list',
            items: [
              'Automated appointment reminders (text, email, phone) reduce no-shows by 25-30%',
              'Open-access scheduling allows same-day appointments for high no-show populations',
              'Overbooking strategies based on predictive no-show models',
              'Patient engagement and barrier identification (transportation, childcare)',
              'Waitlist management to fill cancellations quickly',
              'Financial penalties are generally ineffective and harm patient relationships',
            ],
          },
          keyTakeaway:
            'Automated reminders and open-access scheduling are the most effective strategies for reducing no-show rates.',
        },
        {
          kind: 'slide',
          id: 'd1-oo-s7',
          title: 'Panel Management and Supply-Demand Matching',
          content:
            'Panel management ensures each provider has an appropriately sized patient panel that matches their available clinic time. Supply-demand imbalance is the root cause of most access problems. Effective panel management involves calculating panel size based on visit frequency, appointment supply, and no-show rates.',
          visual: {
            type: 'formula',
            expression: 'Max Panel Size = (Annual Visit Slots × (1 − No-Show Rate)) / Visits Per Patient Per Year',
            variables: {
              'Annual Visit Slots': 'Total appointment slots available per year for the provider',
              'No-Show Rate': 'Historical no-show rate as a decimal (e.g., 0.15)',
              'Visits Per Patient Per Year': 'Average number of visits per patient annually',
              'Max Panel Size': 'Maximum number of patients the provider can manage',
            },
          },
          keyTakeaway:
            'Calculating maximum panel size based on supply, demand, and no-show rates is essential for maintaining access.',
        },
      ],
    },
    {
      id: 'd1-oo-practice',
      topicId: 'd1-outpatient-operations',
      title: 'Outpatient & Ambulatory Operations Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd1-oo-q1',
          type: 'multiple-choice',
          prompt: 'What metric is considered the gold standard for measuring clinic access?',
          options: [
            'Third-next-available (TNA) appointment',
            'Average days to any available appointment',
            'Next available appointment',
            'Percentage of same-day appointments filled',
          ],
          correctAnswer: 'Third-next-available (TNA) appointment',
          explanation:
            'TNA is the gold-standard access metric because it averages the days to the third available appointment, smoothing out variability from individual cancellations or no-shows.',
          difficulty: 1,
          tags: ['access', 'tna', 'metrics'],
        },
        {
          kind: 'question',
          id: 'd1-oo-q2',
          type: 'multiple-choice',
          prompt: 'What percentage of surgeries in the United States are now performed in outpatient settings?',
          options: ['Over 70%', 'About 50%', 'About 30%', 'Over 90%'],
          correctAnswer: 'Over 70%',
          explanation:
            'Over 70% of surgeries are performed in outpatient settings, driven by advances in minimally invasive techniques, anesthesia, and payer incentives for lower-cost settings.',
          difficulty: 1,
          tags: ['ambulatory-shift', 'surgery', 'trends'],
        },
        {
          kind: 'question',
          id: 'd1-oo-q3',
          type: 'multiple-choice',
          prompt: 'By how much can telehealth increase a provider\'s panel capacity?',
          options: ['10-15%', '5-8%', '25-30%', '40-50%'],
          correctAnswer: '10-15%',
          explanation:
            'Telehealth can increase provider panel capacity by 10-15% by eliminating room constraints and allowing more flexible scheduling.',
          difficulty: 2,
          tags: ['telehealth', 'capacity', 'panel'],
        },
        {
          kind: 'question',
          id: 'd1-oo-q4',
          type: 'multiple-choice',
          prompt: 'What is the strongest predictor of patient dissatisfaction in outpatient clinics?',
          options: ['Wait time', 'Provider communication style', 'Parking availability', 'Check-in process duration'],
          correctAnswer: 'Wait time',
          explanation:
            'Research consistently shows that wait time (especially time in the exam room waiting for the provider) is the strongest predictor of patient dissatisfaction in ambulatory settings.',
          difficulty: 1,
          tags: ['patient-satisfaction', 'wait-time', 'cycle-time'],
        },
        {
          kind: 'question',
          id: 'd1-oo-q5',
          type: 'multiple-choice',
          prompt: 'A provider has 4,800 annual visit slots and a 15% no-show rate. If patients average 3.2 visits per year, what is the maximum panel size?',
          options: ['1,275', '1,500', '1,000', '1,350'],
          correctAnswer: '1,275',
          explanation:
            'Max Panel Size = (4,800 × (1 − 0.15)) / 3.2 = (4,800 × 0.85) / 3.2 = 4,080 / 3.2 = 1,275 patients.',
          difficulty: 3,
          tags: ['panel-management', 'calculations', 'capacity'],
        },
        {
          kind: 'question',
          id: 'd1-oo-q6',
          type: 'multiple-choice',
          prompt: 'Which no-show reduction strategy has been shown to reduce no-shows by 25-30%?',
          options: [
            'Automated appointment reminders (text, email, phone)',
            'Charging financial penalties for missed appointments',
            'Reducing appointment availability',
            'Requiring patients to call to confirm 24 hours in advance',
          ],
          correctAnswer: 'Automated appointment reminders (text, email, phone)',
          explanation:
            'Automated reminders via text, email, or phone reduce no-shows by 25-30%. Financial penalties are generally ineffective and damage patient relationships.',
          difficulty: 1,
          tags: ['no-show', 'reminders', 'reduction'],
        },
        {
          kind: 'question',
          id: 'd1-oo-q7',
          type: 'true-false',
          prompt: 'Telehealth visits generally have lower no-show rates than in-person visits.',
          correctAnswer: 'true',
          explanation:
            'Telehealth visits typically have no-show rates of 5-10% compared to 10-20% for in-person visits, because patients can attend from home without travel or transportation barriers.',
          difficulty: 1,
          tags: ['telehealth', 'no-show', 'comparison'],
        },
        {
          kind: 'question',
          id: 'd1-oo-q8',
          type: 'true-false',
          prompt: 'Financial penalties for missed appointments are one of the most effective strategies for reducing no-show rates.',
          correctAnswer: 'false',
          explanation:
            'Financial penalties are generally ineffective at reducing no-shows and can harm patient relationships and access, particularly for underserved populations. Evidence-based strategies like reminders and open-access scheduling are more effective.',
          difficulty: 1,
          tags: ['no-show', 'penalties', 'best-practice'],
        },
        {
          kind: 'question',
          id: 'd1-oo-q9',
          type: 'fill-blank',
          prompt: 'The target total clinic cycle time from patient arrival to departure is ____-____ minutes.',
          correctAnswer: '45-60',
          explanation:
            'Best-practice clinic cycle time targets 45-60 minutes total, including check-in, rooming, provider visit, and checkout. Exceeding this timeframe typically indicates process inefficiency.',
          difficulty: 2,
          tags: ['cycle-time', 'benchmarks', 'patient-flow'],
        },
        {
          kind: 'question',
          id: 'd1-oo-q10',
          type: 'matching',
          prompt: 'Match each scheduling concept with its definition.',
          matchPairs: [
            { term: 'Open-Access Scheduling', definition: 'Same-day appointments available for a portion of daily slots' },
            { term: 'Third-Next-Available', definition: 'Average days to the third open appointment slot' },
            { term: 'Overbooking', definition: 'Scheduling extra patients based on predicted no-show rates' },
            { term: 'Panel Size', definition: 'Total number of patients assigned to a specific provider' },
          ],
          correctAnswer: ['Open-Access Scheduling', 'Third-Next-Available', 'Overbooking', 'Panel Size'],
          explanation:
            'These scheduling concepts are fundamental to ambulatory operations and work together to optimize access and provider productivity.',
          difficulty: 2,
          tags: ['scheduling', 'definitions', 'matching'],
        },
        {
          kind: 'question',
          id: 'd1-oo-q11',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a telehealth advantage or a telehealth limitation.',
          categories: [
            {
              name: 'Telehealth Advantages',
              items: ['Eliminates patient travel time', 'Lower no-show rates', 'Increases provider scheduling flexibility'],
            },
            {
              name: 'Telehealth Limitations',
              items: ['Cannot perform physical examination', 'Requires patient technology access', 'Not suitable for all visit types'],
            },
          ],
          correctAnswer: ['Telehealth Advantages', 'Telehealth Limitations'],
          explanation:
            'Telehealth offers significant advantages but has limitations. Successful programs match the modality to the clinical scenario.',
          difficulty: 2,
          tags: ['telehealth', 'advantages', 'limitations'],
        },
        {
          kind: 'question',
          id: 'd1-oo-q12',
          type: 'scenario',
          prompt: 'What is the most effective strategy to improve access for this clinic?',
          scenarioContext:
            'A primary care clinic with 6 providers has a third-next-available (TNA) of 22 days (target: < 7 days). Analysis shows: average no-show rate is 18%, new patient visits are allocated 45-minute slots but average only 32 minutes of actual face time, and 35% of visits are for conditions appropriate for telehealth. The clinic has no telehealth program and does not overbookings.',
          options: [
            'Implement telehealth for appropriate visits and right-size new patient templates to 35 minutes to create additional capacity',
            'Hire two additional primary care providers',
            'Extend clinic hours to evenings and weekends',
            'Reduce the number of new patients accepted per week',
          ],
          correctAnswer: 'Implement telehealth for appropriate visits and right-size new patient templates to 35 minutes to create additional capacity',
          explanation:
            'Two issues drive the access gap: 35% of visits could be telehealth (freeing rooms) and new patient slots are oversized by 13 minutes each. Telehealth for appropriate visits plus right-sized templates will create the most capacity without added staff or extended hours.',
          difficulty: 3,
          tags: ['scenario', 'access', 'telehealth', 'templates'],
        },
      ],
    },
  ],
};
