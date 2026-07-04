import type { Topic } from '../../types';

export const clinicalQualityMetrics: Topic = {
  id: 'd6-clinical-quality-metrics',
  domainId: 'quality-safety',
  title: 'Clinical Quality Metrics & Core Measures',
  description:
    'CMS quality programs including Hospital VBP, HRRP, and HAC Reduction, Leapfrog Hospital Survey, CMS Star Ratings, publicly reported measures, and NQF-endorsed measures.',
  lessons: [
    {
      id: 'd6-clinical-quality-metrics-learn',
      topicId: 'd6-clinical-quality-metrics',
      title: 'Clinical Quality Metrics & Core Measures',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd6-cqm-s1',
          title: 'The Landscape of Healthcare Quality Measurement',
          content:
            'Healthcare quality measurement has evolved from voluntary reporting to mandatory public accountability. CMS, The Joint Commission, Leapfrog, and state agencies all require quality data. Measures are increasingly tied to financial incentives and penalties, making quality performance a strategic priority for hospital operations leaders.',
          visual: {
            type: 'list',
            items: [
              'Quality measurement shifted from voluntary to mandatory over two decades',
              'Financial incentives and penalties now tied to performance',
              'Multiple programs create a complex reporting landscape',
              'Public transparency drives consumer choice and reputation',
              'Operations leaders must understand the financial implications of quality scores',
            ],
          },
          keyTakeaway:
            'Quality measurement is now mandatory, financially consequential, and publicly transparent, making it a core operations priority.',
        },
        {
          kind: 'slide',
          id: 'd6-cqm-s2',
          title: 'CMS Hospital Value-Based Purchasing (VBP)',
          content:
            'Hospital VBP adjusts Medicare payments based on quality performance. Hospitals can earn bonuses or face penalties of up to 2% of base DRG payments. The program evaluates four domains: clinical outcomes, person and community engagement (HCAHPS), safety, and efficiency/cost reduction. Scores are based on both achievement (vs. benchmark) and improvement (vs. own baseline).',
          visual: {
            type: 'table',
            headers: ['VBP Domain', 'Weight', 'Key Measures'],
            rows: [
              ['Clinical Outcomes', '25%', 'Mortality (AMI, HF, pneumonia, COPD, CABG)'],
              ['Person & Community Engagement', '25%', 'HCAHPS survey dimensions'],
              ['Safety', '25%', 'HAIs (CLABSI, CAUTI, SSI, MRSA, CDI), PSI-90'],
              ['Efficiency & Cost Reduction', '25%', 'Medicare spending per beneficiary (MSPB)'],
            ],
          },
          keyTakeaway:
            'Hospital VBP ties up to 2% of Medicare base DRG payments to performance across four equally weighted domains.',
        },
        {
          kind: 'slide',
          id: 'd6-cqm-s3',
          title: 'Hospital Readmissions Reduction Program (HRRP)',
          content:
            'HRRP penalizes hospitals with excess 30-day readmission rates for specified conditions. Penalties can reach up to 3% of total Medicare base DRG payments. The program now includes a peer grouping adjustment based on the proportion of dual-eligible patients to address socioeconomic factors. Conditions include AMI, heart failure, pneumonia, COPD, hip/knee arthroplasty, and CABG.',
          visual: {
            type: 'comparison',
            left: {
              label: 'HRRP Penalty Conditions',
              items: [
                'Acute myocardial infarction (AMI)',
                'Heart failure (HF)',
                'Pneumonia',
                'COPD',
                'Total hip/knee arthroplasty (THA/TKA)',
                'Coronary artery bypass graft (CABG)',
              ],
            },
            right: {
              label: 'Key Program Features',
              items: [
                'Maximum penalty: 3% of base DRG payments',
                '30-day all-cause readmission measure',
                'Peer grouping for dual-eligible proportion',
                'Based on excess readmission ratio (ERR)',
                'Performance period ~3 years of discharge data',
              ],
            },
          },
          keyTakeaway:
            'HRRP penalizes hospitals up to 3% of Medicare payments for excess 30-day readmissions across six conditions.',
        },
        {
          kind: 'slide',
          id: 'd6-cqm-s4',
          title: 'Hospital-Acquired Condition (HAC) Reduction Program',
          content:
            'The HAC Reduction Program penalizes the worst-performing quartile of hospitals with a 1% payment reduction across all Medicare DRG payments. It uses two measure domains: CMS Patient Safety and Adverse Events Composite (modified PSI-90) and CDC HAI measures reported through NHSN. Being in the bottom quartile on the Total HAC Score triggers the penalty.',
          visual: {
            type: 'table',
            headers: ['Domain', 'Measures Included'],
            rows: [
              ['CMS PSI-90 Composite', 'Pressure ulcers, falls, post-op complications, perioperative events'],
              ['CDC HAI Measures', 'CLABSI, CAUTI, SSI (colon, hysterectomy), MRSA bacteremia, C. difficile'],
            ],
          },
          keyTakeaway:
            'The HAC Reduction Program penalizes the worst 25% of hospitals with a 1% across-the-board Medicare payment cut.',
        },
        {
          kind: 'slide',
          id: 'd6-cqm-s5',
          title: 'Leapfrog Hospital Survey & Safety Grades',
          content:
            'The Leapfrog Group is an employer-led coalition that publishes hospital safety grades (A through F) twice yearly. The voluntary Leapfrog Hospital Survey assesses evidence-based practices including computerized physician order entry (CPOE), ICU physician staffing, bar-code medication administration, and safe surgery practices. Grades are publicly available and influence employer contracting.',
          visual: {
            type: 'list',
            items: [
              'Safety grades published spring and fall (A through F)',
              'Based on 28+ national performance measures',
              'Includes CPOE, bar-code medication administration, ICU staffing',
              'Evaluates safe surgery practices and maternity care',
              'Employer coalitions use grades for network decisions',
              'Publicly available at hospitalsafetygrade.org',
            ],
          },
          keyTakeaway:
            'Leapfrog publishes biannual hospital safety grades (A-F) that influence employer contracting and public reputation.',
        },
        {
          kind: 'slide',
          id: 'd6-cqm-s6',
          title: 'CMS Star Ratings',
          content:
            'CMS publishes Overall Hospital Quality Star Ratings (1-5 stars) on Hospital Compare. Stars synthesize performance across five groups: mortality, safety of care, readmission, patient experience, and timely/effective care. The methodology uses latent variable modeling to combine measures within groups, then assigns star ratings based on clustering. Star ratings impact consumer choice and organizational reputation.',
          visual: {
            type: 'table',
            headers: ['Star Rating Group', 'Example Measures'],
            rows: [
              ['Mortality', '30-day mortality for AMI, HF, pneumonia, COPD, stroke, CABG'],
              ['Safety of Care', 'HAIs, PSI-90 composite'],
              ['Readmission', '30-day readmission, excess days in acute care'],
              ['Patient Experience', 'HCAHPS survey composites'],
              ['Timely & Effective Care', 'ED throughput, immunization, stroke care'],
            ],
          },
          keyTakeaway:
            'CMS Star Ratings (1-5) synthesize five performance groups into a single public rating that impacts consumer choice.',
        },
        {
          kind: 'slide',
          id: 'd6-cqm-s7',
          title: 'National Quality Forum (NQF) & Measure Endorsement',
          content:
            'The National Quality Forum (NQF) is a nonprofit that endorses quality measures through a consensus-based process. NQF endorsement indicates a measure is evidence-based, scientifically sound, feasible, and useful. CMS and other payers preferentially use NQF-endorsed measures in their programs. The endorsement process evaluates importance, scientific acceptability, feasibility, and usability.',
          visual: {
            type: 'list',
            items: [
              'NQF endorsement is the gold standard for quality measures',
              'Consensus-based process includes public comment',
              'Criteria: importance, scientific acceptability, feasibility, usability',
              'CMS prefers NQF-endorsed measures for payment programs',
              'Endorsement must be maintained through periodic review',
            ],
            ordered: true,
          },
          keyTakeaway:
            'NQF endorsement is the gold standard for quality measures, indicating evidence-based validity and driving adoption by CMS programs.',
        },
        {
          kind: 'slide',
          id: 'd6-cqm-s8',
          title: 'Navigating the Quality Program Landscape',
          content:
            'Hospital leaders must track multiple overlapping quality programs simultaneously. VBP, HRRP, and HAC Reduction each carry financial penalties that can compound. Many measures overlap across programs (e.g., HAIs appear in VBP and HAC Reduction). A unified quality strategy aligned with operational priorities prevents duplicative effort and maximizes performance across all programs.',
          visual: {
            type: 'formula',
            expression: 'Max Combined Penalty = VBP (2%) + HRRP (3%) + HAC (1%) = 6% of Medicare payments',
            variables: {
              'VBP': 'Up to 2% penalty or bonus on base DRG payments',
              'HRRP': 'Up to 3% penalty on base DRG payments',
              'HAC': '1% penalty on all DRG payments for bottom quartile',
            },
          },
          keyTakeaway:
            'Combined CMS quality penalties can reach 6% of Medicare payments, requiring a unified strategy across all programs.',
        },
      ],
    },
    {
      id: 'd6-clinical-quality-metrics-practice',
      topicId: 'd6-clinical-quality-metrics',
      title: 'Clinical Quality Metrics Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd6-cqm-q1',
          type: 'multiple-choice',
          prompt: 'What is the maximum penalty under the Hospital Readmissions Reduction Program (HRRP)?',
          options: ['1% of base DRG payments', '2% of base DRG payments', '3% of base DRG payments', '5% of base DRG payments'],
          correctAnswer: 2,
          explanation:
            'HRRP can penalize hospitals up to 3% of their total Medicare base DRG payments for excess readmissions.',
          difficulty: 1,
          tags: ['hrrp', 'penalties'],
        },
        {
          kind: 'question',
          id: 'd6-cqm-q2',
          type: 'multiple-choice',
          prompt: 'The HAC Reduction Program penalizes which group of hospitals?',
          options: [
            'All hospitals with any HACs',
            'The worst-performing 10%',
            'The worst-performing 25%',
            'The worst-performing 50%',
          ],
          correctAnswer: 2,
          explanation:
            'The HAC Reduction Program imposes a 1% payment reduction on hospitals in the worst-performing quartile (bottom 25%) based on their Total HAC Score.',
          difficulty: 1,
          tags: ['hac', 'penalties'],
        },
        {
          kind: 'question',
          id: 'd6-cqm-q3',
          type: 'true-false',
          prompt:
            'Hospital VBP scores are based solely on achievement relative to a national benchmark.',
          options: ['True', 'False'],
          correctAnswer: 1,
          explanation:
            'VBP scoring considers both achievement (performance vs. national benchmark) and improvement (performance vs. the hospital\'s own baseline). The higher of the two scores is used.',
          difficulty: 2,
          tags: ['vbp', 'scoring'],
        },
        {
          kind: 'question',
          id: 'd6-cqm-q4',
          type: 'multiple-choice',
          prompt: 'How many groups of measures contribute to CMS Overall Hospital Star Ratings?',
          options: ['3', '4', '5', '7'],
          correctAnswer: 2,
          explanation:
            'CMS Star Ratings synthesize five groups: mortality, safety of care, readmission, patient experience, and timely/effective care.',
          difficulty: 1,
          tags: ['star-ratings', 'cms'],
        },
        {
          kind: 'question',
          id: 'd6-cqm-q5',
          type: 'matching',
          prompt: 'Match each CMS quality program to its maximum financial impact.',
          matchPairs: [
            { term: 'Hospital VBP', definition: 'Up to 2% penalty or bonus' },
            { term: 'HRRP', definition: 'Up to 3% penalty only' },
            { term: 'HAC Reduction', definition: '1% penalty for bottom quartile' },
          ],
          correctAnswer: [
            'Up to 2% penalty or bonus',
            'Up to 3% penalty only',
            '1% penalty for bottom quartile',
          ],
          explanation:
            'VBP can provide bonuses or penalties (up to 2%), HRRP is penalty-only (up to 3%), and HAC Reduction is a flat 1% penalty for the bottom quartile.',
          difficulty: 2,
          tags: ['cms-programs', 'financial-impact'],
        },
        {
          kind: 'question',
          id: 'd6-cqm-q6',
          type: 'multiple-choice',
          prompt:
            'Which organization endorses quality measures through a consensus-based process that CMS preferentially uses?',
          options: [
            'The Joint Commission',
            'National Quality Forum (NQF)',
            'Leapfrog Group',
            'AHRQ',
          ],
          correctAnswer: 1,
          explanation:
            'The National Quality Forum (NQF) endorses quality measures through a rigorous consensus process. CMS preferentially adopts NQF-endorsed measures for its payment programs.',
          difficulty: 1,
          tags: ['nqf', 'endorsement'],
        },
        {
          kind: 'question',
          id: 'd6-cqm-q7',
          type: 'fill-blank',
          prompt:
            'Leapfrog publishes hospital safety grades ranging from A through ________.',
          correctAnswer: 'F',
          explanation:
            'Leapfrog Hospital Safety Grades range from A (best) through F (worst) and are published twice yearly.',
          difficulty: 1,
          tags: ['leapfrog', 'safety-grades'],
        },
        {
          kind: 'question',
          id: 'd6-cqm-q8',
          type: 'true-false',
          prompt:
            'The HRRP now includes a peer grouping adjustment based on the proportion of dual-eligible patients.',
          options: ['True', 'False'],
          correctAnswer: 0,
          explanation:
            'Congress mandated a peer grouping adjustment in HRRP to address concerns about socioeconomic factors. Hospitals are compared to peers with similar proportions of dual-eligible (Medicare-Medicaid) patients.',
          difficulty: 2,
          tags: ['hrrp', 'dual-eligible'],
        },
        {
          kind: 'question',
          id: 'd6-cqm-q9',
          type: 'scenario',
          scenarioContext:
            'A 400-bed community hospital received a 1.5% HRRP penalty, landed in the bottom quartile for HAC Reduction, and scored below the VBP benchmark. The CFO asks you to calculate the total potential penalty exposure.',
          prompt: 'What is the maximum combined CMS quality penalty this hospital could face?',
          options: [
            '3.5% of Medicare payments',
            '4.5% of Medicare payments',
            '6% of Medicare payments',
            '7% of Medicare payments',
          ],
          correctAnswer: 2,
          explanation:
            'The maximum combined penalties are VBP (2%) + HRRP (3%) + HAC Reduction (1%) = 6% of Medicare base DRG payments.',
          difficulty: 3,
          tags: ['cms-programs', 'penalties', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd6-cqm-q10',
          type: 'multiple-choice',
          prompt:
            'Which VBP domain includes HCAHPS survey measures?',
          options: [
            'Clinical Outcomes',
            'Person & Community Engagement',
            'Safety',
            'Efficiency & Cost Reduction',
          ],
          correctAnswer: 1,
          explanation:
            'HCAHPS measures fall under the Person and Community Engagement domain, which accounts for 25% of the total VBP score.',
          difficulty: 2,
          tags: ['vbp', 'hcahps'],
        },
        {
          kind: 'question',
          id: 'd6-cqm-q11',
          type: 'drag-drop',
          prompt: 'Categorize these measures into the correct CMS program.',
          categories: [
            {
              name: 'Hospital VBP',
              items: ['MSPB (Medicare spending per beneficiary)', 'HCAHPS composites'],
            },
            {
              name: 'HRRP',
              items: ['30-day readmission for heart failure', '30-day readmission for pneumonia'],
            },
          ],
          correctAnswer: ['MSPB (Medicare spending per beneficiary)', 'HCAHPS composites', '30-day readmission for heart failure', '30-day readmission for pneumonia'],
          explanation:
            'MSPB and HCAHPS are VBP measures (efficiency and engagement domains). Condition-specific 30-day readmission rates are HRRP measures.',
          difficulty: 2,
          tags: ['cms-programs', 'measures'],
        },
        {
          kind: 'question',
          id: 'd6-cqm-q12',
          type: 'multiple-choice',
          prompt: 'How often does Leapfrog publish hospital safety grades?',
          options: ['Annually', 'Twice per year', 'Quarterly', 'Monthly'],
          correctAnswer: 1,
          explanation:
            'Leapfrog publishes hospital safety grades twice per year, typically in spring and fall.',
          difficulty: 1,
          tags: ['leapfrog', 'frequency'],
        },
      ],
    },
  ],
};
