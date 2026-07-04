import type { Topic } from '../../types';

export const treasuryInvestments: Topic = {
  id: 'd5-treasury-investments',
  domainId: 'strategic-finance',
  title: 'Treasury & Investment Management',
  description:
    'Cash management strategies, investment policies, sweep accounts, short-term investment vehicles, endowment management, pension obligations, board-designated funds, and operating vs strategic reserves.',
  lessons: [
    {
      id: 'd5-treasury-investments-learn',
      topicId: 'd5-treasury-investments',
      title: 'Treasury & Investment Management',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd5-ti-s1',
          title: 'Treasury Management in Healthcare',
          content:
            'Hospital treasury management encompasses cash forecasting, banking relationships, investment of surplus funds, debt management, and risk mitigation. Large health systems may have $500M-$5B in cash and investments requiring sophisticated management. The treasury function directly impacts days cash on hand (DCOH), investment income, and working capital efficiency — all critical for bond ratings and operational stability.',
          visual: {
            type: 'list',
            items: [
              'Cash forecasting: Daily, weekly, monthly, quarterly cash flow projections',
              'Banking relationships: Primary bank, lockbox, treasury management services',
              'Investment management: Short-term and long-term portfolio strategies',
              'Debt management: Covenant monitoring, swap oversight, refinancing timing',
              'Working capital optimization: A/R acceleration, A/P management, inventory control',
              'Risk management: Insurance, hedging, counterparty risk assessment',
            ],
          },
          keyTakeaway:
            'Treasury management is the operational backbone of hospital financial health — it ensures cash is available when needed and invested wisely when not.',
        },
        {
          kind: 'slide',
          id: 'd5-ti-s2',
          title: 'Cash Management Strategies',
          content:
            'Effective cash management ensures the hospital always has sufficient liquidity to meet obligations while minimizing idle cash. Key strategies include concentration banking (consolidating balances from multiple accounts), lockbox services (accelerating payment collection), controlled disbursement (optimizing payment timing), and sweep accounts (automatically investing idle balances overnight).',
          visual: {
            type: 'table',
            headers: ['Strategy', 'Description', 'Benefit'],
            rows: [
              ['Concentration Banking', 'Consolidate balances from multiple bank accounts', 'Reduces idle cash, improves forecasting'],
              ['Lockbox Services', 'Payer checks sent to bank-managed PO box for faster processing', 'Accelerates cash collections by 1-3 days'],
              ['Controlled Disbursement', 'Early morning notification of checks clearing', 'Precise daily cash position knowledge'],
              ['Sweep Accounts', 'Idle balances automatically invested overnight', 'Earn interest on operating cash'],
              ['Zero-Balance Accounts', 'Subsidiary accounts sweep to/from master account daily', 'Eliminates idle balances in sub-accounts'],
              ['Positive Pay', 'Bank matches checks against issued list to prevent fraud', 'Reduces check fraud risk'],
            ],
          },
          keyTakeaway:
            'Every day of idle cash sitting in a non-interest-bearing account is lost investment income — sweep accounts and concentration banking capture that value.',
        },
        {
          kind: 'slide',
          id: 'd5-ti-s3',
          title: 'Investment Policy Framework',
          content:
            'Every hospital board should adopt a written investment policy that defines objectives, permissible investments, concentration limits, credit quality minimums, liquidity requirements, and performance benchmarks. The policy must balance safety, liquidity, and yield — in that priority order. The investment committee of the board oversees policy compliance and reviews performance quarterly.',
          visual: {
            type: 'table',
            headers: ['Policy Element', 'Typical Parameters', 'Rationale'],
            rows: [
              ['Objective Priority', '1. Safety, 2. Liquidity, 3. Yield', 'Capital preservation is paramount'],
              ['Permissible Investments', 'UST, agencies, corporates, MBS, munis', 'Defined asset classes with limits'],
              ['Credit Quality', 'Minimum A- / A3 for individual securities', 'Limits credit risk'],
              ['Concentration Limits', 'No more than 5% in single issuer', 'Diversification requirement'],
              ['Duration Limits', 'Operating pool: <2 years; Strategic: <7 years', 'Limits interest rate risk'],
              ['Liquidity Requirement', 'Minimum 30 days operating expenses in liquid assets', 'Ensures operational continuity'],
              ['Performance Benchmark', 'ICE BofA 1-3 Year US Treasury Index', 'Measures manager effectiveness'],
            ],
          },
          keyTakeaway:
            'Safety first, liquidity second, yield third — this priority ordering is the foundation of every sound hospital investment policy.',
        },
        {
          kind: 'slide',
          id: 'd5-ti-s4',
          title: 'Short-Term Investment Vehicles',
          content:
            'Hospitals invest operating reserves in short-term, highly liquid instruments to preserve capital while earning modest returns. Money market funds, US Treasury bills, commercial paper, and certificates of deposit are common choices. The key criterion is same-day or next-day liquidity for operating needs. Returns are modest (typically SOFR minus a small spread) but the primary goal is capital preservation, not return maximization.',
          visual: {
            type: 'table',
            headers: ['Vehicle', 'Liquidity', 'Risk', 'Typical Yield', 'Best For'],
            rows: [
              ['Government Money Market Fund', 'Same-day', 'Very low', 'SOFR - 10-20 bps', 'Operating cash'],
              ['US Treasury Bills', 'Maturity-based (4-52 weeks)', 'Risk-free', 'T-bill rate', 'Known future needs'],
              ['Commercial Paper', '1-270 days', 'Low (if A-1/P-1 rated)', 'SOFR + 10-30 bps', 'Short-term yield'],
              ['Certificates of Deposit', 'Fixed term', 'Low (FDIC up to $250K)', 'Negotiated', 'Larger fixed-term deposits'],
              ['Repurchase Agreements', 'Overnight to 30 days', 'Low (collateralized)', 'SOFR - 5-15 bps', 'Overnight idle cash'],
            ],
          },
          keyTakeaway:
            'Short-term investments prioritize capital preservation and immediate liquidity — the operating portfolio is not the place for return-seeking behavior.',
        },
        {
          kind: 'slide',
          id: 'd5-ti-s5',
          title: 'Operating Reserves vs. Strategic Reserves',
          content:
            'Hospitals typically segment their cash and investments into pools with different time horizons and investment strategies. Operating reserves cover near-term needs (30-180 days) and are invested conservatively in short-duration, high-quality instruments. Strategic reserves serve as a long-term cushion and can tolerate more risk for higher returns. The allocation between pools depends on covenant requirements, planned capital needs, and risk tolerance.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Operating Reserves',
              items: [
                'Purpose: Cover 30-180 days of operations',
                'Liquidity: High — same-day to 1-week',
                'Duration: <1 year average',
                'Credit quality: A or higher',
                'Target return: Capital preservation',
                'Typical size: 30-90 days operating expenses',
              ],
            },
            right: {
              label: 'Strategic Reserves',
              items: [
                'Purpose: Long-term financial cushion',
                'Liquidity: Moderate — 30-90 day notice',
                'Duration: 3-7 years average',
                'Credit quality: Broader range permitted',
                'Target return: Inflation + 2-3%',
                'Typical size: 90-180+ days operating expenses',
              ],
            },
          },
          keyTakeaway:
            'Segmenting reserves into operating and strategic pools allows hospitals to match investment risk with the time horizon of each pool.',
        },
        {
          kind: 'slide',
          id: 'd5-ti-s6',
          title: 'Board-Designated Funds',
          content:
            'Board-designated funds are unrestricted net assets that the board has earmarked for specific purposes — capital projects, strategic initiatives, innovation, or operating reserves. Unlike donor-restricted funds, the board can remove the designation at any time. These funds provide strategic flexibility while signaling disciplined financial management. They appear on the balance sheet within unrestricted net assets.',
          visual: {
            type: 'table',
            headers: ['Designation Type', 'Purpose', 'Investment Approach', 'Access'],
            rows: [
              ['Capital Reserve', 'Future construction/equipment', 'Intermediate duration, moderate risk', 'Board approval to un-designate'],
              ['Strategic Investment Fund', 'M&A, new ventures, innovation', 'Growth-oriented', 'Board approval'],
              ['Operating Reserve', 'Financial cushion for downturns', 'Conservative, high liquidity', 'Board approval'],
              ['Pension Reserve', 'Offset defined benefit obligations', 'Liability-driven investing', 'Board approval'],
              ['Insurance Reserve', 'Self-insurance, malpractice fund', 'Conservative', 'Claims-driven'],
            ],
          },
          keyTakeaway:
            'Board-designated funds are internally earmarked but legally unrestricted — the board can access them at any time, which is both a strength and a governance responsibility.',
        },
        {
          kind: 'slide',
          id: 'd5-ti-s7',
          title: 'Endowment Management',
          content:
            'Hospital endowments are donor-restricted funds where the corpus must be preserved in perpetuity (or for a specified period), with only investment returns available for spending. Endowment management follows the Uniform Prudent Management of Institutional Funds Act (UPMIFA), which allows spending a prudent amount (typically 4-5% of a rolling 12-quarter average market value). Investment strategies balance current income needs with long-term purchasing power preservation.',
          visual: {
            type: 'formula',
            expression: 'Annual Spending Amount = Spending Rate x Average Market Value (Rolling 12 Quarters)',
            variables: {
              'Spending Rate': '4-5% (prudent under UPMIFA)',
              'Calculation Period': '12-quarter rolling average smooths volatility',
              'Investment Target Return': '7-8% (to cover spending + inflation + fees)',
              'Asset Allocation': 'Typically 60-70% equities, 20-30% fixed income, 5-10% alternatives',
            },
          },
          keyTakeaway:
            'Endowment management must generate sufficient returns to fund the annual spending draw while preserving the real (inflation-adjusted) value of the corpus.',
        },
        {
          kind: 'slide',
          id: 'd5-ti-s8',
          title: 'Pension Obligations (Defined Benefit Plans)',
          content:
            'Many legacy hospital systems carry defined benefit (DB) pension obligations that represent significant balance sheet liabilities. Under ASC 715, the pension liability equals the projected benefit obligation (PBO) minus plan assets. Underfunded pension plans require annual contributions that compete with capital investment. Some systems have frozen their DB plans and shifted to defined contribution (DC) plans to reduce long-term liability.',
          visual: {
            type: 'table',
            headers: ['Pension Metric', 'Description', 'Impact'],
            rows: [
              ['Projected Benefit Obligation (PBO)', 'Present value of all future benefits earned', 'Balance sheet liability'],
              ['Plan Assets', 'Investments held to fund obligations', 'Offsets PBO'],
              ['Funded Status', 'Plan Assets - PBO', 'Positive = overfunded; Negative = underfunded'],
              ['Annual Contribution', 'Required funding to maintain funded status', 'Competes with capex for cash'],
              ['Discount Rate', 'Rate used to calculate PBO (based on AA corporates)', 'Lower rate = higher PBO'],
              ['Expected Return on Assets', 'Assumed long-term return on plan investments', 'Higher assumption = lower pension expense'],
            ],
          },
          keyTakeaway:
            'Underfunded pension plans are a significant and growing liability — required contributions divert cash from operations and capital investment.',
        },
        {
          kind: 'slide',
          id: 'd5-ti-s9',
          title: 'Investment Manager Selection and Oversight',
          content:
            'Most hospitals engage external investment managers for portfolio management. The selection process evaluates performance track record, investment philosophy, fees, team stability, and risk management capabilities. Ongoing oversight includes quarterly performance reviews against benchmarks, compliance monitoring, and periodic competitive evaluations. Fees typically range from 10-50 basis points depending on asset class and portfolio size.',
          visual: {
            type: 'list',
            items: [
              'RFP process: Define mandate, solicit proposals, evaluate finalists',
              'Due diligence: Investment process, team, performance attribution, risk management',
              'Fee negotiation: Management fees (10-50 bps), performance fees (if applicable)',
              'Investment Management Agreement: Define mandate, guidelines, reporting, termination',
              'Quarterly reviews: Performance vs. benchmark, portfolio characteristics, compliance',
              'Annual evaluation: Manager retention decision, fee competitiveness, strategy fit',
              'Custodian: Separate custodian from investment manager for asset protection',
            ],
          },
          keyTakeaway:
            'Investment manager oversight is a board fiduciary responsibility — performance, fees, and risk management must be reviewed at least quarterly.',
        },
        {
          kind: 'slide',
          id: 'd5-ti-s10',
          title: 'Sweep Accounts and Cash Optimization',
          content:
            'Sweep accounts automatically transfer idle balances from operating accounts into interest-bearing investments at the end of each business day. Funds are available the next morning for operational needs. Sweep mechanisms include money market mutual fund sweeps, repo sweeps, and eurodollar sweeps. For a hospital with $50M average daily balances, sweep accounts can generate $1-2.5M annually in investment income.',
          visual: {
            type: 'formula',
            expression: 'Annual Sweep Income = Average Daily Balance x Sweep Rate x (Days / 365)',
            variables: {
              'Average Daily Balance': 'Typical idle cash in operating accounts',
              'Sweep Rate': 'Current overnight investment rate (approximately SOFR)',
              'Example': '$50M x 4.5% = $2.25M annually',
              'Consideration': 'Compare sweep rate to bank earnings credit rate (ECR)',
            },
          },
          keyTakeaway:
            'Sweep accounts turn idle operating cash into investment income — for large systems, this can generate millions in annual returns with virtually no risk.',
        },
        {
          kind: 'slide',
          id: 'd5-ti-s11',
          title: 'Treasury Risk Management',
          content:
            'Treasury risk management addresses counterparty risk (bank failure, investment manager default), market risk (interest rate and equity exposure), liquidity risk (inability to meet obligations), and operational risk (fraud, system failures). Diversification across banks, investment managers, and asset classes is the primary risk mitigation tool. Insurance (FDIC, SIPC) provides additional protection up to defined limits.',
          visual: {
            type: 'table',
            headers: ['Risk Type', 'Description', 'Mitigation Strategy'],
            rows: [
              ['Counterparty Risk', 'Bank or investment counterparty fails', 'Diversify across multiple banks/managers'],
              ['Market Risk', 'Investment value declines', 'Duration limits, credit quality minimums'],
              ['Liquidity Risk', 'Cannot access cash when needed', 'Minimum liquidity ratios, lines of credit'],
              ['Interest Rate Risk', 'Rates move adversely affecting debt/investments', 'Duration matching, hedging instruments'],
              ['Operational Risk', 'Fraud, errors, system failures', 'Dual authorization, reconciliation, audits'],
              ['Concentration Risk', 'Excessive exposure to single entity', 'Per-issuer limits (5% max), diversification'],
            ],
          },
          keyTakeaway:
            'Treasury risk management is about preventing catastrophic loss — diversification and prudent limits protect against the risks that can threaten institutional survival.',
        },
      ],
    },
    {
      id: 'd5-treasury-investments-practice',
      topicId: 'd5-treasury-investments',
      title: 'Treasury & Investment Management — Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd5-ti-q1',
          type: 'multiple-choice',
          prompt:
            'What is the correct priority ordering for a hospital investment policy?',
          options: [
            'Yield, Liquidity, Safety',
            'Safety, Yield, Liquidity',
            'Safety, Liquidity, Yield',
            'Liquidity, Safety, Yield',
          ],
          correctAnswer: 2,
          explanation:
            'The universal standard for institutional investment policies is Safety first (capital preservation), Liquidity second (ability to access funds), and Yield third (return on investment). Never sacrifice safety or liquidity for yield.',
          difficulty: 1,
          tags: ['treasury', 'investment-policy', 'fundamentals'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q2',
          type: 'multiple-choice',
          prompt:
            'A hospital has $60M in average daily idle operating balances. The sweep account rate is 4.2%. What is the estimated annual income from the sweep arrangement?',
          options: ['$252,000', '$2,520,000', '$25,200,000', '$420,000'],
          correctAnswer: 1,
          explanation:
            'Annual sweep income = $60M x 4.2% = $2,520,000. This is essentially risk-free income from cash that would otherwise sit idle in a non-interest-bearing account.',
          difficulty: 1,
          tags: ['treasury', 'sweep-accounts', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q3',
          type: 'true-false',
          prompt:
            'Board-designated funds are classified as net assets with donor restrictions because the board has restricted their use.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'Board-designated funds remain classified as net assets WITHOUT donor restrictions. Only external donors can create true donor restrictions. The board can remove its own designations at any time, which is why they remain "unrestricted."',
          difficulty: 2,
          tags: ['treasury', 'board-designated-funds', 'classification'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q4',
          type: 'scenario',
          scenarioContext:
            'Your hospital has a $200M endowment with a 4.5% spending rate calculated on a 12-quarter rolling average market value. The rolling average is $180M. However, the current market value has dropped to $155M due to a market downturn. The endowment funds medical education programs that depend on the annual distribution.',
          prompt: 'What is the annual spending amount and what risk does this situation present?',
          options: [
            'Spend $9M ($200M x 4.5%) — use the original gift amount',
            'Spend $8.1M ($180M rolling average x 4.5%) — the smoothing mechanism protects against market volatility, but spending $8.1M against a $155M current value (5.2% effective rate) risks eroding the corpus',
            'Spend $6.975M ($155M current value x 4.5%) — always use current market value',
            'Suspend all spending until the market recovers',
          ],
          correctAnswer: 1,
          explanation:
            'Under the rolling average method, spending = $180M x 4.5% = $8.1M. The smoothing mechanism provides stability for program budgets. However, the effective spending rate is $8.1M / $155M = 5.2%, which risks corpus erosion if the market does not recover. UPMIFA requires "prudent" spending — the board should consider temporarily reducing the draw.',
          difficulty: 3,
          tags: ['treasury', 'endowment', 'spending-policy', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q5',
          type: 'matching',
          prompt: 'Match each cash management technique to its primary purpose.',
          matchPairs: [
            { term: 'Sweep accounts', definition: 'Automatically invest idle cash overnight' },
            { term: 'Lockbox services', definition: 'Accelerate collection of payer payments' },
            { term: 'Concentration banking', definition: 'Consolidate balances from multiple accounts' },
            { term: 'Positive pay', definition: 'Prevent check fraud by matching against issued list' },
          ],
          correctAnswer: [
            'Automatically invest idle cash overnight',
            'Accelerate collection of payer payments',
            'Consolidate balances from multiple accounts',
            'Prevent check fraud by matching against issued list',
          ],
          explanation:
            'Each technique addresses a specific aspect of cash management: earning on idle cash, accelerating inflows, centralizing balances, and preventing fraud.',
          difficulty: 1,
          tags: ['treasury', 'cash-management'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q6',
          type: 'multiple-choice',
          prompt:
            'Under UPMIFA, what is the typical prudent spending rate for a hospital endowment?',
          options: ['1-2%', '4-5%', '8-10%', '12-15%'],
          correctAnswer: 1,
          explanation:
            'The typical prudent spending rate under UPMIFA is 4-5% of a rolling average market value. This rate is designed to allow spending for current purposes while preserving the real (inflation-adjusted) value of the corpus over time.',
          difficulty: 2,
          tags: ['treasury', 'endowment', 'UPMIFA'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q7',
          type: 'scenario',
          scenarioContext:
            'Your hospital system has a defined benefit pension plan with a PBO of $400M and plan assets of $280M. The discount rate used is 5.0% based on AA corporate bond yields. Actuaries estimate that a 50-basis-point decrease in the discount rate would increase the PBO by $30M. Interest rates have been declining, and the AA corporate yield has fallen to 4.5%.',
          prompt: 'What is the funded status and what impact will the rate decrease have?',
          options: [
            'Currently 70% funded (-$120M); rate decrease will improve funding by $30M',
            'Currently 70% funded (-$120M); rate decrease will worsen funding to -$150M because the PBO increases by $30M',
            'Currently 143% funded; no concern',
            'Funded status is not affected by discount rate changes',
          ],
          correctAnswer: 1,
          explanation:
            'Funded status = $280M - $400M = -$120M (70% funded). A 50bps rate decrease increases the PBO by $30M to $430M, worsening the underfunding to -$150M ($280M - $430M = -$150M, or 65% funded). This is a significant and growing liability.',
          difficulty: 3,
          tags: ['treasury', 'pension', 'discount-rate', 'calculations', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q8',
          type: 'drag-drop',
          prompt: 'Categorize each investment vehicle by its appropriate reserve pool.',
          categories: [
            {
              name: 'Operating Reserves (Short-Term)',
              items: [
                'Government money market fund',
                'US Treasury bills (90-day)',
                'Overnight repurchase agreements',
              ],
            },
            {
              name: 'Strategic Reserves (Long-Term)',
              items: [
                'Equity index fund',
                'Intermediate corporate bond fund',
                'Real estate investment trust (REIT)',
              ],
            },
          ],
          correctAnswer: [
            'Government money market fund',
            'US Treasury bills (90-day)',
            'Overnight repurchase agreements',
            'Equity index fund',
            'Intermediate corporate bond fund',
            'Real estate investment trust (REIT)',
          ],
          explanation:
            'Operating reserves require high liquidity and minimal risk (money markets, T-bills, repos). Strategic reserves can accept more risk for higher returns (equities, corporate bonds, REITs) because the time horizon is longer.',
          difficulty: 1,
          tags: ['treasury', 'investment-allocation'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q9',
          type: 'multiple-choice',
          prompt:
            'What is the primary purpose of maintaining separate custodial arrangements from investment managers?',
          options: [
            'Reduce investment management fees',
            'Protect assets in case of investment manager insolvency or fraud',
            'Improve investment returns',
            'Simplify the investment process',
          ],
          correctAnswer: 1,
          explanation:
            'Separate custody ensures that the investment manager cannot access or misappropriate the hospital\'s assets. The custodian (typically a large bank) holds the securities and processes transactions only upon proper authorization. This is a fundamental safeguard against fraud.',
          difficulty: 2,
          tags: ['treasury', 'custody', 'risk-management'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q10',
          type: 'true-false',
          prompt:
            'An endowment with perpetual donor restrictions can be used to cover operating shortfalls if the board declares a financial emergency.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'Perpetually restricted endowment corpus cannot be spent for any purpose other than what the donor specified, regardless of financial emergency. Only the investment returns (within the spending policy) can be used, and only for the donor\'s specified purpose. Violating donor restrictions can trigger AG enforcement.',
          difficulty: 2,
          tags: ['treasury', 'endowment', 'donor-restrictions'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q11',
          type: 'fill-blank',
          prompt:
            'FDIC insurance covers bank deposits up to $_____ per depositor per insured institution.',
          correctAnswer: '250000',
          tolerance: 0,
          explanation:
            'FDIC insurance covers up to $250,000 per depositor per insured institution. Hospitals with millions in bank deposits far exceed this limit and must diversify across multiple institutions or use IntraFi (formerly CDARS) programs that spread deposits across multiple banks.',
          difficulty: 1,
          tags: ['treasury', 'FDIC', 'risk-management'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q12',
          type: 'multiple-choice',
          prompt:
            'A hospital investment policy limits single-issuer corporate bond exposure to 5% of the portfolio. With a $200M portfolio, what is the maximum investment in any single corporate issuer?',
          options: ['$5M', '$10M', '$20M', '$50M'],
          correctAnswer: 1,
          explanation:
            'Maximum single-issuer exposure = 5% x $200M = $10M. Concentration limits protect against catastrophic loss from a single issuer default. This is a standard diversification requirement in institutional investment policies.',
          difficulty: 1,
          tags: ['treasury', 'investment-policy', 'concentration-limits', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q13',
          type: 'scenario',
          scenarioContext:
            'Your hospital\'s investment committee is reviewing the quarterly investment performance report. The operating reserve portfolio returned 3.8% on a $100M portfolio. The benchmark (ICE BofA 1-3 Year US Treasury Index) returned 4.1%. The strategic reserve portfolio returned 9.2% on a $150M portfolio. The benchmark (60/40 blend) returned 8.5%.',
          prompt: 'How should the investment committee evaluate these results?',
          options: [
            'Both portfolios performed well — no action needed',
            'The operating portfolio underperformed its benchmark by 30 bps, which warrants investigation into the cause; the strategic portfolio outperformed by 70 bps, which is positive but the committee should understand the source of outperformance and any additional risk taken',
            'Fire the operating reserve manager for underperformance',
            'Shift all assets to the strategic reserve manager',
          ],
          correctAnswer: 1,
          explanation:
            'One quarter of underperformance (30 bps) does not warrant manager termination but does warrant investigation — is it a one-time event or a trend? Strategic outperformance (70 bps) is positive, but the committee should understand whether the manager took additional risk to achieve it. Performance evaluation requires context, not just numbers.',
          difficulty: 3,
          tags: ['treasury', 'investment-management', 'performance-review', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q14',
          type: 'multiple-choice',
          prompt:
            'Which of the following is the most significant risk of maintaining excessive operating reserves (e.g., 500+ days cash on hand)?',
          options: [
            'Too much cash signals financial distress to rating agencies',
            'Opportunity cost — excess cash could fund strategic investments, capital projects, or community benefit',
            'Cash reserves are subject to state taxation',
            'Bond covenants prohibit excessive cash accumulation',
          ],
          correctAnswer: 1,
          explanation:
            'While strong liquidity is positive, excessive reserves represent opportunity cost — capital that could be deployed for strategic growth, facility modernization, physician recruitment, or expanded community benefit. Rating agencies may also question whether the organization is investing sufficiently in its mission.',
          difficulty: 2,
          tags: ['treasury', 'reserves', 'opportunity-cost'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q15',
          type: 'multiple-choice',
          prompt:
            'A hospital system is considering freezing its defined benefit pension plan and converting to a defined contribution (403(b)) plan. What is the primary financial motivation?',
          options: [
            'To increase employee satisfaction',
            'To eliminate the growing unfunded liability and replace an uncertain, volatile obligation with a predictable, fixed employer contribution',
            'To reduce the number of employees',
            'To comply with IRS requirements',
          ],
          correctAnswer: 1,
          explanation:
            'Freezing a DB plan stops the accrual of new benefits, capping the future growth of the liability. Replacing it with a DC plan (403(b)) converts an uncertain, market-dependent obligation into a predictable annual employer contribution (typically 3-6% of salary). This eliminates investment risk, actuarial volatility, and the potential for growing unfunded liabilities.',
          difficulty: 2,
          tags: ['treasury', 'pension', 'defined-benefit', 'plan-design'],
        },
        {
          kind: 'question',
          id: 'd5-ti-q16',
          type: 'scenario',
          scenarioContext:
            'Your health system\'s treasurer discovers that 40% of the $300M investment portfolio is held with a single investment manager at a single custodian bank. The investment policy states a maximum of 25% with any single manager and requires custodial diversification.',
          prompt: 'What is the appropriate course of action?',
          options: [
            'No action needed — the policy is merely a guideline',
            'Report the violation to the investment committee immediately, develop a plan to bring the allocation into compliance, and review how the concentration developed to prevent recurrence',
            'Immediately liquidate the entire position in one day',
            'Change the investment policy to allow 40% concentration',
          ],
          correctAnswer: 1,
          explanation:
            'Investment policy violations must be reported to the committee immediately. The committee should direct a plan to reduce the concentration to within policy limits over a reasonable time frame (to avoid market impact), and investigate how the violation occurred — whether through drift, manager additions without policy review, or oversight failure.',
          difficulty: 3,
          tags: ['treasury', 'investment-policy', 'compliance', 'governance', 'scenario'],
        },
      ],
    },
  ],
};
