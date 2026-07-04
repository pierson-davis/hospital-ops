import type { Topic } from '../../types';

export const retentionEngagement: Topic = {
  id: 'd3-retention-engagement',
  domainId: 'workforce-management',
  title: 'Employee Retention & Engagement',
  description: 'Turnover analysis, engagement surveys, burnout prevention, career ladders, recognition programs, and strategies to retain hospital staff.',
  lessons: [
    {
      id: 'd3-re-learn',
      topicId: 'd3-retention-engagement',
      title: 'Employee Retention & Engagement',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd3-re-s1',
          title: 'The Cost of Turnover',
          content: 'Replacing a bedside RN costs between $40,000 and $65,000 when factoring in recruitment, onboarding, temporary staffing, and lost productivity. For a hospital with 500 nurses and 20% turnover, annual replacement costs can exceed $5 million. Reducing turnover by even a few percentage points delivers significant financial and quality returns.',
          visual: {
            type: 'table',
            headers: ['Cost Category', 'Estimated Range', 'Notes'],
            rows: [
              ['Recruitment & Advertising', '$5,000-$10,000', 'Job boards, agencies, events'],
              ['Temporary Coverage', '$15,000-$25,000', 'Overtime and agency fill'],
              ['Orientation & Training', '$10,000-$16,000', 'Preceptor time, reduced productivity'],
              ['Lost Productivity', '$7,000-$10,000', 'Learning curve for new hire'],
              ['Administrative Costs', '$3,000-$4,000', 'HR processing, credentialing']
            ]
          },
          keyTakeaway: 'Each RN departure costs $40,000-$65,000, making retention one of the highest-ROI investments a hospital can make.'
        },
        {
          kind: 'slide',
          id: 'd3-re-s2',
          title: 'Voluntary vs. Involuntary Turnover',
          content: 'Understanding turnover types is essential for targeted intervention. Voluntary turnover (resignations) is further divided into avoidable (within the organization\'s control) and unavoidable (relocation, retirement). Involuntary turnover includes terminations and layoffs. Exit interviews and stay interviews help identify root causes of avoidable voluntary turnover.',
          visual: {
            type: 'comparison',
            left: { label: 'Voluntary Turnover', items: ['Resignation for better opportunity', 'Work-life balance issues', 'Leadership dissatisfaction', 'Retirement', 'Relocation/personal reasons'] },
            right: { label: 'Involuntary Turnover', items: ['Performance-based termination', 'Policy violation', 'Position elimination', 'Failed probationary period', 'Reduction in force'] }
          },
          keyTakeaway: 'Focusing on avoidable voluntary turnover gives leaders the greatest opportunity to improve retention rates.'
        },
        {
          kind: 'slide',
          id: 'd3-re-s3',
          title: 'Employee Engagement Surveys',
          content: 'Engagement surveys measure emotional commitment and discretionary effort employees bring to their work. Effective surveys assess domains like leadership trust, growth opportunities, workload, and team collaboration. Action planning on survey results is more important than the survey itself. Organizations with high engagement see 25-65% lower turnover.',
          visual: {
            type: 'list',
            items: [
              'Survey annually with pulse checks quarterly',
              'Ensure anonymity to increase honest responses (target 70%+ participation)',
              'Benchmark against industry data for context',
              'Share results transparently at unit and department levels',
              'Require managers to develop action plans within 30 days',
              'Track progress on action items and re-measure'
            ],
            ordered: false
          },
          keyTakeaway: 'Engagement surveys only drive improvement when followed by transparent results sharing and committed action planning.'
        },
        {
          kind: 'slide',
          id: 'd3-re-s4',
          title: 'Burnout Prevention and Well-Being',
          content: 'Healthcare worker burnout affects 35-54% of nurses and physicians, leading to higher turnover, medical errors, and reduced patient satisfaction. Burnout has three dimensions: emotional exhaustion, depersonalization, and reduced personal accomplishment. Effective prevention requires both individual resilience support and systemic workload and practice environment changes.',
          visual: {
            type: 'comparison',
            left: { label: 'Individual Strategies', items: ['Employee assistance programs (EAP)', 'Resilience training workshops', 'Peer support programs', 'Mindfulness and wellness resources'] },
            right: { label: 'Systemic Strategies', items: ['Adequate staffing ratios', 'Reducing administrative burden', 'Schedule flexibility', 'Meaningful input in decisions', 'Psychological safety culture'] }
          },
          keyTakeaway: 'Effective burnout prevention combines individual resilience support with systemic changes to workload and the practice environment.'
        },
        {
          kind: 'slide',
          id: 'd3-re-s5',
          title: 'Clinical Ladder and Career Development',
          content: 'Clinical ladders provide advancement pathways that recognize and reward clinical expertise without requiring a move to management. Typical levels progress from novice through proficient to expert, with increasing expectations for evidence-based practice, mentorship, and leadership. Clinical ladders improve retention by offering growth within bedside roles.',
          visual: {
            type: 'table',
            headers: ['Level', 'Title', 'Requirements', 'Benefits'],
            rows: [
              ['I', 'Staff Nurse', 'BSN, basic competencies', 'Base compensation'],
              ['II', 'Clinical Nurse', 'Certification, unit project', 'Pay differential + title'],
              ['III', 'Senior Clinical Nurse', 'MSN or advanced cert, mentoring', 'Higher differential + committee role'],
              ['IV', 'Clinical Expert', 'Published work, research, innovation', 'Top differential + leadership role']
            ]
          },
          keyTakeaway: 'Clinical ladders retain experienced bedside nurses by providing advancement, recognition, and compensation without leaving patient care.'
        },
        {
          kind: 'slide',
          id: 'd3-re-s6',
          title: 'Recognition Programs',
          content: 'Effective recognition programs combine formal and informal elements to acknowledge contributions at all levels. The DAISY Award for nurses and similar programs create visibility for excellence. Peer-to-peer recognition has the strongest impact on daily engagement. Recognition should be timely, specific, and aligned with organizational values.',
          visual: {
            type: 'list',
            items: [
              'Peer-to-peer recognition platforms (highest daily engagement impact)',
              'Formal awards programs (DAISY, employee of the month)',
              'Leader rounding with real-time appreciation',
              'Service milestone celebrations (years of service)',
              'Team-based celebrations for unit achievements',
              'Patient compliment sharing and visibility'
            ],
            ordered: false
          },
          keyTakeaway: 'Recognition that is timely, specific, and includes peer-to-peer elements has the greatest impact on engagement and retention.'
        },
        {
          kind: 'slide',
          id: 'd3-re-s7',
          title: 'Stay Interviews and Retention Analytics',
          content: 'Stay interviews are proactive conversations with current employees to understand what keeps them engaged and what might cause them to leave. Unlike exit interviews that capture information too late, stay interviews enable early intervention. Retention analytics use predictive models to identify flight risk based on tenure, schedule patterns, and engagement indicators.',
          visual: {
            type: 'table',
            headers: ['Tool', 'Timing', 'Purpose', 'Key Questions'],
            rows: [
              ['Stay Interview', 'Proactive (quarterly)', 'Identify retention drivers', 'What keeps you here? What might cause you to leave?'],
              ['Exit Interview', 'At separation', 'Understand departure reasons', 'Why are you leaving? What could we have done?'],
              ['Retention Analytics', 'Continuous', 'Predict flight risk', 'Which employees show turnover risk indicators?'],
              ['Pulse Survey', 'Monthly/quarterly', 'Track engagement trends', 'How supported do you feel this month?']
            ]
          },
          keyTakeaway: 'Stay interviews provide actionable retention intelligence before employees decide to leave, making them more valuable than exit interviews.'
        },
        {
          kind: 'slide',
          id: 'd3-re-s8',
          title: 'Building a Retention Culture',
          content: 'Sustainable retention requires embedding engagement into the organizational culture rather than relying on isolated programs. Key elements include shared governance, transparent communication, equitable scheduling practices, and leadership development at all levels. Organizations with strong retention cultures treat employee experience with the same rigor as patient experience.',
          visual: {
            type: 'formula',
            expression: 'Retention Culture = Shared Governance + Development + Recognition + Well-Being',
            variables: {
              'Shared Governance': 'Staff voice in decisions affecting their practice',
              'Development': 'Career ladders, education support, and mentoring',
              'Recognition': 'Timely, specific, and multi-level appreciation',
              'Well-Being': 'Sustainable workloads and psychological safety'
            }
          },
          keyTakeaway: 'A retention culture integrates governance, development, recognition, and well-being into everyday operations rather than treating them as separate programs.'
        }
      ]
    },
    {
      id: 'd3-re-practice',
      topicId: 'd3-retention-engagement',
      title: 'Employee Retention & Engagement Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd3-re-q1',
          type: 'multiple-choice',
          prompt: 'What is the estimated cost to replace one bedside registered nurse?',
          options: ['$5,000-$10,000', '$15,000-$25,000', '$40,000-$65,000', '$75,000-$100,000'],
          correctAnswer: '$40,000-$65,000',
          explanation: 'RN replacement costs range from $40,000 to $65,000 per nurse when accounting for recruitment, temporary coverage, orientation, training, and lost productivity during the learning curve (consistent with NSI Nursing Solutions estimates).',
          difficulty: 1,
          tags: ['turnover-cost', 'retention', 'financial']
        },
        {
          kind: 'question',
          id: 'd3-re-q2',
          type: 'multiple-choice',
          prompt: 'Which of the three dimensions of burnout describes a healthcare worker treating patients as impersonal objects?',
          options: ['Emotional exhaustion', 'Depersonalization', 'Reduced personal accomplishment', 'Compassion fatigue'],
          correctAnswer: 'Depersonalization',
          explanation: 'Depersonalization is the burnout dimension characterized by cynical, detached attitudes toward patients and colleagues, treating them as impersonal objects rather than individuals deserving empathy.',
          difficulty: 2,
          tags: ['burnout', 'dimensions', 'well-being']
        },
        {
          kind: 'question',
          id: 'd3-re-q3',
          type: 'true-false',
          prompt: 'Organizations with high employee engagement experience 25-65% lower turnover compared to low-engagement organizations.',
          correctAnswer: 'true',
          explanation: 'Research by Gallup and others consistently shows that highly engaged workplaces see 25-65% lower turnover, along with better patient outcomes, safety, and financial performance.',
          difficulty: 1,
          tags: ['engagement', 'turnover', 'evidence']
        },
        {
          kind: 'question',
          id: 'd3-re-q4',
          type: 'multiple-choice',
          prompt: 'What type of recognition has the strongest impact on daily employee engagement?',
          options: [
            'Annual performance bonuses',
            'Peer-to-peer recognition',
            'Employee of the month awards',
            'Years-of-service milestones'
          ],
          correctAnswer: 'Peer-to-peer recognition',
          explanation: 'Peer-to-peer recognition has the strongest impact on daily engagement because it is timely, frequent, and comes from colleagues who directly observe contributions in the work environment.',
          difficulty: 2,
          tags: ['recognition', 'engagement', 'programs']
        },
        {
          kind: 'question',
          id: 'd3-re-q5',
          type: 'fill-blank',
          prompt: 'Healthcare worker burnout affects approximately ____% to 54% of nurses and physicians.',
          correctAnswer: '35',
          explanation: 'Studies consistently report burnout prevalence of 35-54% among nurses and physicians, with rates spiking higher during pandemic surges and staffing crises.',
          difficulty: 2,
          tags: ['burnout', 'prevalence', 'statistics']
        },
        {
          kind: 'question',
          id: 'd3-re-q6',
          type: 'matching',
          prompt: 'Match each retention tool to its correct timing and purpose.',
          matchPairs: [
            { term: 'Stay Interview', definition: 'Proactive conversation to identify what keeps an employee engaged' },
            { term: 'Exit Interview', definition: 'Conversation at separation to understand departure reasons' },
            { term: 'Pulse Survey', definition: 'Brief monthly/quarterly check on engagement trends' },
            { term: 'Retention Analytics', definition: 'Continuous data modeling to predict flight risk' }
          ],
          correctAnswer: ['Stay Interview:Proactive conversation to identify what keeps an employee engaged', 'Exit Interview:Conversation at separation to understand departure reasons', 'Pulse Survey:Brief monthly/quarterly check on engagement trends', 'Retention Analytics:Continuous data modeling to predict flight risk'],
          explanation: 'Each tool serves a different function in the retention strategy, with proactive tools (stay interviews, pulse surveys) providing the most actionable intelligence.',
          difficulty: 2,
          tags: ['retention-tools', 'strategy', 'analytics']
        },
        {
          kind: 'question',
          id: 'd3-re-q7',
          type: 'true-false',
          prompt: 'Clinical ladder programs require nurses to move into management roles to advance their careers.',
          correctAnswer: 'false',
          explanation: 'Clinical ladders specifically provide advancement pathways for bedside nurses based on clinical expertise, evidence-based practice, mentoring, and leadership without requiring a transition to management.',
          difficulty: 1,
          tags: ['clinical-ladder', 'career-development', 'advancement']
        },
        {
          kind: 'question',
          id: 'd3-re-q8',
          type: 'multiple-choice',
          prompt: 'What is the recommended target for engagement survey participation rate?',
          options: ['40%+', '50%+', '60%+', '70%+'],
          correctAnswer: '70%+',
          explanation: 'A participation rate of 70% or higher is recommended to ensure survey results are representative of the workforce and to support meaningful action planning at the unit level.',
          difficulty: 2,
          tags: ['engagement-survey', 'participation', 'benchmarks']
        },
        {
          kind: 'question',
          id: 'd3-re-q9',
          type: 'drag-drop',
          prompt: 'Categorize each strategy as either an individual or systemic burnout prevention approach.',
          categories: [
            { name: 'Individual Strategies', items: ['Employee assistance program', 'Resilience training', 'Peer support programs', 'Mindfulness resources'] },
            { name: 'Systemic Strategies', items: ['Adequate staffing ratios', 'Reducing administrative burden', 'Schedule flexibility', 'Shared governance participation'] }
          ],
          correctAnswer: ['Employee assistance program:Individual Strategies', 'Resilience training:Individual Strategies', 'Peer support programs:Individual Strategies', 'Mindfulness resources:Individual Strategies', 'Adequate staffing ratios:Systemic Strategies', 'Reducing administrative burden:Systemic Strategies', 'Schedule flexibility:Systemic Strategies', 'Shared governance participation:Systemic Strategies'],
          explanation: 'Effective burnout prevention requires both individual support tools and systemic changes to workload, autonomy, and the practice environment.',
          difficulty: 2,
          tags: ['burnout-prevention', 'individual-vs-systemic', 'well-being']
        },
        {
          kind: 'question',
          id: 'd3-re-q10',
          type: 'scenario',
          prompt: 'Your hospital\'s annual engagement survey shows a 15-point drop in the "leadership trust" domain for the medical-surgical division. Voluntary turnover in med-surg has increased from 18% to 28% over the past year. What is the most comprehensive response?',
          scenarioContext: 'The med-surg division has 200 nurses across 6 units. Two unit managers were promoted in the past year with minimal leadership training. Exit interviews cite "poor management" as the top reason for leaving. The division director has been focused on a construction project and has reduced rounding.',
          options: [
            'Replace the two new unit managers',
            'Increase sign-on bonuses for med-surg nurses',
            'Implement leadership development for managers, resume director rounding, establish shared governance councils, and conduct stay interviews with high-risk staff',
            'Conduct another engagement survey in 3 months to confirm the trend'
          ],
          correctAnswer: 'Implement leadership development for managers, resume director rounding, establish shared governance councils, and conduct stay interviews with high-risk staff',
          explanation: 'The data points to leadership gaps as the root cause. A comprehensive response develops manager skills, restores leadership visibility, gives staff voice through shared governance, and proactively identifies at-risk employees through stay interviews.',
          difficulty: 3,
          tags: ['engagement', 'leadership', 'turnover', 'action-planning']
        },
        {
          kind: 'question',
          id: 'd3-re-q11',
          type: 'multiple-choice',
          prompt: 'Which type of turnover represents the greatest opportunity for organizational intervention?',
          options: [
            'Involuntary termination for cause',
            'Retirement',
            'Avoidable voluntary turnover',
            'Relocation due to spouse transfer'
          ],
          correctAnswer: 'Avoidable voluntary turnover',
          explanation: 'Avoidable voluntary turnover (employees who leave due to factors within the organization\'s control like leadership, scheduling, or compensation) represents the greatest intervention opportunity.',
          difficulty: 1,
          tags: ['turnover-types', 'intervention', 'voluntary']
        },
        {
          kind: 'question',
          id: 'd3-re-q12',
          type: 'multiple-choice',
          prompt: 'At which clinical ladder level would a nurse typically be expected to participate in research or publish evidence-based practice work?',
          options: ['Level I - Staff Nurse', 'Level II - Clinical Nurse', 'Level III - Senior Clinical Nurse', 'Level IV - Clinical Expert'],
          correctAnswer: 'Level IV - Clinical Expert',
          explanation: 'Level IV (Clinical Expert) typically requires published work, research participation, and innovation, representing the highest level of clinical and scholarly contribution on the ladder.',
          difficulty: 2,
          tags: ['clinical-ladder', 'levels', 'research']
        }
      ]
    }
  ]
};
