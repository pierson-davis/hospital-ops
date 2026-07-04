import type { Topic } from '../../types';

export const schedulingLabor: Topic = {
  id: 'd3-scheduling-labor',
  domainId: 'workforce-management',
  title: 'Staff Scheduling & Labor Management',
  description: 'Shift scheduling, overtime management, premium labor controls, scheduling technology, and labor cost per unit of service.',
  lessons: [
    {
      id: 'd3-sl-learn',
      topicId: 'd3-scheduling-labor',
      title: 'Staff Scheduling & Labor Management',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd3-sl-s1',
          title: 'Core Scheduling Models',
          content: 'Hospital scheduling models include fixed (same days/shifts each week), rotating (shifts cycle through a pattern), and self-scheduling (staff select from open shifts). Each model has tradeoffs between consistency, flexibility, and fairness. Most hospitals use a hybrid approach with core schedules supplemented by open-shift bidding.',
          visual: {
            type: 'comparison',
            left: { label: 'Fixed/Block Scheduling', items: ['Predictable for staff', 'Easier to manage', 'Less flexible', 'May create inequity in desirable shifts'] },
            right: { label: 'Self-Scheduling', items: ['Greater staff autonomy', 'Higher satisfaction', 'Harder to ensure coverage', 'Requires clear guidelines and deadlines'] }
          },
          keyTakeaway: 'The best scheduling model balances staff preferences with operational coverage needs, often using a hybrid approach.'
        },
        {
          kind: 'slide',
          id: 'd3-sl-s2',
          title: 'Understanding Labor Cost Components',
          content: 'Hospital labor costs typically represent 50-60% of total operating expenses. These costs include base wages, shift differentials, overtime, benefits, and premium labor. Understanding each component is critical for managing the largest line item in the hospital budget. Labor cost per unit of service (e.g., per patient day) is a key benchmark.',
          visual: {
            type: 'table',
            headers: ['Cost Component', 'Description', '% of Total Labor'],
            rows: [
              ['Base Wages', 'Regular hourly pay for scheduled shifts', '60-65%'],
              ['Benefits', 'Health insurance, retirement, PTO', '20-25%'],
              ['Overtime', 'Time-and-a-half for >40 hrs/week', '3-6%'],
              ['Shift Differentials', 'Evening, night, weekend premiums', '3-5%'],
              ['Premium Labor', 'Travel nurses, agency staff', '2-8%']
            ]
          },
          keyTakeaway: 'Labor costs are the largest hospital expense category, making effective scheduling a primary lever for financial performance.'
        },
        {
          kind: 'slide',
          id: 'd3-sl-s3',
          title: 'Overtime Management Strategies',
          content: 'Overtime costs 1.5x the base rate and can escalate rapidly when vacancy rates are high. Effective overtime management involves setting departmental targets (typically under 4% of total hours), monitoring trends by unit and individual, and addressing root causes. Mandatory overtime is restricted or banned in many states due to patient safety concerns.',
          visual: {
            type: 'list',
            items: [
              'Set overtime targets by department (benchmark: <4% of total hours)',
              'Track overtime by individual to identify patterns and burnout risk',
              'Use real-time dashboards to flag approaching overtime thresholds',
              'Implement pre-approval processes for non-emergency overtime',
              'Address root causes: vacancies, census spikes, call-offs'
            ],
            ordered: false
          },
          keyTakeaway: 'Proactive overtime management through targets, monitoring, and root cause analysis prevents cost escalation and reduces burnout.'
        },
        {
          kind: 'slide',
          id: 'd3-sl-s4',
          title: 'Premium Labor: Travelers and Agency Staff',
          content: 'Travel nurses and agency staff fill critical gaps but cost 2-3x the rate of permanent employees. A healthy premium labor target is under 5% of total nursing hours. Managing premium labor requires centralized vendor contracts, credential verification, and performance expectations. Overreliance signals deeper recruitment or retention problems.',
          visual: {
            type: 'formula',
            expression: 'Premium Labor % = (Agency Hours / Total Nursing Hours) x 100',
            variables: {
              'Agency Hours': 'Total hours worked by travel/agency nurses',
              'Total Nursing Hours': 'All nursing hours including permanent and agency staff',
              'Target': 'Below 5% of total nursing hours'
            }
          },
          keyTakeaway: 'Premium labor should be a temporary bridge, not a permanent staffing strategy, with a target below 5% of total nursing hours.'
        },
        {
          kind: 'slide',
          id: 'd3-sl-s5',
          title: 'Scheduling Technology and Automation',
          content: 'Modern scheduling platforms use algorithms to optimize shift assignments based on skill requirements, staff preferences, labor rules, and budget targets. Key features include demand-driven scheduling (matching staffing to predicted census), mobile shift bidding, and automated compliance checks. Integration with time-and-attendance and payroll systems eliminates manual errors.',
          visual: {
            type: 'list',
            items: [
              '1. Demand-driven scheduling: align staffing to predicted patient volume',
              '2. Mobile platforms: enable shift swaps and open-shift pickup',
              '3. Rules engines: enforce labor laws, union contracts, and fatigue rules',
              '4. Analytics dashboards: real-time visibility into coverage and costs',
              '5. Integration: connect scheduling with payroll, HR, and patient acuity'
            ],
            ordered: true
          },
          keyTakeaway: 'Scheduling technology reduces manual effort, improves coverage optimization, and provides real-time labor cost visibility.'
        },
        {
          kind: 'slide',
          id: 'd3-sl-s6',
          title: 'Hours Per Patient Day (HPPD)',
          content: 'Hours Per Patient Day (HPPD) is the primary productivity metric for inpatient nursing units. It measures total nursing hours divided by patient days and varies significantly by acuity level. Med-surg units typically target 8-10 HPPD while ICUs may require 18-24 HPPD. Monitoring HPPD helps managers adjust staffing in real time.',
          visual: {
            type: 'table',
            headers: ['Unit Type', 'Target HPPD', 'RN Ratio'],
            rows: [
              ['Medical-Surgical', '8-10', '1:4-1:6'],
              ['Telemetry/Step-down', '10-14', '1:3-1:4'],
              ['ICU/Critical Care', '18-24', '1:1-1:2'],
              ['Labor & Delivery', '12-16', '1:1-1:2'],
              ['Emergency Department', 'Variable (per visit)', '1:3-1:4']
            ]
          },
          keyTakeaway: 'HPPD is the gold standard for measuring nursing productivity and must be adjusted based on unit type and patient acuity.'
        },
        {
          kind: 'slide',
          id: 'd3-sl-s7',
          title: 'Flex Staffing and Volume Variability',
          content: 'Patient volume fluctuates daily and seasonally, requiring flexible staffing approaches. Flex-up strategies include float pools, per-diem staff, and overtime. Flex-down strategies include voluntary low-census days (VLC), cross-training, and reassignment. A well-designed flex plan reduces both understaffing risks and unnecessary labor costs.',
          visual: {
            type: 'comparison',
            left: { label: 'Flex-Up Strategies', items: ['Internal float pool activation', 'Per-diem and PRN staff', 'Approved overtime', 'Agency/traveler requests'] },
            right: { label: 'Flex-Down Strategies', items: ['Voluntary low-census (VLC)', 'Cancellation by seniority', 'Reassignment to other units', 'Education/project time'] }
          },
          keyTakeaway: 'Effective flex staffing plans enable rapid adjustment to volume changes while controlling costs and maintaining quality.'
        }
      ]
    },
    {
      id: 'd3-sl-practice',
      topicId: 'd3-scheduling-labor',
      title: 'Staff Scheduling & Labor Management Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd3-sl-q1',
          type: 'multiple-choice',
          prompt: 'What percentage of total hospital operating expenses does labor typically represent?',
          options: ['30-40%', '40-50%', '50-60%', '70-80%'],
          correctAnswer: '50-60%',
          explanation: 'Labor costs typically represent 50-60% of total hospital operating expenses, making workforce management the single most impactful area for cost control.',
          difficulty: 1,
          tags: ['labor-costs', 'budgeting', 'operations']
        },
        {
          kind: 'question',
          id: 'd3-sl-q2',
          type: 'multiple-choice',
          prompt: 'A med-surg unit has 30 patients and a target HPPD of 9. How many total nursing hours are needed for a 24-hour period?',
          options: ['180 hours', '270 hours', '360 hours', '240 hours'],
          correctAnswer: '270 hours',
          explanation: 'Total nursing hours = Patient Days x HPPD = 30 patients x 9 HPPD = 270 hours needed for the 24-hour period.',
          difficulty: 2,
          tags: ['hppd', 'calculations', 'staffing']
        },
        {
          kind: 'question',
          id: 'd3-sl-q3',
          type: 'true-false',
          prompt: 'Travel nurses and agency staff typically cost 2-3 times the rate of permanent employees.',
          correctAnswer: 'true',
          explanation: 'Travel and agency nurses cost 2-3x the permanent employee rate due to contract premiums, housing stipends, and agency markups, making them expensive solutions for staffing gaps.',
          difficulty: 1,
          tags: ['premium-labor', 'costs', 'agency']
        },
        {
          kind: 'question',
          id: 'd3-sl-q4',
          type: 'multiple-choice',
          prompt: 'What is the recommended benchmark for premium labor as a percentage of total nursing hours?',
          options: ['Below 2%', 'Below 5%', 'Below 10%', 'Below 15%'],
          correctAnswer: 'Below 5%',
          explanation: 'A healthy premium labor target is below 5% of total nursing hours. Exceeding this benchmark signals underlying recruitment or retention problems that should be addressed.',
          difficulty: 2,
          tags: ['premium-labor', 'benchmarks', 'management']
        },
        {
          kind: 'question',
          id: 'd3-sl-q5',
          type: 'fill-blank',
          prompt: 'The overtime rate for hours worked beyond 40 per week is ____ times the base hourly rate.',
          correctAnswer: '1.5',
          explanation: 'Under the Fair Labor Standards Act (FLSA), overtime is paid at 1.5 times (time-and-a-half) the regular rate for hours exceeding 40 in a workweek.',
          difficulty: 1,
          tags: ['overtime', 'flsa', 'compensation']
        },
        {
          kind: 'question',
          id: 'd3-sl-q6',
          type: 'matching',
          prompt: 'Match each unit type to its typical target HPPD range.',
          matchPairs: [
            { term: 'Medical-Surgical', definition: '8-10 HPPD' },
            { term: 'ICU/Critical Care', definition: '18-24 HPPD' },
            { term: 'Telemetry/Step-down', definition: '10-14 HPPD' },
            { term: 'Labor & Delivery', definition: '12-16 HPPD' }
          ],
          correctAnswer: ['Medical-Surgical:8-10 HPPD', 'ICU/Critical Care:18-24 HPPD', 'Telemetry/Step-down:10-14 HPPD', 'Labor & Delivery:12-16 HPPD'],
          explanation: 'HPPD targets vary dramatically by unit type due to differences in patient acuity, complexity of care, and nurse-to-patient ratio requirements.',
          difficulty: 2,
          tags: ['hppd', 'benchmarks', 'unit-types']
        },
        {
          kind: 'question',
          id: 'd3-sl-q7',
          type: 'multiple-choice',
          prompt: 'Which scheduling feature helps ensure compliance with fatigue management rules and union contracts?',
          options: [
            'Mobile shift bidding',
            'Rules engine with automated compliance checks',
            'Paper-based schedule posting',
            'Monthly staff meetings'
          ],
          correctAnswer: 'Rules engine with automated compliance checks',
          explanation: 'Scheduling software rules engines automatically check for violations such as inadequate rest between shifts, excessive consecutive days, and contract provisions before approving schedules.',
          difficulty: 2,
          tags: ['scheduling-technology', 'compliance', 'fatigue']
        },
        {
          kind: 'question',
          id: 'd3-sl-q8',
          type: 'true-false',
          prompt: 'Self-scheduling allows nursing staff to independently select their own shifts without any management guidelines or deadlines.',
          correctAnswer: 'false',
          explanation: 'Self-scheduling requires clear guidelines including submission deadlines, minimum staffing requirements per shift, and equitable distribution of holidays and weekends. Management retains approval authority.',
          difficulty: 2,
          tags: ['self-scheduling', 'management', 'guidelines']
        },
        {
          kind: 'question',
          id: 'd3-sl-q9',
          type: 'drag-drop',
          prompt: 'Categorize each strategy as either a flex-up or flex-down approach.',
          categories: [
            { name: 'Flex-Up', items: ['Activate float pool', 'Call in per-diem staff', 'Approve overtime', 'Request agency nurses'] },
            { name: 'Flex-Down', items: ['Offer voluntary low-census days', 'Reassign staff to other units', 'Schedule education time', 'Cancel by seniority'] }
          ],
          correctAnswer: ['Activate float pool:Flex-Up', 'Call in per-diem staff:Flex-Up', 'Approve overtime:Flex-Up', 'Request agency nurses:Flex-Up', 'Offer voluntary low-census days:Flex-Down', 'Reassign staff to other units:Flex-Down', 'Schedule education time:Flex-Down', 'Cancel by seniority:Flex-Down'],
          explanation: 'Flex-up strategies increase available staff during high census, while flex-down strategies reduce labor costs during low census periods.',
          difficulty: 1,
          tags: ['flex-staffing', 'census-management', 'labor']
        },
        {
          kind: 'question',
          id: 'd3-sl-q10',
          type: 'scenario',
          prompt: 'Your ICU manager reports that overtime has reached 12% of total hours this month, well above the 4% target. Premium labor is also at 8%. What is the most effective management approach?',
          scenarioContext: 'The 20-bed ICU currently has 5 vacant RN positions (25% vacancy rate). Two nurses are on FMLA leave. Census has averaged 18 patients. The unit has been using 4 travel nurses for the past 6 months.',
          options: [
            'Issue a memo prohibiting all overtime effective immediately',
            'Analyze overtime patterns by shift and individual, accelerate ICU-specific recruitment, and implement a float pool cross-training program',
            'Increase the overtime target to 12% to match current reality',
            'Close 4 ICU beds to reduce staffing needs'
          ],
          correctAnswer: 'Analyze overtime patterns by shift and individual, accelerate ICU-specific recruitment, and implement a float pool cross-training program',
          explanation: 'A multi-pronged approach addresses both the immediate overtime issue through pattern analysis and the root cause (vacancies) through accelerated recruitment and cross-training. Simply prohibiting overtime without addressing vacancies would create safety risks.',
          difficulty: 3,
          tags: ['overtime', 'icu', 'management', 'strategy']
        },
        {
          kind: 'question',
          id: 'd3-sl-q11',
          type: 'multiple-choice',
          prompt: 'Which of the following best describes demand-driven scheduling?',
          options: [
            'Scheduling based on staff seniority preferences',
            'Matching staffing levels to predicted patient volume and acuity',
            'Assigning the same schedule every pay period',
            'Allowing staff to choose any shifts they want'
          ],
          correctAnswer: 'Matching staffing levels to predicted patient volume and acuity',
          explanation: 'Demand-driven scheduling uses census forecasts and acuity data to align the number and skill mix of staff with anticipated patient care needs, optimizing both quality and cost.',
          difficulty: 2,
          tags: ['scheduling', 'demand-driven', 'census']
        },
        {
          kind: 'question',
          id: 'd3-sl-q12',
          type: 'multiple-choice',
          prompt: 'What is the recommended departmental target for overtime as a percentage of total hours?',
          options: ['Under 2%', 'Under 4%', 'Under 8%', 'Under 10%'],
          correctAnswer: 'Under 4%',
          explanation: 'Best practice targets overtime below 4% of total hours. Higher percentages indicate staffing gaps, scheduling inefficiencies, or volume management issues that need to be addressed.',
          difficulty: 1,
          tags: ['overtime', 'benchmarks', 'targets']
        }
      ]
    }
  ]
};
