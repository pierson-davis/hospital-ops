import type { Topic } from '../../types';

export const maIntegration: Topic = {
  id: 'd5-ma-integration',
  domainId: 'strategic-finance',
  title: 'Post-Merger Integration',
  description:
    'PMI planning with 100-day plans, cultural integration, clinical integration and service line rationalization, IT system consolidation including EHR migration, brand transition, synergy tracking, governance transition, and communication strategies.',
  lessons: [
    {
      id: 'd5-ma-integration-learn',
      topicId: 'd5-ma-integration',
      title: 'Post-Merger Integration',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd5-mi-s1',
          title: 'Why PMI Determines M&A Success or Failure',
          content:
            'Post-merger integration (PMI) is where M&A value is either created or destroyed. Studies show that 50-70% of healthcare mergers fail to achieve projected synergies, and poor integration is the leading cause. Integration planning should begin during due diligence — not after closing. The first 100 days post-close are critical for setting the tone, retaining key talent, and demonstrating early wins.',
          visual: {
            type: 'table',
            headers: ['PMI Phase', 'Timeline', 'Key Activities'],
            rows: [
              ['Pre-Close Planning', 'LOI through closing', 'Integration team formation, Day 1 readiness, communication plan'],
              ['Day 1 Stabilization', 'Closing day', 'Leadership announcements, IT connectivity, payroll continuity'],
              ['First 100 Days', 'Months 1-3', 'Quick wins, culture assessment, governance setup, key retention'],
              ['Year 1 Integration', 'Months 4-12', 'Clinical integration, supply chain, shared services, brand'],
              ['Full Integration', 'Years 2-3', 'EHR migration, service line optimization, synergy realization'],
              ['Optimization', 'Years 3-5', 'Performance optimization, culture solidification'],
            ],
          },
          keyTakeaway:
            'Integration planning must begin during due diligence and the first 100 days set the trajectory for the entire merger — early momentum is essential.',
        },
        {
          kind: 'slide',
          id: 'd5-mi-s2',
          title: 'The 100-Day Plan',
          content:
            'The 100-day plan is the tactical roadmap for immediate post-close activities. It covers leadership appointments, governance establishment, communication cadence, quick-win synergy capture, and critical operational continuity. The plan should identify specific deliverables, owners, and deadlines. A dedicated PMI office with full-time resources — not a committee of executives with day jobs — is essential for execution.',
          visual: {
            type: 'table',
            headers: ['100-Day Priority', 'Deliverables', 'Owner'],
            rows: [
              ['Leadership & Governance', 'Org chart finalized, board constituted, management team announced', 'CEO / Board'],
              ['Communication', 'Town halls, physician meetings, community forums, media plan', 'CMO / Communications'],
              ['Financial Controls', 'Bank accounts, signing authority, budget integration, payroll', 'CFO / Treasury'],
              ['Clinical Operations', 'Credentialing, call schedules, transfer protocols, formulary', 'CMO / CNO'],
              ['IT Connectivity', 'Email, VPN, basic system interoperability, cybersecurity baseline', 'CIO'],
              ['Quick-Win Synergies', 'GPO conversion, insurance consolidation, vendor renegotiation', 'CFO / Supply Chain'],
              ['Physician Retention', 'Key physician meetings, retention packages, practice support', 'CMO / Physician Relations'],
            ],
          },
          keyTakeaway:
            'The 100-day plan must have specific deliverables, named owners, and hard deadlines — vague integration goals produce vague results.',
        },
        {
          kind: 'slide',
          id: 'd5-mi-s3',
          title: 'Day-One Readiness',
          content:
            'Day-one readiness ensures uninterrupted operations on the first day under new ownership. Critical items include payroll continuity (employees must get paid on time), IT access (email, clinical systems), credentialing (physicians must be able to practice), billing continuity (claims must flow), and leadership visibility. A botched Day 1 creates lasting damage to employee morale and community trust.',
          visual: {
            type: 'list',
            items: [
              'Payroll: All employees in new system, benefits active, direct deposits functioning',
              'IT Access: Email, EHR login, badge access, network connectivity',
              'Credentialing: All physicians credentialed at new entity by Day 1',
              'Revenue Cycle: Claims submission, insurance enrollment, NPI/TIN updates',
              'Signage: Temporary signage ready (final branding comes later)',
              'Communication: CEO welcome message, FAQ documents, helpline number',
              'Compliance: New compliance training, HIPAA acknowledgments, policy distribution',
              'Vendor Continuity: Key vendor contracts assigned or replaced',
            ],
          },
          keyTakeaway:
            'Day-one readiness is binary: either everything works seamlessly, or trust is broken — there is no second chance to make a first impression.',
        },
        {
          kind: 'slide',
          id: 'd5-mi-s4',
          title: 'Cultural Integration',
          content:
            'Cultural incompatibility is the most cited reason for merger failure in healthcare. Key dimensions include mission/values alignment (especially nonprofit religious organizations), clinical culture (collaborative vs hierarchical), decision-making speed (centralized vs decentralized), risk tolerance, and community identity. Cultural assessment should be part of due diligence, not a post-close discovery.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Cultural Integration Strategies',
              items: [
                'Assess culture gaps during due diligence',
                'Define shared mission/values early with input from both sides',
                'Create cross-organizational teams for integration workstreams',
                'Preserve meaningful local traditions and identity elements',
                'Transparent communication about what will and will not change',
              ],
            },
            right: {
              label: 'Cultural Red Flags',
              items: [
                'Acquiring system imposes culture unilaterally',
                '"Winners and losers" mentality among staff',
                'Community perceives loss of local control',
                'Physicians feel excluded from integration decisions',
                'Conflicting values (e.g., faith-based restrictions)',
              ],
            },
          },
          keyTakeaway:
            'Culture is not soft — it determines physician retention, employee engagement, and community trust. Ignoring it is the fastest path to merger failure.',
        },
        {
          kind: 'slide',
          id: 'd5-mi-s5',
          title: 'Clinical Integration',
          content:
            'Clinical integration aligns care delivery across the combined entity to improve quality and efficiency. Key elements include service line rationalization (eliminating duplicative programs), quality standardization (best-practice protocols), medical staff bylaws harmonization, and supply/formulary standardization. The most sensitive decisions involve consolidating or relocating service lines — these require physician involvement and community input.',
          visual: {
            type: 'table',
            headers: ['Clinical Integration Area', 'Actions', 'Timeline', 'Sensitivity Level'],
            rows: [
              ['Quality Standardization', 'Unified protocols, shared quality dashboards', 'Months 3-6', 'Low'],
              ['Formulary Alignment', 'Consolidated drug formulary, P&T committee merge', 'Months 3-9', 'Medium'],
              ['Service Line Rationalization', 'Consolidate duplicative programs (e.g., one OB unit)', 'Months 6-18', 'Very High'],
              ['Medical Staff Integration', 'Unified bylaws, credentialing, peer review', 'Months 6-12', 'High'],
              ['Referral Optimization', 'In-network referral protocols, transfer agreements', 'Months 3-6', 'Medium'],
              ['Clinical IT Integration', 'Shared clinical decision support, order sets', 'Months 12-36', 'Medium'],
            ],
          },
          keyTakeaway:
            'Service line rationalization delivers significant savings but is politically explosive — engage physicians and community leaders before making consolidation decisions.',
        },
        {
          kind: 'slide',
          id: 'd5-mi-s6',
          title: 'IT System Consolidation and EHR Migration',
          content:
            'IT integration is often the most expensive and disruptive element of hospital PMI. If the acquired hospital runs a different EHR, migration to a unified platform can cost $50-150M and take 2-4 years. Even with the same EHR vendor, instance consolidation requires significant effort. During the interim, interface engines bridge systems for patient data sharing, orders, and results.',
          visual: {
            type: 'table',
            headers: ['IT Integration Approach', 'Timeline', 'Cost Range', 'Risk Level'],
            rows: [
              ['Interface Only (No Migration)', '3-6 months', '$1-5M', 'Low (but limits long-term integration)'],
              ['EHR Migration (Same Vendor)', '12-18 months', '$20-50M', 'Medium'],
              ['EHR Migration (Different Vendor)', '24-48 months', '$50-150M', 'Very High'],
              ['Infrastructure Consolidation', '6-18 months', '$5-15M', 'Medium'],
              ['Revenue Cycle System Merge', '6-12 months', '$3-10M', 'Medium-High'],
              ['Cybersecurity Harmonization', '3-12 months', '$2-8M', 'High (attack surface expands)'],
            ],
          },
          keyTakeaway:
            'EHR migration is the single most expensive integration workstream — always factor it into the acquisition valuation, not as a surprise post-close.',
        },
        {
          kind: 'slide',
          id: 'd5-mi-s7',
          title: 'Brand and Identity Transition',
          content:
            'Brand transition must balance the value of system-wide brand consistency against the equity of the acquired hospital\'s local brand. Options range from immediate full rebranding to a co-branded transition period to permanent dual branding. Community hospitals with strong local identity often retain their name with a "part of [System]" tagline. Rebranding costs for a single hospital range from $1-5M including signage, marketing materials, digital assets, and uniforms.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Immediate Full Rebrand',
              items: [
                'Strong system identity from Day 1',
                'Simpler marketing and branding',
                'Risk: community backlash over identity loss',
                'Cost: $2-5M per facility',
                'Best for: weak local brand, strong system brand',
              ],
            },
            right: {
              label: 'Phased / Co-Branded Approach',
              items: [
                'Preserves local brand equity during transition',
                '"[Local Name], part of [System Name]" format',
                'Lower immediate community resistance',
                'More complex marketing for 1-3 years',
                'Best for: strong local brand, community sensitivity',
              ],
            },
          },
          keyTakeaway:
            'Brand transition should follow the community\'s readiness, not the acquirer\'s timeline — forcing a rebrand on a proud community hospital destroys trust.',
        },
        {
          kind: 'slide',
          id: 'd5-mi-s8',
          title: 'Synergy Realization Tracking',
          content:
            'Rigorous synergy tracking is essential to hold integration leaders accountable and validate the investment thesis. Each synergy initiative should have a named owner, quantified target, timeline, and measurable KPI. A synergy realization dashboard reviewed monthly by the executive team and quarterly by the board prevents "synergy drift" — the gradual erosion of projected savings.',
          visual: {
            type: 'table',
            headers: ['Synergy Initiative', 'Target (Annual)', 'Year 1 Goal', 'KPI', 'Owner'],
            rows: [
              ['GPO/Supply Chain', '$8M', '$4M (50%)', 'Cost per supply unit', 'VP Supply Chain'],
              ['Shared Services (Rev Cycle)', '$3M', '$1M (33%)', 'Cost per claim processed', 'VP Revenue Cycle'],
              ['Admin De-duplication', '$5M', '$3.5M (70%)', 'Admin FTEs per AOB', 'CHRO'],
              ['Clinical Standardization', '$4M', '$1M (25%)', 'Cost per CMI-adj discharge', 'CMO'],
              ['Insurance Consolidation', '$2M', '$2M (100%)', 'Premium per employee', 'CFO'],
              ['Revenue Enhancement', '$6M', '$1.5M (25%)', 'Net revenue per case', 'COO'],
            ],
          },
          keyTakeaway:
            'If you cannot measure a synergy, you cannot achieve it — every initiative needs a dollar target, timeline, KPI, and accountable owner.',
        },
        {
          kind: 'slide',
          id: 'd5-mi-s9',
          title: 'Governance Transition',
          content:
            'Post-merger governance must balance system-level control with local board representation and community voice. Common models include converting the local board to an advisory council, maintaining a subsidiary board with defined authority, or fully integrating into the system board. Key governance decisions include capital approval authority, physician hiring/termination, service line changes, and community benefit allocation.',
          visual: {
            type: 'table',
            headers: ['Governance Model', 'Local Authority', 'System Control', 'Best For'],
            rows: [
              ['Full Integration', 'None — local board dissolved', 'Complete', 'Small acquisitions, weak local board'],
              ['Advisory Council', 'Advisory only, no fiduciary role', 'High', 'Community engagement, input without authority'],
              ['Subsidiary Board', 'Defined local authority (e.g., <$500K capital)', 'Moderate', 'Large acquisitions, strong local identity'],
              ['Joint Operating Agreement', 'Shared governance with defined domains', 'Shared', 'Mergers of equals, regional partnerships'],
            ],
          },
          keyTakeaway:
            'Governance structure should match the strategic intent — too much central control alienates communities; too little prevents integration.',
        },
        {
          kind: 'slide',
          id: 'd5-mi-s10',
          title: 'Communication Strategies for PMI',
          content:
            'Communication is the most underinvested element of PMI. Every stakeholder group — employees, physicians, patients, community, payers, regulators — needs tailored messaging, appropriate channels, and consistent cadence. The communication principle is "tell them what you know, what you don\'t know, and when you\'ll know more." Silence creates anxiety and fuels rumors.',
          visual: {
            type: 'table',
            headers: ['Stakeholder', 'Key Messages', 'Channel', 'Frequency'],
            rows: [
              ['Employees', 'Job security, benefits, culture, timeline', 'Town halls, intranet, managers', 'Weekly (first 90 days)'],
              ['Physicians', 'Clinical autonomy, compensation, governance role', '1:1 meetings, medical staff forums', 'Bi-weekly'],
              ['Patients', 'Continuity of care, access points, insurance', 'Letters, website, patient portal', 'At close + as needed'],
              ['Community', 'Mission commitment, service preservation, investment', 'Town halls, media, social media', 'Monthly'],
              ['Payers', 'Contract continuity, network status, TIN changes', 'Direct outreach, contract amendments', 'Pre-close + Day 1'],
              ['Regulators', 'License transfers, compliance continuity', 'Formal filings, meetings', 'As required'],
            ],
          },
          keyTakeaway:
            'Over-communicate during integration — the cost of too much communication is zero, while the cost of too little is physician departures, employee turnover, and community backlash.',
        },
        {
          kind: 'slide',
          id: 'd5-mi-s11',
          title: 'Physician Retention During Integration',
          content:
            'Physician retention is the single most critical success factor in hospital M&A integration. Key physicians generate $1.5-3M in downstream revenue each. During merger uncertainty, physicians receive aggressive recruitment offers from competitors. Retention strategies include early engagement (before close), transparent communication about compensation and autonomy, clinical leadership roles in the new organization, and targeted retention packages for must-keep physicians.',
          visual: {
            type: 'list',
            items: [
              'Identify "must-retain" physicians during due diligence (top 10-20 by revenue impact)',
              'CEO and CMO conduct personal meetings with each before closing',
              'Offer clinical leadership roles in integrated service lines',
              'Guarantee compensation stability for 12-24 months post-close',
              'Preserve (or improve) practice support staff and resources',
              'Include physicians in integration planning committees',
              'Monitor engagement pulse surveys monthly for the first year',
              'Respond immediately to competitor recruitment attempts',
            ],
          },
          keyTakeaway:
            'Losing a top surgeon or specialist costs $1.5-3M in annual downstream revenue — physician retention is not optional, it is the deal\'s financial foundation.',
        },
        {
          kind: 'slide',
          id: 'd5-mi-s12',
          title: 'Measuring Integration Success',
          content:
            'Integration success should be measured across financial, operational, clinical, and cultural dimensions. Financial metrics include synergy realization rate, combined operating margin, and EBITDA growth. Operational metrics track IT migration milestones and shared services implementation. Clinical metrics compare quality outcomes pre- and post-merger. Cultural metrics include employee engagement scores and physician satisfaction.',
          visual: {
            type: 'table',
            headers: ['Dimension', 'Metric', 'Target', 'Measurement Frequency'],
            rows: [
              ['Financial', 'Synergy realization vs. plan', '>80% of target by Year 2', 'Monthly'],
              ['Financial', 'Combined operating margin', 'Improvement of 100+ bps by Year 2', 'Quarterly'],
              ['Operational', 'EHR migration completion', 'On schedule, on budget', 'Monthly milestones'],
              ['Clinical', 'Quality composite score', 'No degradation; improvement by Year 2', 'Quarterly'],
              ['Cultural', 'Employee engagement score', 'Return to pre-merger baseline by Year 1', 'Semi-annually'],
              ['Cultural', 'Physician retention rate', '>95% of "must-retain" list at Year 1', 'Quarterly'],
            ],
          },
          keyTakeaway:
            'Measure integration across all four dimensions — a merger that achieves financial synergies but destroys culture or quality is not a success.',
        },
      ],
    },
    {
      id: 'd5-ma-integration-practice',
      topicId: 'd5-ma-integration',
      title: 'Post-Merger Integration — Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd5-mi-q1',
          type: 'scenario',
          scenarioContext:
            'Your health system just closed on the acquisition of a 250-bed community hospital. It is Day 1. You receive reports that: (1) 200 employees cannot access the new email system, (2) the employee benefits hotline is overwhelmed with calls, (3) the local newspaper has published a negative editorial about the acquisition, and (4) the chief of surgery wants to meet urgently about his call schedule.',
          prompt: 'Which issue should the integration team address FIRST?',
          options: [
            'The newspaper editorial — public perception is paramount',
            'The email access issue — 200 employees cannot communicate or access systems',
            'The benefits hotline — employees are anxious about their benefits',
            'The chief of surgery — losing a key physician would be devastating',
          ],
          correctAnswer: 1,
          explanation:
            'Email/system access is the most immediately disruptive issue — 200 employees cannot function. While all issues need attention, operational continuity on Day 1 is the top priority. The benefits hotline needs more staffing, the editorial needs a response strategy, and the surgeon meeting should be scheduled within 24 hours — but employees must be able to work.',
          difficulty: 2,
          tags: ['PMI', 'day-one', 'prioritization', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q2',
          type: 'multiple-choice',
          prompt:
            'What is the most commonly cited reason for healthcare merger failure?',
          options: [
            'Overpayment for the target',
            'Regulatory obstacles',
            'Cultural incompatibility and poor integration execution',
            'IT system incompatibility',
          ],
          correctAnswer: 2,
          explanation:
            'While overpayment and IT challenges are significant, cultural incompatibility and poor integration execution are consistently cited as the leading reasons healthcare mergers fail to achieve their strategic and financial objectives.',
          difficulty: 1,
          tags: ['PMI', 'culture', 'fundamentals'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q3',
          type: 'scenario',
          scenarioContext:
            'Six months after acquiring a faith-based Catholic hospital, your secular health system begins offering reproductive health services that conflict with the Ethical and Religious Directives (ERDs) at the acquired facility. The local bishop has publicly objected, medical staff are divided, and community groups are protesting outside the hospital.',
          prompt: 'What does this situation most clearly demonstrate?',
          options: [
            'The system should never have acquired a faith-based hospital',
            'Inadequate cultural and values due diligence — ERD restrictions should have been addressed in the definitive agreement',
            'Reproductive health services should never be offered at any system hospital',
            'The community protests will subside on their own over time',
          ],
          correctAnswer: 1,
          explanation:
            'This is a textbook failure of cultural due diligence. When acquiring faith-based institutions, the definitive agreement must specifically address which religious directives will continue, at which facilities, and for how long. These are deal-critical terms, not post-close surprises.',
          difficulty: 3,
          tags: ['PMI', 'culture', 'faith-based', 'due-diligence', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q4',
          type: 'matching',
          prompt: 'Match each PMI workstream to its typical timeline for completion.',
          matchPairs: [
            { term: 'Day-one readiness (payroll, access, credentialing)', definition: 'Day 1' },
            { term: 'GPO/supply chain conversion', definition: 'Months 3-6' },
            { term: 'Medical staff bylaws integration', definition: 'Months 6-12' },
            { term: 'EHR migration (different vendor)', definition: '24-48 months' },
            { term: 'Full cultural integration', definition: '3-5 years' },
          ],
          correctAnswer: [
            'Day 1',
            'Months 3-6',
            'Months 6-12',
            '24-48 months',
            '3-5 years',
          ],
          explanation:
            'Integration workstreams have vastly different timelines. Day-one items are non-negotiable. Technical integration (IT, EHR) takes years. Cultural integration is the longest journey.',
          difficulty: 2,
          tags: ['PMI', 'timeline', 'planning'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q5',
          type: 'true-false',
          prompt:
            'Integration planning should begin only after the deal has officially closed to avoid antitrust concerns.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'Integration PLANNING should begin during due diligence. While companies must remain independent competitors until close (gun-jumping rules), planning for post-close integration is not only legal but essential. Clean team protocols and antitrust counsel guidance enable pre-close planning without violating competition laws.',
          difficulty: 2,
          tags: ['PMI', 'planning', 'antitrust'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q6',
          type: 'multiple-choice',
          prompt:
            'A key orthopedic surgeon at the acquired hospital generates $2.5M in annual downstream revenue. What is the approximate cost of losing this physician during the integration period?',
          options: [
            'The physician\'s annual salary only',
            '$2.5M or more annually in lost downstream revenue, plus $500K-$1M in recruitment costs',
            '$250,000 in severance costs',
            'No material cost — patients will stay regardless of physician changes',
          ],
          correctAnswer: 1,
          explanation:
            'The full cost includes lost downstream revenue ($2.5M+ annually), recruitment costs for a replacement ($500K-$1M), and the ramp-up period for the new physician (6-12 months of below-full productivity). Physician retention is a direct financial imperative.',
          difficulty: 2,
          tags: ['PMI', 'physician-retention', 'financial-impact'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q7',
          type: 'scenario',
          scenarioContext:
            'Your integration team has identified $28M in annual synergies for a recently closed acquisition. At the 12-month mark, only $8M (29%) has been realized. The synergy tracking dashboard shows: Supply chain: $4M of $8M target (50%). Shared services: $2M of $3M (67%). Admin de-duplication: $2M of $5M (40%). Clinical standardization: $0 of $4M (0%). Revenue enhancement: $0 of $6M (0%). Insurance consolidation: $0 of $2M (0%).',
          prompt: 'What pattern do you see, and what action should be taken?',
          options: [
            'All synergies are behind — the merger has failed and should be unwound',
            'Cost synergies are progressing but revenue and clinical synergies have not started — the integration team needs dedicated clinical and revenue workstream leaders with accountability',
            'The $8M achieved is satisfactory for Year 1',
            'The focus should shift entirely to revenue synergies since cost synergies are underperforming',
          ],
          correctAnswer: 1,
          explanation:
            'The pattern shows cost synergies progressing (supply chain at 50%, shared services at 67%) but clinical and revenue synergies at 0%. This typically indicates insufficient clinical leadership involvement in integration. Dedicated physician leaders and revenue cycle experts need to own these workstreams with clear accountability.',
          difficulty: 3,
          tags: ['PMI', 'synergy-tracking', 'accountability', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q8',
          type: 'multiple-choice',
          prompt:
            'What is the typical cost range for EHR migration when converting a hospital from one vendor to a different EHR vendor?',
          options: [
            '$1-5M',
            '$10-20M',
            '$50-150M',
            '$200-500M',
          ],
          correctAnswer: 2,
          explanation:
            'Full EHR migration from one vendor to another for a mid-size hospital typically costs $50-150M including software licensing, implementation, training, data migration, workflow redesign, and productivity loss during transition.',
          difficulty: 2,
          tags: ['PMI', 'IT-integration', 'EHR', 'cost'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q9',
          type: 'drag-drop',
          prompt: 'Categorize each integration activity by its sensitivity level in the community.',
          categories: [
            {
              name: 'Low Sensitivity',
              items: [
                'Consolidating back-office shared services',
                'Standardizing supply chain vendors',
                'Merging insurance policies',
              ],
            },
            {
              name: 'High Sensitivity',
              items: [
                'Closing a duplicative OB unit',
                'Rebranding the hospital name',
                'Consolidating emergency departments',
              ],
            },
          ],
          correctAnswer: [
            'Consolidating back-office shared services',
            'Standardizing supply chain vendors',
            'Merging insurance policies',
            'Closing a duplicative OB unit',
            'Rebranding the hospital name',
            'Consolidating emergency departments',
          ],
          explanation:
            'Back-office changes are invisible to the community. Service line closures, rebranding, and ED changes directly affect community access and identity, generating strong public reaction.',
          difficulty: 1,
          tags: ['PMI', 'community', 'sensitivity'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q10',
          type: 'multiple-choice',
          prompt:
            'Which governance model retains the most local authority for an acquired community hospital?',
          options: [
            'Full board integration with system board',
            'Advisory council with no fiduciary authority',
            'Subsidiary board with defined local capital approval authority',
            'Complete dissolution of local governance',
          ],
          correctAnswer: 2,
          explanation:
            'A subsidiary board with defined authority (e.g., capital approval up to $500K, medical staff credentialing, community benefit allocation) retains meaningful local governance while ensuring system-level strategic control over major decisions.',
          difficulty: 2,
          tags: ['PMI', 'governance', 'structure'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q11',
          type: 'true-false',
          prompt:
            'During the first 100 days post-close, integration communication with employees should occur no more frequently than monthly to avoid "change fatigue."',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'The first 100 days require the MOST frequent communication — weekly or even more often. Silence breeds anxiety and rumors. Over-communication is nearly impossible during the most uncertain period. Communication frequency can decrease as integration stabilizes.',
          difficulty: 1,
          tags: ['PMI', 'communication'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q12',
          type: 'scenario',
          scenarioContext:
            'Your system acquired a 200-bed hospital 18 months ago. Employee engagement scores have dropped from 72% (pre-merger) to 54%. Physician satisfaction is at 45%. Voluntary turnover among nurses has increased from 12% to 22%. However, financial synergies are tracking at 85% of target, and operating margin has improved by 150 basis points.',
          prompt: 'How should the board assess this integration?',
          options: [
            'The integration is a clear success — financial targets are being met',
            'The integration is at serious risk — cultural deterioration will eventually erode financial gains through turnover costs, quality issues, and physician departures',
            'Employee and physician satisfaction always drops during integration and will recover naturally',
            'The board should focus exclusively on financial metrics since those drive value',
          ],
          correctAnswer: 1,
          explanation:
            'Financial metrics look strong but cultural indicators are alarming. An 18-point drop in engagement and a 10-point increase in nurse turnover are not transient — they indicate deep cultural problems that will eventually manifest in quality issues, patient experience declines, and accelerating physician departures. Financial gains will reverse without cultural intervention.',
          difficulty: 3,
          tags: ['PMI', 'culture', 'metrics', 'board-governance', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q13',
          type: 'multiple-choice',
          prompt:
            'What is the recommended approach for rebranding an acquired community hospital with 75 years of local brand equity?',
          options: [
            'Immediate full rebrand on Day 1 to system name only',
            'Never rebrand — keep the original name forever',
            'Phased co-branding: "[Local Name], part of [System Name]" transitioning over 1-3 years',
            'Let each department choose its own branding approach',
          ],
          correctAnswer: 2,
          explanation:
            'A phased co-branding approach respects the community\'s attachment to the local identity while gradually building association with the system brand. This preserves trust and allows the community to transition at a manageable pace.',
          difficulty: 2,
          tags: ['PMI', 'branding', 'community'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q14',
          type: 'fill-blank',
          prompt:
            'The target physician retention rate for "must-retain" physicians during the first year of post-merger integration should be at least ___% .',
          correctAnswer: '95',
          tolerance: 0,
          explanation:
            'The target retention rate for critical physicians should be 95% or higher. Losing more than 5% of must-retain physicians in Year 1 signals serious integration problems and significant revenue risk.',
          difficulty: 2,
          tags: ['PMI', 'physician-retention', 'metrics'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q15',
          type: 'scenario',
          scenarioContext:
            'Your system is planning to migrate the acquired hospital from Meditech to Epic (your system\'s EHR). The CIO estimates 30 months and $85M. The CFO argues that maintaining two EHR systems indefinitely via interfaces would save $60M. The CMO insists that clinical integration is impossible without a unified EHR.',
          prompt: 'What factors should drive this decision?',
          options: [
            'Cost alone — the $60M savings from avoiding migration settles the debate',
            'The CMO is correct — migrate immediately regardless of cost',
            'Balance the ongoing cost of dual systems (interfaces, dual training, data silos) against the one-time migration cost, weighted by the strategic imperative for clinical integration',
            'Defer the decision for 5 years and reassess',
          ],
          correctAnswer: 2,
          explanation:
            'This requires a total cost of ownership analysis. Dual EHR systems have ongoing costs: interface maintenance ($1-3M/year), dual training, inability to share clinical data seamlessly, and barriers to clinical integration. The one-time migration cost must be weighed against cumulative dual-system costs over 5-10 years, plus the strategic value of unified clinical data.',
          difficulty: 3,
          tags: ['PMI', 'EHR', 'IT-integration', 'strategic-decisions', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-mi-q16',
          type: 'multiple-choice',
          prompt:
            'What is the most effective structure for the PMI integration management office?',
          options: [
            'A committee of existing executives who add integration to their current responsibilities',
            'Outsourced entirely to a consulting firm',
            'A dedicated full-time integration team with a Chief Integration Officer reporting to the CEO',
            'Individual department heads managing their own integration activities independently',
          ],
          correctAnswer: 2,
          explanation:
            'Successful PMI requires a dedicated, full-time integration team led by a senior executive (often titled Chief Integration Officer) who reports directly to the CEO. Part-time attention from busy executives results in delayed milestones and missed synergies.',
          difficulty: 2,
          tags: ['PMI', 'governance', 'integration-office'],
        },
      ],
    },
  ],
};
