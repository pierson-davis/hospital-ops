import type { Topic } from '../../types';

export const valueBasedCare: Topic = {
  id: 'd4-value-based-care',
  domainId: 'revenue-cycle',
  title: 'Value-Based Care & Alternative Payment Models',
  description:
    'MIPS (quality, cost, PI, improvement activities), APMs, bundled payments (BPCI-A), ACOs (MSSP), shared savings/shared risk, quality-based incentives, and CMS Innovation Center models.',
  lessons: [
    {
      id: 'd4-value-based-care-learn',
      topicId: 'd4-value-based-care',
      title: 'Value-Based Care & Alternative Payment Models',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd4-vbc-s01',
          title: 'The Shift from Volume to Value',
          content:
            'Value-based care (VBC) represents a fundamental shift from fee-for-service (FFS) payment, which rewards volume, to payment models that reward quality, outcomes, and cost efficiency. CMS has established a goal of having all Medicare beneficiaries in accountable care relationships. The Quality Payment Program (QPP) is the primary mechanism driving this transition for physicians, while ACOs, bundled payments, and other APMs address hospital-level accountability.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Fee-for-Service',
              items: [
                'Payment per service rendered',
                'Rewards volume and intensity',
                'No accountability for outcomes',
                'Fragmented care incentives',
                'Cost growth unchecked',
              ],
            },
            right: {
              label: 'Value-Based Care',
              items: [
                'Payment linked to quality and outcomes',
                'Rewards efficiency and coordination',
                'Accountability for total cost of care',
                'Incentivizes care integration',
                'Shared savings/shared risk models',
              ],
            },
          },
          keyTakeaway:
            'The transition from volume to value is accelerating; hospitals that build value-based infrastructure now will thrive as FFS payment diminishes.',
        },
        {
          kind: 'slide',
          id: 'd4-vbc-s02',
          title: 'MIPS: Merit-based Incentive Payment System',
          content:
            'MIPS adjusts Medicare physician payments based on performance in four categories: Quality (30% weight), Cost (30%), Promoting Interoperability (25%), and Improvement Activities (15%). Physicians receive a composite score of 0-100 that determines a positive, neutral, or negative payment adjustment in the second year following the performance year. The maximum penalty is -9% and the maximum bonus varies based on available funding.',
          visual: {
            type: 'table',
            headers: ['MIPS Category', 'Weight', 'What It Measures', 'Key Metrics'],
            rows: [
              ['Quality', '30%', 'Clinical outcomes and process measures', '6 measures from MIPS measure set'],
              ['Cost', '30%', 'Medicare spending per beneficiary', 'Total per capita cost, episode-based measures'],
              ['Promoting Interoperability', '25%', 'EHR meaningful use', 'e-Prescribing, health information exchange, security'],
              ['Improvement Activities', '15%', 'Practice improvement efforts', 'Select from 100+ approved activities'],
            ],
          },
          keyTakeaway:
            'MIPS payment adjustments can significantly impact physician revenue; hospitals employing physicians must ensure robust MIPS reporting infrastructure.',
        },
        {
          kind: 'slide',
          id: 'd4-vbc-s03',
          title: 'Advanced Alternative Payment Models (APMs)',
          content:
            'Advanced APMs provide an alternative pathway under QPP that exempts qualifying participants from MIPS. Qualifying APM participants (QPs) receive a 5% incentive payment (through 2024, transitioning to higher fee schedule updates). To qualify, providers must receive a sufficient percentage of payments or see a sufficient percentage of patients through an Advanced APM. Advanced APMs require the use of certified EHR, quality measurement, and more than nominal financial risk.',
          visual: {
            type: 'list',
            items: [
              'Advanced APM requirements: certified EHR, quality measurement, more than nominal financial risk',
              'Qualifying APM Participant (QP) threshold: 75% of payments or 50% of patients through APM',
              'QP incentive: 5% bonus through 2024, then higher PFS conversion factor updates',
              'Partial QP status available at lower thresholds (50% payments or 35% patients)',
              'Examples: MSSP Enhanced Track, BPCI-A, CPC+, Direct Contracting/ACO REACH',
            ],
          },
          keyTakeaway:
            'Advanced APM participation provides a pathway to avoid MIPS reporting burden while earning incentive payments, but requires accepting meaningful financial risk.',
        },
        {
          kind: 'slide',
          id: 'd4-vbc-s04',
          title: 'ACOs and the Medicare Shared Savings Program',
          content:
            'Accountable Care Organizations (ACOs) are groups of doctors, hospitals, and other providers who voluntarily come together to provide coordinated, high-quality care to Medicare patients. The Medicare Shared Savings Program (MSSP) is the largest ACO model. ACOs that keep spending below a benchmark share the savings with Medicare. MSSP offers multiple tracks with increasing risk: upside-only (shared savings without downside risk) and two-sided risk (shared savings and shared losses).',
          visual: {
            type: 'table',
            headers: ['MSSP Element', 'Details'],
            rows: [
              ['Minimum size', '5,000 attributed Medicare beneficiaries'],
              ['Agreement period', '5 years'],
              ['Benchmark', 'Based on historical spending with regional blend'],
              ['Shared savings rate', 'Up to 75% of savings below benchmark'],
              ['Shared loss cap', '0% (one-sided) to 15% of benchmark (two-sided)'],
              ['Quality performance', '33 quality measures must be reported; affects savings share'],
              ['Minimum savings rate', '2-3.9% (varies by size and track)'],
            ],
          },
          keyTakeaway:
            'MSSP is the dominant ACO model; successful ACOs achieve 3-5% savings below benchmark, translating to millions in shared savings payments.',
        },
        {
          kind: 'slide',
          id: 'd4-vbc-s05',
          title: 'Bundled Payments: BPCI Advanced',
          content:
            'Bundled Payments for Care Improvement Advanced (BPCI-A) groups all services for a clinical episode into a single bundled payment. The episode includes the acute care stay plus 90 days post-discharge (including readmissions, SNF, home health, and physician services). CMS sets a target price based on historical spending; actual spending below the target generates savings for the participant. BPCI-A includes 34 clinical episodes covering both medical and surgical conditions.',
          visual: {
            type: 'formula',
            expression: 'Reconciliation Amount = Target Price − Actual Episode Spending − Quality Adjustment',
            variables: {
              'Target Price': 'CMS-calculated based on 3-year historical spending, risk-adjusted',
              'Actual Episode Spending': 'Total Medicare spending during the episode (acute + 90-day post-acute)',
              'Quality Adjustment': 'Bonus or penalty based on quality composite score',
            },
          },
          keyTakeaway:
            'BPCI-A success requires controlling both acute care costs and post-acute spending for 90 days after discharge, making care coordination and post-acute partnerships essential.',
        },
        {
          kind: 'slide',
          id: 'd4-vbc-s06',
          title: 'Shared Savings vs. Shared Risk',
          content:
            'Value-based contracts range from upside-only (shared savings with no downside risk) to full capitation (complete financial responsibility). As organizations take on more risk, the potential reward increases but so does the financial exposure. Risk progression typically follows a glide path: starting with upside-only shared savings, then adding downside risk (shared losses), then advancing to global or full-risk capitation.',
          visual: {
            type: 'table',
            headers: ['Risk Level', 'Upside', 'Downside', 'Typical Savings Share'],
            rows: [
              ['Pay-for-performance', 'Bonus payments', 'None or small penalty', '1-5% of payments'],
              ['Shared savings (one-sided)', 'Share of savings below benchmark', 'None', '40-50% of savings'],
              ['Shared savings/losses (two-sided)', 'Higher share of savings', 'Repayment of losses above benchmark', '50-75% of savings'],
              ['Partial capitation', 'Retain surplus above costs', 'Absorb costs above capitation', 'Full upside minus costs'],
              ['Full/global capitation', 'Maximum upside potential', 'Maximum downside exposure', 'Full financial responsibility'],
            ],
          },
          keyTakeaway:
            'Organizations should progress along the risk continuum only when they have the data infrastructure, care coordination capability, and financial reserves to manage increasing accountability.',
        },
        {
          kind: 'slide',
          id: 'd4-vbc-s07',
          title: 'Quality Measures in Value-Based Programs',
          content:
            'Quality measures in VBC programs fall into several categories: process measures (did you do the right thing?), outcome measures (did the patient get better?), patient experience (CAHPS surveys), and efficiency measures (total cost of care). CMS increasingly emphasizes outcome measures and patient-reported outcomes over process measures. Quality performance directly impacts shared savings percentages, MIPS adjustments, and star ratings for Medicare Advantage.',
          visual: {
            type: 'table',
            headers: ['Measure Type', 'Example', 'Weight Trend'],
            rows: [
              ['Process', 'Screening mammography performed', 'Decreasing'],
              ['Outcome', '30-day readmission rate', 'Increasing'],
              ['Patient experience', 'CAHPS communication scores', 'Stable'],
              ['Efficiency', 'Total per capita cost', 'Increasing'],
              ['Patient-reported outcome', 'Functional improvement after joint replacement', 'Emerging'],
              ['Digital/eCQM', 'EHR-derived quality measures', 'Increasing'],
            ],
          },
          keyTakeaway:
            'Quality measure performance directly impacts VBC revenue; organizations should invest in clinical data infrastructure and quality improvement programs aligned with payer measure sets.',
        },
        {
          kind: 'slide',
          id: 'd4-vbc-s08',
          title: 'ACO REACH and CMS Innovation Center Models',
          content:
            'The CMS Innovation Center (CMMI) tests new payment models before broader implementation. ACO REACH (Realizing Equity, Access, and Community Health) is a risk-based global capitation model emphasizing health equity. Other notable CMMI models include the Comprehensive Care for Joint Replacement (CJR) mandatory bundled payment, Making Care Primary, and the Enhancing Oncology Model. These models inform future Medicare payment policy.',
          visual: {
            type: 'list',
            items: [
              'ACO REACH: Global capitation with health equity focus, successor to Direct Contracting',
              'Making Care Primary: Advanced primary care model with prospective payments',
              'Enhancing Oncology Model: Episode-based payments for cancer care',
              'CJR: Mandatory bundled payments for hip/knee replacements in selected markets',
              'Kidney Care Choices: Value-based care for ESRD patients',
              'TEAM: Transforming Episode Accountability Model for surgical episodes',
              'States Advancing All-Payer Health Equity: Multi-payer models at state level',
            ],
          },
          keyTakeaway:
            'CMMI models are the proving ground for future Medicare payment policy; early participation provides competitive advantage and shapes organizational capabilities for the value-based future.',
        },
        {
          kind: 'slide',
          id: 'd4-vbc-s09',
          title: 'Infrastructure for Value-Based Success',
          content:
            'Succeeding in value-based care requires infrastructure investments across five domains: data analytics (population health management, cost and quality tracking), care coordination (care managers, navigators, transitions of care), provider alignment (employed and aligned physician networks), post-acute partnerships (SNF, home health, and rehab quality networks), and risk management (actuarial analysis, reserve requirements, stop-loss insurance).',
          visual: {
            type: 'list',
            items: [
              'Data analytics platform for population health, cost, and quality monitoring',
              'Care coordination team with care managers and patient navigators',
              'Employed/aligned physician network with shared incentives',
              'Preferred post-acute provider network with quality and cost standards',
              'Chronic disease management programs for high-risk patients',
              'Telehealth and remote monitoring for ongoing patient engagement',
              'Actuarial and financial modeling capability for risk assessment',
            ],
          },
          keyTakeaway:
            'Value-based success requires upfront infrastructure investment in data, care coordination, and provider alignment before financial returns materialize.',
        },
        {
          kind: 'slide',
          id: 'd4-vbc-s10',
          title: 'Financial Impact of Value-Based Programs',
          content:
            'Value-based programs can significantly impact hospital finances both positively (shared savings, quality bonuses, reduced penalties) and negatively (shared losses, infrastructure costs, reduced utilization). Organizations must model the financial impact across all VBC contracts simultaneously, as actions that generate savings in one program may reduce FFS revenue. The "two canoes" challenge requires balancing FFS revenue maximization with VBC cost reduction.',
          visual: {
            type: 'formula',
            expression: 'Net VBC Impact = (Shared Savings + Quality Bonuses − Shared Losses − Infrastructure Cost) − Lost FFS Revenue',
            variables: {
              'Shared Savings': 'Payments earned for spending below benchmarks',
              'Quality Bonuses': 'MIPS adjustments + VBP bonuses + star rating incentives',
              'Shared Losses': 'Payments owed for spending above benchmarks (two-sided risk)',
              'Infrastructure Cost': 'Analytics, care coordination, staff, and technology investments',
              'Lost FFS Revenue': 'Revenue reduction from lower utilization (fewer admissions, shorter stays)',
            },
          },
          keyTakeaway:
            'The net financial impact of value-based care must account for both VBC-specific payments and the FFS revenue displacement that occurs when utilization decreases.',
        },
        {
          kind: 'slide',
          id: 'd4-vbc-s11',
          title: 'Health Equity in Value-Based Care',
          content:
            'CMS has increasingly embedded health equity requirements into value-based programs. ACO REACH requires health equity plans and screening for social determinants of health (SDOH). MIPS includes health equity measures and adjustments. Quality measures are being stratified by race, ethnicity, and socioeconomic status to identify disparities. Organizations must develop SDOH screening capabilities, community partnerships, and equity-focused interventions to succeed in evolving VBC models.',
          visual: {
            type: 'list',
            items: [
              'SDOH screening (food insecurity, housing instability, transportation needs)',
              'Health equity plan development and reporting',
              'Quality measure stratification by demographic factors',
              'Community health worker programs for underserved populations',
              'Addressing implicit bias in care delivery',
              'Partnerships with community-based organizations for social needs',
              'Health equity adjustment factors in payment models',
            ],
          },
          keyTakeaway:
            'Health equity is no longer optional in value-based care; CMS is building equity requirements into every new payment model and existing programs.',
        },
      ],
    },
    {
      id: 'd4-value-based-care-practice',
      topicId: 'd4-value-based-care',
      title: 'Value-Based Care & APMs Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd4-vbc-q01',
          type: 'multiple-choice',
          prompt: 'What are the four MIPS performance categories?',
          options: [
            'Quality, Safety, Efficiency, Patient Satisfaction',
            'Quality, Cost, Promoting Interoperability, Improvement Activities',
            'Access, Quality, Outcomes, Cost',
            'Prevention, Treatment, Follow-up, Reporting',
          ],
          correctAnswer: 1,
          explanation:
            'The four MIPS categories are Quality (30%), Cost (30%), Promoting Interoperability (25%), and Improvement Activities (15%). These four categories combine to produce a composite score of 0-100 that determines the payment adjustment.',
          difficulty: 1,
          tags: ['value-based-care', 'MIPS', 'categories'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q02',
          type: 'true-false',
          prompt: 'In the Medicare Shared Savings Program, ACOs in one-sided risk tracks face financial penalties (shared losses) if spending exceeds the benchmark.',
          correctAnswer: 'false',
          explanation:
            'One-sided risk tracks (upside only) allow ACOs to share in savings when spending is below the benchmark without facing shared losses when spending exceeds it. Two-sided risk tracks include both shared savings and shared losses.',
          difficulty: 2,
          tags: ['value-based-care', 'MSSP', 'risk'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q03',
          type: 'scenario',
          scenarioContext:
            'An ACO in the MSSP has 25,000 attributed Medicare beneficiaries. The historical benchmark is $12,000 per beneficiary per year (PBPY). Actual spending for the performance year was $11,400 PBPY. The ACO is in a two-sided risk track with a 50% shared savings rate. The minimum savings rate is 2%.',
          prompt: 'What is the ACO\'s shared savings payment?',
          options: [
            '$0 — savings did not exceed the minimum savings rate',
            '$3,750,000',
            '$7,500,000',
            '$15,000,000',
          ],
          correctAnswer: 2,
          explanation:
            'Savings per beneficiary = $12,000 - $11,400 = $600 PBPY. Savings rate = $600 / $12,000 = 5%, which exceeds the 2% minimum savings rate, so the ACO qualifies for shared savings. Total savings = $600 x 25,000 beneficiaries = $15,000,000. At the 50% two-sided-track shared savings rate, the shared savings payment = $15,000,000 x 50% = $7,500,000.',
          difficulty: 3,
          tags: ['value-based-care', 'MSSP', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q04',
          type: 'matching',
          prompt: 'Match each value-based model with its key feature.',
          matchPairs: [
            { term: 'MIPS', definition: 'Adjusts individual physician Medicare payments based on composite performance score' },
            { term: 'MSSP', definition: 'ACO shares savings when total cost of care falls below historical benchmark' },
            { term: 'BPCI-A', definition: 'Bundled payment for clinical episode spanning acute stay plus 90 days' },
            { term: 'ACO REACH', definition: 'Global capitation model with health equity focus' },
          ],
          correctAnswer: ['Adjusts individual physician Medicare payments based on composite performance score', 'ACO shares savings when total cost of care falls below historical benchmark', 'Bundled payment for clinical episode spanning acute stay plus 90 days', 'Global capitation model with health equity focus'],
          explanation:
            'Each model operates at a different level: MIPS at the individual physician, MSSP at the ACO/health system, BPCI-A at the clinical episode, and ACO REACH at the global population capitation level.',
          difficulty: 2,
          tags: ['value-based-care', 'models', 'definitions'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q05',
          type: 'fill-blank',
          prompt: 'The BPCI-A episode window includes the acute care stay plus ___ days post-discharge.',
          correctAnswer: '90',
          tolerance: 0,
          explanation:
            'BPCI-A episodes span the trigger hospitalization through 90 days post-discharge, including all related services such as readmissions, SNF stays, home health, outpatient visits, and physician services.',
          difficulty: 1,
          tags: ['value-based-care', 'BPCI-A', 'episodes'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q06',
          type: 'drag-drop',
          prompt: 'Arrange the risk levels from lowest to highest financial risk for the provider.',
          categories: [
            { name: 'Risk Progression (Low to High)', items: ['Pay-for-performance', 'One-sided shared savings', 'Two-sided shared savings/losses', 'Partial capitation', 'Full/global capitation'] },
          ],
          correctAnswer: ['Pay-for-performance', 'One-sided shared savings', 'Two-sided shared savings/losses', 'Partial capitation', 'Full/global capitation'],
          explanation:
            'The risk continuum progresses from P4P (minimal risk) through shared savings (moderate) to capitation (maximum). Organizations should advance along this continuum only when infrastructure and financial capacity support higher levels of accountability.',
          difficulty: 2,
          tags: ['value-based-care', 'risk-continuum'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q07',
          type: 'multiple-choice',
          prompt: 'What is the minimum number of attributed Medicare beneficiaries required for an MSSP ACO?',
          options: ['1,000', '5,000', '10,000', '25,000'],
          correctAnswer: 1,
          explanation:
            'MSSP ACOs must have a minimum of 5,000 attributed Medicare beneficiaries to participate. This minimum ensures sufficient statistical reliability for measuring cost and quality performance.',
          difficulty: 1,
          tags: ['value-based-care', 'MSSP', 'requirements'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q08',
          type: 'scenario',
          scenarioContext:
            'A hospital participates in BPCI-A for total joint replacement (TJR). The target price is $22,000 per episode. For the most recent quarter, the hospital had 150 TJR episodes with average actual spending of $20,500. However, the quality composite score earned only 85% of the maximum quality adjustment, reducing the reconciliation payment by 15%.',
          prompt: 'What is the quality-adjusted reconciliation payment for this quarter?',
          options: [
            '$225,000',
            '$191,250',
            '$33,750',
            '$382,500',
          ],
          correctAnswer: 1,
          explanation:
            'Savings per episode = $22,000 - $20,500 = $1,500. Total savings = 150 x $1,500 = $225,000. Quality-adjusted payment = $225,000 x 85% = $191,250. The 15% quality reduction cost the hospital $33,750 in this quarter alone, demonstrating the financial impact of quality performance in bundled payment models.',
          difficulty: 3,
          tags: ['value-based-care', 'BPCI-A', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q09',
          type: 'true-false',
          prompt: 'Qualifying APM Participants (QPs) are exempt from MIPS reporting and adjustments.',
          correctAnswer: 'true',
          explanation:
            'Physicians who qualify as QPs through sufficient participation in an Advanced APM are exempt from MIPS reporting requirements and payment adjustments. They receive a separate incentive payment (5% bonus through 2024, transitioning to higher fee schedule updates).',
          difficulty: 2,
          tags: ['value-based-care', 'APM', 'QP', 'MIPS-exemption'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q10',
          type: 'multiple-choice',
          prompt: 'Which infrastructure investment is MOST critical for ACO success?',
          options: [
            'State-of-the-art surgical equipment',
            'Data analytics platform for population health management and cost tracking',
            'Luxury patient rooms to improve satisfaction scores',
            'Additional parking facilities',
          ],
          correctAnswer: 1,
          explanation:
            'Data analytics for population health management is the most critical infrastructure investment for ACO success. ACOs must identify high-risk patients, track total cost of care, monitor quality measures, and evaluate intervention effectiveness. Without robust analytics, ACOs cannot manage population health or determine if they are below benchmark.',
          difficulty: 2,
          tags: ['value-based-care', 'infrastructure', 'analytics'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q11',
          type: 'matching',
          prompt: 'Match each quality measure type with its example.',
          matchPairs: [
            { term: 'Process measure', definition: 'Screening mammography performed per guidelines' },
            { term: 'Outcome measure', definition: '30-day readmission rate after heart failure' },
            { term: 'Patient experience', definition: 'CAHPS survey communication scores' },
            { term: 'Efficiency measure', definition: 'Medicare spending per beneficiary' },
          ],
          correctAnswer: ['Screening mammography performed per guidelines', '30-day readmission rate after heart failure', 'CAHPS survey communication scores', 'Medicare spending per beneficiary'],
          explanation:
            'Quality measures span process (doing the right thing), outcome (achieving the right result), patient experience (patient perception), and efficiency (cost-effectiveness). CMS is shifting emphasis toward outcomes and efficiency.',
          difficulty: 1,
          tags: ['value-based-care', 'quality-measures', 'types'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q12',
          type: 'fill-blank',
          prompt: 'To qualify as a QP under Advanced APM, a provider must receive at least ___% of Medicare payments through the APM.',
          correctAnswer: '75',
          tolerance: 0,
          explanation:
            'Full QP status requires 75% of Medicare payments or 50% of Medicare patients through an Advanced APM. Partial QP status is available at 50% of payments or 35% of patients.',
          difficulty: 2,
          tags: ['value-based-care', 'APM', 'QP-threshold'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q13',
          type: 'scenario',
          scenarioContext:
            'A health system is evaluating whether to join MSSP. They project: infrastructure investment of $3M annually for analytics and care coordination, potential shared savings of $8M (at 50% share rate on projected savings), but also estimate FFS revenue loss of $12M from reduced admissions and utilization as care coordination reduces unnecessary hospitalizations.',
          prompt: 'What is the net financial impact, and what strategic consideration is most important?',
          options: [
            'Net gain of $5M ($8M savings - $3M infrastructure)',
            'Net loss of $7M ($8M savings - $3M infrastructure - $12M FFS loss)',
            'Net gain of $8M from shared savings alone',
            'Cannot be determined without quality data',
          ],
          correctAnswer: 1,
          explanation:
            'Net impact = $8M shared savings - $3M infrastructure - $12M FFS revenue loss = -$7M. This illustrates the "two canoes" challenge: VBC savings are offset by FFS revenue decline. The strategic consideration is that this transition is inevitable — delaying participation delays capability building while competitors advance. The long-term strategy should focus on accelerating the transition timeline and growing the VBC revenue to offset FFS decline.',
          difficulty: 3,
          tags: ['value-based-care', 'financial-modeling', 'two-canoes', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q14',
          type: 'drag-drop',
          prompt: 'Categorize each item as either an infrastructure requirement for VBC or a benefit of VBC.',
          categories: [
            { name: 'Infrastructure Requirement', items: ['Population health analytics', 'Care coordination team', 'Preferred post-acute network', 'Actuarial modeling capability'] },
            { name: 'Benefit of VBC', items: ['Shared savings payments', 'Quality bonus incentives', 'Reduced avoidable utilization', 'Better patient outcomes'] },
          ],
          correctAnswer: ['Population health analytics', 'Care coordination team', 'Preferred post-acute network', 'Actuarial modeling capability', 'Shared savings payments', 'Quality bonus incentives', 'Reduced avoidable utilization', 'Better patient outcomes'],
          explanation:
            'VBC success requires upfront infrastructure investment (analytics, coordination, networks, actuarial capability) to realize benefits (savings, bonuses, reduced utilization, better outcomes). The investment precedes the returns.',
          difficulty: 1,
          tags: ['value-based-care', 'infrastructure', 'benefits'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q15',
          type: 'true-false',
          prompt: 'CMS has required health equity plans and SDOH screening in its newest value-based payment models.',
          correctAnswer: 'true',
          explanation:
            'CMS has increasingly embedded health equity requirements into VBC models. ACO REACH requires health equity plans and SDOH screening. CMS is also stratifying quality measures by demographic factors and building equity into payment adjustments.',
          difficulty: 2,
          tags: ['value-based-care', 'health-equity', 'SDOH', 'CMS'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q16',
          type: 'multiple-choice',
          prompt: 'What is the maximum MIPS payment penalty?',
          options: ['-3%', '-5%', '-7%', '-9%'],
          correctAnswer: 3,
          explanation:
            'The maximum MIPS negative payment adjustment is -9%. This applies to physicians with the lowest MIPS composite scores. The penalty is applied to Medicare payments in the second year following the performance year.',
          difficulty: 2,
          tags: ['value-based-care', 'MIPS', 'penalties'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q17',
          type: 'multiple-choice',
          prompt: 'Which post-acute setting is most critical to manage in BPCI-A bundled payment episodes?',
          options: [
            'Outpatient physical therapy',
            'Skilled nursing facility, because SNF spending is the largest post-acute cost driver',
            'Home health, because it has the most visits',
            'Long-term acute care hospital',
          ],
          correctAnswer: 1,
          explanation:
            'SNF spending is typically the largest post-acute cost driver in bundled payment episodes, representing 35-50% of post-acute spending. Managing SNF utilization through preferred SNF networks, reduced SNF length of stay, and direct-to-home discharge when appropriate is the highest-leverage strategy for BPCI-A success.',
          difficulty: 2,
          tags: ['value-based-care', 'BPCI-A', 'post-acute', 'SNF'],
        },
        {
          kind: 'question',
          id: 'd4-vbc-q18',
          type: 'scenario',
          scenarioContext:
            'A physician practice with 50 providers is deciding between MIPS reporting and Advanced APM participation through MSSP. Under MIPS, they project an average score of 72/100, yielding a neutral adjustment. Under MSSP, 80% of their Medicare payments would flow through the ACO, qualifying them as QPs. The practice generates $15M in annual Medicare revenue.',
          prompt: 'What is the financial advantage of APM qualification over MIPS neutral?',
          options: [
            'No advantage — neutral MIPS and QP both result in no adjustment',
            '$750,000 annual advantage from the 5% QP incentive payment',
            '$1,350,000 annual advantage from avoiding the 9% MIPS penalty',
            '$150,000 annual advantage from avoiding MIPS reporting costs',
          ],
          correctAnswer: 1,
          explanation:
            'QPs receive a 5% incentive payment: $15M x 5% = $750,000. Under MIPS with a neutral (72/100) score, the adjustment is approximately 0%. The APM pathway provides $750,000 in additional revenue plus avoidance of MIPS reporting burden. The practice should strongly consider APM participation given the clear financial and administrative advantage.',
          difficulty: 3,
          tags: ['value-based-care', 'MIPS-vs-APM', 'QP', 'calculation', 'scenario'],
        },
      ],
    },
  ],
};
