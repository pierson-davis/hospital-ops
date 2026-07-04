import type { Topic } from '../../types';

export const maRegulatory: Topic = {
  id: 'd5-ma-regulatory',
  domainId: 'strategic-finance',
  title: 'M&A Regulatory & Antitrust',
  description:
    'FTC/DOJ antitrust review, Hart-Scott-Rodino filing thresholds, state attorney general review, Certificate of Public Advantage (COPA), community benefit analysis, charitable asset conversion laws, IRS considerations for tax-exempt entities, and market concentration via HHI index.',
  lessons: [
    {
      id: 'd5-ma-regulatory-learn',
      topicId: 'd5-ma-regulatory',
      title: 'M&A Regulatory & Antitrust',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd5-mr-s1',
          title: 'The Regulatory Landscape for Hospital M&A',
          content:
            'Hospital mergers face a multi-layered regulatory review process that can take 6-18 months. At the federal level, the FTC and DOJ review transactions for antitrust concerns. At the state level, attorneys general review nonprofit conversions and may challenge anti-competitive mergers. Some states require Certificate of Need (CON) approval for ownership changes. Tax-exempt hospitals face additional IRS scrutiny. Each layer can independently block or condition a deal.',
          visual: {
            type: 'table',
            headers: ['Regulatory Body', 'Authority', 'Key Concern', 'Timeline'],
            rows: [
              ['FTC', 'Clayton Act, Section 7', 'Lessening of competition in defined markets', '3-12 months'],
              ['DOJ Antitrust Division', 'Sherman Act / Clayton Act', 'Market concentration, price effects', '3-12 months'],
              ['State Attorney General', 'State nonprofit law, consumer protection', 'Community benefit, charitable assets', '3-9 months'],
              ['State Health Dept / CON', 'Certificate of Need laws', 'Service duplication, access', '2-6 months'],
              ['IRS', 'IRC Section 501(c)(3)', 'Private benefit, excess compensation', 'Ongoing'],
              ['CMS', 'Medicare conditions of participation', 'Provider enrollment, license transfer', '1-3 months'],
            ],
          },
          keyTakeaway:
            'Hospital M&A faces simultaneous federal and state regulatory review — each body can block or condition the deal independently.',
        },
        {
          kind: 'slide',
          id: 'd5-mr-s2',
          title: 'FTC/DOJ Antitrust Review Framework',
          content:
            'The FTC has been the primary federal enforcer for hospital mergers. Its analysis begins with defining the relevant geographic and product markets, then calculating market concentration using the Herfindahl-Hirschman Index (HHI). The FTC evaluates whether the merger would substantially lessen competition, leading to higher prices, lower quality, or reduced access. The FTC won a string of hospital merger challenges in the 2020s after losing several in the early 2000s.',
          visual: {
            type: 'list',
            items: [
              '1. Define the relevant product market (general acute care inpatient services, typically)',
              '2. Define the relevant geographic market (where patients actually go for care)',
              '3. Calculate pre- and post-merger market concentration (HHI)',
              '4. Assess competitive effects (price increases, quality reduction)',
              '5. Evaluate entry barriers (CON, capital requirements, time to build)',
              '6. Consider efficiencies defense (merger-specific, verifiable, consumer-benefiting)',
              '7. Consider failing firm defense (target would exit market without merger)',
            ],
            ordered: true,
          },
          keyTakeaway:
            'The FTC follows a structured analytical framework — understanding each step helps hospitals anticipate and prepare for antitrust scrutiny.',
        },
        {
          kind: 'slide',
          id: 'd5-mr-s3',
          title: 'The Herfindahl-Hirschman Index (HHI)',
          content:
            'The HHI measures market concentration by summing the squares of each competitor\'s market share. The DOJ/FTC Horizontal Merger Guidelines define three concentration zones: unconcentrated (HHI < 1,500), moderately concentrated (1,500-2,500), and highly concentrated (> 2,500). A merger that increases HHI by more than 200 points in a moderately or highly concentrated market raises presumptive antitrust concerns.',
          visual: {
            type: 'formula',
            expression: 'HHI = Sum of (Market Share_i)^2 for all firms in the market',
            variables: {
              'Unconcentrated': 'HHI < 1,500 — generally no concern',
              'Moderately Concentrated': 'HHI 1,500-2,500 — scrutiny if delta > 100',
              'Highly Concentrated': 'HHI > 2,500 — scrutiny if delta > 100, presumption if delta > 200',
              Example: '4 hospitals with shares 40%, 30%, 20%, 10%: HHI = 1,600+900+400+100 = 3,000',
            },
          },
          keyTakeaway:
            'An HHI above 2,500 with a merger-caused increase above 200 creates a presumption of illegality — the burden shifts to the merging parties to rebut.',
        },
        {
          kind: 'slide',
          id: 'd5-mr-s4',
          title: 'Hart-Scott-Rodino (HSR) Filing Requirements',
          content:
            'The Hart-Scott-Rodino Act requires pre-merger notification to the FTC and DOJ when transactions exceed certain size thresholds. As of 2025, the filing threshold is approximately $111.4M (adjusted annually for GNP). After filing, there is a 30-day initial waiting period during which the agencies review the transaction. They may issue a "Second Request" for additional information, which extends the review by months and costs $5-20M in legal and document production fees.',
          visual: {
            type: 'table',
            headers: ['HSR Element', 'Details'],
            rows: [
              ['Filing Threshold (2025)', '~$111.4M (transaction size, adjusted annually)'],
              ['Filing Fee', '$30K-$2.25M based on transaction size'],
              ['Initial Waiting Period', '30 calendar days from filing'],
              ['Early Termination', 'Agencies may grant early clearance'],
              ['Second Request', 'Detailed document/data production — extends review 3-12 months'],
              ['Second Request Cost', '$5-20M in legal fees and document production'],
              ['Penalties for Non-Filing', 'Up to ~$50,000 per day of violation'],
            ],
          },
          keyTakeaway:
            'HSR filing is mandatory above the threshold — failing to file can result in penalties of $50,000+ per day and injunction against closing.',
        },
        {
          kind: 'slide',
          id: 'd5-mr-s5',
          title: 'State Attorney General Review',
          content:
            'State AGs review hospital transactions under their authority over charitable organizations and consumer protection. For nonprofit conversions (nonprofit selling to for-profit), many states have specific conversion statutes requiring AG approval. The AG typically evaluates whether the transaction protects community benefit, preserves access to care, and ensures fair value for charitable assets. Some AGs impose binding conditions on approved transactions.',
          visual: {
            type: 'list',
            items: [
              'Charitable trust doctrine: nonprofit hospital assets are held in trust for the community',
              'Fair value requirement: sale price must reflect fair market value of charitable assets',
              'Community benefit preservation: services, access, and charity care commitments',
              'Public hearing requirements: community input on proposed transactions',
              'Conditions may include: maintaining services for X years, charity care floors, capital investment minimums',
              'Some states (CA, NY, MA) have particularly rigorous review processes',
              'AG approval is separate from and in addition to federal antitrust clearance',
            ],
          },
          keyTakeaway:
            'State AG review is particularly rigorous for nonprofit-to-for-profit conversions — AGs act as guardians of charitable assets on behalf of the community.',
        },
        {
          kind: 'slide',
          id: 'd5-mr-s6',
          title: 'Certificate of Public Advantage (COPA)',
          content:
            'A COPA (or "state action immunity") allows merging hospitals to receive antitrust protection from the state in exchange for active state oversight of pricing, quality, and access. The state effectively substitutes regulation for competition. COPAs have been used in rural and mid-size markets where post-merger there would be limited competition. However, the FTC has increasingly challenged COPAs, and several states have repealed their COPA statutes.',
          visual: {
            type: 'comparison',
            left: {
              label: 'COPA Advantages',
              items: [
                'Provides state action antitrust immunity',
                'Enables mergers in concentrated markets',
                'State oversight may protect community interests',
                'Preserves access in rural/underserved markets',
                'Historically used in TN, VA, WV, NC',
              ],
            },
            right: {
              label: 'COPA Challenges',
              items: [
                'FTC has actively challenged COPA arrangements',
                'Several states have repealed COPA statutes',
                'Requires ongoing active state supervision (costly)',
                'Rate/price regulation is difficult to implement effectively',
                'May not prevent quality or access deterioration',
              ],
            },
          },
          keyTakeaway:
            'COPAs remain available in some states but face increasing FTC opposition — they are not a guaranteed safe harbor from antitrust challenge.',
        },
        {
          kind: 'slide',
          id: 'd5-mr-s7',
          title: 'Community Benefit Analysis in Regulatory Review',
          content:
            'Regulators increasingly require community benefit analysis as part of merger review. This includes current charity care levels, Medicaid participation, community health improvement programs, and commitments to maintain services. Merging hospitals often make binding commitments to maintain specific community benefits for 5-10 years post-close. Failure to meet commitments can result in enforcement actions.',
          visual: {
            type: 'table',
            headers: ['Community Benefit Commitment', 'Typical Terms', 'Enforcement'],
            rows: [
              ['Charity Care Maintenance', 'Maintain at least pre-merger levels for 5-10 years', 'AG monitoring, annual reporting'],
              ['Service Preservation', 'No service line closures without AG approval for X years', 'Pre-closure notification required'],
              ['Capital Investment', '$XXM minimum investment in facilities/equipment', 'Milestone reporting'],
              ['Employment Protection', 'No involuntary reductions for 1-2 years post-close', 'Employment level reporting'],
              ['Community Board', 'Maintain local advisory board with defined role', 'Governance reporting'],
              ['Access Standards', 'Maintain ER, OB, behavioral health for X years', 'AG enforcement authority'],
            ],
          },
          keyTakeaway:
            'Community benefit commitments are legally binding — hospitals must factor compliance costs and restrictions into their deal economics.',
        },
        {
          kind: 'slide',
          id: 'd5-mr-s8',
          title: 'Charitable Asset Conversion Laws',
          content:
            'When a nonprofit hospital is sold to a for-profit entity, charitable asset conversion laws require that the full fair market value of the nonprofit\'s assets be preserved for charitable purposes — typically through a foundation or health conversion foundation. These foundations receive the sale proceeds and must use them for community health purposes. This has created some of the largest health foundations in the country.',
          visual: {
            type: 'table',
            headers: ['State', 'Conversion Law Status', 'Notable Conversion Foundation'],
            rows: [
              ['California', 'Strong conversion statute (AG approval required)', 'California Endowment ($3.4B)'],
              ['New York', 'AG review, Public Health Council approval', 'NY Health Foundation'],
              ['Massachusetts', 'AG and Dept of Public Health review', 'Various local foundations'],
              ['Colorado', 'Specific hospital conversion statute', 'Colorado Trust ($450M)'],
              ['Georgia', 'Limited conversion protections', 'Healthcare Georgia Foundation ($80M)'],
              ['Tennessee', 'COPA framework available', 'BlueCross BlueShield Foundation ($6B)'],
            ],
          },
          keyTakeaway:
            'Nonprofit-to-for-profit hospital conversions must preserve charitable asset value — this typically creates health foundations funded by sale proceeds.',
        },
        {
          kind: 'slide',
          id: 'd5-mr-s9',
          title: 'IRS Considerations for Tax-Exempt Hospital Transactions',
          content:
            'Tax-exempt hospitals must ensure that M&A transactions do not jeopardize their 501(c)(3) status. Key IRS concerns include private benefit or inurement (insiders benefiting unfairly), excess compensation to executives or physicians, and maintaining the community benefit standard. When a tax-exempt hospital acquires a for-profit entity, it must ensure the for-profit activities do not substantially further non-exempt purposes.',
          visual: {
            type: 'list',
            items: [
              'Private benefit doctrine: Transaction must serve the community, not individual insiders',
              'Private inurement prohibition: No unreasonable compensation to insiders resulting from the deal',
              'Fair market value: Purchase/sale price must reflect FMV (no below-market sales to insiders)',
              'Community benefit standard: Acquired entity must serve community benefit or be structured as taxable subsidiary',
              'Intermediate sanctions (Section 4958): Excise tax on excess benefit transactions',
              'UBIT exposure: For-profit activities may generate unrelated business taxable income',
              'Joint ventures: Must be structured to maintain exempt entity\'s charitable purpose control',
            ],
          },
          keyTakeaway:
            'Tax-exempt hospitals must structure M&A transactions to avoid private benefit and maintain community benefit — IRS scrutiny can result in loss of tax-exempt status.',
        },
        {
          kind: 'slide',
          id: 'd5-mr-s10',
          title: 'Antitrust Defenses in Hospital Mergers',
          content:
            'Merging hospitals can raise several defenses against antitrust challenges. The efficiencies defense argues that merger-specific cost savings will benefit consumers through lower prices or improved quality. The failing firm defense applies when the target would exit the market without the merger. The flailing firm defense (less established) applies to financially distressed but not yet failing entities. Geographic market definition is often the most contested issue.',
          visual: {
            type: 'table',
            headers: ['Defense', 'Requirements', 'Success Rate'],
            rows: [
              ['Efficiencies Defense', 'Merger-specific, verifiable, passed through to consumers', 'Rarely sufficient alone'],
              ['Failing Firm', 'Unable to meet obligations, no less anti-competitive buyer, assets would exit market', 'Occasionally successful'],
              ['Flailing Firm', 'Financial distress, weakened competitor in any event', 'Very rarely successful'],
              ['Geographic Market', 'Argue broader market (patients travel further than FTC claims)', 'Sometimes successful'],
              ['Repositioning', 'Non-merging competitors will reposition to constrain pricing', 'Sometimes argued'],
              ['Nonprofit Status', 'Nonprofits lack incentive to raise prices (largely rejected by courts)', 'Generally unsuccessful'],
            ],
          },
          keyTakeaway:
            'Antitrust defenses are difficult to win — the most successful strategy is to select transactions that do not raise significant concentration concerns in the first place.',
        },
        {
          kind: 'slide',
          id: 'd5-mr-s11',
          title: 'Practical Regulatory Strategy',
          content:
            'Effective regulatory strategy begins during target selection, not after the deal is announced. Smart acquirers analyze market concentration, anticipate regulatory concerns, and design deal structures that minimize risk. Pre-filing meetings with the FTC, proactive engagement with the state AG, and community engagement campaigns can all smooth the regulatory path. Budget 6-18 months and $2-10M for regulatory costs.',
          visual: {
            type: 'list',
            items: [
              'Pre-deal: Analyze HHI impact and geographic market definition before announcing',
              'HSR Filing: File promptly and prepare for potential Second Request',
              'FTC Engagement: Consider pre-filing meetings to understand staff concerns',
              'State AG: Proactive engagement with community benefit commitments',
              'Community: Public communication campaign emphasizing benefits',
              'Divestiture Planning: Identify potential divestitures to resolve competitive overlap',
              'Timeline: Build 12-18 months of regulatory runway into deal timeline',
              'Budget: $2-10M for regulatory counsel, economists, and filing fees',
            ],
          },
          keyTakeaway:
            'Regulatory strategy is not reactive — the most successful deals anticipate concerns during target selection and proactively address them throughout the process.',
        },
        {
          kind: 'slide',
          id: 'd5-mr-s12',
          title: 'Recent Trends in Hospital Antitrust Enforcement',
          content:
            'The FTC has become more aggressive in challenging hospital mergers in recent years, with several notable victories in court. Key trends include broader market definition analysis, focus on commercial payer pricing effects, attention to quality competition, and increased scrutiny of dominant system acquisitions. The FTC has also challenged consummated mergers (post-close), requiring unwinding of completed transactions.',
          visual: {
            type: 'table',
            headers: ['Trend', 'Implications for Hospitals', 'Strategic Response'],
            rows: [
              ['More FTC challenges', 'Higher risk of blocked transactions', 'Pre-deal antitrust analysis'],
              ['Broader market definition', 'More mergers in "safe" markets face scrutiny', 'Robust geographic market evidence'],
              ['Commercial pricing focus', 'Price effects on insured patients weighted heavily', 'Demonstrate quality improvements'],
              ['Post-close challenges', 'Completed mergers can be unwound', 'Stronger pre-close diligence'],
              ['Vertical integration scrutiny', 'Physician practice acquisitions examined', 'Document pro-competitive rationale'],
              ['Private equity attention', 'PE-backed acquisitions face new scrutiny', 'Transparency in ownership structure'],
            ],
          },
          keyTakeaway:
            'The antitrust environment has shifted from permissive to aggressive — hospitals must assume FTC scrutiny and plan accordingly.',
        },
      ],
    },
    {
      id: 'd5-ma-regulatory-practice',
      topicId: 'd5-ma-regulatory',
      title: 'M&A Regulatory & Antitrust — Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd5-mr-q1',
          type: 'multiple-choice',
          prompt:
            'A hospital market has three competitors with market shares of 45%, 35%, and 20%. What is the pre-merger HHI?',
          options: ['100', '2,025', '3,650', '10,000'],
          correctAnswer: 2,
          explanation:
            'HHI = 45^2 + 35^2 + 20^2 = 2,025 + 1,225 + 400 = 3,650. This market is highly concentrated (HHI > 2,500), meaning any merger among these competitors would face intense FTC scrutiny.',
          difficulty: 2,
          tags: ['antitrust', 'HHI', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q2',
          type: 'scenario',
          scenarioContext:
            'Your 500-bed system (40% market share) is acquiring a 200-bed hospital (25% market share) in the same metropolitan area. Two other hospitals hold 20% and 15% market shares. Pre-merger HHI = 2,850. Post-merger HHI would be 4,850 (an increase of 2,000 points).',
          prompt: 'What is the antitrust assessment of this transaction?',
          options: [
            'Unconcentrated market with no competitive concerns',
            'Moderately concentrated — the merger may face mild scrutiny',
            'Highly concentrated with a delta far exceeding 200 — this merger raises a strong presumption of illegality',
            'The HHI numbers are irrelevant because both hospitals are nonprofits',
          ],
          correctAnswer: 2,
          explanation:
            'Post-merger HHI of 4,850 is highly concentrated (>2,500), and the 2,000-point increase far exceeds the 200-point threshold that creates a presumption of competitive harm. This transaction would almost certainly face an FTC challenge. The nonprofit status defense has been largely rejected by courts.',
          difficulty: 3,
          tags: ['antitrust', 'HHI', 'FTC', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q3',
          type: 'fill-blank',
          prompt:
            'Under the DOJ/FTC Horizontal Merger Guidelines, a market is considered "highly concentrated" when the HHI exceeds ___.',
          correctAnswer: '2500',
          tolerance: 0,
          explanation:
            'The 2010 Horizontal Merger Guidelines define three zones: unconcentrated (HHI < 1,500), moderately concentrated (1,500-2,500), and highly concentrated (> 2,500).',
          difficulty: 1,
          tags: ['antitrust', 'HHI', 'guidelines'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q4',
          type: 'true-false',
          prompt:
            'A Certificate of Public Advantage (COPA) provides permanent immunity from federal antitrust law that cannot be challenged by the FTC.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'COPAs provide state action immunity, but the FTC has challenged COPA arrangements, arguing that states do not provide the "active supervision" required for state action immunity. Several COPA arrangements have been reconsidered or repealed. COPAs are not a permanent safe harbor.',
          difficulty: 2,
          tags: ['antitrust', 'COPA', 'state-action'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q5',
          type: 'multiple-choice',
          prompt:
            'What is the approximate HSR filing threshold for pre-merger notification as of 2025?',
          options: ['$10 million', '$50 million', '$111.4 million', '$500 million'],
          correctAnswer: 2,
          explanation:
            'The HSR filing threshold is approximately $111.4M (adjusted annually for GNP). Transactions above this threshold require pre-merger notification to the FTC and DOJ with a mandatory 30-day waiting period.',
          difficulty: 2,
          tags: ['antitrust', 'HSR', 'thresholds'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q6',
          type: 'scenario',
          scenarioContext:
            'A nonprofit community hospital (250 beds) is being acquired by a for-profit hospital chain. The nonprofit has $150M in net assets, provides $5M annually in charity care, and operates the only obstetrics unit within 30 miles. The state AG is reviewing the transaction under the state\'s charitable asset conversion law.',
          prompt: 'What is the state AG\'s PRIMARY concern in this review?',
          options: [
            'Whether the for-profit buyer will maintain the hospital\'s bond rating',
            'Whether the full fair market value of the nonprofit\'s charitable assets will be preserved for community benefit purposes',
            'Whether the acquisition will improve the hospital\'s operating margin',
            'Whether the buyer has experience operating hospitals in other states',
          ],
          correctAnswer: 1,
          explanation:
            'The AG\'s primary duty under charitable conversion law is ensuring that the full FMV of the nonprofit\'s charitable assets is preserved for community benefit. This typically requires creating a health conversion foundation funded by the sale proceeds, plus commitments to maintain services like OB and charity care.',
          difficulty: 2,
          tags: ['antitrust', 'AG-review', 'charitable-conversion', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q7',
          type: 'matching',
          prompt: 'Match each regulatory body to its primary area of concern in hospital M&A.',
          matchPairs: [
            { term: 'FTC', definition: 'Market competition and consumer pricing effects' },
            { term: 'State Attorney General', definition: 'Preservation of charitable assets and community benefit' },
            { term: 'IRS', definition: 'Tax-exempt status and private benefit prohibition' },
            { term: 'State CON Agency', definition: 'Approval for changes in facility ownership and services' },
          ],
          correctAnswer: [
            'Market competition and consumer pricing effects',
            'Preservation of charitable assets and community benefit',
            'Tax-exempt status and private benefit prohibition',
            'Approval for changes in facility ownership and services',
          ],
          explanation:
            'Each regulatory body has a distinct mandate. Federal antitrust focuses on competition, state AGs on charitable assets, IRS on tax-exempt compliance, and CON agencies on health planning.',
          difficulty: 1,
          tags: ['antitrust', 'regulatory-bodies'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q8',
          type: 'multiple-choice',
          prompt:
            'An FTC "Second Request" in an HSR review typically costs the merging parties how much in legal fees and document production?',
          options: ['$100,000 - $500,000', '$1M - $3M', '$5M - $20M', '$50M - $100M'],
          correctAnswer: 2,
          explanation:
            'Second Requests are enormously expensive, typically costing $5-20M per party in legal fees, economic expert fees, and document production/review costs. They also extend the review timeline by 3-12 months. This cost must be factored into the deal economics.',
          difficulty: 2,
          tags: ['antitrust', 'HSR', 'second-request', 'costs'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q9',
          type: 'scenario',
          scenarioContext:
            'Your health system is defending a hospital merger against an FTC challenge. Your economist argues that the relevant geographic market should include all hospitals within 60 miles because patient flow data shows 15% of patients travel that far. The FTC economist argues the market is limited to 25 miles because 85% of patients choose a hospital within that radius.',
          prompt: 'Why is geographic market definition so critical in this case?',
          options: [
            'It determines which state AG has jurisdiction',
            'It does not matter — the FTC always wins market definition arguments',
            'A broader market includes more competitors, lowering HHI and potentially keeping the merger below presumptive illegality thresholds',
            'Geographic market definition only affects rural hospital mergers',
          ],
          correctAnswer: 2,
          explanation:
            'Geographic market definition is often the decisive issue. A broader market includes more competitors, which lowers each hospital\'s market share and reduces the HHI. If the 60-mile market is adopted, the merger may not trigger the 2,500 HHI threshold. The 25-mile market likely makes it highly concentrated. Courts have gone both ways, making this the most litigated element.',
          difficulty: 3,
          tags: ['antitrust', 'market-definition', 'HHI', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q10',
          type: 'true-false',
          prompt:
            'Nonprofit hospital status is generally accepted by courts as a defense against antitrust claims because nonprofits lack the profit motive to raise prices.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'Courts have largely rejected the nonprofit defense. Research shows that nonprofit hospitals in concentrated markets do raise prices to commercial payers. The FTC has successfully argued that nonprofits have incentives to maximize revenue, and the nonprofit form does not prevent the exercise of market power.',
          difficulty: 2,
          tags: ['antitrust', 'nonprofit-defense'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q11',
          type: 'multiple-choice',
          prompt:
            'When a nonprofit hospital sells to a for-profit entity, what typically happens to the sale proceeds under state conversion laws?',
          options: [
            'The proceeds go to the for-profit buyer to fund operations',
            'The proceeds are distributed to the hospital\'s employees as severance',
            'The proceeds fund a health conversion foundation dedicated to community health purposes',
            'The proceeds are returned to the state general fund',
          ],
          correctAnswer: 2,
          explanation:
            'Charitable conversion laws require that sale proceeds (representing the community\'s charitable assets) be placed into a foundation that continues to serve the community\'s health needs. This has created major foundations like the California Endowment ($3.4B).',
          difficulty: 1,
          tags: ['antitrust', 'charitable-conversion', 'foundations'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q12',
          type: 'scenario',
          scenarioContext:
            'A 150-bed rural hospital is the sole community provider and is facing financial distress (negative operating margin for 3 consecutive years, 25 DCOH, declining physician recruitment). The hospital\'s board approaches a larger system about acquisition. The post-merger HHI in the relevant market would be 10,000 (monopoly) because the target is the only hospital in the area.',
          prompt: 'What antitrust defense would most likely support this transaction?',
          options: [
            'The efficiencies defense — the merger will reduce costs',
            'The failing firm defense — without the merger, the hospital may close and the community would lose all hospital access',
            'The nonprofit defense — both entities are nonprofits',
            'The geographic market defense — patients can drive to the next town',
          ],
          correctAnswer: 1,
          explanation:
            'The failing firm defense is the strongest argument here. If the hospital is genuinely at risk of closure, the alternative to the merger is not the status quo but rather complete loss of hospital access for the community. The FTC may accept this if the hospital can show it cannot meet obligations, no less anti-competitive buyer exists, and assets would exit the market.',
          difficulty: 3,
          tags: ['antitrust', 'failing-firm', 'rural-health', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q13',
          type: 'multiple-choice',
          prompt:
            'What is the initial waiting period after filing an HSR pre-merger notification?',
          options: ['10 business days', '30 calendar days', '90 calendar days', '180 calendar days'],
          correctAnswer: 1,
          explanation:
            'The initial HSR waiting period is 30 calendar days from the date of filing. During this period, the FTC and DOJ review the transaction and determine whether to investigate further (Second Request) or allow it to proceed.',
          difficulty: 1,
          tags: ['antitrust', 'HSR', 'timeline'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q14',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a Federal or State regulatory concern in hospital M&A.',
          categories: [
            {
              name: 'Federal Regulatory Concern',
              items: [
                'Market concentration and HHI analysis',
                'HSR filing and waiting period',
                'Tax-exempt status preservation (IRS)',
              ],
            },
            {
              name: 'State Regulatory Concern',
              items: [
                'Charitable asset conversion requirements',
                'Certificate of Public Advantage (COPA)',
                'Certificate of Need (CON) approval',
              ],
            },
          ],
          correctAnswer: [
            'Market concentration and HHI analysis',
            'HSR filing and waiting period',
            'Tax-exempt status preservation (IRS)',
            'Charitable asset conversion requirements',
            'Certificate of Public Advantage (COPA)',
            'Certificate of Need (CON) approval',
          ],
          explanation:
            'Federal concerns center on antitrust (FTC/DOJ) and tax-exempt status (IRS). State concerns include charitable asset protection (AG), market regulation (COPA), and health planning (CON).',
          difficulty: 1,
          tags: ['antitrust', 'regulatory-framework'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q15',
          type: 'scenario',
          scenarioContext:
            'Your system is acquiring a hospital in a state with a COPA statute. The state has granted a COPA with conditions including: (1) annual rate increase caps of CPI + 0.5%, (2) maintenance of all existing service lines for 10 years, (3) annual community benefit reporting, and (4) active state oversight via an appointed monitor. The monitor costs $500K/year.',
          prompt: 'What is the most significant long-term risk of operating under a COPA?',
          options: [
            'The $500K/year monitoring cost will erode margins',
            'Rate caps may prevent necessary revenue increases, especially during periods of high inflation or labor cost escalation that exceed CPI',
            'Service line maintenance requirements are generally easy to meet',
            'The COPA will automatically expire after 10 years',
          ],
          correctAnswer: 1,
          explanation:
            'Rate caps tied to CPI can become seriously restrictive when healthcare cost inflation exceeds general CPI — which it frequently does (especially labor costs). If costs rise 5-7% but rates are capped at CPI + 0.5% (e.g., 3.5%), the hospital faces a widening margin squeeze with no competitive pricing flexibility.',
          difficulty: 3,
          tags: ['antitrust', 'COPA', 'pricing', 'strategic-risk', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-mr-q16',
          type: 'multiple-choice',
          prompt:
            'Which IRS doctrine prohibits tax-exempt hospital transactions from providing unreasonable financial benefit to insiders or private parties?',
          options: [
            'The community benefit standard',
            'The private benefit and private inurement doctrines',
            'The arm\'s length transaction requirement',
            'The excess business holdings rule',
          ],
          correctAnswer: 1,
          explanation:
            'The private benefit doctrine (broad) and private inurement prohibition (specific to insiders) prevent tax-exempt organizations from structuring transactions that provide unreasonable benefits to private parties. Violating these doctrines can result in intermediate sanctions (excise taxes) or loss of tax-exempt status.',
          difficulty: 2,
          tags: ['antitrust', 'IRS', 'tax-exempt', 'private-benefit'],
        },
      ],
    },
  ],
};
