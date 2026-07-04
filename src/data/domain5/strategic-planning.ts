import type { Topic } from '../../types';

export const strategicPlanning: Topic = {
  id: 'd5-strategic-planning',
  domainId: 'strategic-finance',
  title: 'Strategic Planning & Growth',
  description:
    'SWOT analysis, Porter\'s Five Forces, service line planning and ROI, market share analysis, certificate of need states, organic vs acquisition growth strategies, community health needs assessment, and strategic plan execution frameworks.',
  lessons: [
    {
      id: 'd5-strategic-planning-learn',
      topicId: 'd5-strategic-planning',
      title: 'Strategic Planning & Growth',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd5-sp-s1',
          title: 'The Strategic Planning Process in Healthcare',
          content:
            'Healthcare strategic planning is a structured process that defines where the organization is today, where it needs to be in 3-5 years, and how it will get there. The process typically runs on a 3-5 year cycle with annual updates. It integrates market analysis, competitive assessment, financial projections, and stakeholder input into a cohesive roadmap that guides resource allocation, capital investment, and organizational development.',
          visual: {
            type: 'list',
            items: [
              '1. Environmental Assessment: External trends, market dynamics, regulatory landscape',
              '2. Internal Assessment: Capabilities, culture, financial position, quality performance',
              '3. Strategic Framework: SWOT, Porter\'s Five Forces, scenario planning',
              '4. Vision/Mission/Values: Affirm or refine the organization\'s purpose',
              '5. Strategic Priorities: 4-6 major initiatives for the planning period',
              '6. Implementation Plans: Specific projects, timelines, owners, metrics',
              '7. Resource Alignment: Capital budget, operating budget, workforce plan',
              '8. Monitoring & Adjustment: Quarterly reviews, annual refresh',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Strategic planning is a continuous process, not a one-time event — the plan must be a living document that adapts to changing conditions.',
        },
        {
          kind: 'slide',
          id: 'd5-sp-s2',
          title: 'SWOT Analysis in Healthcare',
          content:
            'SWOT analysis evaluates internal Strengths and Weaknesses alongside external Opportunities and Threats. In healthcare, SWOT must consider clinical capabilities, market position, physician workforce, financial strength, and regulatory factors. The most valuable SWOT analyses are honest about weaknesses and realistic about threats — organizations that inflate strengths and minimize threats produce useless strategic plans.',
          visual: {
            type: 'table',
            headers: ['SWOT Quadrant', 'Healthcare Examples', 'Strategic Implication'],
            rows: [
              ['Strengths', 'Strong cardiology program, high market share, AAA bond rating', 'Leverage and protect'],
              ['Weaknesses', 'Aging facilities, physician recruitment gaps, low patient satisfaction', 'Address or mitigate'],
              ['Opportunities', 'Growing population, competitor exit, value-based care contracts', 'Pursue with resources'],
              ['Threats', 'New competitor entering market, Medicare rate cuts, physician retirement wave', 'Prepare and defend'],
            ],
          },
          keyTakeaway:
            'The power of SWOT lies in the strategic actions it generates — strengths to leverage, weaknesses to address, opportunities to capture, threats to mitigate.',
        },
        {
          kind: 'slide',
          id: 'd5-sp-s3',
          title: 'Porter\'s Five Forces Applied to Healthcare',
          content:
            'Porter\'s Five Forces framework assesses industry competitiveness by examining five dimensions. In healthcare, each force has unique characteristics: barriers to entry are high (CON laws, capital requirements), buyer power is concentrated (large insurers), supplier power is growing (physician shortages), substitutes are emerging (retail clinics, virtual care), and rivalry varies dramatically by market.',
          visual: {
            type: 'table',
            headers: ['Force', 'Healthcare Context', 'Intensity'],
            rows: [
              ['Threat of New Entrants', 'CON laws, $1-3M/bed capital, licensing requirements', 'Low-Medium'],
              ['Buyer Power', 'Large payers (UHC, BCBS, CMS) dictate terms', 'High'],
              ['Supplier Power', 'Physician shortages, specialized workforce needs', 'High (growing)'],
              ['Threat of Substitutes', 'Telehealth, retail clinics, ambulatory surgery centers, home care', 'Medium (growing)'],
              ['Competitive Rivalry', 'Varies by market — monopoly rural to intense urban', 'Varies'],
            ],
          },
          keyTakeaway:
            'Healthcare faces intense buyer power (large payers) and growing supplier power (physician shortages) — strategic planning must address both.',
        },
        {
          kind: 'slide',
          id: 'd5-sp-s4',
          title: 'Service Line Planning and ROI',
          content:
            'Service line planning evaluates the strategic and financial viability of clinical programs. Each service line requires assessment of market demand (volume projections), competitive position, physician resources, capital requirements, and financial returns. High-ROI service lines like orthopedics and cardiology often generate surplus to subsidize mission-critical but lower-margin services like behavioral health and pediatrics.',
          visual: {
            type: 'table',
            headers: ['Service Line', 'Market Demand', 'Competition', 'Capital Need', 'Typical Margin'],
            rows: [
              ['Orthopedics', 'High (aging population)', 'Medium-High', 'High (robotics, ASCs)', '15-25%'],
              ['Cardiology', 'High (chronic disease)', 'Medium', 'High (cath lab, EP lab)', '10-20%'],
              ['Oncology', 'High (aging, screening)', 'Medium', 'Very High (proton, linac)', '5-15%'],
              ['Behavioral Health', 'Very High (unmet need)', 'Low', 'Low-Medium', '-5% to 5%'],
              ['Primary Care', 'High (access need)', 'Medium', 'Low', '-10% to 0%'],
              ['Women\'s Services', 'Market-dependent', 'Medium', 'Medium', '-5% to 10%'],
            ],
          },
          keyTakeaway:
            'Service line planning must balance financial ROI with strategic necessity and community mission — not every service line needs to be profitable, but the portfolio must be.',
        },
        {
          kind: 'slide',
          id: 'd5-sp-s5',
          title: 'Market Share Analysis',
          content:
            'Market share analysis uses claims data, discharge databases, and proprietary analytics to quantify a hospital\'s share of patient volume by service line and geography. Understanding market share trends reveals whether you are gaining or losing ground to competitors. Market share by zip code identifies geographic gaps and opportunities. The analysis drives decisions about facility placement, physician recruitment, and marketing investment.',
          visual: {
            type: 'table',
            headers: ['Market Share Metric', 'Data Source', 'Strategic Use'],
            rows: [
              ['Overall Inpatient Share', 'State discharge data, CMS claims', 'System-level competitive position'],
              ['Service Line Share', 'DRG-level discharge data', 'Where are we winning/losing?'],
              ['Zip Code Migration', 'Claims/discharge data by patient zip', 'Where are patients going instead?'],
              ['Outmigration Rate', 'Patients leaving service area for care', 'Opportunity to capture locally'],
              ['Payer-Specific Share', 'Payer claims data', 'Which payer relationships need attention?'],
              ['Physician Referral Patterns', 'Claims data, internal referral tracking', 'Which physicians drive volume?'],
            ],
          },
          keyTakeaway:
            'Market share analysis reveals where you are gaining and losing patients — this drives targeted strategies for physician recruitment, facility investment, and service development.',
        },
        {
          kind: 'slide',
          id: 'd5-sp-s6',
          title: 'Certificate of Need (CON) States',
          content:
            'Certificate of Need laws require state approval before building new healthcare facilities, adding beds, or launching certain services. Approximately 35 states plus DC maintain some form of CON regulation. CON laws create barriers to entry that protect existing providers but can also limit competition, innovation, and access. Strategic planners must understand their state\'s CON requirements when evaluating growth opportunities.',
          visual: {
            type: 'comparison',
            left: {
              label: 'CON States (~35 states)',
              items: [
                'State approval required for capital projects above threshold',
                'Protects incumbents from new competition',
                'Can limit access and innovation',
                'Lengthy application process (6-18 months)',
                'Examples: NY, NC, VA, GA, WA',
              ],
            },
            right: {
              label: 'Non-CON States (~15 states)',
              items: [
                'Market forces determine facility development',
                'Lower barriers to entry for competitors',
                'More competition, potentially more access',
                'Risk of oversupply in attractive markets',
                'Examples: TX, PA, CO, IN, WI',
              ],
            },
          },
          keyTakeaway:
            'CON laws are a major strategic factor — in CON states, the approval process itself becomes a competitive strategy tool to protect or expand market position.',
        },
        {
          kind: 'slide',
          id: 'd5-sp-s7',
          title: 'Growth Strategies: Organic vs. Acquisition',
          content:
            'Hospitals grow through organic strategies (building new services, recruiting physicians, opening locations) or acquisition (buying existing hospitals, practices, or facilities). Organic growth is slower but lower risk and preserves cultural cohesion. Acquisition growth is faster but higher risk and requires integration expertise. Most successful health systems employ a combination of both strategies.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Organic Growth',
              items: [
                'Recruit physicians and build programs',
                'Open new outpatient locations',
                'Launch new service lines',
                'Lower capital cost per volume unit',
                'Slower timeline (2-5 years to mature)',
                'Lower risk, better cultural fit',
              ],
            },
            right: {
              label: 'Acquisition Growth',
              items: [
                'Buy existing hospitals or practices',
                'Immediate scale and market share',
                'Acquire established referral patterns',
                'Higher upfront cost (purchase + integration)',
                'Faster timeline (close in 12-24 months)',
                'Higher risk (integration, culture, liabilities)',
              ],
            },
          },
          keyTakeaway:
            'The best growth strategy depends on time horizon, market dynamics, and organizational capability — most systems need both organic and acquisition approaches.',
        },
        {
          kind: 'slide',
          id: 'd5-sp-s8',
          title: 'Community Health Needs Assessment (CHNA)',
          content:
            'Tax-exempt hospitals must conduct a CHNA every three years under ACA Section 501(r). The CHNA identifies the significant health needs of the community through data analysis, community input, and public health consultation. The hospital must then adopt an implementation strategy to address prioritized needs. CHNAs serve both compliance and strategic purposes — they inform service line decisions, community benefit investments, and population health strategies.',
          visual: {
            type: 'list',
            items: [
              'Required every 3 years for 501(c)(3) hospitals (ACA Section 501(r))',
              'Must include input from community members and public health experts',
              'Identifies significant health needs: chronic disease, access gaps, SDOH factors',
              'Hospital adopts implementation strategy for prioritized needs',
              'Must be made publicly available (website)',
              'Failure to comply: $50,000 excise tax per year',
              'Strategic value: aligns community investment with actual need data',
              'Integration with strategic plan: links community needs to service development',
            ],
          },
          keyTakeaway:
            'CHNAs are both a compliance requirement and a strategic planning tool — they provide data-driven justification for service line and community investment decisions.',
        },
        {
          kind: 'slide',
          id: 'd5-sp-s9',
          title: 'Strategic Plan Execution Frameworks',
          content:
            'The Balanced Scorecard is the most widely used execution framework in healthcare, organizing strategic objectives across four perspectives: Financial, Customer (Patient), Internal Processes, and Learning & Growth. Each perspective includes specific objectives, measurable KPIs, targets, and initiatives. OKRs (Objectives and Key Results) are gaining popularity as a complementary framework for quarterly execution.',
          visual: {
            type: 'table',
            headers: ['BSC Perspective', 'Sample Objective', 'KPI', 'Target'],
            rows: [
              ['Financial', 'Improve operating margin', 'Operating margin %', '4.0% by Year 3'],
              ['Customer/Patient', 'Enhance patient experience', 'HCAHPS overall rating', 'Top quartile'],
              ['Internal Processes', 'Reduce surgical complications', 'SSI rate per 1,000 cases', '<5.0'],
              ['Learning & Growth', 'Develop leadership pipeline', 'Internal promotion rate for director+', '>60%'],
            ],
          },
          keyTakeaway:
            'Strategy without execution is wishful thinking — frameworks like the Balanced Scorecard translate strategic priorities into measurable, trackable actions.',
        },
        {
          kind: 'slide',
          id: 'd5-sp-s10',
          title: 'Scenario Planning and Strategic Resilience',
          content:
            'Scenario planning prepares organizations for multiple possible futures rather than betting on a single forecast. Healthcare faces significant uncertainty: regulatory changes, pandemic risk, technology disruption, payment model evolution, and competitive shifts. Effective scenario planning identifies 3-4 plausible futures, assesses their strategic implications, and develops contingency plans. This builds organizational resilience and accelerates response when conditions change.',
          visual: {
            type: 'table',
            headers: ['Scenario', 'Key Assumptions', 'Strategic Response'],
            rows: [
              ['Accelerated VBC', 'Medicare Advantage dominates, capitation grows', 'Invest in population health, acquire primary care'],
              ['Status Quo (FFS)', 'Fee-for-service persists, gradual change', 'Focus on volume growth, procedural services'],
              ['Disruptive Innovation', 'Tech companies enter healthcare, virtual care dominates', 'Digital transformation, telehealth investment'],
              ['Financial Stress', 'Rate cuts, labor inflation, volume decline', 'Cost reduction, efficiency, strategic partnerships'],
            ],
          },
          keyTakeaway:
            'The future is uncertain — scenario planning ensures your strategy is resilient across multiple possible futures, not dependent on one prediction.',
        },
        {
          kind: 'slide',
          id: 'd5-sp-s11',
          title: 'Board Governance of Strategic Planning',
          content:
            'The governing board has ultimate responsibility for strategic direction. Best practice includes an annual board strategic retreat, quarterly strategy update presentations, and a board strategy committee that meets between full board meetings. The board approves the strategic plan, allocates capital to support it, and holds management accountable for execution. Board members should bring diverse perspectives including clinical, financial, legal, and community viewpoints.',
          visual: {
            type: 'list',
            items: [
              'Board approves the 3-5 year strategic plan',
              'Annual strategic retreat: environmental scan, priority refresh',
              'Quarterly board updates: strategic initiative progress, market changes',
              'Strategy committee: deeper oversight between full board meetings',
              'Capital alignment: board ensures budget reflects strategic priorities',
              'CEO evaluation: strategic plan execution is a key CEO performance metric',
              'Board composition: skills matrix should include strategic planning expertise',
            ],
          },
          keyTakeaway:
            'Strategy is ultimately a board responsibility — the board sets direction, allocates resources, and holds leadership accountable for execution.',
        },
      ],
    },
    {
      id: 'd5-strategic-planning-practice',
      topicId: 'd5-strategic-planning',
      title: 'Strategic Planning & Growth — Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd5-sp-q1',
          type: 'multiple-choice',
          prompt:
            'Which Porter\'s Five Force is typically the STRONGEST in the hospital industry?',
          options: [
            'Threat of new entrants',
            'Bargaining power of buyers (large payers)',
            'Threat of substitutes',
            'Bargaining power of suppliers',
          ],
          correctAnswer: 1,
          explanation:
            'Large payers (CMS, UnitedHealthcare, BCBS) have enormous bargaining power because they control large volumes of insured lives. Medicare and Medicaid set rates unilaterally, and large commercial payers can direct patients to competing hospitals through narrow networks.',
          difficulty: 2,
          tags: ['strategic-planning', 'Porters-Five-Forces'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q2',
          type: 'scenario',
          scenarioContext:
            'Your hospital\'s orthopedic service line holds 35% market share, the highest in your metro area. However, a major competitor just announced a $100M investment in a new orthopedic center of excellence with robotic surgery capabilities, and a national ambulatory surgery center (ASC) chain is opening two freestanding joint replacement centers nearby.',
          prompt: 'How should your SWOT analysis characterize this situation?',
          options: [
            'Strength: market leadership. No threats to address.',
            'Weakness: inability to compete with new technology.',
            'Strength: current market leadership. Threats: competitor investment and ASC entry that could erode share. Strategic response: evaluate robotic surgery investment and ASC partnership/ownership.',
            'Opportunity: the competitor investment will fail and patients will come to you.',
          ],
          correctAnswer: 2,
          explanation:
            'Current market leadership is a strength to leverage, but the competitor investment and ASC entry are clear threats that require strategic response. Ignoring competitive moves is the most common strategic planning failure. The response should evaluate matching the investment and/or developing an ASC strategy.',
          difficulty: 2,
          tags: ['strategic-planning', 'SWOT', 'competitive-strategy', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q3',
          type: 'true-false',
          prompt:
            'Tax-exempt hospitals must conduct a Community Health Needs Assessment (CHNA) every 5 years under ACA requirements.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'The ACA requires tax-exempt hospitals to conduct a CHNA every THREE years, not five. Failure to comply results in a $50,000 excise tax per year and could threaten tax-exempt status.',
          difficulty: 1,
          tags: ['strategic-planning', 'CHNA', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q4',
          type: 'matching',
          prompt: 'Match each Balanced Scorecard perspective to its primary focus area.',
          matchPairs: [
            { term: 'Financial Perspective', definition: 'Revenue growth, margin improvement, cost management' },
            { term: 'Customer/Patient Perspective', definition: 'Patient experience, satisfaction, access, outcomes' },
            { term: 'Internal Processes', definition: 'Operational efficiency, quality, safety, throughput' },
            { term: 'Learning & Growth', definition: 'Employee development, culture, innovation, IT capability' },
          ],
          correctAnswer: [
            'Revenue growth, margin improvement, cost management',
            'Patient experience, satisfaction, access, outcomes',
            'Operational efficiency, quality, safety, throughput',
            'Employee development, culture, innovation, IT capability',
          ],
          explanation:
            'The Balanced Scorecard ensures strategy addresses all four perspectives — financial performance alone is insufficient for long-term healthcare success.',
          difficulty: 1,
          tags: ['strategic-planning', 'balanced-scorecard'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q5',
          type: 'multiple-choice',
          prompt:
            'A hospital identifies that 15% of its service area patients travel outside the area for cardiac surgery. What strategic metric does this represent?',
          options: [
            'Market share decline',
            'Outmigration rate',
            'Payer mix shift',
            'Case mix index change',
          ],
          correctAnswer: 1,
          explanation:
            'Outmigration rate measures the percentage of patients who leave the service area for care that could be provided locally. A 15% outmigration for cardiac surgery represents a significant capture opportunity — building local capability could redirect those patients and their revenue.',
          difficulty: 2,
          tags: ['strategic-planning', 'market-analysis', 'outmigration'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q6',
          type: 'scenario',
          scenarioContext:
            'Your health system\'s strategic plan calls for expanding into ambulatory surgery centers (ASCs) to capture the shift from inpatient to outpatient procedures. Your state has Certificate of Need (CON) laws that require state approval for new ambulatory surgery facilities. A competitor has already filed a CON application for an ASC in your primary market area.',
          prompt: 'What is the most effective strategic response?',
          options: [
            'Wait for the competitor\'s CON to be denied and then file your own',
            'File a competing CON application immediately and also consider filing an opposition to the competitor\'s application',
            'Abandon the ASC strategy because CON makes it too difficult',
            'Build the ASC without CON approval and pay any penalties',
          ],
          correctAnswer: 1,
          explanation:
            'In CON states, the application process itself is a competitive tool. Filing a competing application and opposing the competitor\'s application are both standard strategic actions. CON agencies consider market need, which means being first does not guarantee approval. Waiting cedes the initiative to competitors.',
          difficulty: 3,
          tags: ['strategic-planning', 'CON', 'competitive-strategy', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q7',
          type: 'drag-drop',
          prompt: 'Categorize each growth strategy as Organic Growth or Acquisition Growth.',
          categories: [
            {
              name: 'Organic Growth',
              items: [
                'Recruiting a new cardiac surgeon to launch a heart program',
                'Opening a new primary care clinic in an underserved area',
                'Adding robotic surgery capabilities to existing OR',
              ],
            },
            {
              name: 'Acquisition Growth',
              items: [
                'Purchasing a competing hospital in an adjacent market',
                'Acquiring a 20-physician multispecialty group',
                'Buying an existing ambulatory surgery center',
              ],
            },
          ],
          correctAnswer: [
            'Recruiting a new cardiac surgeon to launch a heart program',
            'Opening a new primary care clinic in an underserved area',
            'Adding robotic surgery capabilities to existing OR',
            'Purchasing a competing hospital in an adjacent market',
            'Acquiring a 20-physician multispecialty group',
            'Buying an existing ambulatory surgery center',
          ],
          explanation:
            'Organic growth builds from within (recruitment, new locations, new services). Acquisition growth buys existing entities (hospitals, practices, facilities). Most systems use both.',
          difficulty: 1,
          tags: ['strategic-planning', 'growth-strategies'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q8',
          type: 'multiple-choice',
          prompt:
            'How many states plus DC currently maintain some form of Certificate of Need (CON) regulation?',
          options: ['About 10', 'About 20', 'About 35', 'All 50'],
          correctAnswer: 2,
          explanation:
            'Approximately 35 states plus DC maintain some form of CON regulation. The scope varies significantly — some states regulate only long-term care, while others regulate a broad range of healthcare facility and service changes.',
          difficulty: 1,
          tags: ['strategic-planning', 'CON', 'regulatory'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q9',
          type: 'scenario',
          scenarioContext:
            'Your hospital system completed a 3-year strategic plan two years ago. The plan projected 3% annual volume growth, but actual volume has been flat. The plan assumed continued fee-for-service dominance, but Medicare Advantage now represents 45% of your Medicare population (up from 30%). Two new competitors have entered your market since the plan was written.',
          prompt: 'What action should the board take?',
          options: [
            'Continue executing the current plan through Year 3 as written',
            'Conduct an emergency strategic refresh that updates assumptions for MA growth, competitive changes, and flat volume — and adjust strategic priorities accordingly',
            'Abandon strategic planning as it clearly does not work',
            'Focus only on cost cutting to address flat volume',
          ],
          correctAnswer: 1,
          explanation:
            'Significant changes in underlying assumptions (MA penetration, competitive landscape, volume trajectory) require a strategic refresh. The plan\'s direction may still be valid, but the priorities, timeline, and resource allocation need updating. Strategic plans are living documents that must adapt to reality.',
          difficulty: 2,
          tags: ['strategic-planning', 'plan-refresh', 'board-governance', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q10',
          type: 'true-false',
          prompt:
            'In healthcare strategic planning, scenario planning involves betting on the single most likely future scenario and optimizing all resources for that outcome.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'Scenario planning explicitly avoids betting on a single future. It develops 3-4 plausible scenarios, identifies strategic implications of each, and builds flexibility to respond regardless of which scenario materializes. The goal is resilience across multiple futures.',
          difficulty: 2,
          tags: ['strategic-planning', 'scenario-planning'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q11',
          type: 'multiple-choice',
          prompt:
            'Which service line typically provides the highest operating margin to subsidize lower-margin community services?',
          options: [
            'Behavioral health',
            'Primary care',
            'Orthopedics / Musculoskeletal',
            'Pediatrics',
          ],
          correctAnswer: 2,
          explanation:
            'Orthopedics and musculoskeletal services (especially joint replacement and spine surgery) typically generate the highest margins (15-25%) and subsidize mission-critical but lower-margin services like behavioral health, primary care, and pediatrics.',
          difficulty: 1,
          tags: ['strategic-planning', 'service-line', 'profitability'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q12',
          type: 'scenario',
          scenarioContext:
            'Your hospital\'s CHNA identifies three critical community health needs: (1) mental health access (nearest psychiatric facility is 50 miles away), (2) diabetes management (diabetes prevalence is 2x the national average), and (3) substance use disorder treatment (opioid overdose deaths are 3x the state average). Your hospital currently provides none of these services.',
          prompt: 'How should the CHNA findings influence strategic planning?',
          options: [
            'The CHNA is a compliance document only — it should not influence strategy',
            'Address all three needs simultaneously in Year 1 regardless of resources',
            'Prioritize needs based on feasibility, financial sustainability, and community impact, then integrate selected priorities into the strategic plan with specific implementation strategies and resource commitments',
            'Contract with external providers to address all needs and take no internal action',
          ],
          correctAnswer: 2,
          explanation:
            'CHNA findings should directly inform strategic planning. Prioritization considers community impact, feasibility (physician availability, capital needs), and financial sustainability. Not all needs can be addressed simultaneously — phased implementation with clear resource commitments ensures meaningful action.',
          difficulty: 3,
          tags: ['strategic-planning', 'CHNA', 'community-benefit', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q13',
          type: 'fill-blank',
          prompt:
            'The excise tax penalty for a tax-exempt hospital that fails to conduct a required CHNA is $_____ per year.',
          correctAnswer: '50000',
          tolerance: 0,
          explanation:
            'Section 501(r) imposes a $50,000 excise tax per year on tax-exempt hospitals that fail to conduct the required CHNA and adopt an implementation strategy.',
          difficulty: 2,
          tags: ['strategic-planning', 'CHNA', 'penalties'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q14',
          type: 'multiple-choice',
          prompt:
            'Which strategic planning framework organizes objectives into Financial, Customer, Internal Process, and Learning & Growth perspectives?',
          options: [
            'Porter\'s Five Forces',
            'SWOT Analysis',
            'Balanced Scorecard',
            'PESTLE Analysis',
          ],
          correctAnswer: 2,
          explanation:
            'The Balanced Scorecard, developed by Kaplan and Norton, uses four perspectives to ensure strategic plans address financial performance, customer/patient experience, operational processes, and organizational learning — preventing overemphasis on financial metrics alone.',
          difficulty: 1,
          tags: ['strategic-planning', 'balanced-scorecard', 'frameworks'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q15',
          type: 'multiple-choice',
          prompt:
            'A hospital system discovers through market share analysis that it has lost 8 percentage points of cardiac surgery market share over 3 years. What should be the FIRST analytical step?',
          options: [
            'Immediately invest in a new cardiac surgery wing',
            'Analyze patient outmigration data by zip code to understand WHERE patients are going and physician referral patterns to understand WHY',
            'Recruit five new cardiac surgeons',
            'Reduce cardiac surgery prices by 20%',
          ],
          correctAnswer: 1,
          explanation:
            'Before investing resources, you must understand the root cause. Outmigration analysis by zip code reveals which patients left and where they went. Referral pattern analysis reveals which physicians are steering patients elsewhere and why (quality concerns, relationship issues, access problems). Diagnosis before treatment applies to strategy as well as medicine.',
          difficulty: 2,
          tags: ['strategic-planning', 'market-analysis', 'root-cause'],
        },
        {
          kind: 'question',
          id: 'd5-sp-q16',
          type: 'scenario',
          scenarioContext:
            'Your board is debating two growth strategies for the coming 5 years. Option A: Acquire two community hospitals (cost: $300M, immediate 15% market share gain, significant integration risk). Option B: Build three new ambulatory centers and recruit 40 physicians (cost: $150M over 5 years, gradual 8% market share gain, lower risk). The system\'s current financial position supports either option but not both.',
          prompt: 'What factors should most influence this decision?',
          options: [
            'Option A is clearly better because it provides immediate market share',
            'Option B is clearly better because it costs less',
            'The decision should weigh integration capability, competitive urgency, market dynamics, and organizational culture — there is no universally correct answer',
            'The system should pursue both regardless of financial constraints',
          ],
          correctAnswer: 2,
          explanation:
            'The right choice depends on context: If competitors are consolidating rapidly, speed (Option A) may be essential. If the system lacks integration experience, organic growth (Option B) is safer. Market dynamics, organizational capability, competitive timing, and culture all factor into this strategic decision.',
          difficulty: 3,
          tags: ['strategic-planning', 'growth-strategy', 'board-decision', 'scenario'],
        },
      ],
    },
  ],
};
