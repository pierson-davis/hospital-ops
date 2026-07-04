import type { Topic } from '../../types';

export const dataAnalytics: Topic = {
  id: 'd6-data-analytics',
  domainId: 'quality-safety',
  title: 'Performance Data & Analytics',
  description:
    'Statistical process control, run charts, control charts, benchmarking, data visualization best practices, balanced scorecards, and dashboard design for quality improvement.',
  lessons: [
    {
      id: 'd6-data-analytics-learn',
      topicId: 'd6-data-analytics',
      title: 'Performance Data & Analytics',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd6-da-s1',
          title: 'The Role of Data in Quality Improvement',
          content:
            'Data transforms quality improvement from opinion-based to evidence-based. Effective QI requires measurement to understand current performance, detect variation, evaluate changes, and sustain gains. The challenge is not collecting data but turning data into actionable insight. Operations leaders must understand statistical thinking, appropriate display methods, and how to distinguish signal from noise.',
          visual: {
            type: 'list',
            items: [
              'Data enables evidence-based rather than opinion-based improvement',
              'Measurement answers: Where are we? Are we improving? Is change sustained?',
              'Statistical thinking distinguishes signal (real change) from noise (random variation)',
              'Appropriate display methods make data accessible to all audiences',
              'Actionable insight, not data collection, is the goal',
            ],
          },
          keyTakeaway:
            'Quality data must be transformed into actionable insight using statistical thinking that separates signal from noise.',
        },
        {
          kind: 'slide',
          id: 'd6-da-s2',
          title: 'Statistical Process Control (SPC) Fundamentals',
          content:
            'Statistical Process Control distinguishes two types of variation: common cause (inherent to the process, random) and special cause (assignable to a specific factor, non-random). Common cause variation requires process redesign to improve. Special cause variation requires investigation and removal of the assignable cause. Reacting to common cause variation as if it were special cause ("tampering") actually increases variation.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Common Cause Variation',
              items: [
                'Random, inherent to the process',
                'Present in all processes',
                'Process is "in control" (stable)',
                'Improvement requires system redesign',
                'Example: Normal fluctuation in ED wait times',
              ],
            },
            right: {
              label: 'Special Cause Variation',
              items: [
                'Non-random, assignable to specific factor',
                'Process is "out of control" (unstable)',
                'Requires investigation to identify cause',
                'Remove the assignable cause',
                'Example: Sudden spike from staffing shortage',
              ],
            },
          },
          keyTakeaway:
            'SPC distinguishes common cause (random, needs redesign) from special cause (assignable, needs investigation) variation.',
        },
        {
          kind: 'slide',
          id: 'd6-da-s3',
          title: 'Run Charts',
          content:
            'A run chart plots data points over time against the median. It is the simplest SPC tool and requires no statistical calculations. Run charts use four rules to detect special cause variation (non-random patterns): shift (6+ consecutive points above or below the median), trend (5+ consecutive points going up or down), too many/too few runs, and astronomical point.',
          visual: {
            type: 'table',
            headers: ['Run Chart Rule', 'Definition', 'Interpretation'],
            rows: [
              ['Shift', '6+ consecutive points on one side of median', 'Sustained change in process level'],
              ['Trend', '5+ consecutive points all going up or all going down', 'Directional change in process'],
              ['Too many/few runs', 'Number of runs above or below expected', 'Non-random pattern'],
              ['Astronomical point', 'Obvious, unusual data point', 'Investigate specific event'],
            ],
          },
          keyTakeaway:
            'Run charts detect special cause variation using four rules: shift (6+), trend (5+), runs analysis, and astronomical points.',
        },
        {
          kind: 'slide',
          id: 'd6-da-s4',
          title: 'Control Charts',
          content:
            'Control charts extend run charts by adding statistically calculated control limits (typically at 3 standard deviations from the mean). Points within control limits indicate common cause variation; points outside indicate special cause. Different chart types exist for different data: X-bar and S charts for continuous data in subgroups, I-MR charts for individual measurements, p-charts for proportions, and u-charts for rates.',
          visual: {
            type: 'table',
            headers: ['Chart Type', 'Data Type', 'Use Case'],
            rows: [
              ['I-MR (Individuals)', 'Continuous, individual observations', 'Monthly infection rate, daily wait time'],
              ['X-bar & S', 'Continuous, in subgroups', 'Hourly temperature readings, batch testing'],
              ['p-chart', 'Proportion (binary outcome)', 'Hand hygiene compliance %, fall rate'],
              ['u-chart', 'Rate (count per unit)', 'CLABSI per 1,000 line days'],
              ['c-chart', 'Count (fixed sample size)', 'Number of medication errors per month'],
            ],
          },
          keyTakeaway:
            'Control charts add 3-sigma limits to detect special cause; chart type selection depends on the data type.',
        },
        {
          kind: 'slide',
          id: 'd6-da-s5',
          title: 'Benchmarking',
          content:
            'Benchmarking compares organizational performance against internal targets, peer organizations, or best-in-class performers. Internal benchmarking compares units or time periods within the organization. External benchmarking uses databases such as CMS Hospital Compare, Vizient, Premier, or AHRQ to compare against peers. Effective benchmarking requires risk adjustment to ensure fair comparison across different patient populations.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Internal Benchmarking',
              items: [
                'Compare across units, departments, or campuses',
                'Compare to own historical performance',
                'Identify internal best practices',
                'No risk adjustment needed (same population)',
                'Quick access to data',
              ],
            },
            right: {
              label: 'External Benchmarking',
              items: [
                'Compare to peer hospitals or top performers',
                'Use databases: Vizient, Premier, CMS',
                'Requires risk adjustment for fair comparison',
                'Reveals competitive position',
                'Identifies industry best practices',
              ],
            },
          },
          keyTakeaway:
            'Benchmarking compares performance internally and externally; external benchmarking requires risk adjustment for valid comparison.',
        },
        {
          kind: 'slide',
          id: 'd6-da-s6',
          title: 'Balanced Scorecards & Dashboard Design',
          content:
            'The balanced scorecard framework (Kaplan and Norton) organizes performance metrics across four perspectives: financial, customer, internal processes, and learning/growth. In healthcare, these translate to financial health, patient experience, clinical quality/safety, and workforce/innovation. Dashboards should follow data visualization best practices: minimize clutter, use appropriate chart types, provide context (targets, trends), and update in near-real-time where possible.',
          visual: {
            type: 'table',
            headers: ['Scorecard Perspective', 'Healthcare Translation', 'Example Metrics'],
            rows: [
              ['Financial', 'Financial Health', 'Operating margin, cost per case, revenue per FTE'],
              ['Customer', 'Patient Experience', 'HCAHPS scores, patient complaints, loyalty index'],
              ['Internal Process', 'Quality & Safety', 'HAI rates, readmissions, mortality, bundle compliance'],
              ['Learning & Growth', 'Workforce & Innovation', 'Turnover, engagement, training hours, digital adoption'],
            ],
          },
          keyTakeaway:
            'Balanced scorecards organize metrics across financial, patient, quality, and workforce perspectives for comprehensive oversight.',
        },
        {
          kind: 'slide',
          id: 'd6-da-s7',
          title: 'Data Visualization Best Practices',
          content:
            'Effective data visualization conveys the right message to the right audience at the right time. Common mistakes include using pie charts for comparisons, displaying too many metrics, omitting context (targets, control limits), and using misleading axis scales. The best dashboards tell a story, guide the viewer to action, and follow cognitive design principles.',
          visual: {
            type: 'list',
            items: [
              'Match chart type to data: line for trends, bar for comparisons, SPC for monitoring',
              'Always show targets, benchmarks, or control limits for context',
              'Limit dashboards to 6-8 metrics per view',
              'Use color purposefully (red/yellow/green for status, not decoration)',
              'Start y-axis at zero for bar charts to avoid misleading proportions',
              'Include data definitions and source information',
              'Design for the audience: executives need summaries, frontline needs specifics',
            ],
          },
          keyTakeaway:
            'Effective dashboards match chart type to data, include context (targets/limits), limit metrics, and design for the audience.',
        },
      ],
    },
    {
      id: 'd6-data-analytics-practice',
      topicId: 'd6-data-analytics',
      title: 'Performance Data & Analytics Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd6-da-q1',
          type: 'multiple-choice',
          prompt:
            'A data point falling outside the upper or lower control limit on a control chart indicates:',
          options: [
            'Common cause variation',
            'Special cause variation',
            'Measurement error',
            'Normal process behavior',
          ],
          correctAnswer: 1,
          explanation:
            'Points outside control limits (set at 3 standard deviations from the mean) indicate special cause variation, which requires investigation for an assignable cause.',
          difficulty: 1,
          tags: ['control-chart', 'special-cause'],
        },
        {
          kind: 'question',
          id: 'd6-da-q2',
          type: 'multiple-choice',
          prompt: 'On a run chart, how many consecutive points on one side of the median constitute a "shift"?',
          options: ['4 or more', '5 or more', '6 or more', '8 or more'],
          correctAnswer: 2,
          explanation:
            'A shift is defined as 6 or more consecutive data points on one side of the median, indicating a sustained change in the process level.',
          difficulty: 1,
          tags: ['run-chart', 'shift'],
        },
        {
          kind: 'question',
          id: 'd6-da-q3',
          type: 'true-false',
          prompt:
            'Reacting to common cause variation as if it were special cause (tampering) actually increases process variation.',
          options: ['True', 'False'],
          correctAnswer: 0,
          explanation:
            'Tampering -- adjusting a process in response to random common cause variation -- introduces additional variation and makes the process less stable.',
          difficulty: 2,
          tags: ['spc', 'tampering'],
        },
        {
          kind: 'question',
          id: 'd6-da-q4',
          type: 'multiple-choice',
          prompt: 'Which control chart type is most appropriate for monitoring CLABSI rates per 1,000 central line days?',
          options: ['I-MR chart', 'p-chart', 'u-chart', 'c-chart'],
          correctAnswer: 2,
          explanation:
            'A u-chart is used for rates (count per unit of exposure) where the denominator varies. CLABSI per 1,000 line days is a rate with varying denominators.',
          difficulty: 3,
          tags: ['control-chart', 'u-chart'],
        },
        {
          kind: 'question',
          id: 'd6-da-q5',
          type: 'matching',
          prompt: 'Match each variation type to the appropriate response.',
          matchPairs: [
            { term: 'Common cause variation', definition: 'Redesign the process to improve' },
            { term: 'Special cause variation', definition: 'Investigate and remove the assignable cause' },
          ],
          correctAnswer: [
            'Redesign the process to improve',
            'Investigate and remove the assignable cause',
          ],
          explanation:
            'Common cause requires system redesign; special cause requires finding and eliminating the specific assignable factor.',
          difficulty: 1,
          tags: ['spc', 'variation-response'],
        },
        {
          kind: 'question',
          id: 'd6-da-q6',
          type: 'multiple-choice',
          prompt: 'The balanced scorecard framework was developed by:',
          options: [
            'W. Edwards Deming',
            'Kaplan and Norton',
            'Donabedian',
            'Institute for Healthcare Improvement',
          ],
          correctAnswer: 1,
          explanation:
            'Robert Kaplan and David Norton developed the balanced scorecard framework, which organizes performance across financial, customer, internal process, and learning/growth perspectives.',
          difficulty: 2,
          tags: ['balanced-scorecard', 'origin'],
        },
        {
          kind: 'question',
          id: 'd6-da-q7',
          type: 'fill-blank',
          prompt:
            'Control chart limits are typically set at ________ standard deviations from the mean.',
          correctAnswer: '3',
          explanation:
            'Control limits are set at plus and minus 3 standard deviations (3-sigma) from the process mean, capturing 99.73% of expected common cause variation.',
          difficulty: 1,
          tags: ['control-chart', 'limits'],
        },
        {
          kind: 'question',
          id: 'd6-da-q8',
          type: 'true-false',
          prompt:
            'External benchmarking always requires risk adjustment to ensure valid comparisons across different patient populations.',
          options: ['True', 'False'],
          correctAnswer: 0,
          explanation:
            'External benchmarking compares organizations with different patient populations. Risk adjustment accounts for differences in patient acuity, demographics, and case mix to ensure fair comparison.',
          difficulty: 2,
          tags: ['benchmarking', 'risk-adjustment'],
        },
        {
          kind: 'question',
          id: 'd6-da-q9',
          type: 'scenario',
          scenarioContext:
            'A quality analyst presents a control chart showing the hospital\'s monthly hand hygiene compliance rate. For the last 8 months, all points have been above the center line but within the upper control limit. The analyst states the process is "in control" and no action is needed.',
          prompt: 'Is the analyst\'s interpretation correct?',
          options: [
            'Yes, all points are within control limits so the process is stable',
            'No, 8 consecutive points above the center line is a special cause signal (shift)',
            'No, the control limits need to be recalculated',
            'Yes, but only if compliance is above the target',
          ],
          correctAnswer: 1,
          explanation:
            'Eight consecutive points on one side of the center line constitutes a shift, which is a special cause signal even though all points are within control limits. Multiple rules detect special cause, not just out-of-limits points.',
          difficulty: 3,
          tags: ['control-chart', 'shift', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd6-da-q10',
          type: 'multiple-choice',
          prompt:
            'A quality dashboard should ideally display how many metrics per view?',
          options: ['1-2', '6-8', '15-20', 'As many as possible'],
          correctAnswer: 1,
          explanation:
            'Best practice is to limit dashboards to 6-8 metrics per view. Too many metrics create cognitive overload and dilute focus on what matters most.',
          difficulty: 1,
          tags: ['dashboard', 'design'],
        },
        {
          kind: 'question',
          id: 'd6-da-q11',
          type: 'drag-drop',
          prompt: 'Categorize each metric into the correct balanced scorecard perspective.',
          categories: [
            {
              name: 'Financial',
              items: ['Operating margin', 'Cost per case'],
            },
            {
              name: 'Patient Experience',
              items: ['HCAHPS top-box score', 'Patient complaints per 1,000 discharges'],
            },
          ],
          correctAnswer: ['Operating margin', 'Cost per case', 'HCAHPS top-box score', 'Patient complaints per 1,000 discharges'],
          explanation:
            'Operating margin and cost per case are financial metrics. HCAHPS scores and complaint rates measure the patient/customer perspective.',
          difficulty: 2,
          tags: ['balanced-scorecard', 'categorization'],
        },
        {
          kind: 'question',
          id: 'd6-da-q12',
          type: 'multiple-choice',
          prompt: 'On a run chart, how many consecutive points trending in one direction constitute a "trend"?',
          options: ['3 or more', '4 or more', '5 or more', '6 or more'],
          correctAnswer: 2,
          explanation:
            'A trend on a run chart requires 5 or more consecutive data points all going in the same direction (all increasing or all decreasing).',
          difficulty: 2,
          tags: ['run-chart', 'trend'],
        },
      ],
    },
  ],
};
