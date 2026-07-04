import type { Topic } from '../../types';

export const capitalMarkets: Topic = {
  id: 'd5-capital-markets',
  domainId: 'strategic-finance',
  title: 'Capital Markets & Debt Financing',
  description:
    'Tax-exempt bond financing, bond ratings and criteria, debt covenants, credit analysis, interest rate risk management, refunding and refinancing, working capital lines, and direct placement vs public offering.',
  lessons: [
    {
      id: 'd5-capital-markets-learn',
      topicId: 'd5-capital-markets',
      title: 'Capital Markets & Debt Financing',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd5-cm-s1',
          title: 'Overview of Hospital Capital Financing',
          content:
            'Hospitals require significant capital for facilities, equipment, and technology — typically $50-200M annually for large systems. Tax-exempt nonprofit hospitals can access the municipal bond market at below-market interest rates. For-profit hospitals use corporate bonds, bank debt, and equity. Capital structure decisions (how much debt vs. internal funding) directly affect financial flexibility, bond ratings, and long-term viability.',
          visual: {
            type: 'table',
            headers: ['Capital Source', 'Cost of Capital', 'Availability', 'Best For'],
            rows: [
              ['Tax-Exempt Bonds', '3-5% (below market)', '501(c)(3) hospitals', 'Major construction, equipment'],
              ['Taxable Bonds', '5-7%', 'Any hospital', 'Non-qualified projects, refundings'],
              ['Bank Loans / Lines', 'Variable (SOFR + spread)', 'Creditworthy borrowers', 'Working capital, bridge financing'],
              ['Operating Cash Flow', 'No explicit cost', 'All hospitals', 'Routine capital, debt repayment'],
              ['Philanthropy', 'No cost', 'Strong development programs', 'Strategic projects, endowment'],
              ['Leases (ASC 842)', 'Implicit rate in lease', 'Equipment, some facilities', 'Equipment with shorter useful life'],
            ],
          },
          keyTakeaway:
            'Tax-exempt bond financing is the most valuable capital tool for nonprofit hospitals — preserving 501(c)(3) status protects this critical advantage.',
        },
        {
          kind: 'slide',
          id: 'd5-cm-s2',
          title: 'Tax-Exempt Bond Financing (501(c)(3) Bonds)',
          content:
            'Section 501(c)(3) bonds allow nonprofit hospitals to borrow at tax-exempt interest rates, typically 100-200 basis points below taxable rates. These bonds are issued through a governmental conduit issuer (state or local authority) and must comply with IRS regulations including use-of-proceeds restrictions, private use limits, and arbitrage rebate requirements. Violating these rules can result in bonds being declared taxable retroactively.',
          visual: {
            type: 'list',
            items: [
              'Conduit issuer: State/local authority issues bonds on hospital\'s behalf',
              'Tax-exempt interest: Investors accept lower rates due to tax benefit',
              'Savings: 100-200 bps below taxable rates (~$1-2M per $100M borrowed)',
              'IRS restrictions: Must be used for exempt purposes (patient care, not physician offices for private practice)',
              'Private use test: No more than 5% private business use of bond-financed facilities',
              'Arbitrage: Cannot invest bond proceeds at higher rates and profit from spread',
              'Compliance: Ongoing post-issuance compliance monitoring required',
            ],
          },
          keyTakeaway:
            'Tax-exempt bonds save hospitals millions in interest costs but carry strict compliance requirements — violations can trigger taxable bond status retroactively.',
        },
        {
          kind: 'slide',
          id: 'd5-cm-s3',
          title: 'Bond Ratings: The Rating Agency Framework',
          content:
            'Three rating agencies — S&P, Moody\'s, and Fitch — evaluate hospital creditworthiness and assign ratings that determine borrowing costs. Ratings range from AAA (highest) to D (default). Most hospitals fall in the A to BBB range. Each notch in rating translates to approximately 10-25 basis points in interest rate. The rating process examines financial performance, market position, governance, and strategic positioning.',
          visual: {
            type: 'table',
            headers: ['Rating (S&P)', 'Moody\'s Equivalent', 'Interest Rate Impact', '% of Nonprofit Hospitals'],
            rows: [
              ['AAA', 'Aaa', 'Lowest rates', '<1%'],
              ['AA+/AA/AA-', 'Aa1/Aa2/Aa3', '+10-30 bps vs. AAA', '5-8%'],
              ['A+/A/A-', 'A1/A2/A3', '+30-60 bps vs. AAA', '25-35%'],
              ['BBB+/BBB/BBB-', 'Baa1/Baa2/Baa3', '+60-150 bps vs. AAA', '30-40%'],
              ['BB+ and below', 'Ba1 and below', '+200+ bps vs. AAA (junk)', '10-15%'],
              ['Not Rated', 'Not Rated', 'Higher rates or limited access', '15-20%'],
            ],
          },
          keyTakeaway:
            'Bond ratings directly determine borrowing costs — a downgrade from A to BBB on $500M of debt can cost $3-7.5M annually in additional interest.',
        },
        {
          kind: 'slide',
          id: 'd5-cm-s4',
          title: 'Key Rating Agency Criteria',
          content:
            'Rating agencies evaluate hospitals across four main categories: financial performance (operating margin, cash flow), balance sheet strength (DCOH, leverage), market position (market share, competition, demographics), and management/governance (strategic clarity, board effectiveness). Financial metrics carry the most weight, but a strong market position or exceptional management can support a higher rating than financials alone would suggest.',
          visual: {
            type: 'table',
            headers: ['Rating Factor', 'Weight', 'Key Metrics', 'A-Rated Benchmark'],
            rows: [
              ['Financial Performance', '~35%', 'Operating margin, EBIDA margin', '3-4%, 9-12%'],
              ['Balance Sheet', '~30%', 'DCOH, cash-to-debt, debt-to-cap', '200+ days, >100%, <40%'],
              ['Market Position', '~20%', 'Market share, competition, service area', 'Top 1-2 in market'],
              ['Management/Governance', '~15%', 'Strategic plan, board quality, management depth', 'Clear strategy, strong board'],
            ],
          },
          keyTakeaway:
            'Financial metrics dominate but market position and management quality can elevate or depress ratings — the evaluation is holistic, not purely quantitative.',
        },
        {
          kind: 'slide',
          id: 'd5-cm-s5',
          title: 'Debt Covenants',
          content:
            'Bond covenants are contractual obligations that borrowers must maintain. Financial covenants set minimum performance levels (DSCR, DCOH, operating margin). Negative covenants restrict actions (additional debt limits, asset disposition, merger restrictions). Violating covenants triggers cure periods (typically 30-90 days), and uncured violations can lead to bond acceleration — requiring immediate repayment of the full outstanding balance.',
          visual: {
            type: 'table',
            headers: ['Covenant Type', 'Typical Requirement', 'Consequence of Violation'],
            rows: [
              ['DSCR Minimum', '>1.1x (annual)', 'Hire consultant; if uncured, event of default'],
              ['DCOH Minimum', '>60-90 days', 'Restricted spending; potential acceleration'],
              ['Additional Bonds Test', 'Pro forma DSCR >1.25x', 'Cannot issue new debt'],
              ['Rate Covenant', 'Set rates to meet DSCR', 'Must increase charges/rates'],
              ['Reporting Covenant', 'Audited financials within 180 days', 'Technical default if late'],
              ['Transfer / Merger', 'Trustee/bondholder consent required', 'Cannot merge without approval'],
            ],
          },
          keyTakeaway:
            'Covenant violations are not theoretical risks — they trigger real consequences including consultant requirements, spending restrictions, and potential bond acceleration.',
        },
        {
          kind: 'slide',
          id: 'd5-cm-s6',
          title: 'Interest Rate Risk Management',
          content:
            'Hospitals with variable-rate debt or upcoming refinancings face interest rate risk. Hedging instruments include interest rate swaps (converting variable to fixed), caps (limiting maximum variable rate), and collars (combining cap and floor). Swap accounting under ASC 815 requires careful hedge documentation. Large systems may carry $100M+ in swap notional value, and swap termination costs during rate environments can reach tens of millions.',
          visual: {
            type: 'table',
            headers: ['Instrument', 'How It Works', 'Cost', 'Risk'],
            rows: [
              ['Interest Rate Swap', 'Hospital pays fixed, receives variable', 'No upfront cost (implicit in fixed rate)', 'Mark-to-market losses if rates fall'],
              ['Interest Rate Cap', 'Insurance against rates exceeding a strike', 'Upfront premium (0.5-2% of notional)', 'Premium cost is sunk if rates stay low'],
              ['Interest Rate Collar', 'Cap plus floor (limits upside and downside)', 'Lower premium than cap alone', 'Limits benefit if rates fall significantly'],
              ['Forward Starting Swap', 'Locks in future swap rate today', 'No upfront cost', 'Opportunity cost if rates decline'],
            ],
          },
          keyTakeaway:
            'Interest rate risk management is essential for hospitals with variable-rate debt — but hedging instruments carry their own risks and costs.',
        },
        {
          kind: 'slide',
          id: 'd5-cm-s7',
          title: 'Refunding and Refinancing',
          content:
            'Hospitals refinance existing debt to take advantage of lower interest rates (refunding), extend maturities, modify covenants, or consolidate multiple bond series. An advance refunding issues new bonds to pay off old bonds before their call date. Current refundings occur at or after the call date. The Tax Cuts and Jobs Act of 2017 eliminated tax-exempt advance refundings, limiting nonprofit hospital refinancing options.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Current Refunding',
              items: [
                'Old bonds are at or past their call date',
                'Proceeds immediately retire old bonds',
                'Can be tax-exempt',
                'Simpler structure',
                'Available to all issuers',
              ],
            },
            right: {
              label: 'Advance Refunding (Pre-2018)',
              items: [
                'Old bonds not yet callable',
                'Proceeds held in escrow until call date',
                'Tax-exempt advance refundings eliminated in 2017',
                'Taxable advance refundings still available',
                'More complex, higher costs',
              ],
            },
          },
          keyTakeaway:
            'The elimination of tax-exempt advance refundings in 2017 significantly limited nonprofit hospitals\' refinancing flexibility — taxable refundings remain available but at higher rates.',
        },
        {
          kind: 'slide',
          id: 'd5-cm-s8',
          title: 'Direct Placement vs. Public Offering',
          content:
            'Public bond offerings are sold to multiple investors through an underwriter and trade in the secondary market. Direct placements (bank loans structured as bonds) are sold to a single bank or small group, with lower issuance costs but potentially higher interest rates and shorter maturities. Direct placements are faster to execute (weeks vs. months) and avoid the public disclosure requirements of publicly offered bonds.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Public Offering',
              items: [
                'Sold to broad investor base via underwriter',
                'Requires official statement (public disclosure)',
                'Rating required (adds credibility and cost)',
                'Higher issuance costs ($500K-$2M+)',
                'Better rates for highly rated issuers',
                'Longer maturity (20-30+ years)',
              ],
            },
            right: {
              label: 'Direct Placement / Bank Loan',
              items: [
                'Sold to single bank or small group',
                'Limited disclosure requirements',
                'Rating optional (but may reduce rate)',
                'Lower issuance costs ($50K-$200K)',
                'Faster execution (2-4 weeks)',
                'Shorter maturity (5-10 years typical)',
              ],
            },
          },
          keyTakeaway:
            'Direct placements offer speed and lower costs for smaller financings; public offerings provide better rates and longer maturities for large capital needs.',
        },
        {
          kind: 'slide',
          id: 'd5-cm-s9',
          title: 'Working Capital Lines of Credit',
          content:
            'Working capital lines provide short-term borrowing capacity to cover timing mismatches between revenue collection and expense payments. Hospitals typically maintain lines equal to 30-60 days of operating expenses. Lines are usually committed (bank guarantees availability) with annual fees of 0.15-0.50% on the committed amount, plus interest on drawn amounts at SOFR + 50-150 bps.',
          visual: {
            type: 'table',
            headers: ['Line Feature', 'Typical Terms', 'Purpose'],
            rows: [
              ['Committed Amount', '$20M - $200M', 'Maximum available to draw'],
              ['Commitment Fee', '0.15% - 0.50% annually', 'Cost of maintaining availability'],
              ['Interest Rate', 'SOFR + 50-150 bps', 'Cost on drawn amounts'],
              ['Maturity', '1-3 years (renewable)', 'Short-term facility'],
              ['Collateral', 'Unsecured or revenue pledge', 'Security for the bank'],
              ['Financial Covenants', 'DCOH, DSCR, leverage limits', 'Ongoing compliance requirements'],
            ],
          },
          keyTakeaway:
            'Working capital lines are insurance policies for liquidity — the commitment fee is the premium for guaranteed access to cash when needed.',
        },
        {
          kind: 'slide',
          id: 'd5-cm-s10',
          title: 'Credit Analysis and Debt Capacity',
          content:
            'Debt capacity analysis determines how much additional debt a hospital can take on while maintaining target credit metrics. The analysis models the impact of new debt on DSCR, DCOH, debt-to-capitalization, and cash-to-debt ratios. Additional bonds tests in existing covenants may set the ceiling. Pro forma analysis should stress-test scenarios including volume decline, margin compression, and interest rate increases.',
          visual: {
            type: 'formula',
            expression: 'Maximum Additional Debt = (Available DSCR Cushion x Annual Debt Service Capacity) / New Debt Service per Dollar Borrowed',
            variables: {
              'Available DSCR Cushion': 'Current DSCR minus minimum covenant DSCR',
              'Debt Service Capacity': 'Income available for debt service (IADS)',
              'Additional Bonds Test': 'Pro forma DSCR must exceed covenant threshold (typically 1.25x)',
              'Stress Test': 'Model with 10% volume decline and 200bps rate increase',
            },
          },
          keyTakeaway:
            'Debt capacity is not just what the market will lend — it is the maximum borrowing that preserves the hospital\'s target credit rating and covenant cushion.',
        },
        {
          kind: 'slide',
          id: 'd5-cm-s11',
          title: 'Capital Planning and the Debt-Equity Decision',
          content:
            'Hospitals must balance debt financing against internal equity (operating cash flow and reserves). Over-leveraging reduces financial flexibility and risks covenant violations during downturns. Under-leveraging hoards cash that could fund strategic investments. The optimal capital structure maintains target debt-to-capitalization ratios while preserving adequate liquidity. Most A-rated systems target 30-40% debt-to-capitalization.',
          visual: {
            type: 'table',
            headers: ['Funding Source', 'Advantages', 'Disadvantages', 'Best Application'],
            rows: [
              ['Debt (Bonds)', 'Preserves cash; tax-exempt rates available', 'Increases leverage, covenants, fixed obligations', 'Large, long-lived assets (buildings)'],
              ['Operating Cash Flow', 'No new obligations; maintains flexibility', 'Limited by annual cash generation', 'Routine capital, moderate projects'],
              ['Cash Reserves', 'Immediate availability; no issuance costs', 'Depletes liquidity buffer', 'Urgent needs; supplement other sources'],
              ['Philanthropy', 'No repayment; donor goodwill', 'Unpredictable; time-intensive', 'Named facilities, programs'],
              ['Leasing', 'Off-balance-sheet (historically); preserves debt capacity', 'Higher total cost; ASC 842 now capitalizes', 'Equipment with short useful life'],
            ],
          },
          keyTakeaway:
            'The right capital structure balances leverage against liquidity — every dollar of debt adds both capacity and risk.',
        },
      ],
    },
    {
      id: 'd5-capital-markets-practice',
      topicId: 'd5-capital-markets',
      title: 'Capital Markets & Debt Financing — Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd5-cm-q1',
          type: 'multiple-choice',
          prompt:
            'A nonprofit hospital\'s tax-exempt bond rate is 4.0%. A comparable taxable bond rate would be 5.5%. What is the annual interest savings on $200M of bonds?',
          options: ['$1.5M', '$3.0M', '$8.0M', '$11.0M'],
          correctAnswer: 1,
          explanation:
            'Annual savings = $200M x (5.5% - 4.0%) = $200M x 1.5% = $3.0M per year. Over a 30-year bond life, this totals $90M in interest savings — a major financial advantage of tax-exempt status.',
          difficulty: 1,
          tags: ['capital-markets', 'tax-exempt-bonds', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q2',
          type: 'true-false',
          prompt:
            'Under current law (post-2017 Tax Cuts and Jobs Act), nonprofit hospitals can still issue tax-exempt advance refunding bonds.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'The Tax Cuts and Jobs Act of 2017 eliminated tax-exempt advance refundings. Nonprofit hospitals can only do current refundings (at or after call date) on a tax-exempt basis. Advance refundings are still possible but must be done on a taxable basis at higher rates.',
          difficulty: 2,
          tags: ['capital-markets', 'refunding', 'tax-law'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q3',
          type: 'scenario',
          scenarioContext:
            'Your hospital has $300M in outstanding bonds with a DSCR covenant of 1.1x. Current income available for debt service (IADS) is $45M. Current annual debt service is $18M (DSCR = 2.5x). You are considering a $150M bond issuance for a new patient tower that would add $12M in annual debt service.',
          prompt: 'Would the new issuance pass a 1.25x additional bonds test?',
          options: [
            'Yes — pro forma DSCR = $45M / $30M = 1.5x, which exceeds 1.25x',
            'No — the additional bonds test requires 2.0x or higher',
            'Yes — but only if the existing DSCR is above 3.0x',
            'No — the hospital must pay off existing bonds first',
          ],
          correctAnswer: 0,
          explanation:
            'Pro forma DSCR = IADS / (Existing + New Debt Service) = $45M / ($18M + $12M) = $45M / $30M = 1.5x. This exceeds the 1.25x additional bonds test threshold. However, the DSCR cushion has decreased significantly from 2.5x, which will concern rating agencies.',
          difficulty: 3,
          tags: ['capital-markets', 'covenants', 'additional-bonds-test', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q4',
          type: 'matching',
          prompt: 'Match each bond rating to its general description.',
          matchPairs: [
            { term: 'AAA / Aaa', definition: 'Highest quality, extremely strong capacity to meet obligations' },
            { term: 'A / A', definition: 'Upper-medium grade, strong capacity but somewhat susceptible to economic conditions' },
            { term: 'BBB / Baa', definition: 'Medium grade, adequate capacity but more subject to economic changes' },
            { term: 'BB / Ba', definition: 'Below investment grade (speculative), less certain capacity' },
          ],
          correctAnswer: [
            'Highest quality, extremely strong capacity to meet obligations',
            'Upper-medium grade, strong capacity but somewhat susceptible to economic conditions',
            'Medium grade, adequate capacity but more subject to economic changes',
            'Below investment grade (speculative), less certain capacity',
          ],
          explanation:
            'Ratings from AAA to BBB- are considered "investment grade." Below BBB- is "speculative grade" or "junk," which severely limits a hospital\'s ability to access the bond market at reasonable rates.',
          difficulty: 1,
          tags: ['capital-markets', 'bond-ratings'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q5',
          type: 'multiple-choice',
          prompt:
            'A hospital receives a bond rating downgrade from A to BBB. Its $500M in outstanding bonds had a weighted average rate of 4.0%. If the rate premium for BBB over A is 75 basis points, what is the approximate additional annual interest cost on future borrowings at the new rating?',
          options: [
            '$375,000 per $100M borrowed',
            '$750,000 per $100M borrowed',
            '$3.75M on existing $500M bonds',
            'Downgrades do not affect interest cost on existing fixed-rate bonds',
          ],
          correctAnswer: 3,
          explanation:
            'Existing fixed-rate bonds maintain their coupon rate regardless of rating changes. The downgrade affects the rate on NEW borrowings. Future $100M borrowed would cost approximately $750K more annually (100M x 0.75%). However, a downgrade can affect variable-rate bonds and the market value of existing bonds.',
          difficulty: 2,
          tags: ['capital-markets', 'bond-ratings', 'interest-cost'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q6',
          type: 'scenario',
          scenarioContext:
            'Your hospital has $100M in variable-rate bonds currently at 3.5% (SOFR + 1.0%). SOFR is 2.5% and rising. Your CFO is considering an interest rate swap to convert to fixed. The current swap fixed rate is 4.2%. Alternatively, an interest rate cap with a 5.0% strike rate costs a $1.5M upfront premium.',
          prompt: 'If SOFR rises to 4.5%, what would the hospital pay under each scenario?',
          options: [
            'Swap: 4.2%; Cap: 5.0%; No hedge: 5.5%',
            'Swap: 5.5%; Cap: 5.0%; No hedge: 4.2%',
            'Swap: 4.2%; Cap: 5.5%; No hedge: 5.5%',
            'Swap: 4.2%; Cap: capped at 5.0% (but the bond rate would be 5.5%, cap pays the difference); No hedge: 5.5%',
          ],
          correctAnswer: 0,
          explanation:
            'No hedge: SOFR (4.5%) + 1.0% = 5.5%. Swap: fixed at 4.2% (regardless of SOFR). Cap: the bond rate would be 5.5%, but since 5.5% exceeds the 5.0% strike, the cap pays the 0.5% difference, so effective rate is 5.0%. The swap provides the best rate in this rising-rate scenario.',
          difficulty: 3,
          tags: ['capital-markets', 'interest-rate-risk', 'swaps', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q7',
          type: 'multiple-choice',
          prompt:
            'What is the primary advantage of a direct placement (bank loan) over a public bond offering?',
          options: [
            'Lower interest rates',
            'Longer maturity periods',
            'Speed of execution and lower issuance costs',
            'No covenant requirements',
          ],
          correctAnswer: 2,
          explanation:
            'Direct placements can be executed in 2-4 weeks vs. 3-6 months for public offerings, with issuance costs of $50K-$200K vs. $500K-$2M+. Trade-offs include shorter maturities and potentially higher rates.',
          difficulty: 1,
          tags: ['capital-markets', 'direct-placement'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q8',
          type: 'fill-blank',
          prompt:
            'The IRS restricts private business use of tax-exempt bond-financed facilities to no more than ___% of the facility.',
          correctAnswer: '5',
          tolerance: 0,
          explanation:
            'The private use test limits non-exempt use of tax-exempt bond-financed facilities to 5%. Exceeding this threshold can cause the bonds to be declared taxable. Common violations include physician office leases and management contracts that benefit private parties.',
          difficulty: 2,
          tags: ['capital-markets', 'tax-exempt-bonds', 'IRS-compliance'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q9',
          type: 'true-false',
          prompt:
            'A working capital line of credit requires the hospital to pay interest on the full committed amount even if no funds are drawn.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'The hospital pays a commitment fee (0.15-0.50%) on the entire committed amount regardless of usage, but interest is only charged on actually drawn (borrowed) amounts. The commitment fee is the cost of guaranteed access.',
          difficulty: 2,
          tags: ['capital-markets', 'working-capital', 'lines-of-credit'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q10',
          type: 'multiple-choice',
          prompt:
            'Which rating agency factor typically carries the MOST weight in hospital bond rating determination?',
          options: [
            'Management and governance quality',
            'Market position and competition',
            'Financial performance and balance sheet strength',
            'Community benefit and mission alignment',
          ],
          correctAnswer: 2,
          explanation:
            'Financial performance (operating margin, cash flow) and balance sheet strength (DCOH, leverage) collectively represent approximately 65% of the rating determination. Market position (~20%) and management/governance (~15%) are important but secondary.',
          difficulty: 2,
          tags: ['capital-markets', 'bond-ratings', 'criteria'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q11',
          type: 'scenario',
          scenarioContext:
            'Your hospital\'s DCOH has dropped to 68 days. The bond covenant minimum is 75 days. You have a 30-day cure period. Current daily cash operating expenses are $1.5M. You need to increase unrestricted cash by approximately $10.5M to return to compliance.',
          prompt: 'What is the most appropriate immediate action?',
          options: [
            'Issue new bonds to raise $10.5M in cash',
            'Draw on the working capital line of credit and simultaneously accelerate revenue cycle collections and defer non-essential spending',
            'Request a waiver from bondholders and do nothing else',
            'Sell the hospital to avoid covenant default',
          ],
          correctAnswer: 1,
          explanation:
            'Drawing on the working capital line provides immediate cash to cure the covenant violation. Simultaneously, accelerating collections (reducing A/R days) and deferring discretionary spending addresses the root cause. Issuing new bonds takes too long (months), and a waiver request alone does not solve the liquidity problem.',
          difficulty: 3,
          tags: ['capital-markets', 'covenants', 'liquidity-crisis', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q12',
          type: 'multiple-choice',
          prompt:
            'A hospital is planning to build a new patient tower estimated at $250M. Which financing approach would typically be most appropriate?',
          options: [
            'Working capital line of credit',
            'Direct bank placement with 5-year maturity',
            'Public tax-exempt bond offering with 30-year maturity',
            'Funding entirely from operating cash flow',
          ],
          correctAnswer: 2,
          explanation:
            'A $250M construction project is best matched with long-term tax-exempt bond financing. The 30-year maturity matches the useful life of the facility, and tax-exempt rates minimize borrowing costs. Working capital lines are too short-term, and $250M exceeds what most hospitals can fund from operations.',
          difficulty: 1,
          tags: ['capital-markets', 'financing-strategy'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q13',
          type: 'drag-drop',
          prompt: 'Categorize each item as either an advantage or disadvantage of debt financing for hospitals.',
          categories: [
            {
              name: 'Advantages of Debt',
              items: [
                'Tax-exempt interest rates for nonprofits',
                'Preserves cash for other uses',
                'Enables large capital projects that exceed cash reserves',
              ],
            },
            {
              name: 'Disadvantages of Debt',
              items: [
                'Covenant compliance requirements',
                'Fixed debt service obligations reduce financial flexibility',
                'Rating agency scrutiny and potential downgrade risk',
              ],
            },
          ],
          correctAnswer: [
            'Tax-exempt interest rates for nonprofits',
            'Preserves cash for other uses',
            'Enables large capital projects that exceed cash reserves',
            'Covenant compliance requirements',
            'Fixed debt service obligations reduce financial flexibility',
            'Rating agency scrutiny and potential downgrade risk',
          ],
          explanation:
            'Debt provides leverage and preserves liquidity but introduces obligations, covenants, and rating agency oversight. The optimal structure balances these factors.',
          difficulty: 1,
          tags: ['capital-markets', 'debt-analysis'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q14',
          type: 'multiple-choice',
          prompt:
            'What does a "rate covenant" in a bond agreement require the hospital to do?',
          options: [
            'Maintain a minimum bond rating with rating agencies',
            'Set rates and charges at levels sufficient to meet required DSCR',
            'Limit executive compensation to market rates',
            'Report interest rate exposure to bondholders quarterly',
          ],
          correctAnswer: 1,
          explanation:
            'A rate covenant requires the hospital to set its charges at levels sufficient to generate income to meet the required debt service coverage ratio. It is a promise to price services to ensure debt repayment capacity.',
          difficulty: 2,
          tags: ['capital-markets', 'covenants', 'rate-covenant'],
        },
        {
          kind: 'question',
          id: 'd5-cm-q15',
          type: 'scenario',
          scenarioContext:
            'Your hospital entered into a $100M interest rate swap 5 years ago at a fixed rate of 4.5%. Market rates have since fallen to 2.5%. The swap has a mark-to-market loss of $15M. You are considering terminating the swap to capture the lower rates.',
          prompt: 'What is the financial consequence of terminating the swap?',
          options: [
            'The hospital would receive $15M from the counterparty',
            'The hospital would pay the $15M mark-to-market loss to the counterparty as a termination fee',
            'There is no cost to terminate an interest rate swap',
            'The hospital can simply stop making payments with no consequence',
          ],
          correctAnswer: 1,
          explanation:
            'When terminating an out-of-the-money swap, the hospital must pay the mark-to-market loss ($15M) to the counterparty. This is the present value of the rate difference over the remaining swap term. This termination cost must be weighed against the interest savings from lower rates.',
          difficulty: 3,
          tags: ['capital-markets', 'swaps', 'termination', 'scenario'],
        },
      ],
    },
  ],
};
