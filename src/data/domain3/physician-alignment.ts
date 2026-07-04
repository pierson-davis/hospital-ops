import type { Topic } from '../../types';

export const physicianAlignment: Topic = {
  id: 'd3-physician-alignment',
  domainId: 'workforce-management',
  title: 'Physician Alignment & Relations',
  description: 'Medical staff governance, physician employment models, APP integration, medical director roles, and physician leadership development.',
  lessons: [
    {
      id: 'd3-pa-learn',
      topicId: 'd3-physician-alignment',
      title: 'Physician Alignment & Relations',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd3-pa-s1',
          title: 'Medical Staff Governance Structure',
          content: 'The organized medical staff is a self-governing body responsible for quality of care delivered by its members. The governance structure includes the Medical Executive Committee (MEC), credentials committee, peer review committee, and specialty department chairs. Medical staff bylaws define the rules, and the governing board retains ultimate authority over medical staff appointments.',
          visual: {
            type: 'table',
            headers: ['Committee', 'Role', 'Composition'],
            rows: [
              ['Medical Executive Committee', 'Oversees all medical staff activities', 'Officers, dept chairs, at-large members'],
              ['Credentials Committee', 'Reviews applications and credentials', 'Multi-specialty physician panel'],
              ['Peer Review Committee', 'Evaluates clinical quality and competence', 'Specialty-matched physicians'],
              ['Pharmacy & Therapeutics', 'Formulary management and medication safety', 'Physicians, pharmacists, nurses'],
              ['Infection Control', 'Surveillance and prevention programs', 'Infectious disease, IP, administration']
            ]
          },
          keyTakeaway: 'Medical staff governance operates through a committee structure defined in bylaws, with the governing board holding final authority.'
        },
        {
          kind: 'slide',
          id: 'd3-pa-s2',
          title: 'Physician Employment Models',
          content: 'Hospitals use various models to align physician interests with organizational goals. Employment offers the most control but carries financial risk. Professional services agreements (PSAs) and co-management agreements provide alignment without full employment. Each model has different implications for compensation, governance, regulatory compliance, and physician satisfaction.',
          visual: {
            type: 'comparison',
            left: { label: 'Direct Employment', items: ['Hospital pays salary + benefits', 'Greatest control over practice', 'Stark/AKS fair market value required', 'Growing trend: 75%+ of new physicians'] },
            right: { label: 'Independent/Contracted', items: ['Physician owns practice', 'Less operational control', 'Referral relationship flexibility', 'PSAs and call coverage agreements'] }
          },
          keyTakeaway: 'Over 75% of newly hired physicians are now directly employed by hospitals, reflecting a major shift from traditional independent practice.'
        },
        {
          kind: 'slide',
          id: 'd3-pa-s3',
          title: 'Advanced Practice Provider (APP) Integration',
          content: 'Advanced Practice Providers including nurse practitioners (NPs) and physician assistants (PAs) are essential to hospital workforce strategy. APPs extend physician capacity, improve access, and reduce costs. Successful integration requires clear scope-of-practice agreements, collaborative practice models, and standardized onboarding. State practice authority varies from full to restricted.',
          visual: {
            type: 'table',
            headers: ['Integration Element', 'Description', 'Best Practice'],
            rows: [
              ['Scope of Practice', 'Defined clinical activities', 'Written collaborative agreement'],
              ['Supervision Model', 'Physician oversight level', 'Based on state law and competency'],
              ['Onboarding', 'Integration into clinical team', 'Structured APP orientation program'],
              ['Productivity', 'Measurement of APP contribution', 'Track wRVUs and panel size'],
              ['Career Development', 'Growth and advancement path', 'APP leadership roles and committees']
            ]
          },
          keyTakeaway: 'Successful APP integration requires standardized scope agreements, appropriate supervision models, and career development opportunities.'
        },
        {
          kind: 'slide',
          id: 'd3-pa-s4',
          title: 'Medical Director Roles and Agreements',
          content: 'Medical directors provide physician leadership for clinical departments, service lines, and administrative functions. Roles include quality oversight, protocol development, staff education, and regulatory compliance. Medical director agreements must meet Stark Law fair market value (FMV) requirements and define specific duties, time commitments, and compensation.',
          visual: {
            type: 'list',
            items: [
              'Define specific duties, responsibilities, and deliverables',
              'Establish required time commitment (hours per month)',
              'Set compensation at fair market value per independent appraisal',
              'Include performance metrics and reporting requirements',
              'Ensure compliance with Stark Law and Anti-Kickback Statute',
              'Review and renew agreements on a regular cycle (typically 1-3 years)'
            ],
            ordered: false
          },
          keyTakeaway: 'Medical director agreements must specify duties, time commitments, and fair market value compensation to ensure regulatory compliance.'
        },
        {
          kind: 'slide',
          id: 'd3-pa-s5',
          title: 'Physician Compensation Models',
          content: 'Physician compensation has evolved from fee-for-service productivity models to blended approaches incorporating quality, citizenship, and value metrics. Work Relative Value Units (wRVUs) remain the primary productivity measure. Modern compensation plans typically combine a base salary with productivity incentives and quality bonuses to align physicians with organizational goals.',
          visual: {
            type: 'formula',
            expression: 'Total Compensation = Base Salary + (wRVU Production x Rate) + Quality Bonus',
            variables: {
              'Base Salary': 'Guaranteed compensation, often at MGMA median',
              'wRVU Production': 'Work Relative Value Units generated above threshold',
              'Rate': 'Dollar value per wRVU (varies by specialty)',
              'Quality Bonus': 'Incentive tied to quality metrics, patient satisfaction, citizenship'
            }
          },
          keyTakeaway: 'Modern physician compensation blends productivity (wRVUs) with quality and value metrics to align clinical and organizational goals.'
        },
        {
          kind: 'slide',
          id: 'd3-pa-s6',
          title: 'Physician Leadership Development',
          content: 'Developing physician leaders is essential for clinical integration and organizational success. Physician leadership programs combine formal education in management, finance, and quality improvement with mentoring and experiential learning. Emerging physician leaders often start with committee roles, progress to department chairs, and may advance to C-suite positions like CMO.',
          visual: {
            type: 'list',
            items: [
              '1. Identify high-potential physicians through committee engagement',
              '2. Offer formal leadership education (MBA, MMM, or certificate programs)',
              '3. Assign mentor relationships with senior physician leaders',
              '4. Provide progressive leadership roles (committee chair, department chair)',
              '5. Support attendance at leadership conferences and professional development',
              '6. Create a physician leadership pipeline for CMO succession'
            ],
            ordered: true
          },
          keyTakeaway: 'Physician leadership development requires a structured pipeline from committee participation through formal education to progressive leadership roles.'
        },
        {
          kind: 'slide',
          id: 'd3-pa-s7',
          title: 'Physician Engagement and Alignment Strategies',
          content: 'Engaged physicians drive better clinical outcomes, higher patient satisfaction, and stronger financial performance. Key engagement strategies include shared governance, transparent communication, meaningful quality improvement involvement, and addressing administrative burden. Disengaged physicians may reduce referrals, leave the organization, or negatively impact culture.',
          visual: {
            type: 'comparison',
            left: { label: 'Engagement Drivers', items: ['Autonomy in clinical decisions', 'Input on strategic direction', 'Efficient practice operations', 'Adequate support staff', 'Competitive compensation'] },
            right: { label: 'Disengagement Warning Signs', items: ['Declining productivity (wRVUs)', 'Reduced meeting attendance', 'Increased complaints from staff', 'Referral pattern changes', 'Expressions of frustration'] }
          },
          keyTakeaway: 'Physician engagement requires balancing clinical autonomy with organizational alignment through transparent communication and shared governance.'
        },
        {
          kind: 'slide',
          id: 'd3-pa-s8',
          title: 'Co-Management and Gainsharing Models',
          content: 'Co-management agreements allow hospitals and physician groups to jointly manage clinical service lines, sharing accountability for quality, efficiency, and patient experience. Gainsharing programs distribute a portion of savings from improved efficiency to participating physicians. Both models must comply with Stark Law, Anti-Kickback Statute, and CMP provisions.',
          visual: {
            type: 'table',
            headers: ['Model', 'Structure', 'Compensation Basis', 'Key Risk'],
            rows: [
              ['Co-Management', 'Joint management of service line', 'Base fee + performance incentive', 'Stark/AKS compliance'],
              ['Gainsharing', 'Share savings from efficiency', 'Percentage of documented savings', 'CMP/OIG restrictions'],
              ['Clinical Integration', 'Shared quality/cost protocols', 'Pay-for-performance metrics', 'Antitrust considerations'],
              ['Joint Venture', 'Shared ownership entity', 'Profit/loss distribution', 'Regulatory complexity']
            ]
          },
          keyTakeaway: 'Co-management and gainsharing models align physician and hospital incentives but require careful regulatory compliance with Stark, AKS, and CMP laws.'
        }
      ]
    },
    {
      id: 'd3-pa-practice',
      topicId: 'd3-physician-alignment',
      title: 'Physician Alignment & Relations Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd3-pa-q1',
          type: 'multiple-choice',
          prompt: 'Which committee serves as the primary oversight body for all medical staff activities?',
          options: ['Credentials Committee', 'Peer Review Committee', 'Medical Executive Committee (MEC)', 'Pharmacy & Therapeutics Committee'],
          correctAnswer: 'Medical Executive Committee (MEC)',
          explanation: 'The Medical Executive Committee (MEC) is the primary governance body that oversees all medical staff activities, coordinates committee work, and serves as the liaison between the medical staff and the governing board.',
          difficulty: 1,
          tags: ['governance', 'mec', 'medical-staff']
        },
        {
          kind: 'question',
          id: 'd3-pa-q2',
          type: 'multiple-choice',
          prompt: 'What percentage of newly hired physicians are now directly employed by hospitals or health systems?',
          options: ['25%', '50%', '75%+', '90%+'],
          correctAnswer: '75%+',
          explanation: 'Over 75% of newly hired physicians are now directly employed by hospitals or health systems, a dramatic shift from the predominantly independent practice model of previous decades.',
          difficulty: 1,
          tags: ['employment', 'trends', 'physician']
        },
        {
          kind: 'question',
          id: 'd3-pa-q3',
          type: 'true-false',
          prompt: 'Medical director compensation must be set at fair market value to comply with the Stark Law.',
          correctAnswer: 'true',
          explanation: 'The Stark Law requires that compensation arrangements between hospitals and physicians, including medical director agreements, be set at fair market value as determined by independent appraisal to qualify for exceptions.',
          difficulty: 2,
          tags: ['stark-law', 'fmv', 'medical-director']
        },
        {
          kind: 'question',
          id: 'd3-pa-q4',
          type: 'multiple-choice',
          prompt: 'What is the primary productivity metric used in physician compensation models?',
          options: ['Patient encounters', 'Hours worked', 'Work Relative Value Units (wRVUs)', 'Revenue generated'],
          correctAnswer: 'Work Relative Value Units (wRVUs)',
          explanation: 'wRVUs are the standard metric for measuring physician productivity because they account for the complexity and time required for different services, enabling fair comparison across specialties.',
          difficulty: 2,
          tags: ['wrvu', 'compensation', 'productivity']
        },
        {
          kind: 'question',
          id: 'd3-pa-q5',
          type: 'fill-blank',
          prompt: 'The organized medical staff is a self-governing body whose rules and structure are defined in the medical staff ____.',
          correctAnswer: 'bylaws',
          explanation: 'Medical staff bylaws are the foundational document that defines the structure, governance, membership categories, and procedural rules of the organized medical staff.',
          difficulty: 1,
          tags: ['governance', 'bylaws', 'medical-staff']
        },
        {
          kind: 'question',
          id: 'd3-pa-q6',
          type: 'matching',
          prompt: 'Match each physician alignment model to its defining characteristic.',
          matchPairs: [
            { term: 'Direct Employment', definition: 'Hospital pays salary, benefits, and has greatest operational control' },
            { term: 'Co-Management Agreement', definition: 'Joint management of a service line with shared performance accountability' },
            { term: 'Professional Services Agreement', definition: 'Contracted clinical services without full employment relationship' },
            { term: 'Gainsharing', definition: 'Distributes a portion of documented efficiency savings to physicians' }
          ],
          correctAnswer: ['Direct Employment:Hospital pays salary, benefits, and has greatest operational control', 'Co-Management Agreement:Joint management of a service line with shared performance accountability', 'Professional Services Agreement:Contracted clinical services without full employment relationship', 'Gainsharing:Distributes a portion of documented efficiency savings to physicians'],
          explanation: 'Each alignment model offers different levels of integration, control, and financial arrangement, with varying regulatory implications.',
          difficulty: 2,
          tags: ['alignment-models', 'employment', 'physician']
        },
        {
          kind: 'question',
          id: 'd3-pa-q7',
          type: 'true-false',
          prompt: 'Advanced Practice Providers (APPs) have identical scope of practice in all 50 states.',
          correctAnswer: 'false',
          explanation: 'APP scope of practice varies significantly by state, ranging from full practice authority (independent practice) to restricted practice requiring physician supervision or collaboration agreements.',
          difficulty: 1,
          tags: ['app', 'scope-of-practice', 'regulation']
        },
        {
          kind: 'question',
          id: 'd3-pa-q8',
          type: 'multiple-choice',
          prompt: 'Which of the following is a warning sign of physician disengagement?',
          options: [
            'Attending department meetings regularly',
            'Declining wRVU productivity and reduced meeting attendance',
            'Volunteering for quality improvement committees',
            'Mentoring junior physicians'
          ],
          correctAnswer: 'Declining wRVU productivity and reduced meeting attendance',
          explanation: 'Declining productivity, reduced meeting attendance, increased complaints, and referral pattern changes are key indicators of physician disengagement that require prompt leadership attention.',
          difficulty: 2,
          tags: ['engagement', 'warning-signs', 'disengagement']
        },
        {
          kind: 'question',
          id: 'd3-pa-q9',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a physician engagement driver or a disengagement risk factor.',
          categories: [
            { name: 'Engagement Drivers', items: ['Clinical autonomy', 'Transparent communication', 'Adequate support staff', 'Competitive compensation'] },
            { name: 'Disengagement Risk Factors', items: ['Excessive administrative burden', 'Lack of input in decisions', 'Understaffed practice', 'Poor communication from leadership'] }
          ],
          correctAnswer: ['Clinical autonomy:Engagement Drivers', 'Transparent communication:Engagement Drivers', 'Adequate support staff:Engagement Drivers', 'Competitive compensation:Engagement Drivers', 'Excessive administrative burden:Disengagement Risk Factors', 'Lack of input in decisions:Disengagement Risk Factors', 'Understaffed practice:Disengagement Risk Factors', 'Poor communication from leadership:Disengagement Risk Factors'],
          explanation: 'Understanding engagement drivers and disengagement risks enables targeted interventions to maintain physician satisfaction and alignment.',
          difficulty: 1,
          tags: ['engagement', 'drivers', 'risk-factors']
        },
        {
          kind: 'question',
          id: 'd3-pa-q10',
          type: 'scenario',
          prompt: 'The orthopedic surgery department has approached hospital leadership with a proposal for a co-management agreement for the musculoskeletal service line. What should be the hospital\'s first step?',
          scenarioContext: 'The orthopedic department has 12 surgeons, 8 of whom are employed and 4 are independent. The service line generates $40M in annual revenue. The department is proposing shared accountability for OR utilization, patient satisfaction, and complications reduction in exchange for a management fee plus performance incentives.',
          options: [
            'Agree to the proposal immediately to maintain good physician relations',
            'Reject the proposal because co-management agreements are too risky',
            'Engage legal counsel and a fair market value appraiser to evaluate compliance, then negotiate terms aligned with organizational goals',
            'Counter with a full employment offer for the 4 independent surgeons'
          ],
          correctAnswer: 'Engage legal counsel and a fair market value appraiser to evaluate compliance, then negotiate terms aligned with organizational goals',
          explanation: 'Co-management agreements must comply with Stark Law, Anti-Kickback Statute, and CMP requirements. Engaging legal counsel and FMV appraisal ensures the arrangement is properly structured before negotiations proceed.',
          difficulty: 3,
          tags: ['co-management', 'compliance', 'stark', 'scenario']
        },
        {
          kind: 'question',
          id: 'd3-pa-q11',
          type: 'multiple-choice',
          prompt: 'Which body has ultimate authority over medical staff appointments and privilege decisions?',
          options: [
            'Medical Executive Committee',
            'Chief Medical Officer',
            'Department Chair',
            'Governing Board'
          ],
          correctAnswer: 'Governing Board',
          explanation: 'The governing board holds ultimate fiduciary and legal authority for medical staff appointments and privileges. While committees make recommendations, the governing board makes the final decision.',
          difficulty: 2,
          tags: ['governance', 'authority', 'governing-board']
        },
        {
          kind: 'question',
          id: 'd3-pa-q12',
          type: 'multiple-choice',
          prompt: 'What is the typical first step in a physician leadership development pipeline?',
          options: [
            'Enrollment in an MBA program',
            'Appointment as Chief Medical Officer',
            'Committee engagement and participation',
            'Completion of a physician leadership certificate'
          ],
          correctAnswer: 'Committee engagement and participation',
          explanation: 'Physician leadership development typically begins with committee engagement, where emerging leaders gain experience in governance, quality improvement, and organizational decision-making before advancing to formal leadership roles.',
          difficulty: 2,
          tags: ['leadership-development', 'pipeline', 'physician']
        }
      ]
    }
  ]
};
