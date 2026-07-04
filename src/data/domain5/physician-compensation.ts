import type { Topic } from '../../types';

export const physicianCompensation: Topic = {
  id: 'd5-physician-compensation',
  domainId: 'strategic-finance',
  title: 'Physician Compensation & Valuation',
  description:
    'wRVU-based compensation models, salary guarantees, fair market value requirements, commercial reasonableness, Stark Law and Anti-Kickback implications, compensation benchmarks, and total compensation components.',
  lessons: [
    {
      id: 'd5-physician-compensation-learn',
      topicId: 'd5-physician-compensation',
      title: 'Physician Compensation & Valuation',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd5-pc-s1',
          title: 'The Physician Compensation Landscape',
          content:
            'Over 70% of physicians are now employed by hospitals or health systems, making physician compensation one of the largest expense categories. Total physician compensation for a large system can exceed $500M annually. Compensation must be carefully structured to attract and retain physicians while complying with Stark Law, Anti-Kickback Statute, and IRS requirements for tax-exempt organizations.',
          visual: {
            type: 'table',
            headers: ['Compensation Model', 'Description', 'Prevalence'],
            rows: [
              ['wRVU-Based', 'Pay per work relative value unit produced', '~65% of employed physicians'],
              ['Salary Only', 'Fixed annual salary regardless of production', '~15%'],
              ['Salary + Incentive', 'Base salary with quality/productivity bonuses', '~15%'],
              ['Collections-Based', 'Percentage of professional collections', '~5%'],
              ['Capitation-Based', 'Fixed payment per attributed patient', 'Growing (ACO/VBC models)'],
            ],
          },
          keyTakeaway:
            'wRVU-based compensation is the dominant model for employed physicians, but value-based models are growing as healthcare shifts from volume to value.',
        },
        {
          kind: 'slide',
          id: 'd5-pc-s2',
          title: 'wRVU-Based Compensation Models',
          content:
            'Work Relative Value Units (wRVUs) measure the physician effort required for each CPT-coded service. Compensation is calculated by multiplying wRVUs produced by a conversion factor (dollars per wRVU). Conversion factors vary by specialty and market — primary care typically $45-55/wRVU, surgical subspecialties $65-100/wRVU. The wRVU model aligns physician income with productivity but can incentivize volume over value.',
          visual: {
            type: 'formula',
            expression: 'Annual Compensation = Total wRVUs Produced x Conversion Factor ($/wRVU)',
            variables: {
              'wRVU': 'Medicare-defined measure of physician work effort per CPT code',
              'Conversion Factor': 'Dollars paid per wRVU (varies by specialty and market)',
              'Example (Family Medicine)': '5,500 wRVUs x $48/wRVU = $264,000',
              'Example (Orthopedic Surgery)': '8,500 wRVUs x $85/wRVU = $722,500',
            },
          },
          keyTakeaway:
            'The wRVU conversion factor is the critical variable — it must fall within fair market value ranges to comply with Stark Law and anti-fraud requirements.',
        },
        {
          kind: 'slide',
          id: 'd5-pc-s3',
          title: 'Fair Market Value (FMV) Requirements',
          content:
            'Federal law requires that physician compensation reflect fair market value — the price at which a willing buyer and seller would agree in an arm\'s length transaction. FMV is determined through independent valuations using benchmark surveys (MGMA, SullivanCotter, AMGA), market analysis, and comparable transactions. Compensation above FMV creates presumptive Stark Law and Anti-Kickback violations.',
          visual: {
            type: 'table',
            headers: ['FMV Determination Method', 'Data Sources', 'Application'],
            rows: [
              ['Survey Benchmarking', 'MGMA, SullivanCotter, AMGA data', 'Most common — compare to percentile ranges'],
              ['Market Analysis', 'Local market compensation data', 'Adjust for geographic cost differences'],
              ['Income Approach', 'DCF of physician practice cash flows', 'Valuing entire practice or buy-in'],
              ['Cost Approach', 'Cost to recruit and train equivalent physician', 'Replacement cost analysis'],
              ['Independent Valuation', 'Third-party appraiser report', 'Required for complex arrangements'],
            ],
          },
          keyTakeaway:
            'FMV is not just a best practice — it is a legal requirement. Compensation above FMV is presumed to reflect payment for referrals, which violates federal law.',
        },
        {
          kind: 'slide',
          id: 'd5-pc-s4',
          title: 'Commercial Reasonableness Standard',
          content:
            'Beyond FMV, physician compensation arrangements must be "commercially reasonable" — meaning a reasonable businessperson would enter into the arrangement for legitimate business purposes, regardless of referral volume. An arrangement can be at FMV but still fail commercial reasonableness if the hospital would not pay that amount absent the physician\'s referral stream. This standard is separate from and in addition to FMV.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Fair Market Value',
              items: [
                'Focuses on the PRICE — is it within market range?',
                'Determined by surveys and comparables',
                'Quantitative assessment',
                'Example: $85/wRVU for orthopedics is within MGMA range',
                'Necessary but NOT sufficient for compliance',
              ],
            },
            right: {
              label: 'Commercial Reasonableness',
              items: [
                'Focuses on the DEAL — would a prudent businessperson do this?',
                'Considers the entire arrangement structure',
                'Qualitative assessment',
                'Example: Would you pay $1M for a physician generating $400K in collections?',
                'Must be independently satisfied alongside FMV',
              ],
            },
          },
          keyTakeaway:
            'FMV asks "is the price right?" while commercial reasonableness asks "does the deal make sense?" Both must be satisfied for legal compliance.',
        },
        {
          kind: 'slide',
          id: 'd5-pc-s5',
          title: 'Stark Law and Anti-Kickback Implications',
          content:
            'The Stark Law (physician self-referral) prohibits referrals for designated health services to entities with which the physician has a financial relationship, unless an exception applies. The employee exception requires FMV compensation that does not vary with referral volume. The Anti-Kickback Statute (AKS) prohibits offering anything of value to induce referrals. Both laws carry severe penalties including treble damages, exclusion, and criminal prosecution.',
          visual: {
            type: 'table',
            headers: ['Legal Requirement', 'Stark Law', 'Anti-Kickback Statute'],
            rows: [
              ['Standard', 'Strict liability (no intent required)', 'Intent-based (knowingly and willfully)'],
              ['Key Exception', 'Employee exception: FMV, no volume/value variation', 'Employee safe harbor: bona fide employment'],
              ['Compensation Test', 'Must not vary with volume or value of referrals', 'Must not be inducement for referrals'],
              ['Penalty — Civil', 'Refund all claims + $15K/claim + treble damages', '$100K per violation + treble damages'],
              ['Penalty — Criminal', 'N/A (civil statute)', 'Up to 10 years imprisonment + $100K fine'],
              ['Enforcement', 'CMS, OIG, DOJ (False Claims Act qui tam)', 'OIG, DOJ, state AGs'],
            ],
          },
          keyTakeaway:
            'Physician compensation that exceeds FMV or varies with referral volume creates existential legal risk — Stark violations can result in repayment of ALL related claims.',
        },
        {
          kind: 'slide',
          id: 'd5-pc-s6',
          title: 'Compensation Benchmarks: MGMA and SullivanCotter',
          content:
            'MGMA (Medical Group Management Association) and SullivanCotter publish annual physician compensation and production surveys that serve as the industry standard for FMV benchmarking. Data is reported by specialty, region, practice type, and percentile. Compensation above the 75th percentile triggers increased scrutiny; above the 90th percentile requires strong justification. Production (wRVUs) should align with compensation percentile.',
          visual: {
            type: 'table',
            headers: ['Specialty', '25th Percentile', 'Median', '75th Percentile', '90th Percentile'],
            rows: [
              ['Family Medicine', '$230K', '$265K', '$310K', '$355K'],
              ['Internal Medicine', '$250K', '$290K', '$340K', '$390K'],
              ['Cardiology (Non-Inv)', '$425K', '$510K', '$600K', '$720K'],
              ['Orthopedic Surgery', '$520K', '$620K', '$750K', '$950K'],
              ['Neurosurgery', '$650K', '$780K', '$950K', '$1.2M'],
              ['Emergency Medicine', '$320K', '$370K', '$420K', '$480K'],
            ],
          },
          keyTakeaway:
            'Compensation and production percentiles should align — a physician paid at the 75th percentile should produce at or above the 75th percentile in wRVUs.',
        },
        {
          kind: 'slide',
          id: 'd5-pc-s7',
          title: 'Total Compensation Components',
          content:
            'Total physician compensation extends well beyond base salary. Benefits, retirement contributions, CME allowances, call pay, administrative stipends, quality bonuses, and signing bonuses all count toward total compensation for FMV analysis. The total compensation-to-collections ratio (comp/collections) is a key metric — it should generally not exceed 50-60% for most specialties.',
          visual: {
            type: 'table',
            headers: ['Compensation Component', 'Typical Range', 'FMV Consideration'],
            rows: [
              ['Base Salary / wRVU Pay', '$200K-$800K+', 'Primary FMV benchmark component'],
              ['Benefits (Health, Dental, Life)', '$25K-$50K', 'Included in total comp for FMV'],
              ['Retirement (401k/403b/457)', '$20K-$60K', 'Included in total comp for FMV'],
              ['CME Allowance', '$3K-$10K', 'Generally reasonable at market levels'],
              ['Call Pay', '$500-$2,000/day', 'Must be FMV; heavily scrutinized'],
              ['Quality/Value Bonus', '$10K-$75K', 'Incentivizes quality metrics, not referrals'],
              ['Signing Bonus', '$10K-$100K', 'Pro-rata repayment if physician leaves early'],
              ['Administrative Stipend', '$50-$250/hour', 'Must be for actual documented duties'],
            ],
          },
          keyTakeaway:
            'Every component of physician compensation — including benefits, call pay, and stipends — counts toward total compensation for FMV compliance purposes.',
        },
        {
          kind: 'slide',
          id: 'd5-pc-s8',
          title: 'Salary Guarantees and Income Support',
          content:
            'New physician recruits often receive salary guarantees during a 1-3 year ramp-up period while building their practice. The guarantee provides income stability while patient volume grows. Guarantees must be structured carefully: if the guaranteed amount exceeds what the physician\'s production would support at FMV conversion rates, the excess could be viewed as an improper inducement. Most guarantees include a reconciliation mechanism.',
          visual: {
            type: 'list',
            items: [
              'Year 1: Guaranteed salary (typically median for specialty), may exceed production value',
              'Year 2: Transition to production-based with safety net minimum',
              'Year 3: Full production-based compensation at market conversion factors',
              'Reconciliation: Shortfall between guarantee and earned (production) may be treated as a loan or forgiven',
              'Community Need: Guarantee justified by community need for the specialty',
              'FMV Analysis: Guarantee must be at FMV for the specialty and market',
              'Anti-Kickback: Cannot guarantee more than FMV to induce referrals',
            ],
          },
          keyTakeaway:
            'Salary guarantees are standard for physician recruitment but must be at FMV, time-limited, and justified by a documented community need assessment.',
        },
        {
          kind: 'slide',
          id: 'd5-pc-s9',
          title: 'Compensation-to-Collections Analysis',
          content:
            'The compensation-to-collections ratio measures the percentage of a physician\'s professional fee collections consumed by their total compensation. A ratio above 60% for most specialties signals potential commercial reasonableness concerns — the hospital is paying more than the physician generates in professional fees. However, employed physicians also generate facility fees, ancillary revenue, and downstream referrals that justify higher comp/collections ratios.',
          visual: {
            type: 'formula',
            expression: 'Comp/Collections Ratio = Total Compensation / Professional Fee Collections x 100',
            variables: {
              'Healthy Range': '40-55% for most specialties',
              'Concern Threshold': '>60% requires documentation of downstream value',
              'Downstream Revenue': 'Facility fees, labs, imaging, surgical cases referred',
              'Total Physician Value': 'Collections + Downstream - Costs = Net Contribution',
            },
          },
          keyTakeaway:
            'Comp/collections above 60% requires documented business justification — typically through downstream revenue analysis and community need assessment.',
        },
        {
          kind: 'slide',
          id: 'd5-pc-s10',
          title: 'Value-Based Compensation Models',
          content:
            'As healthcare shifts toward value-based care, compensation models increasingly include quality and value metrics alongside production. Common value metrics include patient satisfaction scores, quality measure compliance, clinical outcomes, citizenship activities, and shared savings from ACO or bundled payment programs. The challenge is balancing production incentives with value metrics while maintaining FMV compliance.',
          visual: {
            type: 'table',
            headers: ['Compensation Component', 'Weight', 'Metrics', 'Target'],
            rows: [
              ['Base Salary / Production (wRVU)', '60-70%', 'wRVU volume, panel size', 'Median production'],
              ['Quality Metrics', '10-15%', 'HEDIS, CMS stars, readmission rates', 'Top quartile performance'],
              ['Patient Experience', '5-10%', 'Press Ganey, CG-CAHPS scores', 'Above 75th percentile'],
              ['Citizenship', '5-10%', 'Committee participation, teaching, mentoring', 'Documented activities'],
              ['Value/Efficiency', '5-10%', 'Cost per episode, shared savings', 'Below benchmark cost'],
            ],
          },
          keyTakeaway:
            'Value-based compensation models must tie physician pay to objective quality metrics — never to referral volume or value of referrals.',
        },
        {
          kind: 'slide',
          id: 'd5-pc-s11',
          title: 'Physician Practice Valuation and Acquisition Pricing',
          content:
            'When hospitals acquire physician practices, the purchase price must reflect FMV. Key valuation components include tangible assets (equipment, receivables), intangible assets (assembled workforce, patient records — but NOT referral value), and goodwill. Importantly, paying for referral stream value violates Stark and AKS. Independent valuation firms use income, market, and cost approaches to determine FMV of physician practices.',
          visual: {
            type: 'table',
            headers: ['Valuation Component', 'Included in FMV?', 'Notes'],
            rows: [
              ['Furniture, Equipment', 'Yes', 'Depreciated fair market value'],
              ['Accounts Receivable', 'Yes (if purchased)', 'Net collectible value'],
              ['Patient Records', 'Yes (limited)', 'Cost to recreate, NOT referral value'],
              ['Assembled Workforce', 'Yes', 'Cost to recruit and train equivalent staff'],
              ['Personal Goodwill', 'Yes (physician-specific)', 'Physician\'s reputation, relationships'],
              ['Referral Value', 'NO — Never', 'Paying for referrals violates federal law'],
              ['Going Concern Value', 'Partially', 'Must exclude referral component'],
            ],
          },
          keyTakeaway:
            'Physician practice valuations must NEVER include payment for referral value — this is the brightest line in healthcare fraud and abuse law.',
        },
        {
          kind: 'slide',
          id: 'd5-pc-s12',
          title: 'Monitoring and Compliance Programs',
          content:
            'Ongoing monitoring of physician compensation is essential for sustained compliance. Annual reviews should compare total compensation to updated survey data, reconcile production with compensation percentiles, and evaluate commercial reasonableness of the overall arrangement. Compensation committees — comprising board members, administrators, and legal counsel — should oversee all physician compensation decisions.',
          visual: {
            type: 'list',
            items: [
              'Annual FMV refresh: Update benchmarks with latest MGMA/SullivanCotter data',
              'Production-compensation alignment: Compare wRVU percentile to compensation percentile',
              'Comp/collections analysis: Flag arrangements exceeding 60%',
              'Downstream revenue documentation: Quantify facility, ancillary, and referral value',
              'Call pay audit: Verify call coverage hours and rates are at FMV',
              'Administrative stipend verification: Confirm documented duties and hours',
              'Board compensation committee: Independent oversight of all physician arrangements',
              'Compliance hotline: Mechanism for reporting suspected violations',
            ],
          },
          keyTakeaway:
            'FMV compliance is not a one-time exercise — it requires annual review, documentation, and independent board oversight of all physician compensation.',
        },
      ],
    },
    {
      id: 'd5-physician-compensation-practice',
      topicId: 'd5-physician-compensation',
      title: 'Physician Compensation & Valuation — Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd5-pc-q1',
          type: 'multiple-choice',
          prompt:
            'A family medicine physician produces 5,200 wRVUs per year with a conversion factor of $50/wRVU. What is their annual wRVU-based compensation?',
          options: ['$104,000', '$260,000', '$520,000', '$52,000'],
          correctAnswer: 1,
          explanation:
            'Annual Compensation = 5,200 wRVUs x $50/wRVU = $260,000. This is near the median for family medicine based on MGMA survey data.',
          difficulty: 1,
          tags: ['physician-compensation', 'wRVU', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q2',
          type: 'true-false',
          prompt:
            'Fair market value and commercial reasonableness are the same legal standard for physician compensation.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'FMV and commercial reasonableness are separate and independent standards. FMV asks whether the price is within market range. Commercial reasonableness asks whether the arrangement makes business sense independent of referrals. Both must be independently satisfied.',
          difficulty: 2,
          tags: ['physician-compensation', 'FMV', 'commercial-reasonableness'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q3',
          type: 'scenario',
          scenarioContext:
            'Your hospital employs a neurosurgeon at total compensation of $1.4M (95th percentile). The physician produces 6,800 wRVUs (60th percentile) and generates $900K in professional collections. However, the neurosurgeon generates an additional $3.2M in facility fees from complex spine surgeries performed at the hospital.',
          prompt: 'What is the primary compliance concern with this arrangement?',
          options: [
            'The arrangement is clearly illegal because compensation exceeds collections',
            'The misalignment between compensation percentile (95th) and production percentile (60th) raises FMV concerns that require documented justification through downstream revenue and market analysis',
            'The downstream revenue of $3.2M makes the arrangement automatically compliant',
            'Neurosurgeons are exempt from FMV requirements',
          ],
          correctAnswer: 1,
          explanation:
            'A 35-percentile gap between compensation (95th) and production (60th) is a significant red flag. While the $3.2M in downstream facility revenue helps justify the arrangement commercially, the hospital must document why 95th percentile compensation is at FMV. An independent valuation considering market scarcity, complexity of services, and documented recruitment challenges is essential.',
          difficulty: 3,
          tags: ['physician-compensation', 'FMV', 'compliance', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q4',
          type: 'multiple-choice',
          prompt:
            'Which federal law imposes STRICT LIABILITY (no intent requirement) for physician compensation arrangements that exceed fair market value?',
          options: [
            'Anti-Kickback Statute',
            'False Claims Act',
            'Stark Law (Physician Self-Referral Law)',
            'EMTALA',
          ],
          correctAnswer: 2,
          explanation:
            'The Stark Law is a strict liability statute — no intent to violate is required. If compensation exceeds FMV or varies with referral volume, the arrangement violates Stark regardless of the parties\' intent. The Anti-Kickback Statute, by contrast, requires knowing and willful intent.',
          difficulty: 2,
          tags: ['physician-compensation', 'Stark-Law', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q5',
          type: 'fill-blank',
          prompt:
            'A physician compensation-to-collections ratio above ___% generally signals potential commercial reasonableness concerns.',
          correctAnswer: '60',
          tolerance: 0,
          explanation:
            'A comp/collections ratio above 60% means the hospital is paying more than 60 cents for every dollar the physician generates in professional collections. While downstream revenue can justify this, it requires explicit documentation.',
          difficulty: 2,
          tags: ['physician-compensation', 'comp-collections', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q6',
          type: 'matching',
          prompt: 'Match each compensation component to whether it is included in total compensation for FMV analysis.',
          matchPairs: [
            { term: 'Base salary', definition: 'Included in total compensation for FMV' },
            { term: 'Health insurance benefits', definition: 'Included in total compensation for FMV' },
            { term: 'Call pay stipend', definition: 'Included in total compensation for FMV' },
            { term: 'Malpractice insurance premium', definition: 'Included in total compensation for FMV' },
          ],
          correctAnswer: [
            'Included in total compensation for FMV',
            'Included in total compensation for FMV',
            'Included in total compensation for FMV',
            'Included in total compensation for FMV',
          ],
          explanation:
            'ALL forms of remuneration count toward total compensation for FMV purposes — salary, benefits, retirement, call pay, CME, malpractice coverage, and any other items of value.',
          difficulty: 1,
          tags: ['physician-compensation', 'FMV', 'components'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q7',
          type: 'scenario',
          scenarioContext:
            'Your hospital is acquiring a 4-physician cardiology practice. The practice has equipment valued at $200K, net collectible A/R of $150K, and generates $3M in annual professional collections. The practice owner is asking for $2M in purchase price, citing the "value of the referral relationships" the physicians bring.',
          prompt: 'What is the fundamental problem with the practice owner\'s valuation argument?',
          options: [
            'The purchase price is too low given the revenue',
            'Paying for referral value violates the Stark Law and Anti-Kickback Statute — only tangible assets, A/R, and limited intangibles (not referral value) can be included in FMV',
            'The hospital should pay whatever the practice asks to secure the acquisition',
            'Referral value can be included as long as the total is below $5M',
          ],
          correctAnswer: 1,
          explanation:
            'Paying for referral value (the future referral stream) is illegal under both Stark Law and the Anti-Kickback Statute. FMV practice valuations can include tangible assets ($200K equipment), A/R ($150K), assembled workforce, and limited personal goodwill — but NEVER the value of anticipated referrals.',
          difficulty: 3,
          tags: ['physician-compensation', 'practice-valuation', 'Stark-Law', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q8',
          type: 'multiple-choice',
          prompt:
            'Which two survey organizations are most commonly used for physician compensation benchmarking?',
          options: [
            'BLS and Census Bureau',
            'MGMA and SullivanCotter',
            'CMS and HRSA',
            'AMA and AAMC',
          ],
          correctAnswer: 1,
          explanation:
            'MGMA (Medical Group Management Association) and SullivanCotter are the two primary sources for physician compensation benchmarking data, used by hospitals, valuation firms, and regulators to assess fair market value.',
          difficulty: 1,
          tags: ['physician-compensation', 'benchmarks', 'surveys'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q9',
          type: 'multiple-choice',
          prompt:
            'A physician\'s compensation is at the 80th percentile but their wRVU production is at the 40th percentile. What does this indicate?',
          options: [
            'The physician is highly efficient',
            'The arrangement likely has FMV concerns due to the significant gap between compensation and production percentiles',
            'This is typical for newly recruited physicians',
            'wRVU production does not matter for FMV analysis',
          ],
          correctAnswer: 1,
          explanation:
            'A 40-percentile gap between compensation and production is a major red flag. Physicians paid at the 80th percentile should generally produce near the 80th percentile. This gap suggests the compensation may exceed FMV unless documented justifications exist (unique skills, market scarcity, startup period).',
          difficulty: 2,
          tags: ['physician-compensation', 'FMV', 'production-alignment'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q10',
          type: 'true-false',
          prompt:
            'Under the Stark Law employee exception, physician compensation may vary based on the volume or value of referrals as long as total compensation does not exceed FMV.',
          options: ['True', 'False'],
          correctAnswer: 'False',
          explanation:
            'The Stark Law employee exception explicitly prohibits compensation that takes into account the volume or value of referrals. This is true even if total compensation is within FMV. Compensation must be based on legitimate measures like production (wRVUs), quality, or time — not referral volume.',
          difficulty: 2,
          tags: ['physician-compensation', 'Stark-Law', 'employee-exception'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q11',
          type: 'scenario',
          scenarioContext:
            'An employed cardiologist receives: base salary $450K, benefits $40K, retirement $55K, call pay $60K (120 days x $500/day), CME $5K, quality bonus $30K, and administrative stipend $24K (8 hours/month at $250/hour). The MGMA 75th percentile for total compensation in non-invasive cardiology is $640K.',
          prompt: 'What is total compensation, and does it raise FMV concerns?',
          options: [
            'Total: $664K — exceeds 75th percentile and requires justification',
            'Total: $450K — base salary is within FMV, other components do not count',
            'Total: $640K — exactly at the 75th percentile benchmark',
            'Total: $500K — benefits and retirement are excluded from FMV',
          ],
          correctAnswer: 0,
          explanation:
            'Total compensation = $450K + $40K + $55K + $60K + $5K + $30K + $24K = $664K. This exceeds the 75th percentile ($640K) and requires documented justification — market data showing local conditions justify above-75th-percentile pay, production analysis, and downstream revenue documentation.',
          difficulty: 3,
          tags: ['physician-compensation', 'FMV', 'total-comp', 'calculations', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q12',
          type: 'multiple-choice',
          prompt:
            'Which compensation model is most aligned with value-based care objectives?',
          options: [
            'Pure wRVU production-based',
            'Salary + quality/efficiency bonuses tied to clinical outcomes and patient experience',
            'Collections-based (percentage of professional fees)',
            'Salary guarantee with no production requirements',
          ],
          correctAnswer: 1,
          explanation:
            'Value-based compensation combines a stable base with incentives tied to quality outcomes, patient experience, and cost efficiency. Pure wRVU models incentivize volume; collections-based models incentivize revenue maximization — neither aligns with value-based care goals.',
          difficulty: 2,
          tags: ['physician-compensation', 'value-based-care', 'models'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q13',
          type: 'drag-drop',
          prompt: 'Categorize each item as legally includable or NOT includable in a physician practice purchase price.',
          categories: [
            {
              name: 'Legally Includable in FMV',
              items: [
                'Medical equipment at depreciated value',
                'Net collectible accounts receivable',
                'Assembled workforce value',
              ],
            },
            {
              name: 'NOT Includable (Violates Law)',
              items: [
                'Value of anticipated referral stream',
                'Premium for exclusive referral arrangement',
                'Payment for future Medicare referral volume',
              ],
            },
          ],
          correctAnswer: [
            'Medical equipment at depreciated value',
            'Net collectible accounts receivable',
            'Assembled workforce value',
            'Value of anticipated referral stream',
            'Premium for exclusive referral arrangement',
            'Payment for future Medicare referral volume',
          ],
          explanation:
            'Tangible assets, receivables, and assembled workforce are legitimate valuation components. Any payment attributable to the value of referrals violates the Stark Law and Anti-Kickback Statute.',
          difficulty: 2,
          tags: ['physician-compensation', 'practice-valuation', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q14',
          type: 'multiple-choice',
          prompt:
            'A physician has total compensation of $500K and generates $850K in professional collections. What is the compensation-to-collections ratio?',
          options: ['170%', '59%', '41%', '85%'],
          correctAnswer: 1,
          explanation:
            'Comp/Collections = $500K / $850K = 58.8%, approximately 59%. This is within the healthy range (<60%) and does not raise immediate commercial reasonableness concerns from the collections perspective alone.',
          difficulty: 1,
          tags: ['physician-compensation', 'comp-collections', 'calculations'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q15',
          type: 'scenario',
          scenarioContext:
            'Your compliance team flags a newly hired orthopedic surgeon whose 2-year salary guarantee of $900K is at the 90th percentile for the specialty. The surgeon generates significant downstream revenue ($4M in facility fees from joint replacements). However, during the first year, the surgeon\'s wRVU production was only at the 25th percentile.',
          prompt: 'What is the most appropriate compliance response?',
          options: [
            'No action needed — the downstream revenue justifies the guarantee',
            'Terminate the physician immediately for low production',
            'Document the ramp-up period justification, implement a production improvement plan, and ensure Year 2 transitions toward production-based compensation',
            'Increase the guarantee to retain the surgeon',
          ],
          correctAnswer: 2,
          explanation:
            'Year 1 production shortfalls are common during ramp-up, but the gap between 90th percentile compensation and 25th percentile production requires documentation. The compliance response should document the community need and recruitment challenges that justified the guarantee, implement a production plan for Year 2, and ensure the arrangement transitions to production-based compensation as agreed.',
          difficulty: 3,
          tags: ['physician-compensation', 'compliance', 'guarantee', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd5-pc-q16',
          type: 'multiple-choice',
          prompt:
            'How frequently should a hospital refresh its FMV analysis for physician compensation arrangements?',
          options: [
            'Once, at the time of initial hire',
            'Every 5 years or upon contract renewal',
            'Annually, using updated survey data',
            'Only when the OIG requests it',
          ],
          correctAnswer: 2,
          explanation:
            'FMV analysis should be refreshed annually using the latest MGMA/SullivanCotter survey data. Market rates change over time, and an arrangement that was at FMV three years ago may no longer be within market range today.',
          difficulty: 2,
          tags: ['physician-compensation', 'FMV', 'compliance-monitoring'],
        },
      ],
    },
  ],
};
