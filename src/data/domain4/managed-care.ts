import type { Topic } from '../../types';

export const managedCare: Topic = {
  id: 'd4-managed-care',
  domainId: 'revenue-cycle',
  title: 'Managed Care & Payer Contracting',
  description:
    'HMO/PPO/EPO/POS managed care models, contract negotiation tactics, rate structures (per diem, case rate, % of charges, fee schedule), utilization management, network adequacy, and single case agreements.',
  lessons: [
    {
      id: 'd4-managed-care-learn',
      topicId: 'd4-managed-care',
      title: 'Managed Care & Payer Contracting',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd4-mc-s01',
          title: 'Managed Care Plan Types',
          content:
            'Managed care organizations (MCOs) use different plan structures to balance cost control, network access, and member choice. HMOs require members to use in-network providers and obtain referrals from a primary care physician. PPOs allow out-of-network use at higher cost sharing. EPOs restrict to in-network like HMOs but do not require referrals. POS plans combine HMO in-network structure with PPO-like out-of-network options.',
          visual: {
            type: 'table',
            headers: ['Plan Type', 'PCP Required', 'Referral Needed', 'Out-of-Network', 'Relative Cost'],
            rows: [
              ['HMO', 'Yes', 'Yes', 'No (except emergency)', 'Lowest'],
              ['PPO', 'No', 'No', 'Yes (higher cost share)', 'Higher'],
              ['EPO', 'No', 'No', 'No (except emergency)', 'Moderate'],
              ['POS', 'Yes', 'Yes for specialists', 'Yes (higher cost share)', 'Moderate'],
            ],
          },
          keyTakeaway:
            'Understanding plan types is essential for contract strategy because each type creates different utilization patterns, network requirements, and payment expectations.',
        },
        {
          kind: 'slide',
          id: 'd4-mc-s02',
          title: 'Rate Structure: Percent of Charges',
          content:
            'Percent of charges (also called discount off charges) is the simplest rate structure. The payer agrees to pay a percentage of the hospital\'s chargemaster rates (e.g., 60% of charges). This structure is transparent and easy to administer, but ties reimbursement to chargemaster pricing, which may not reflect actual costs. Hospitals with higher chargemaster rates benefit from this structure; payers increasingly resist it due to charge inflation concerns.',
          visual: {
            type: 'formula',
            expression: 'Payment = Billed Charges × Contracted Percentage',
            variables: {
              'Billed Charges': 'Total charges from the chargemaster for services rendered',
              'Contracted Percentage': 'Agreed-upon percentage (typically 40-70% of charges)',
            },
          },
          keyTakeaway:
            'Percent of charges contracts directly reward chargemaster management; hospitals should maintain competitive but defensible pricing to maximize reimbursement under these agreements.',
        },
        {
          kind: 'slide',
          id: 'd4-mc-s03',
          title: 'Rate Structure: Per Diem',
          content:
            'Per diem contracts pay a flat daily rate for each day of an inpatient stay. Rates may be blended (one rate for all patients) or tiered by unit type (med-surg, ICU, telemetry, rehab). Per diem shifts financial risk from the payer to the hospital for high-cost individual days while rewarding the hospital for longer stays. Carve-outs for high-cost drugs, implants, and supplies are common.',
          visual: {
            type: 'table',
            headers: ['Unit Type', 'Typical Per Diem Range', 'What Is Included'],
            rows: [
              ['Med-Surg', '$1,800-$2,500', 'Room, board, routine nursing, standard supplies'],
              ['ICU/CCU', '$3,500-$5,500', 'Room, board, intensive nursing, monitoring'],
              ['Telemetry', '$2,200-$3,000', 'Room, board, cardiac monitoring'],
              ['Rehab', '$1,200-$1,800', 'Room, board, therapy services'],
              ['NICU', '$3,000-$6,000', 'Room, board, neonatal intensive care'],
            ],
          },
          keyTakeaway:
            'Per diem contracts require careful analysis of average daily costs by unit type and negotiation of appropriate carve-outs for high-cost items to avoid payment shortfalls.',
        },
        {
          kind: 'slide',
          id: 'd4-mc-s04',
          title: 'Rate Structure: Case Rate and DRG-Based',
          content:
            'Case rate contracts pay a fixed amount per case regardless of length of stay or services rendered, similar to Medicare DRG payment. The rate may be a flat case rate for a specific procedure or DRG-based with relative weights applied to a negotiated base rate. Case rates shift risk to the hospital for high-cost cases but reward efficiency. Stop-loss provisions protect against catastrophic cases by providing additional payment above a specified threshold.',
          visual: {
            type: 'formula',
            expression: 'Case Rate Payment = DRG Relative Weight × Negotiated Base Rate × [1 + Stop-Loss if applicable]',
            variables: {
              'DRG Relative Weight': 'CMS or custom weight for the assigned DRG',
              'Negotiated Base Rate': 'Hospital-specific rate negotiated in contract (typically % of Medicare)',
              'Stop-Loss': 'Additional payment triggered when costs exceed a threshold (e.g., 200% of case rate)',
            },
          },
          keyTakeaway:
            'DRG-based commercial contracts must include stop-loss provisions, carve-outs for high-cost outliers, and clear DRG grouper version specifications to avoid payment disputes.',
        },
        {
          kind: 'slide',
          id: 'd4-mc-s05',
          title: 'Rate Structure: Fee Schedule',
          content:
            'Fee schedule contracts pay predetermined rates for each CPT/HCPCS code, often expressed as a percentage of the Medicare fee schedule (e.g., 120% of Medicare PFS). This is the most common structure for outpatient and physician services. The fee schedule should specify which year\'s Medicare rates apply, how mid-year updates are handled, and whether the Medicare sequestration adjustment is included or excluded.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Advantages of Fee Schedule',
              items: [
                'Predictable payment per service',
                'Easy to model and forecast revenue',
                'Transparent for both parties',
                'Standardized across services',
              ],
            },
            right: {
              label: 'Disadvantages of Fee Schedule',
              items: [
                'No payment for new codes until fee schedule updated',
                'Medicare base may decrease, reducing commercial payment',
                'Complex to manage for high-volume outpatient',
                'May not cover costs for low-volume, high-cost services',
              ],
            },
          },
          keyTakeaway:
            'Fee schedule contracts tied to Medicare rates must specify the Medicare year, include escalator clauses, and define how new CPT codes are priced before fee schedule updates.',
        },
        {
          kind: 'slide',
          id: 'd4-mc-s06',
          title: 'Contract Negotiation Strategy',
          content:
            'Effective payer contract negotiation requires comprehensive preparation including cost analysis by service line, market intelligence on competitor rates, payer volume and mix data, quality and outcomes data, and leverage assessment. Key negotiation points include base rates, annual escalators, carve-outs, stop-loss provisions, timely payment terms, clean claim definitions, and dispute resolution mechanisms.',
          visual: {
            type: 'list',
            items: [
              'Know your costs: Service-line cost accounting identifies minimum acceptable rates',
              'Know your market: Competitor rate benchmarking establishes negotiation range',
              'Know your leverage: Market share, unique services, quality rankings, network essential status',
              'Know your payer: Volume, mix, denial rate, payment velocity, contract compliance history',
              'Prepare alternatives: BATNA (Best Alternative to Negotiated Agreement) analysis',
              'Annual escalators: Minimum 2-3% annual rate increase or CMS market basket link',
              'Administrative terms: Prompt pay, clean claim, denial appeal, credentialing timelines',
            ],
          },
          keyTakeaway:
            'Contract negotiation success depends on data-driven preparation; hospitals that know their costs, market position, and payer behavior negotiate rates 10-15% higher than those that do not.',
        },
        {
          kind: 'slide',
          id: 'd4-mc-s07',
          title: 'Utilization Management Requirements',
          content:
            'Managed care contracts include utilization management (UM) provisions that require prior authorization, concurrent review, and retrospective review of services. UM requirements can significantly impact revenue if not managed properly. Contracts should specify which services require authorization, acceptable turnaround times, how to handle urgent/emergent exceptions, and the penalty for retrospective denial of authorized services.',
          visual: {
            type: 'table',
            headers: ['UM Type', 'When It Occurs', 'Key Contract Provisions'],
            rows: [
              ['Prior authorization', 'Before service', 'List of services requiring auth, turnaround time, validity period'],
              ['Concurrent review', 'During stay', 'Frequency of review, criteria used, continued stay authorization'],
              ['Retrospective review', 'After discharge', 'Time limit for retroactive denial, appeals process, binding arbitration'],
              ['Case management', 'Complex cases', 'Care coordination requirements, discharge planning involvement'],
            ],
          },
          keyTakeaway:
            'Contract language must protect the hospital from retrospective denial of previously authorized services and define clear timelines and criteria for all UM activities.',
        },
        {
          kind: 'slide',
          id: 'd4-mc-s08',
          title: 'Network Adequacy',
          content:
            'Network adequacy refers to a payer\'s obligation to maintain sufficient providers to serve its membership without undue delay. State laws and CMS (for Medicare Advantage and Marketplace plans) define network adequacy standards including provider-to-member ratios, geographic access (distance and drive time), appointment wait time standards, and specialty access. Hospitals can leverage network adequacy requirements in negotiations when they are essential to the payer meeting these standards.',
          visual: {
            type: 'list',
            items: [
              'Provider-to-member ratios by specialty',
              'Geographic access: Maximum distance (urban 10 miles, rural 30 miles)',
              'Drive time standards (urban 15 minutes, rural 60 minutes)',
              'Appointment wait times (urgent 24 hours, routine 30 days)',
              'Essential community providers (safety-net designation)',
              'Any-willing-provider laws in some states',
              'CMS Medicare Advantage network adequacy criteria',
            ],
          },
          keyTakeaway:
            'When a hospital is essential for a payer to meet network adequacy requirements, it holds significant leverage in contract negotiations for higher rates.',
        },
        {
          kind: 'slide',
          id: 'd4-mc-s09',
          title: 'Single Case Agreements',
          content:
            'Single case agreements (SCAs) are one-time contracts for out-of-network patients when no in-network provider is available for the needed service. SCAs specify payment terms for a specific patient and service. They are commonly used for emergency out-of-network services, specialized procedures not available in-network, and continuity of care situations. The No Surprises Act has changed the dynamics of SCAs by establishing payment benchmarks for out-of-network emergency care.',
          visual: {
            type: 'comparison',
            left: {
              label: 'When SCAs Are Used',
              items: [
                'Emergency services at out-of-network facility',
                'Specialized services not in network',
                'Geographic access gaps',
                'Continuity of care during network transition',
                'Rare or complex procedures',
              ],
            },
            right: {
              label: 'SCA Negotiation Points',
              items: [
                'Payment rate (often % of charges or Medicare +%)',
                'Timely payment terms',
                'Authorization requirements',
                'Dispute resolution',
                'Patient hold-harmless provisions',
              ],
            },
          },
          keyTakeaway:
            'Single case agreements provide a mechanism for out-of-network payment but require rapid negotiation and clear terms to protect hospital revenue and patient financial responsibility.',
        },
        {
          kind: 'slide',
          id: 'd4-mc-s10',
          title: 'Contract Performance Monitoring',
          content:
            'After contract execution, ongoing monitoring ensures the payer is complying with negotiated terms. Contract performance monitoring includes payment accuracy audits, denial rate tracking, payment velocity analysis, and escalator compliance. Revenue cycle teams should compare actual payments to expected payments for every claim and identify systematic underpayment patterns. Contract modeling tools estimate the revenue impact of proposed rate changes during renegotiation.',
          visual: {
            type: 'table',
            headers: ['Monitoring Metric', 'Benchmark', 'Action Trigger'],
            rows: [
              ['Payment accuracy', '> 98% of expected payment', 'Systematic underpayment investigation'],
              ['Clean claim payment speed', '< 30 days', 'Prompt pay law enforcement'],
              ['Denial rate by payer', '< 5%', 'Contract compliance review'],
              ['Authorization turnaround', 'Per contract terms', 'Escalation to payer representative'],
              ['Annual escalator compliance', '100% on effective date', 'Contract enforcement letter'],
              ['Credentialing turnaround', '< 90 days', 'Retroactive participation request'],
            ],
          },
          keyTakeaway:
            'Systematic contract performance monitoring identifies millions in underpayments; hospitals should compare expected vs. actual payment on every claim.',
        },
        {
          kind: 'slide',
          id: 'd4-mc-s11',
          title: 'Emerging Trends in Managed Care',
          content:
            'The managed care landscape is evolving with trends including narrow network and tiered network products, reference-based pricing, transparency and direct contracting (bypassing traditional insurance), employer direct-to-hospital contracts, and the growth of Medicare Advantage. These trends require hospitals to adapt their contracting strategies, demonstrate value through quality and cost data, and consider direct relationships with employers and patients.',
          visual: {
            type: 'list',
            items: [
              'Narrow/tiered networks: Lower premiums in exchange for limited provider choice',
              'Reference-based pricing: Employer sets a payment limit (e.g., 150% of Medicare)',
              'Direct contracting: Employers contract directly with health systems',
              'Medicare Advantage growth: MA now covers >50% of eligible Medicare beneficiaries',
              'Value-based contracting: Quality metrics tied to payment rates',
              'Transparent contracting: Rate transparency requirements changing dynamics',
              'AI-powered contract modeling: Predictive analytics for rate optimization',
            ],
          },
          keyTakeaway:
            'Hospitals must adapt contracting strategies for a market shifting toward transparency, narrow networks, value-based terms, and direct employer relationships.',
        },
      ],
    },
    {
      id: 'd4-managed-care-practice',
      topicId: 'd4-managed-care',
      title: 'Managed Care & Payer Contracting Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd4-mc-q01',
          type: 'multiple-choice',
          prompt: 'Which managed care plan type requires a PCP gatekeeper and referrals for specialist care?',
          options: ['PPO', 'EPO', 'HMO', 'POS (when using out-of-network)'],
          correctAnswer: 2,
          explanation:
            'HMOs require members to select a primary care physician (PCP) who serves as a gatekeeper, providing referrals for specialist visits. PPOs and EPOs do not require referrals. POS plans require referrals for in-network specialist access.',
          difficulty: 1,
          tags: ['managed-care', 'plan-types', 'HMO'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q02',
          type: 'matching',
          prompt: 'Match each rate structure with its key characteristic.',
          matchPairs: [
            { term: 'Percent of charges', definition: 'Payment tied to chargemaster pricing' },
            { term: 'Per diem', definition: 'Flat daily rate regardless of services provided that day' },
            { term: 'Case rate / DRG', definition: 'Fixed payment per episode regardless of length of stay' },
            { term: 'Fee schedule', definition: 'Predetermined rate per CPT/HCPCS code' },
          ],
          correctAnswer: ['Payment tied to chargemaster pricing', 'Flat daily rate regardless of services provided that day', 'Fixed payment per episode regardless of length of stay', 'Predetermined rate per CPT/HCPCS code'],
          explanation:
            'Each rate structure distributes financial risk differently. Percent of charges ties to the chargemaster, per diem rewards longer stays, case rates reward efficiency, and fee schedules provide per-service predictability.',
          difficulty: 1,
          tags: ['managed-care', 'rate-structures'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q03',
          type: 'scenario',
          scenarioContext:
            'A hospital is negotiating a new commercial contract. The payer proposes a DRG-based rate at 110% of Medicare with no stop-loss provision. The hospital\'s case mix analysis shows that 3% of cases have costs exceeding 300% of the DRG payment. These outlier cases represent 15% of total inpatient costs for this payer.',
          prompt: 'What is the hospital\'s most important contract term to negotiate?',
          options: [
            'Higher base rate of 120% of Medicare to offset outlier losses',
            'A stop-loss provision that provides additional payment when case costs exceed 200-250% of the case rate',
            'Convert to a per diem rate structure instead',
            'Refuse the contract entirely',
          ],
          correctAnswer: 1,
          explanation:
            'A stop-loss provision is essential when 3% of cases drive 15% of costs. Without stop-loss, the hospital absorbs catastrophic case losses. A stop-loss threshold at 200-250% of the case rate would trigger additional payment (typically 80% of costs above the threshold), similar to Medicare outlier logic. A higher base rate alone would not adequately protect against individual high-cost cases.',
          difficulty: 3,
          tags: ['managed-care', 'contracting', 'stop-loss', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q04',
          type: 'true-false',
          prompt: 'Under a per diem contract, the hospital receives higher total payment for longer lengths of stay.',
          correctAnswer: 'true',
          explanation:
            'Under per diem contracts, each additional day of stay generates another day of payment. This is opposite to case rate/DRG contracts where the payment is fixed regardless of length of stay, incentivizing shorter stays.',
          difficulty: 1,
          tags: ['managed-care', 'per-diem', 'incentives'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q05',
          type: 'fill-blank',
          prompt: 'Hospitals that negotiate with detailed cost and market data achieve rates approximately ___-___% higher than those without data.',
          correctAnswer: '10-15',
          explanation:
            'Data-driven contract negotiation consistently yields 10-15% higher rates compared to hospitals that negotiate without detailed cost analysis, market benchmarking, and payer performance data.',
          difficulty: 2,
          tags: ['managed-care', 'negotiation', 'data-driven'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q06',
          type: 'multiple-choice',
          prompt: 'What is a single case agreement (SCA)?',
          options: [
            'A contract for one year with a single payer',
            'A one-time agreement for a specific out-of-network patient and service',
            'An agreement between two hospitals for patient transfers',
            'A contract clause limiting the payer to one denial per case',
          ],
          correctAnswer: 1,
          explanation:
            'A single case agreement is a one-time contract negotiated for a specific out-of-network patient and service, typically used when no in-network provider is available for the needed care. It specifies payment terms for that particular case only.',
          difficulty: 1,
          tags: ['managed-care', 'SCA', 'out-of-network'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q07',
          type: 'drag-drop',
          prompt: 'Categorize each contract negotiation element as either a financial term or an administrative term.',
          categories: [
            { name: 'Financial Terms', items: ['Base rate percentage', 'Annual escalator', 'Stop-loss threshold', 'Carve-out payments'] },
            { name: 'Administrative Terms', items: ['Timely payment clause', 'Clean claim definition', 'Credentialing timeline', 'Dispute resolution process'] },
          ],
          correctAnswer: ['Base rate percentage', 'Annual escalator', 'Stop-loss threshold', 'Carve-out payments', 'Timely payment clause', 'Clean claim definition', 'Credentialing timeline', 'Dispute resolution process'],
          explanation:
            'Contract negotiations must address both financial terms (rates, escalators, stop-loss, carve-outs) and administrative terms (payment speed, claim standards, credentialing, disputes). Both categories significantly impact the contract\'s value.',
          difficulty: 2,
          tags: ['managed-care', 'contracting', 'terms'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q08',
          type: 'scenario',
          scenarioContext:
            'A hospital receives 8,000 annual admissions from a major commercial payer. The contract pays 55% of charges. The hospital has $600 million in total gross charges from this payer, and the average charge per admission is $75,000. The payer proposes converting to a DRG-based rate at 115% of Medicare. Medicare average payment for the hospital\'s case mix is $12,000 per case.',
          prompt: 'Should the hospital accept the DRG-based rate?',
          options: [
            'Yes, DRG-based rates are more predictable and easier to manage',
            'No — 55% of charges yields $41,250 per case vs. DRG-based at $13,800 per case; the hospital would lose $27,450 per case',
            'Yes — 115% of Medicare is above the industry average rate',
            'Cannot determine without more information',
          ],
          correctAnswer: 1,
          explanation:
            'Current payment per case: 55% x $75,000 = $41,250. Proposed DRG-based: 115% x $12,000 = $13,800. Difference: $41,250 - $13,800 = $27,450 per case x 8,000 cases = $219.6M annual revenue reduction. The payer is attempting to dramatically reduce payment by converting from percentage of charges to a DRG-based rate that does not adequately account for the hospital\'s charge structure.',
          difficulty: 3,
          tags: ['managed-care', 'contracting', 'rate-analysis', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q09',
          type: 'true-false',
          prompt: 'Network adequacy requirements can give hospitals significant leverage in payer negotiations when they are the only provider in a geographic area.',
          correctAnswer: 'true',
          explanation:
            'When a hospital is essential for a payer to meet regulatory network adequacy standards (geographic access, specialty availability), the hospital has significant negotiating leverage because the payer cannot exclude them without risking regulatory non-compliance.',
          difficulty: 2,
          tags: ['managed-care', 'network-adequacy', 'leverage'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q10',
          type: 'multiple-choice',
          prompt: 'Which contract monitoring metric would first indicate a payer is systematically underpaying claims?',
          options: [
            'Denial rate increasing',
            'Payment accuracy falling below 98% of expected payment',
            'Credentialing delays',
            'Volume of claims submitted',
          ],
          correctAnswer: 1,
          explanation:
            'Payment accuracy below 98% of expected payment indicates systematic underpayment. This is detected by comparing actual payment on each claim to the expected payment based on contract terms. Denial rate increases may also indicate issues but are a different metric focused on claim rejection rather than payment level.',
          difficulty: 2,
          tags: ['managed-care', 'monitoring', 'underpayment'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q11',
          type: 'fill-blank',
          prompt: 'State prompt payment laws typically require payers to process clean claims within ___-___ days.',
          correctAnswer: '30-45',
          explanation:
            'Most state prompt payment laws require health plans to pay clean claims within 30-45 days of receipt. Federal ERISA plans may not be subject to state prompt payment laws, creating different payment timelines for different payer types.',
          difficulty: 2,
          tags: ['managed-care', 'prompt-pay', 'regulation'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q12',
          type: 'matching',
          prompt: 'Match each managed care plan type with its out-of-network benefit.',
          matchPairs: [
            { term: 'HMO', definition: 'No out-of-network coverage except emergency' },
            { term: 'PPO', definition: 'Out-of-network covered at higher cost sharing' },
            { term: 'EPO', definition: 'No out-of-network coverage except emergency' },
            { term: 'POS', definition: 'Out-of-network available with PCP referral at higher cost' },
          ],
          correctAnswer: ['No out-of-network coverage except emergency', 'Out-of-network covered at higher cost sharing', 'No out-of-network coverage except emergency', 'Out-of-network available with PCP referral at higher cost'],
          explanation:
            'HMOs and EPOs restrict coverage to in-network (except emergencies), while PPOs and POS plans allow out-of-network access with higher patient cost sharing. This impacts hospital strategy for network participation.',
          difficulty: 2,
          tags: ['managed-care', 'plan-types', 'out-of-network'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q13',
          type: 'scenario',
          scenarioContext:
            'A hospital is preparing for a contract renewal with a large commercial payer representing 22% of the hospital\'s revenue. The current contract pays per diem rates of: Med-Surg $2,200, ICU $4,500, Telemetry $2,800. The hospital has calculated that its actual average daily costs are: Med-Surg $2,400, ICU $5,200, Telemetry $2,600.',
          prompt: 'Which unit type is the highest priority for rate increase negotiation?',
          options: [
            'Med-Surg, because it has the highest volume',
            'ICU, because it has the largest per-day loss ($700/day under cost)',
            'Telemetry, because it is the only unit generating a margin',
            'All units equally, because the contract should be negotiated holistically',
          ],
          correctAnswer: 1,
          explanation:
            'ICU has the largest per-day shortfall ($5,200 cost vs. $4,500 payment = $700/day loss). Med-Surg also loses money ($200/day), but ICU losses are 3.5x larger per day and ICU stays are typically longer. Telemetry is the only profitable unit at $200/day margin. The negotiation should prioritize closing the ICU gap first, as it represents the largest absolute revenue leakage.',
          difficulty: 3,
          tags: ['managed-care', 'per-diem', 'cost-analysis', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q14',
          type: 'drag-drop',
          prompt: 'Categorize each payer contract provision as either protecting the hospital or protecting the payer.',
          categories: [
            { name: 'Protects Hospital', items: ['Stop-loss provision', 'Annual rate escalator', 'Prompt payment clause', 'Retroactive denial prohibition'] },
            { name: 'Protects Payer', items: ['Prior authorization requirement', 'Medical necessity review', 'Clean claim definition', 'Audit rights clause'] },
          ],
          correctAnswer: ['Stop-loss provision', 'Annual rate escalator', 'Prompt payment clause', 'Retroactive denial prohibition', 'Prior authorization requirement', 'Medical necessity review', 'Clean claim definition', 'Audit rights clause'],
          explanation:
            'Contract provisions serve different parties. Hospitals are protected by stop-loss, escalators, prompt pay, and retro-denial prohibition. Payers are protected by prior auth, medical necessity review, clean claim standards, and audit rights.',
          difficulty: 2,
          tags: ['managed-care', 'contracting', 'provisions'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q15',
          type: 'true-false',
          prompt: 'Reference-based pricing is a strategy where employers set a fixed payment amount (often as a percentage of Medicare) that they will pay for a service, regardless of the hospital\'s chargemaster rates.',
          correctAnswer: 'true',
          explanation:
            'Reference-based pricing (RBP) sets payment at a benchmark level (commonly 120-200% of Medicare) rather than negotiating with each hospital individually. This trend is growing among self-insured employers and disrupts traditional managed care contracting.',
          difficulty: 2,
          tags: ['managed-care', 'reference-pricing', 'trends'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q16',
          type: 'multiple-choice',
          prompt: 'Medicare Advantage now covers what approximate percentage of Medicare-eligible beneficiaries?',
          options: ['20%', '35%', '50%+', '75%'],
          correctAnswer: 2,
          explanation:
            'Medicare Advantage enrollment has grown to cover over 50% of Medicare-eligible beneficiaries, a dramatic shift from 20-30% a decade ago. This trend has major implications for hospital contracting strategy, as MA plans negotiate commercial-style rates rather than paying standard Medicare rates.',
          difficulty: 2,
          tags: ['managed-care', 'Medicare-Advantage', 'trends'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q17',
          type: 'multiple-choice',
          prompt: 'What does BATNA stand for in contract negotiation?',
          options: [
            'Best Approach To Negotiate Agreements',
            'Best Alternative To a Negotiated Agreement',
            'Bilateral Agreement Terms for Network Access',
            'Base Amount for Total Network Allowance',
          ],
          correctAnswer: 1,
          explanation:
            'BATNA (Best Alternative To a Negotiated Agreement) represents the most favorable course of action a party can take if negotiations fail. Knowing your BATNA establishes the walk-away point and strengthens negotiating position.',
          difficulty: 2,
          tags: ['managed-care', 'negotiation', 'BATNA'],
        },
        {
          kind: 'question',
          id: 'd4-mc-q18',
          type: 'scenario',
          scenarioContext:
            'A hospital has contracts with three commercial payers. Payer A pays 120% of Medicare and represents 30% of commercial volume. Payer B pays per diem ($2,500 med-surg, $5,000 ICU) and represents 45% of commercial volume. Payer C pays 60% of charges and represents 25% of commercial volume. The hospital is considering a 10% chargemaster price increase.',
          prompt: 'Which payer contract would be most directly impacted by the chargemaster increase?',
          options: [
            'Payer A, because it has the highest base rate',
            'Payer B, because per diem rates are linked to charges',
            'Payer C, because payment is calculated as a percentage of charges',
            'All three payers equally',
          ],
          correctAnswer: 2,
          explanation:
            'Payer C pays 60% of charges, so a 10% chargemaster increase directly increases payment by 6% (60% x 10%). Payer A is linked to Medicare rates (unaffected by chargemaster changes), and Payer B has fixed per diem rates (also unaffected). This illustrates why chargemaster management is most important for percent-of-charges contracts.',
          difficulty: 2,
          tags: ['managed-care', 'chargemaster', 'rate-impact', 'scenario'],
        },
      ],
    },
  ],
};
