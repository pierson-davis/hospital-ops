import type { Topic } from '../../types';

export const workforcePlanning: Topic = {
  id: 'd3-workforce-planning',
  domainId: 'workforce-management',
  title: 'Workforce Planning & Recruitment',
  description: 'FTE calculations, vacancy rates, recruitment strategies, pipeline development, and workforce analytics for hospital operations.',
  lessons: [
    {
      id: 'd3-wp-learn',
      topicId: 'd3-workforce-planning',
      title: 'Workforce Planning & Recruitment',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd3-wp-s1',
          title: 'Understanding Full-Time Equivalents (FTEs)',
          content: 'A Full-Time Equivalent (FTE) represents the hours worked by one full-time employee, typically 2,080 hours per year (40 hours/week x 52 weeks). Part-time and per-diem staff are converted to FTE fractions for budgeting purposes. Accurate FTE calculations form the foundation of workforce planning, enabling hospitals to quantify staffing needs across departments.',
          visual: {
            type: 'formula',
            expression: 'FTE = Total Hours Worked / 2,080',
            variables: {
              'Total Hours Worked': 'Annual hours worked by an employee or group',
              '2,080': 'Standard full-time annual hours (40 hrs x 52 weeks)'
            }
          },
          keyTakeaway: 'FTE is the universal unit for measuring and comparing staffing levels across departments and roles.'
        },
        {
          kind: 'slide',
          id: 'd3-wp-s2',
          title: 'Productive vs. Non-Productive Hours',
          content: 'Not all paid hours result in direct patient care or operational output. Non-productive hours include PTO, sick leave, orientation, education, and jury duty. Hospitals must account for a benefit replacement factor (typically 1.12-1.20) when calculating true staffing needs. Failing to plan for non-productive time leads to chronic understaffing.',
          visual: {
            type: 'comparison',
            left: { label: 'Productive Hours', items: ['Direct patient care', 'Documentation', 'Charge duties', 'Committee work'] },
            right: { label: 'Non-Productive Hours', items: ['PTO / Vacation', 'Sick leave', 'Orientation / Training', 'FMLA leave'] }
          },
          keyTakeaway: 'A benefit replacement factor of 1.12-1.20 must be applied to productive FTE needs to determine total required FTEs.'
        },
        {
          kind: 'slide',
          id: 'd3-wp-s3',
          title: 'Vacancy and Turnover Rate Metrics',
          content: 'Vacancy rate measures unfilled positions as a percentage of total budgeted positions, while turnover rate tracks separations over a period. The national average RN vacancy rate hovers around 9-10%, with turnover rates averaging 18-22%. These metrics help identify departments at risk and drive recruitment prioritization.',
          visual: {
            type: 'table',
            headers: ['Metric', 'Formula', 'Benchmark'],
            rows: [
              ['Vacancy Rate', '(Open Positions / Budgeted Positions) x 100', '5-9%'],
              ['Turnover Rate', '(Separations / Avg Headcount) x 100', '15-20%'],
              ['Time to Fill', 'Days from posting to accepted offer', '45-60 days'],
              ['Cost per Hire', 'Total recruitment costs / Hires', '$3,500-$7,000']
            ]
          },
          keyTakeaway: 'Tracking vacancy and turnover rates by department helps leaders proactively address staffing gaps before they impact care.'
        },
        {
          kind: 'slide',
          id: 'd3-wp-s4',
          title: 'Recruitment Strategies in Healthcare',
          content: 'Effective hospital recruitment blends internal and external strategies. Internal strategies include succession planning, tuition reimbursement, and career ladder programs. External strategies encompass job boards, recruitment agencies, sign-on bonuses, and social media campaigns. Nurse residency programs have proven especially effective at attracting new graduates.',
          visual: {
            type: 'list',
            items: [
              'Nurse residency programs reduce first-year turnover by up to 50%',
              'Employee referral programs yield higher retention rates',
              'International recruitment requires visa sponsorship planning',
              'Clinical rotation partnerships with nursing schools build pipelines',
              'Virtual career fairs expanded reach post-2020'
            ],
            ordered: false
          },
          keyTakeaway: 'A multi-channel recruitment strategy combining internal development with external outreach produces the strongest talent pipeline.'
        },
        {
          kind: 'slide',
          id: 'd3-wp-s5',
          title: 'Pipeline Development & Partnerships',
          content: 'Building a sustainable workforce pipeline requires long-term partnerships with educational institutions, community organizations, and government programs. Hospitals invest in clinical affiliation agreements, scholarship programs, and grow-your-own initiatives for hard-to-fill roles. Pipeline programs can take 2-4 years to mature but deliver significant ROI.',
          visual: {
            type: 'list',
            items: [
              '1. Identify critical shortage roles (RN, surgical tech, respiratory therapy)',
              '2. Establish clinical affiliation agreements with local colleges',
              '3. Offer scholarships with service commitment requirements',
              '4. Create internship and externship programs',
              '5. Track pipeline conversion rates and time to productivity'
            ],
            ordered: true
          },
          keyTakeaway: 'Pipeline development is a long-term investment that reduces reliance on costly premium labor and recruitment agencies.'
        },
        {
          kind: 'slide',
          id: 'd3-wp-s6',
          title: 'Workforce Analytics & Predictive Modeling',
          content: 'Modern workforce analytics leverages data to forecast staffing needs based on patient volume trends, seasonal patterns, and demographic shifts. Predictive models can anticipate retirement waves, project future vacancy rates, and optimize recruitment timing. Dashboards that integrate HR, finance, and operational data enable real-time decision-making.',
          visual: {
            type: 'table',
            headers: ['Analytics Category', 'Key Metrics', 'Decision Impact'],
            rows: [
              ['Demand Forecasting', 'Census trends, acuity, growth plans', 'Budget & hiring plans'],
              ['Supply Analysis', 'Retirement eligibility, turnover risk', 'Succession planning'],
              ['Productivity', 'Hours per patient day, skill mix', 'Staffing optimization'],
              ['Cost Analytics', 'Labor cost per unit, overtime %', 'Financial performance']
            ]
          },
          keyTakeaway: 'Data-driven workforce analytics transforms staffing from reactive gap-filling to proactive strategic planning.'
        },
        {
          kind: 'slide',
          id: 'd3-wp-s7',
          title: 'Staffing Models and Skill Mix',
          content: 'Optimal staffing requires the right mix of RNs, LPNs, CNAs, and unlicensed assistive personnel. Skill mix decisions balance patient safety with cost efficiency, guided by nurse-to-patient ratios, acuity systems, and regulatory requirements. California is the only state mandating specific nurse-to-patient ratios, but many hospitals use evidence-based benchmarks.',
          visual: {
            type: 'comparison',
            left: { label: 'Rich Skill Mix (Higher RN %)', items: ['Lower falls and medication errors', 'Higher patient satisfaction', 'Better nurse-sensitive outcomes', 'Higher labor costs'] },
            right: { label: 'Lean Skill Mix (Lower RN %)', items: ['Lower direct labor costs', 'Higher delegation requirements', 'Increased RN workload', 'Potential quality concerns'] }
          },
          keyTakeaway: 'Skill mix optimization must balance cost efficiency with evidence-based staffing ratios that protect patient safety.'
        },
        {
          kind: 'slide',
          id: 'd3-wp-s8',
          title: 'Strategic Workforce Planning Framework',
          content: 'Strategic workforce planning aligns staffing with organizational goals over a 3-5 year horizon. It integrates environmental scanning, gap analysis, and action planning. Key inputs include service line growth plans, technology adoption timelines, and community health needs assessments. The plan should be reviewed and updated annually.',
          visual: {
            type: 'list',
            items: [
              '1. Assess current workforce profile (demographics, competencies, capacity)',
              '2. Forecast future demand based on strategic plan and market trends',
              '3. Identify gaps between current supply and future demand',
              '4. Develop action plans (recruit, develop, retain, restructure)',
              '5. Implement initiatives with defined metrics and timelines',
              '6. Monitor progress and adjust plans quarterly'
            ],
            ordered: true
          },
          keyTakeaway: 'Strategic workforce planning connects daily staffing decisions to the hospital\'s long-term mission and growth objectives.'
        }
      ]
    },
    {
      id: 'd3-wp-practice',
      topicId: 'd3-workforce-planning',
      title: 'Workforce Planning & Recruitment Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd3-wp-q1',
          type: 'multiple-choice',
          prompt: 'How many hours constitute one Full-Time Equivalent (FTE) per year?',
          options: ['1,820 hours', '2,080 hours', '2,400 hours', '1,960 hours'],
          correctAnswer: '2,080 hours',
          explanation: 'One FTE equals 2,080 hours per year, calculated as 40 hours per week multiplied by 52 weeks.',
          difficulty: 1,
          tags: ['fte', 'workforce-planning', 'calculations']
        },
        {
          kind: 'question',
          id: 'd3-wp-q2',
          type: 'multiple-choice',
          prompt: 'A hospital has 50 budgeted RN positions and 7 are currently vacant. What is the vacancy rate?',
          options: ['7%', '12%', '14%', '15%'],
          correctAnswer: '14%',
          explanation: 'Vacancy rate = (Open Positions / Budgeted Positions) x 100 = (7/50) x 100 = 14%.',
          difficulty: 2,
          tags: ['vacancy-rate', 'workforce-metrics', 'calculations']
        },
        {
          kind: 'question',
          id: 'd3-wp-q3',
          type: 'true-false',
          prompt: 'A benefit replacement factor accounts for non-productive time such as PTO, sick leave, and orientation hours.',
          correctAnswer: 'true',
          explanation: 'The benefit replacement factor (typically 1.12-1.20) is applied to productive FTE requirements to account for non-productive hours like PTO, sick leave, orientation, and education time.',
          difficulty: 1,
          tags: ['benefit-replacement', 'non-productive-time', 'fte']
        },
        {
          kind: 'question',
          id: 'd3-wp-q4',
          type: 'multiple-choice',
          prompt: 'Which recruitment strategy has been shown to reduce first-year nurse turnover by up to 50%?',
          options: ['Sign-on bonuses', 'Nurse residency programs', 'Agency staffing', 'Job board postings'],
          correctAnswer: 'Nurse residency programs',
          explanation: 'Nurse residency programs provide structured transition-to-practice support for new graduate nurses, reducing first-year turnover from 30-50% down to 10-15%.',
          difficulty: 2,
          tags: ['recruitment', 'nurse-residency', 'retention']
        },
        {
          kind: 'question',
          id: 'd3-wp-q5',
          type: 'fill-blank',
          prompt: 'The typical benefit replacement factor used in hospital staffing calculations ranges from 1.12 to ____.',
          correctAnswer: '1.20',
          explanation: 'The benefit replacement factor typically ranges from 1.12 to 1.20, meaning 12-20% additional FTEs must be budgeted above productive needs to cover non-productive time.',
          difficulty: 2,
          tags: ['benefit-replacement', 'calculations', 'budgeting']
        },
        {
          kind: 'question',
          id: 'd3-wp-q6',
          type: 'multiple-choice',
          prompt: 'Which state is the only one that mandates specific nurse-to-patient staffing ratios?',
          options: ['New York', 'Texas', 'California', 'Massachusetts'],
          correctAnswer: 'California',
          explanation: 'California is the only U.S. state that mandates minimum nurse-to-patient ratios by unit type, enacted through AB 394 in 1999 with implementation in 2004.',
          difficulty: 1,
          tags: ['staffing-ratios', 'regulation', 'california']
        },
        {
          kind: 'question',
          id: 'd3-wp-q7',
          type: 'matching',
          prompt: 'Match each workforce metric to its formula.',
          matchPairs: [
            { term: 'Vacancy Rate', definition: '(Open Positions / Budgeted Positions) x 100' },
            { term: 'Turnover Rate', definition: '(Separations / Avg Headcount) x 100' },
            { term: 'FTE', definition: 'Total Hours Worked / 2,080' },
            { term: 'Cost per Hire', definition: 'Total Recruitment Costs / Number of Hires' }
          ],
          correctAnswer: ['Vacancy Rate:(Open Positions / Budgeted Positions) x 100', 'Turnover Rate:(Separations / Avg Headcount) x 100', 'FTE:Total Hours Worked / 2,080', 'Cost per Hire:Total Recruitment Costs / Number of Hires'],
          explanation: 'Each workforce metric has a specific formula that enables standardized measurement across departments and organizations.',
          difficulty: 2,
          tags: ['workforce-metrics', 'formulas', 'calculations']
        },
        {
          kind: 'question',
          id: 'd3-wp-q8',
          type: 'true-false',
          prompt: 'Workforce pipeline development programs typically deliver ROI within the first 6 months of implementation.',
          correctAnswer: 'false',
          explanation: 'Pipeline programs such as clinical affiliations, scholarship programs, and grow-your-own initiatives typically take 2-4 years to mature before delivering significant returns.',
          difficulty: 2,
          tags: ['pipeline-development', 'roi', 'strategy']
        },
        {
          kind: 'question',
          id: 'd3-wp-q9',
          type: 'multiple-choice',
          prompt: 'What is the approximate national average turnover rate for registered nurses?',
          options: ['5-10%', '10-14%', '18-22%', '30-35%'],
          correctAnswer: '18-22%',
          explanation: 'The national average RN turnover rate is approximately 18-22%, though it varies significantly by specialty, geography, and organizational factors.',
          difficulty: 2,
          tags: ['turnover', 'benchmarks', 'nursing']
        },
        {
          kind: 'question',
          id: 'd3-wp-q10',
          type: 'scenario',
          prompt: 'As the CNO of a 300-bed hospital, you notice the ICU vacancy rate has climbed to 18% and the average time-to-fill is 75 days. What should be your first strategic action?',
          scenarioContext: 'Your hospital is in a mid-sized city with two competing health systems. The ICU has 40 budgeted RN positions. Travel nurse costs have increased 40% in the past year. A local university graduates 60 BSN students per year.',
          options: [
            'Immediately increase sign-on bonuses to $20,000',
            'Conduct a root cause analysis of ICU separations and develop a targeted retention and recruitment plan',
            'Convert all vacant positions to travel nurse contracts',
            'Reduce ICU bed capacity to match current staffing'
          ],
          correctAnswer: 'Conduct a root cause analysis of ICU separations and develop a targeted retention and recruitment plan',
          explanation: 'Before spending on recruitment or reducing capacity, leaders must understand why nurses are leaving. A root cause analysis may reveal issues like scheduling, leadership, or compensation that can be addressed to improve both retention and recruitment.',
          difficulty: 3,
          tags: ['strategic-planning', 'vacancy', 'icu', 'leadership']
        },
        {
          kind: 'question',
          id: 'd3-wp-q11',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a productive or non-productive hour type.',
          categories: [
            { name: 'Productive Hours', items: ['Direct patient care', 'Charge nurse duties', 'Clinical documentation', 'Patient education'] },
            { name: 'Non-Productive Hours', items: ['Paid time off', 'Sick leave', 'New employee orientation', 'Jury duty'] }
          ],
          correctAnswer: ['Direct patient care:Productive Hours', 'Charge nurse duties:Productive Hours', 'Clinical documentation:Productive Hours', 'Patient education:Productive Hours', 'Paid time off:Non-Productive Hours', 'Sick leave:Non-Productive Hours', 'New employee orientation:Non-Productive Hours', 'Jury duty:Non-Productive Hours'],
          explanation: 'Productive hours directly contribute to patient care operations, while non-productive hours are paid time when the employee is not available for work duties.',
          difficulty: 1,
          tags: ['productive-hours', 'non-productive-hours', 'fte']
        },
        {
          kind: 'question',
          id: 'd3-wp-q12',
          type: 'multiple-choice',
          prompt: 'Which analytics approach best supports long-term workforce planning?',
          options: [
            'Tracking daily overtime hours',
            'Predictive modeling using census trends, retirement eligibility, and turnover risk',
            'Monthly headcount reports',
            'Annual employee satisfaction surveys'
          ],
          correctAnswer: 'Predictive modeling using census trends, retirement eligibility, and turnover risk',
          explanation: 'Predictive modeling integrates multiple data sources to forecast future workforce needs, enabling proactive planning rather than reactive gap-filling.',
          difficulty: 3,
          tags: ['workforce-analytics', 'predictive-modeling', 'strategy']
        }
      ]
    }
  ]
};
