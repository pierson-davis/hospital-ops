import type { Topic } from '../../types';

export const nursingOperations: Topic = {
  id: 'd1-nursing-operations',
  domainId: 'clinical-operations',
  title: 'Nursing Operations & Staffing Models',
  description:
    'Nurse-to-patient ratios, acuity-based staffing, float pools, Magnet designation, and NDNQI quality metrics.',
  lessons: [
    {
      id: 'd1-no-learn',
      topicId: 'd1-nursing-operations',
      title: 'Nursing Operations & Staffing Models',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd1-no-s1',
          title: 'Nursing as the Backbone of Hospital Operations',
          content:
            'Nursing represents the largest workforce segment in hospitals, typically comprising 25-30% of total operating expenses. Nurse staffing levels directly impact patient outcomes, safety event rates, and patient satisfaction scores. Research consistently demonstrates that higher nurse staffing is associated with lower mortality, fewer falls, and reduced hospital-acquired infections.',
          visual: {
            type: 'list',
            items: [
              'Nurses comprise 25-30% of hospital operating budget',
              'Staffing directly correlates with patient mortality rates',
              'Inadequate staffing increases falls, infections, and pressure injuries',
              'Nurse satisfaction and retention affect organizational performance',
              'RN hours per patient day (HPPD) is the primary staffing metric',
            ],
          },
          keyTakeaway:
            'Nurse staffing levels directly impact patient safety, clinical outcomes, and hospital financial performance.',
        },
        {
          kind: 'slide',
          id: 'd1-no-s2',
          title: 'Nurse-to-Patient Ratios',
          content:
            'Nurse-to-patient ratios define the maximum number of patients assigned to each nurse. California is the only state with mandated minimum ratios, while most states allow hospitals to set their own staffing levels. The appropriate ratio varies by unit type, patient acuity, and shift. Evidence shows that each additional patient per nurse above optimal levels increases mortality risk by 7%.',
          visual: {
            type: 'table',
            headers: ['Unit Type', 'Typical Ratio', 'California Mandate', 'Evidence-Based Target'],
            rows: [
              ['ICU', '1:1 or 1:2', '1:2', '1:1 for unstable patients'],
              ['Step-Down/Telemetry', '1:3 or 1:4', '1:4', '1:3 for high-acuity'],
              ['Med-Surg', '1:4 to 1:6', '1:5', '1:4 optimal; > 1:6 increases risk'],
              ['ED', '1:3 to 1:5', '1:4', 'Varies by acuity mix'],
              ['Labor & Delivery', '1:1 to 1:2', '1:2', '1:1 during active labor'],
              ['Postpartum', '1:3 to 1:4', '1:4', '1:3 for mother-baby couplets'],
            ],
          },
          keyTakeaway:
            'Each additional patient per nurse beyond optimal ratios increases the 30-day mortality risk by approximately 7%.',
        },
        {
          kind: 'slide',
          id: 'd1-no-s3',
          title: 'Acuity-Based Staffing',
          content:
            'Acuity-based staffing adjusts nurse assignments based on patient complexity rather than using fixed ratios. Patient classification systems quantify care needs using factors like mobility, medication complexity, monitoring requirements, and cognitive status. This approach ensures that high-acuity patients receive more nursing time while maintaining equitable workload distribution.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Fixed Ratio Staffing',
              items: [
                'Same ratio regardless of patient acuity',
                'Simple to implement and schedule',
                'May under-staff for complex patients',
                'May over-staff for stable patients',
              ],
            },
            right: {
              label: 'Acuity-Based Staffing',
              items: [
                'Assignments based on patient classification scores',
                'Requires patient classification system',
                'Optimizes nurse workload distribution',
                'Adjusts dynamically as acuity changes',
              ],
            },
          },
          keyTakeaway:
            'Acuity-based staffing matches nursing resources to patient complexity, optimizing both outcomes and workforce efficiency.',
        },
        {
          kind: 'slide',
          id: 'd1-no-s4',
          title: 'Hours Per Patient Day (HPPD)',
          content:
            'Hours Per Patient Day (HPPD) is the primary metric for measuring nursing resource allocation. It calculates the total productive nursing hours divided by patient days for a given period. HPPD includes RN, LPN, and nursing assistant hours and is benchmarked against peer institutions using databases such as NDNQI.',
          visual: {
            type: 'formula',
            expression: 'HPPD = Total Productive Nursing Hours / Patient Days',
            variables: {
              'Total Productive Nursing Hours': 'Sum of all direct-care nursing staff hours worked',
              'Patient Days': 'Total midnight census counts for the period',
              HPPD: 'Varies by unit type; ICU typically 18-24 HPPD, Med-Surg 8-12 HPPD',
            },
          },
          keyTakeaway:
            'HPPD is the standard nursing staffing metric, benchmarked by unit type against national databases like NDNQI.',
        },
        {
          kind: 'slide',
          id: 'd1-no-s5',
          title: 'Float Pools and Flexible Staffing',
          content:
            'Float pools are groups of nurses trained to work across multiple units to cover census fluctuations, call-ins, and vacancies. Effective float pools require cross-training, competency validation, and equitable float assignment policies. Resource teams and traveler contracts supplement float pools during sustained shortages or seasonal surges.',
          visual: {
            type: 'table',
            headers: ['Staffing Resource', 'Cost Level', 'Flexibility', 'Best Use'],
            rows: [
              ['Core Staff (Unit-Based)', 'Lowest', 'Low (single unit)', 'Baseline staffing for predictable census'],
              ['Float Pool', 'Moderate', 'High (multiple units)', 'Census fluctuations and call-ins'],
              ['Per Diem / PRN', 'Moderate-High', 'Moderate', 'Weekend and holiday coverage'],
              ['Travel Nurses', 'Highest', 'High', 'Sustained vacancies and seasonal surges'],
              ['Agency / Temp', 'Highest', 'High', 'Urgent short-term gaps'],
            ],
          },
          keyTakeaway:
            'A tiered staffing model combining core staff, float pools, per diem, and travelers balances cost with flexibility.',
        },
        {
          kind: 'slide',
          id: 'd1-no-s6',
          title: 'Magnet Designation',
          content:
            'Magnet designation from the American Nurses Credentialing Center (ANCC) is the highest recognition for nursing excellence. Magnet hospitals demonstrate superior nursing practice, structural empowerment, and transformational leadership. Only about 9% of U.S. hospitals hold Magnet designation, which is associated with better patient outcomes and lower nurse turnover.',
          visual: {
            type: 'list',
            items: [
              'Transformational Leadership: visionary nursing leadership',
              'Structural Empowerment: shared governance, professional development',
              'Exemplary Professional Practice: evidence-based care models',
              'New Knowledge, Innovation, and Improvements: research and quality improvement',
              'Empirical Outcomes: measurable results in patient and nurse outcomes',
            ],
          },
          keyTakeaway:
            'Magnet designation recognizes nursing excellence and is associated with better patient outcomes and lower nurse turnover.',
        },
        {
          kind: 'slide',
          id: 'd1-no-s7',
          title: 'NDNQI and Nursing Quality Metrics',
          content:
            'The National Database of Nursing Quality Indicators (NDNQI) provides unit-level benchmarking for nurse-sensitive quality measures. Hospitals submit quarterly data on staffing, patient outcomes, and nurse satisfaction. NDNQI data enables comparison against peer units by bed size, teaching status, and Magnet designation.',
          visual: {
            type: 'table',
            headers: ['NDNQI Measure', 'Category', 'Target Direction'],
            rows: [
              ['Falls per 1,000 patient days', 'Patient Safety', 'Lower is better'],
              ['Hospital-Acquired Pressure Injuries (HAPI)', 'Patient Safety', 'Lower is better'],
              ['CAUTI rate per 1,000 catheter days', 'Infection', 'Lower is better'],
              ['CLABSI rate per 1,000 line days', 'Infection', 'Lower is better'],
              ['RN Satisfaction / Practice Environment', 'Workforce', 'Higher is better'],
              ['Nursing Hours Per Patient Day', 'Staffing', 'Match benchmark by unit type'],
            ],
          },
          keyTakeaway:
            'NDNQI enables unit-level benchmarking of nurse-sensitive indicators to drive quality improvement and staffing decisions.',
        },
        {
          kind: 'slide',
          id: 'd1-no-s8',
          title: 'Nurse Retention and Workforce Planning',
          content:
            'Nurse turnover costs $40,000-$65,000 per RN replacement. High turnover increases overtime costs, reliance on temporary staff, and patient safety risks. Evidence-based retention strategies include competitive compensation, nurse residency programs, shared governance, and work-life balance initiatives. Workforce planning models project staffing needs 1-5 years ahead based on census forecasts, retirement projections, and turnover trends.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Turnover Drivers',
              items: [
                'Inadequate staffing and high workload',
                'Lack of professional development',
                'Poor leadership and communication',
                'Workplace violence and burnout',
              ],
            },
            right: {
              label: 'Retention Strategies',
              items: [
                'Competitive compensation and benefits',
                'Nurse residency programs for new graduates',
                'Shared governance and voice in decisions',
                'Wellness programs and flexible scheduling',
              ],
            },
          },
          keyTakeaway:
            'Each RN turnover costs $40,000-$65,000; retention strategies focusing on compensation, development, and governance reduce costly attrition.',
        },
      ],
    },
    {
      id: 'd1-no-practice',
      topicId: 'd1-nursing-operations',
      title: 'Nursing Operations & Staffing Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd1-no-q1',
          type: 'multiple-choice',
          prompt: 'What percentage of total hospital operating expenses does nursing typically represent?',
          options: ['25-30%', '10-15%', '40-50%', '5-10%'],
          correctAnswer: '25-30%',
          explanation:
            'Nursing is the largest single expense in hospital operations, typically comprising 25-30% of total operating costs. This makes staffing optimization critical to financial performance.',
          difficulty: 1,
          tags: ['nursing-costs', 'budget', 'workforce'],
        },
        {
          kind: 'question',
          id: 'd1-no-q2',
          type: 'multiple-choice',
          prompt: 'Which state is the only one with mandated minimum nurse-to-patient ratios?',
          options: ['California', 'New York', 'Massachusetts', 'Oregon'],
          correctAnswer: 'California',
          explanation:
            'California enacted the first and only statewide mandated minimum nurse-to-patient ratios in 2004. Other states have various staffing regulations but not specific ratio mandates.',
          difficulty: 1,
          tags: ['ratios', 'california', 'legislation'],
        },
        {
          kind: 'question',
          id: 'd1-no-q3',
          type: 'multiple-choice',
          prompt: 'A med-surg unit had 960 productive nursing hours last week. The unit had 120 patient days. What is the HPPD?',
          options: ['8.0', '6.5', '10.0', '12.0'],
          correctAnswer: '8.0',
          explanation:
            'HPPD = Total Productive Nursing Hours / Patient Days = 960 / 120 = 8.0 hours per patient day. This is within the typical med-surg range of 8-12 HPPD.',
          difficulty: 2,
          tags: ['hppd', 'calculations', 'staffing'],
        },
        {
          kind: 'question',
          id: 'd1-no-q4',
          type: 'multiple-choice',
          prompt: 'Research shows that each additional patient per nurse beyond optimal levels increases 30-day mortality risk by approximately what percentage?',
          options: ['7%', '3%', '15%', '25%'],
          correctAnswer: '7%',
          explanation:
            'Landmark research by Aiken et al. demonstrated that each additional patient per nurse above optimal staffing levels increases the odds of 30-day mortality by approximately 7%.',
          difficulty: 2,
          tags: ['mortality', 'staffing', 'evidence-based'],
        },
        {
          kind: 'question',
          id: 'd1-no-q5',
          type: 'multiple-choice',
          prompt: 'What is the estimated cost of replacing a single RN who leaves the organization?',
          options: ['$40,000-$65,000', '$10,000-$15,000', '$100,000-$150,000', '$5,000-$10,000'],
          correctAnswer: '$40,000-$65,000',
          explanation:
            'RN replacement costs $40,000-$65,000 when factoring in recruitment, orientation, training, temporary coverage, and reduced productivity during the new hire ramp-up period.',
          difficulty: 1,
          tags: ['turnover', 'costs', 'retention'],
        },
        {
          kind: 'question',
          id: 'd1-no-q6',
          type: 'multiple-choice',
          prompt: 'Approximately what percentage of U.S. hospitals hold Magnet designation?',
          options: ['About 9%', 'About 25%', 'About 50%', 'About 2%'],
          correctAnswer: 'About 9%',
          explanation:
            'Only about 9% of U.S. hospitals hold ANCC Magnet designation, making it a prestigious distinction that signals nursing excellence and organizational commitment.',
          difficulty: 2,
          tags: ['magnet', 'ancc', 'designation'],
        },
        {
          kind: 'question',
          id: 'd1-no-q7',
          type: 'true-false',
          prompt: 'Acuity-based staffing assigns the same number of patients to each nurse regardless of patient complexity.',
          correctAnswer: 'false',
          explanation:
            'Acuity-based staffing adjusts nurse assignments based on patient complexity using classification systems. Fixed ratio staffing assigns the same number regardless of acuity.',
          difficulty: 1,
          tags: ['acuity', 'staffing', 'models'],
        },
        {
          kind: 'question',
          id: 'd1-no-q8',
          type: 'true-false',
          prompt: 'Magnet designation is associated with better patient outcomes and lower nurse turnover.',
          correctAnswer: 'true',
          explanation:
            'Research consistently shows that Magnet hospitals have better patient outcomes (lower mortality, fewer falls) and lower nurse turnover compared to non-Magnet hospitals.',
          difficulty: 1,
          tags: ['magnet', 'outcomes', 'turnover'],
        },
        {
          kind: 'question',
          id: 'd1-no-q9',
          type: 'fill-blank',
          prompt: 'The typical ICU HPPD (hours per patient day) benchmark is ____-____ hours.',
          correctAnswer: '18-24',
          explanation:
            'ICU HPPD is typically 18-24 hours per patient day, reflecting the intensive monitoring and care requirements. This compares to 8-12 HPPD for med-surg units.',
          difficulty: 2,
          tags: ['hppd', 'icu', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd1-no-q10',
          type: 'matching',
          prompt: 'Match each Magnet component with its description.',
          matchPairs: [
            { term: 'Transformational Leadership', definition: 'Visionary nursing leadership that advocates for staff and patients' },
            { term: 'Structural Empowerment', definition: 'Shared governance and professional development opportunities' },
            { term: 'Exemplary Professional Practice', definition: 'Evidence-based care models and interdisciplinary collaboration' },
            { term: 'New Knowledge and Innovation', definition: 'Research contributions and quality improvement initiatives' },
          ],
          correctAnswer: ['Transformational Leadership', 'Structural Empowerment', 'Exemplary Professional Practice', 'New Knowledge and Innovation'],
          explanation:
            'The five Magnet model components (including Empirical Outcomes) form the framework for evaluating nursing excellence in Magnet designation.',
          difficulty: 2,
          tags: ['magnet', 'components', 'matching'],
        },
        {
          kind: 'question',
          id: 'd1-no-q11',
          type: 'drag-drop',
          prompt: 'Categorize each staffing resource by its cost level.',
          categories: [
            {
              name: 'Lower Cost',
              items: ['Core unit-based staff', 'Internal float pool', 'Per diem / PRN nurses'],
            },
            {
              name: 'Higher Cost',
              items: ['Travel nurse contracts', 'External agency / temp staff', 'Mandatory overtime'],
            },
          ],
          correctAnswer: ['Lower Cost', 'Higher Cost'],
          explanation:
            'A tiered staffing strategy prioritizes lower-cost internal resources (core staff, float pool) and reserves higher-cost external resources (travelers, agency) for sustained shortages.',
          difficulty: 2,
          tags: ['staffing', 'costs', 'categorization'],
        },
        {
          kind: 'question',
          id: 'd1-no-q12',
          type: 'scenario',
          prompt: 'What is the most appropriate immediate action?',
          scenarioContext:
            'A 36-bed med-surg unit has been running at 1:7 nurse-to-patient ratios on night shifts for the past 3 months due to 6 RN vacancies. NDNQI data shows patient falls have increased from 2.1 to 4.8 per 1,000 patient days (benchmark: 3.0). Nurse satisfaction scores have dropped from the 65th to the 28th percentile. Three additional nurses have submitted resignation notices citing unsafe workload.',
          options: [
            'Immediately engage float pool and per diem nurses to reduce ratios to 1:5, while launching aggressive recruitment and retention initiatives',
            'Mandate overtime for existing staff to cover the gaps',
            'Close 12 beds to reduce the census and improve ratios',
            'Accept the higher ratios as temporary until recruitment catches up',
          ],
          correctAnswer: 'Immediately engage float pool and per diem nurses to reduce ratios to 1:5, while launching aggressive recruitment and retention initiatives',
          explanation:
            'The 1:7 ratio is causing measurable harm (falls nearly doubled) and accelerating turnover (3 more resignations). Immediate supplemental staffing addresses safety while parallel recruitment prevents further deterioration. Mandatory overtime would worsen turnover, and closing beds reduces revenue.',
          difficulty: 3,
          tags: ['scenario', 'staffing', 'safety', 'retention'],
        },
      ],
    },
  ],
};
