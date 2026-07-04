import type { Topic } from '../../types';

export const mergersAcquisitions: Topic = {
  id: 'd5-mergers-acquisitions',
  domainId: 'strategic-finance',
  title: 'Mergers & Acquisitions Strategy',
  description:
    'M&A strategy including horizontal/vertical integration, letters of intent, due diligence phases, valuation methods (DCF, comparable transactions, replacement cost), deal structures, and definitive agreement terms.',
  lessons: [
    {
      id: 'd5-mergers-acquisitions-learn',
      topicId: 'd5-mergers-acquisitions',
      title: 'Mergers & Acquisitions Strategy',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd5-ma-s1',
          title: 'Why Hospitals Pursue M&A',
          content:
            'Hospital M&A has accelerated dramatically, with 50-90 transactions annually in recent years. Key drivers include the need for scale to negotiate with payers, clinical quality improvement through higher volumes, geographic expansion, financial stabilization of struggling community hospitals, and the transition to value-based care requiring integrated delivery networks. The average deal size has increased as larger systems acquire mid-sized hospitals.',
          visual: {
            type: 'list',
            items: [
              'Scale economies: supply chain purchasing, shared services, IT infrastructure',
              'Payer leverage: larger networks negotiate better commercial rates',
              'Clinical integration: volume-outcome relationships, subspecialty access',
              'Geographic reach: expanding referral networks and market coverage',
              'Financial rescue: stabilizing financially distressed community hospitals',
              'Value-based care: building integrated delivery networks for risk contracts',
              'Talent acquisition: recruiting/retaining physicians and leadership',
            ],
          },
          keyTakeaway:
            'Hospital M&A is driven by the strategic imperative for scale — but success depends on rigorous due diligence and thoughtful integration.',
        },
        {
          kind: 'slide',
          id: 'd5-ma-s2',
          title: 'Types of Healthcare M&A Strategy',
          content:
            'Healthcare M&A strategies fall into several categories. Horizontal integration combines similar entities (hospital acquiring another hospital) to gain market share and economies of scale. Vertical integration connects different levels of care (hospital acquiring physician practices or post-acute facilities) to control the care continuum. Market expansion enters new geographic territories, while diversification adds new business lines.',
          visual: {
            type: 'table',
            headers: ['Strategy Type', 'Description', 'Example', 'Primary Benefit'],
            rows: [
              ['Horizontal Integration', 'Acquiring similar organizations', 'Hospital buying another hospital', 'Market share, scale economies'],
              ['Vertical Integration', 'Acquiring upstream/downstream entities', 'Hospital buying physician practices', 'Care continuum control, referrals'],
              ['Market Expansion', 'Entering new geographic markets', 'Urban system acquiring rural hospital', 'Geographic reach, new patient base'],
              ['Diversification', 'Adding new business lines', 'Hospital launching health plan', 'Revenue diversification, risk spreading'],
              ['Academic Partnership', 'Affiliating with medical school', 'Community hospital joins AMC system', 'Clinical programs, GME, research'],
            ],
          },
          keyTakeaway:
            'The right M&A strategy depends on the acquirer\'s strategic gaps — whether the need is scale, geography, clinical capability, or financial stability.',
        },
        {
          kind: 'slide',
          id: 'd5-ma-s3',
          title: 'The M&A Process: From Strategy to Close',
          content:
            'Hospital M&A typically takes 12-24 months from initial strategic discussion to closing. The process begins with strategic planning and target identification, moves through confidential discussions, letter of intent, due diligence, regulatory approvals, definitive agreement negotiation, and closing. Post-merger integration (PMI) begins immediately after closing and can take 2-5 years to fully complete.',
          visual: {
            type: 'list',
            items: [
              '1. Strategic Assessment: Identify gaps and target criteria (Months 1-3)',
              '2. Target Identification & Screening: Market analysis, preliminary financials (Months 3-6)',
              '3. Confidential Discussions: NDA, initial management meetings (Months 6-8)',
              '4. Letter of Intent (LOI): Non-binding term sheet, exclusivity period (Month 8-9)',
              '5. Due Diligence: Financial, clinical, legal, IT, HR deep dive (Months 9-14)',
              '6. Regulatory Approvals: FTC/DOJ, state AG, CON, IRS (Months 12-18)',
              '7. Definitive Agreement: Binding terms, reps & warranties (Months 14-18)',
              '8. Closing & Day One: Legal transfer, immediate integration steps (Month 18-24)',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Hospital M&A is a marathon, not a sprint — the typical transaction takes 12-24 months and requires sustained leadership commitment throughout.',
        },
        {
          kind: 'slide',
          id: 'd5-ma-s4',
          title: 'Letter of Intent (LOI)',
          content:
            'The LOI establishes the framework for negotiations and typically includes the proposed transaction structure, preliminary valuation range, exclusivity period (60-120 days), key conditions, governance commitments, and confidentiality provisions. Most LOI terms are non-binding except exclusivity and confidentiality. The LOI signals serious intent and authorizes the significant expense of due diligence.',
          visual: {
            type: 'table',
            headers: ['LOI Element', 'Typical Terms', 'Binding?'],
            rows: [
              ['Transaction Structure', 'Merger, asset purchase, or membership substitution', 'No'],
              ['Preliminary Valuation', 'Range based on initial analysis', 'No'],
              ['Exclusivity Period', '60-120 days of no-shop provision', 'Yes'],
              ['Due Diligence Scope', 'Access to data rooms, management, facilities', 'No'],
              ['Key Conditions', 'Board approval, regulatory clearance, financing', 'No'],
              ['Governance Commitments', 'Board seats, advisory councils, name retention', 'No'],
              ['Confidentiality', 'NDA provisions and breach remedies', 'Yes'],
              ['Break-Up Fee', '$0.5-2M if one party walks without cause', 'Yes (if included)'],
            ],
          },
          keyTakeaway:
            'The LOI is mostly non-binding but sets negotiating anchors — exclusivity and confidentiality clauses are the critical binding provisions.',
        },
        {
          kind: 'slide',
          id: 'd5-ma-s5',
          title: 'Due Diligence: Financial Analysis',
          content:
            'Financial due diligence examines 3-5 years of audited financials, payer mix and contract terms, revenue cycle metrics, capital expenditure needs, pension/OPEB liabilities, malpractice claims, and intercompany transactions. A "quality of earnings" analysis adjusts EBITDA for non-recurring items, related-party transactions, and unsustainable cost reductions. Financial DD often reveals 10-20% variance from initial management representations.',
          visual: {
            type: 'table',
            headers: ['Financial DD Area', 'Key Questions', 'Red Flags'],
            rows: [
              ['Revenue Quality', 'Sustainable growth? Payer mix trends?', 'Declining commercial mix, Medicare sequestration exposure'],
              ['Cost Structure', 'Labor costs vs. benchmark? Deferred maintenance?', 'Below-market wages (unsustainable), aging plant'],
              ['Working Capital', 'A/R aging? DNFB trends?', 'Growing A/R days, rising DNFB'],
              ['Pension/OPEB', 'Funded status? Future obligations?', 'Underfunded DB plan, retiree health benefits'],
              ['Capital Needs', 'Deferred capex? Regulatory requirements?', 'IT obsolescence, life safety deficiencies'],
              ['Quality of Earnings', 'Non-recurring items? Adjusted EBITDA?', 'One-time gains inflating margins'],
            ],
          },
          keyTakeaway:
            'Financial due diligence is about finding what management did not tell you — quality of earnings analysis separates sustainable performance from one-time items.',
        },
        {
          kind: 'slide',
          id: 'd5-ma-s6',
          title: 'Due Diligence: Clinical Quality, Legal & IT',
          content:
            'Clinical DD evaluates quality metrics (mortality, readmissions, HAIs), medical staff culture, employed physician contracts, and clinical program viability. Legal DD examines regulatory compliance, litigation exposure, fraud risk, and license status. IT DD assesses EHR systems (Epic, Cerner, Meditech), cybersecurity posture, infrastructure age, and integration complexity — EHR migration alone can cost $50-150M for a mid-size hospital.',
          visual: {
            type: 'table',
            headers: ['DD Domain', 'Critical Items', 'Cost Impact'],
            rows: [
              ['Clinical Quality', 'CMS star ratings, Leapfrog, HAI rates', 'Quality penalties up to 6% of Medicare'],
              ['Medical Staff', 'Key physician retention risk, recruitment gaps', '$500K-$1M per physician replacement'],
              ['Compliance', 'OIG exclusions, billing audit findings, EMTALA', 'False Claims Act: treble damages + $11K/claim'],
              ['Litigation', 'Pending malpractice, employment claims', 'Reserve adequacy, tail coverage needs'],
              ['IT / EHR', 'System compatibility, data migration scope', 'EHR conversion: $50-150M for mid-size hospital'],
              ['Cybersecurity', 'HIPAA compliance, breach history, vulnerability', 'Average breach cost: $10.9M per incident'],
            ],
          },
          keyTakeaway:
            'Non-financial due diligence often reveals the costliest surprises — EHR migration, physician retention, and compliance issues can dwarf financial adjustments.',
        },
        {
          kind: 'slide',
          id: 'd5-ma-s7',
          title: 'Valuation Method 1: Discounted Cash Flow (DCF)',
          content:
            'DCF values a hospital based on projected future free cash flows discounted to present value. A 5-10 year projection period is used, with a terminal value capturing value beyond the projection period. The discount rate reflects the weighted average cost of capital (typically 7-10% for hospitals). DCF is the most theoretically sound method but is highly sensitive to growth assumptions and the discount rate.',
          visual: {
            type: 'formula',
            expression: 'Enterprise Value = Sum of [FCF_t / (1 + r)^t] + Terminal Value / (1 + r)^n',
            variables: {
              'FCF_t': 'Free cash flow in year t',
              r: 'Discount rate (WACC, typically 7-10% for hospitals)',
              n: 'Number of projection years (typically 5-10)',
              'Terminal Value': 'FCF_n x (1 + g) / (r - g), where g = long-term growth rate (2-3%)',
            },
          },
          keyTakeaway:
            'DCF is the gold standard for hospital valuation but is only as reliable as its assumptions — always sensitivity-test key variables.',
        },
        {
          kind: 'slide',
          id: 'd5-ma-s8',
          title: 'Valuation Methods 2 & 3: Comparables and Replacement Cost',
          content:
            'Comparable transaction analysis values a hospital based on multiples paid in similar deals — typically expressed as EV/EBITDA or EV/Revenue. Hospital transactions have ranged from 6-12x EBITDA depending on market, size, and strategic value. Replacement cost estimates what it would cost to build an equivalent facility from scratch, including construction, equipment, licensing, and startup losses. This sets a ceiling on rational valuations.',
          visual: {
            type: 'table',
            headers: ['Valuation Method', 'Typical Range', 'Best Used When', 'Limitation'],
            rows: [
              ['DCF', 'Varies widely', 'Target has stable, projectable cash flows', 'Sensitive to assumptions'],
              ['EV/EBITDA Multiple', '6-12x', 'Sufficient comparable transactions exist', 'Comparability challenges'],
              ['EV/Revenue Multiple', '0.5-2.0x', 'Target has negative/volatile EBITDA', 'Ignores profitability differences'],
              ['Replacement Cost', '$1-3M per bed (new build)', 'Valuation ceiling or strategic build analysis', 'Ignores market position, brand'],
              ['Asset-Based', 'Book value +/- adjustments', 'Distressed targets or asset-heavy entities', 'Ignores going-concern value'],
            ],
          },
          keyTakeaway:
            'Use multiple valuation methods and triangulate — no single method captures all dimensions of a hospital\'s strategic and financial value.',
        },
        {
          kind: 'slide',
          id: 'd5-ma-s9',
          title: 'Deal Structures: Asset Purchase vs. Merger',
          content:
            'Asset purchases transfer specific assets and (assumed) liabilities, allowing the buyer to cherry-pick and leave unwanted liabilities behind. Stock/membership interest purchases transfer the entire legal entity including all assets AND all liabilities (known and unknown). Mergers combine two entities into one. For nonprofit-to-nonprofit deals, "membership substitution" is common, where the acquirer replaces the target\'s sole member.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Asset Purchase',
              items: [
                'Buyer selects specific assets to acquire',
                'Can exclude unwanted liabilities',
                'Requires individual asset transfer (contracts, licenses)',
                'New Medicare/Medicaid provider numbers may be needed',
                'Better protection for buyer',
                'More complex and time-consuming',
              ],
            },
            right: {
              label: 'Membership Interest / Stock Purchase',
              items: [
                'Entire entity transfers with all assets and liabilities',
                'Buyer inherits ALL liabilities (known and unknown)',
                'Contracts and licenses typically transfer automatically',
                'Medicare/Medicaid numbers are preserved',
                'Simpler execution',
                'Greater risk for buyer (hidden liabilities)',
              ],
            },
          },
          keyTakeaway:
            'Asset purchases protect the buyer from unknown liabilities; stock/membership purchases are simpler but carry more risk — the choice shapes the entire deal.',
        },
        {
          kind: 'slide',
          id: 'd5-ma-s10',
          title: 'Definitive Agreement Key Terms',
          content:
            'The definitive agreement is the binding contract that governs the transaction. Key provisions include representations and warranties (seller\'s guarantees about the business), covenants (operating restrictions between signing and closing), conditions to closing (regulatory approvals, no material adverse change), indemnification provisions, and termination rights. Escrow holdbacks of 5-15% of purchase price protect against post-closing discoveries.',
          visual: {
            type: 'table',
            headers: ['DA Provision', 'Purpose', 'Hospital-Specific Considerations'],
            rows: [
              ['Reps & Warranties', 'Seller guarantees about financial/legal status', 'Medicare compliance, medical staff matters, malpractice'],
              ['Covenants', 'Operating restrictions pre-closing', 'No new physician contracts, capital limits, no scope changes'],
              ['Conditions Precedent', 'Must be met before closing', 'FTC/state AG clearance, board approval, HSR filing'],
              ['Material Adverse Change', 'Allows buyer to walk if target deteriorates', 'Volume decline, CMS survey deficiency, key physician departures'],
              ['Indemnification', 'Post-closing liability allocation', 'Tail malpractice coverage, environmental remediation'],
              ['Escrow / Holdback', 'Portion of price held for claims', 'Typically 5-15% for 12-24 months post-close'],
            ],
          },
          keyTakeaway:
            'The definitive agreement allocates risk between buyer and seller — strong reps & warranties and indemnification provisions protect against post-closing surprises.',
        },
        {
          kind: 'slide',
          id: 'd5-ma-s11',
          title: 'M&A Pitfalls and Success Factors',
          content:
            'Studies show 50-70% of healthcare M&A transactions fail to achieve projected synergies. Common pitfalls include overpaying based on aggressive synergy assumptions, cultural incompatibility, physician flight, IT integration costs exceeding estimates, and underestimating regulatory hurdles. Success factors include realistic valuation, early integration planning, cultural due diligence, physician engagement from day one, and dedicated PMI resources.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Common Pitfalls',
              items: [
                'Overpaying due to "strategic premium" pressure',
                'Ignoring cultural incompatibility',
                'Underestimating EHR integration cost/time',
                'Losing key physicians during uncertainty',
                'Projecting synergies without implementation plans',
                'Inadequate regulatory preparation',
              ],
            },
            right: {
              label: 'Success Factors',
              items: [
                'Disciplined valuation with downside scenarios',
                'Cultural due diligence and integration planning',
                'Realistic IT migration timeline and budget',
                'Physician engagement and retention programs',
                'Detailed synergy roadmaps with accountability',
                'Early regulatory strategy and legal preparation',
              ],
            },
          },
          keyTakeaway:
            'The majority of healthcare M&A deals underperform expectations — success requires as much focus on integration and culture as on financial analysis.',
        },
        {
          kind: 'slide',
          id: 'd5-ma-s12',
          title: 'Synergy Analysis Framework',
          content:
            'Synergies in hospital M&A fall into revenue synergies (harder to achieve) and cost synergies (more reliable). Revenue synergies include new service lines, expanded referral networks, and improved payer leverage. Cost synergies include supply chain consolidation, shared services, and administrative de-duplication. A realistic synergy timeline assumes 25% in Year 1, 60% in Year 2, and 90%+ by Year 3.',
          visual: {
            type: 'table',
            headers: ['Synergy Category', 'Examples', 'Typical Savings', 'Timeline'],
            rows: [
              ['Supply Chain', 'GPO consolidation, implant standardization', '10-15% of supply spend', 'Year 1-2'],
              ['Shared Services', 'Revenue cycle, HR, finance, legal', '15-25% of back-office cost', 'Year 2-3'],
              ['Clinical Consolidation', 'Service line rationalization, OR scheduling', '5-10% of clinical overhead', 'Year 2-4'],
              ['Revenue Enhancement', 'New services, referral capture, payer leverage', '2-5% revenue uplift', 'Year 2-5'],
              ['IT Consolidation', 'Single EHR, infrastructure sharing', '20-30% of IT spend (post-migration)', 'Year 3-5'],
              ['Workforce Optimization', 'Admin de-duplication, span of control', '3-5% of admin labor', 'Year 1-2'],
            ],
          },
          keyTakeaway:
            'Cost synergies are more reliable and faster to achieve than revenue synergies — base your valuation primarily on cost synergies with revenue upside as bonus.',
        },
      ],
    },
    {
      id: 'd5-mergers-acquisitions-practice',
      topicId: 'd5-mergers-acquisitions',
      title: 'Mergers & Acquisitions Strategy — Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd5-ma-q1',
          type: 'scenario',
          scenarioContext:
            'Metro Health System (8 hospitals, $4B revenue) is evaluating acquiring Valley Community Hospital (200 beds, $300M revenue, EBITDA $20M). Valley is the only hospital within 30 miles of its community and has been losing $5M/year on operations. Valley has an aging plant requiring $50M in deferred capital investment. The medical staff includes 15 employed physicians with above-market contracts.',
          prompt: 'What is the most critical financial due diligence finding in this scenario?',
          options: [
            'Valley\'s $300M revenue base is attractive for system growth',
            'The $50M deferred capital need plus above-market physician contracts create significant hidden costs beyond the purchase price',
            'Valley\'s EBITDA of $20M suggests strong operational performance',
            'Being the sole community provider guarantees strong volume',
          ],
          correctAnswer: 1,
          explanation:
            'While Valley has a stated EBITDA of $20M, the $50M deferred capital need represents immediate post-close spending that reduces the effective value. Above-market physician contracts may need to be renegotiated or honored, creating additional cost or retention risk. These "below the line" items often exceed the purchase price itself.',
          difficulty: 3,
          tags: ['M&A', 'due-diligence', 'financial-analysis', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q2',
          type: 'multiple-choice',
          prompt:
            'A hospital has an adjusted EBITDA of $25M. Comparable transactions show an EV/EBITDA multiple of 8x. What is the implied enterprise value?',
          options: ['$3.125M', '$25M', '$200M', '$250M'],
          correctAnswer: 2,
          explanation:
            'Enterprise Value = EBITDA x Multiple = $25M x 8 = $200M. This is a starting point for negotiations; adjustments for strategic premium, deferred capital, and liabilities follow.',
          difficulty: 1,
          tags: ['M&A', 'valuation', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q3',
          type: 'matching',
          prompt: 'Match each M&A strategy type to its best description.',
          matchPairs: [
            { term: 'Horizontal integration', definition: 'Acquiring a similar hospital to gain market share' },
            { term: 'Vertical integration', definition: 'Acquiring physician practices or post-acute facilities' },
            { term: 'Market expansion', definition: 'Entering a new geographic territory' },
            { term: 'Diversification', definition: 'Adding a new business line like a health plan' },
          ],
          correctAnswer: [
            'Acquiring a similar hospital to gain market share',
            'Acquiring physician practices or post-acute facilities',
            'Entering a new geographic territory',
            'Adding a new business line like a health plan',
          ],
          explanation:
            'Each strategy addresses different strategic needs. Horizontal integration is the most common form of hospital M&A.',
          difficulty: 1,
          tags: ['M&A', 'strategy-types'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q4',
          type: 'scenario',
          scenarioContext:
            'You are the CFO evaluating a DCF valuation of a target hospital. The investment bank projects free cash flows of $15M, $18M, $22M, $25M, and $28M over the next five years, with a terminal growth rate of 2.5% and a discount rate of 9%. The terminal value calculated is $441M. Total present value of the five-year cash flows is $87M.',
          prompt: 'What percentage of the total enterprise value comes from the terminal value?',
          options: [
            'Approximately 17%',
            'Approximately 50%',
            'Approximately 77%',
            'Approximately 83%',
          ],
          correctAnswer: 2,
          explanation:
            'PV of terminal value = $441M / (1.09)^5 = $441M / 1.539 = $286.5M. Total EV = $87M + $286.5M = $373.5M. Terminal value % = $286.5M / $373.5M = 76.7%, approximately 77%. This heavy dependence on terminal value is typical and highlights the sensitivity of DCF to long-term growth and discount rate assumptions.',
          difficulty: 3,
          tags: ['M&A', 'valuation', 'DCF', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q5',
          type: 'multiple-choice',
          prompt:
            'Which deal structure best protects the buyer from unknown liabilities of the target hospital?',
          options: [
            'Stock purchase',
            'Membership interest substitution',
            'Asset purchase',
            'Statutory merger',
          ],
          correctAnswer: 2,
          explanation:
            'An asset purchase allows the buyer to select specific assets and exclude unwanted liabilities. The seller retains responsibility for liabilities not specifically assumed. Stock/membership purchases and mergers transfer all liabilities to the buyer.',
          difficulty: 2,
          tags: ['M&A', 'deal-structure'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q6',
          type: 'true-false',
          prompt:
            'Most terms in a Letter of Intent are legally binding on both parties.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'Most LOI terms (valuation, structure, governance) are non-binding expressions of intent. Only specific provisions — typically exclusivity (no-shop), confidentiality, and sometimes break-up fees — are binding.',
          difficulty: 1,
          tags: ['M&A', 'LOI', 'legal'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q7',
          type: 'scenario',
          scenarioContext:
            'During due diligence of a 250-bed target hospital, your team discovers: (1) The EHR is a legacy Meditech system requiring full replacement, estimated at $80M. (2) Three of five highest-revenue surgeons have expressed intent to leave if the acquisition closes. (3) The target has an underfunded defined benefit pension with a $40M unfunded liability. (4) Two CMS survey deficiencies remain unresolved.',
          prompt: 'Which finding should most significantly reduce your valuation of the target?',
          options: [
            'The EHR replacement cost of $80M',
            'Potential loss of three top surgeons representing $30M in annual revenue',
            'The $40M unfunded pension liability',
            'The unresolved CMS survey deficiencies',
          ],
          correctAnswer: 0,
          explanation:
            'While all findings are significant, the $80M EHR replacement is the largest single-item cost exposure and is virtually unavoidable — you cannot operate a system long-term on incompatible EHR platforms. The surgeon risk is serious but potentially mitigable through retention packages. The pension liability is a known, quantifiable obligation. CMS deficiencies are usually correctable.',
          difficulty: 3,
          tags: ['M&A', 'due-diligence', 'valuation-adjustments', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q8',
          type: 'drag-drop',
          prompt: 'Place the M&A process steps in the correct chronological order.',
          categories: [
            {
              name: 'Chronological Order',
              items: [
                'Strategic assessment and target identification',
                'Confidentiality agreement and initial discussions',
                'Letter of Intent execution',
                'Due diligence investigation',
                'Regulatory filings and approvals',
                'Definitive agreement and closing',
              ],
            },
          ],
          correctAnswer: [
            'Strategic assessment and target identification',
            'Confidentiality agreement and initial discussions',
            'Letter of Intent execution',
            'Due diligence investigation',
            'Regulatory filings and approvals',
            'Definitive agreement and closing',
          ],
          explanation:
            'The M&A process follows a structured sequence from strategy through close, with each phase building on the previous one.',
          difficulty: 2,
          tags: ['M&A', 'process'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q9',
          type: 'multiple-choice',
          prompt:
            'What is the typical range for EV/EBITDA multiples in nonprofit hospital transactions?',
          options: ['1-3x', '6-12x', '15-20x', '25-30x'],
          correctAnswer: 1,
          explanation:
            'Nonprofit hospital transactions typically trade at 6-12x EBITDA, depending on the target\'s market position, growth prospects, strategic value, and competitive dynamics. Highly desirable targets in attractive markets can command premiums above this range.',
          difficulty: 2,
          tags: ['M&A', 'valuation', 'multiples'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q10',
          type: 'scenario',
          scenarioContext:
            'Your health system is evaluating two potential acquisition targets. Target A: 300-bed hospital, 10x EBITDA ($350M value), same EHR platform, strong medical staff, growing market, 60 miles from your nearest facility. Target B: 150-bed hospital, 7x EBITDA ($70M value), different EHR, aging medical staff, declining market, directly adjacent to your flagship hospital.',
          prompt: 'Which target likely offers better strategic value despite financial metrics?',
          options: [
            'Target B, because the lower multiple means it\'s a better deal financially',
            'Target A, because market growth, EHR compatibility, and geographic expansion provide sustainable value despite the higher multiple',
            'Target B, because geographic proximity enables better integration',
            'Neither — the system should focus on organic growth instead',
          ],
          correctAnswer: 1,
          explanation:
            'Target A\'s higher multiple is justified by growing market, EHR compatibility (avoiding $50-150M migration), strong medical staff (retention), and geographic expansion (new market entry). Target B\'s lower multiple reflects its problems: aging staff, declining market, and EHR migration cost that effectively raises the real price significantly.',
          difficulty: 3,
          tags: ['M&A', 'strategic-analysis', 'valuation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q11',
          type: 'multiple-choice',
          prompt:
            'A "quality of earnings" analysis in M&A due diligence primarily adjusts EBITDA for which of the following?',
          options: [
            'Inflation and currency fluctuations',
            'Non-recurring items, related-party transactions, and unsustainable cost reductions',
            'Changes in patient volume only',
            'Bond covenant compliance metrics',
          ],
          correctAnswer: 1,
          explanation:
            'Quality of earnings adjusts reported EBITDA for items that inflate or deflate sustainable profitability: one-time gains/losses, related-party transactions (above/below market), unsustainable cost cuts (deferred maintenance), and revenue timing issues.',
          difficulty: 2,
          tags: ['M&A', 'due-diligence', 'quality-of-earnings'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q12',
          type: 'fill-blank',
          prompt:
            'Studies suggest that ___% to ___% of healthcare M&A transactions fail to achieve their projected synergies.',
          correctAnswer: '50 to 70',
          explanation:
            'Research consistently shows that 50-70% of healthcare mergers underperform synergy projections, underscoring the importance of realistic planning and dedicated integration resources.',
          difficulty: 2,
          tags: ['M&A', 'synergies', 'performance'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q13',
          type: 'multiple-choice',
          prompt:
            'Which type of synergy is generally considered more reliable and faster to achieve in hospital M&A?',
          options: [
            'Revenue synergies from new service lines',
            'Revenue synergies from improved payer leverage',
            'Cost synergies from supply chain and shared services',
            'Revenue synergies from expanded referral networks',
          ],
          correctAnswer: 2,
          explanation:
            'Cost synergies (supply chain consolidation, shared services, administrative de-duplication) are more reliable and typically achievable within 1-2 years. Revenue synergies depend on market dynamics and take longer to materialize.',
          difficulty: 2,
          tags: ['M&A', 'synergies'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q14',
          type: 'true-false',
          prompt:
            'In a membership substitution transaction, the acquiring system replaces the target hospital\'s sole corporate member, and the target hospital continues to exist as a separate legal entity.',
          options: ['True', 'False'],
          correctAnswer: 'True',
          explanation:
            'Membership substitution is common in nonprofit hospital M&A. The acquirer becomes the sole member (controlling entity) of the target, which retains its legal identity, tax-exempt status, and license. This structure is simpler than a full asset purchase or merger.',
          difficulty: 2,
          tags: ['M&A', 'deal-structure', 'nonprofit'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q15',
          type: 'scenario',
          scenarioContext:
            'You are finalizing a definitive agreement for a $200M hospital acquisition. The seller\'s counsel is pushing back on the buyer\'s request for a 15% escrow holdback ($30M) for 24 months. The seller argues that 5% ($10M) for 12 months is standard. Your due diligence revealed moderate litigation risk and some uncertainty around Medicare cost report settlements.',
          prompt: 'What is the most reasonable negotiating position?',
          options: [
            'Accept the seller\'s 5% / 12-month position to close the deal faster',
            'Insist on 15% / 24 months because buyer protection is paramount',
            'Propose 10% / 18 months with specific release milestones tied to resolution of identified risks',
            'Eliminate the escrow entirely and rely on representations and warranties insurance',
          ],
          correctAnswer: 2,
          explanation:
            'A 10% / 18-month escrow with milestone-based releases balances both parties\' interests. It provides meaningful buyer protection for the identified risks while not being so punitive that it blocks the deal. Tying releases to specific risk resolution (litigation outcomes, cost report settlements) creates clear, objective criteria.',
          difficulty: 3,
          tags: ['M&A', 'definitive-agreement', 'negotiations', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q16',
          type: 'multiple-choice',
          prompt:
            'Replacement cost valuation for a hospital typically estimates what figure per licensed bed for new construction?',
          options: [
            '$100,000 - $250,000 per bed',
            '$500,000 - $800,000 per bed',
            '$1,000,000 - $3,000,000 per bed',
            '$5,000,000 - $10,000,000 per bed',
          ],
          correctAnswer: 2,
          explanation:
            'New hospital construction typically costs $1-3M per bed depending on location, acuity level, and building specifications. This figure sets a theoretical ceiling on acquisition pricing — it is usually cheaper to buy than build.',
          difficulty: 2,
          tags: ['M&A', 'valuation', 'replacement-cost'],
        },
        {
          kind: 'question',
          id: 'd5-ma-q17',
          type: 'scenario',
          scenarioContext:
            'A rural 75-bed critical access hospital approaches your system seeking affiliation. The hospital has a -3% operating margin, 40 DCOH, an aging medical staff with an average age of 62, and serves as the sole provider within 50 miles. The community has a population of 25,000 with declining demographics. The hospital\'s EHR is the same platform as your system.',
          prompt: 'What is the most important strategic consideration for this acquisition?',
          options: [
            'The negative operating margin makes this an unattractive target',
            'The community mission obligation and network integrity value must be weighed against the ongoing operating subsidy required',
            'The aging medical staff makes the acquisition too risky',
            'The shared EHR platform is the only factor that matters',
          ],
          correctAnswer: 1,
          explanation:
            'Rural CAH acquisitions are rarely financially attractive on their own. The strategic calculus centers on community mission (sole provider), network integrity (referral patterns to the system\'s tertiary hospital), and the ongoing operating subsidy required. The shared EHR platform is a significant cost advantage but not the primary strategic driver.',
          difficulty: 3,
          tags: ['M&A', 'rural-health', 'strategic-analysis', 'mission', 'scenario'],
        },
      ],
    },
  ],
};
