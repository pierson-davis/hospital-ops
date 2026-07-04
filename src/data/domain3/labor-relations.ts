import type { Topic } from '../../types';

export const laborRelations: Topic = {
  id: 'd3-labor-relations',
  domainId: 'workforce-management',
  title: 'Labor Relations & Employment Law',
  description: 'Union management, collective bargaining, FMLA, ADA, Title VII, grievance processes, and NLRA requirements in hospital settings.',
  lessons: [
    {
      id: 'd3-lr-learn',
      topicId: 'd3-labor-relations',
      title: 'Labor Relations & Employment Law',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd3-lr-s1',
          title: 'Key Employment Laws in Healthcare',
          content: 'Hospital leaders must understand several federal employment laws that govern the workplace. Title VII of the Civil Rights Act prohibits discrimination based on race, color, religion, sex, and national origin. The ADA requires reasonable accommodations for qualified individuals with disabilities. FMLA provides eligible employees up to 12 weeks of unpaid, job-protected leave.',
          visual: {
            type: 'table',
            headers: ['Law', 'Key Provision', 'Applies To'],
            rows: [
              ['Title VII (1964)', 'Prohibits employment discrimination', 'Employers with 15+ employees'],
              ['ADA (1990)', 'Reasonable accommodation for disabilities', 'Employers with 15+ employees'],
              ['FMLA (1993)', '12 weeks unpaid job-protected leave', 'Employers with 50+ employees'],
              ['ADEA (1967)', 'Protects workers age 40+', 'Employers with 20+ employees'],
              ['Equal Pay Act (1963)', 'Equal pay for equal work regardless of sex', 'All employers']
            ]
          },
          keyTakeaway: 'Hospital leaders must ensure compliance with multiple federal employment laws, each with specific thresholds and requirements.'
        },
        {
          kind: 'slide',
          id: 'd3-lr-s2',
          title: 'FMLA in Hospital Settings',
          content: 'The Family and Medical Leave Act provides eligible employees 12 weeks of unpaid, job-protected leave per year for qualifying reasons including serious health conditions, birth/adoption of a child, and military caregiver leave (26 weeks). Eligibility requires 12 months of employment and 1,250 hours worked. Intermittent FMLA presents unique scheduling challenges in healthcare.',
          visual: {
            type: 'list',
            items: [
              'Eligibility: 12 months employed + 1,250 hours worked in prior year',
              'Duration: 12 weeks per 12-month period (26 weeks for military caregiver)',
              'Qualifying reasons: serious health condition, birth/adoption, family member care',
              'Intermittent leave: can be taken in separate blocks (common for chronic conditions)',
              'Job protection: must be restored to same or equivalent position',
              'Benefits: group health insurance must be maintained during leave'
            ],
            ordered: false
          },
          keyTakeaway: 'FMLA eligibility requires 12 months of employment and 1,250 hours worked, with intermittent leave being especially challenging for hospital scheduling.'
        },
        {
          kind: 'slide',
          id: 'd3-lr-s3',
          title: 'ADA Reasonable Accommodations',
          content: 'The Americans with Disabilities Act requires hospitals to provide reasonable accommodations to qualified employees with disabilities, unless doing so would cause undue hardship. In healthcare, common accommodations include modified schedules, ergonomic equipment, reassignment to vacant positions, and modified duties. The interactive process between employer and employee is required.',
          visual: {
            type: 'comparison',
            left: { label: 'Common Accommodations', items: ['Modified work schedules', 'Ergonomic equipment', 'Reassignment to vacant position', 'Leave as accommodation', 'Modified duties'] },
            right: { label: 'Undue Hardship Factors', items: ['Cost relative to budget', 'Impact on patient safety', 'Effect on operations', 'Facility size and resources', 'Nature of essential functions'] }
          },
          keyTakeaway: 'ADA accommodations in hospitals must balance employee needs with patient safety requirements through a documented interactive process.'
        },
        {
          kind: 'slide',
          id: 'd3-lr-s4',
          title: 'National Labor Relations Act (NLRA)',
          content: 'The NLRA protects employees\' rights to organize, form unions, and bargain collectively. Section 7 rights apply to both union and non-union employees. Hospitals must not interfere with, restrain, or coerce employees exercising these rights. Healthcare institutions have special strike notice requirements: unions must provide 10 days\' written notice before a strike.',
          visual: {
            type: 'table',
            headers: ['NLRA Provision', 'Description', 'Hospital Implication'],
            rows: [
              ['Section 7 Rights', 'Right to organize and bargain collectively', 'Cannot prohibit union discussions'],
              ['Unfair Labor Practices', 'Employer interference with Section 7 rights', 'Cannot threaten, interrogate, or spy'],
              ['10-Day Strike Notice', 'Healthcare-specific requirement', 'Time to arrange patient care'],
              ['Bargaining Units', 'Groups of employees with shared interests', 'Up to 8 units in acute care hospitals'],
              ['Duty to Bargain', 'Good faith negotiation on mandatory subjects', 'Wages, hours, working conditions']
            ]
          },
          keyTakeaway: 'The NLRA provides healthcare-specific provisions including the 10-day strike notice requirement and up to 8 recognized bargaining units.'
        },
        {
          kind: 'slide',
          id: 'd3-lr-s5',
          title: 'Collective Bargaining in Hospitals',
          content: 'Collective bargaining involves negotiating a contract between the hospital and union representatives covering wages, hours, and working conditions. Mandatory subjects of bargaining must be discussed; permissive subjects may be raised but not insisted upon. Hospital negotiations often focus on staffing ratios, scheduling practices, pay scales, and seniority systems.',
          visual: {
            type: 'comparison',
            left: { label: 'Mandatory Subjects', items: ['Wages and pay scales', 'Hours and scheduling', 'Benefits and insurance', 'Staffing levels', 'Discipline procedures', 'Seniority systems'] },
            right: { label: 'Permissive Subjects', items: ['Internal union affairs', 'Supervisory compensation', 'Strategic planning decisions', 'Product/service pricing', 'Board composition'] }
          },
          keyTakeaway: 'Hospitals must bargain in good faith over mandatory subjects including wages, hours, and working conditions but cannot be compelled to bargain on permissive subjects.'
        },
        {
          kind: 'slide',
          id: 'd3-lr-s6',
          title: 'Grievance Processes',
          content: 'Grievance procedures provide a structured process for resolving disputes between employees and management regarding contract interpretation or workplace issues. Most collective bargaining agreements include multi-step grievance processes ending in binding arbitration. Non-union grievance procedures also protect organizations from legal exposure by demonstrating fair treatment.',
          visual: {
            type: 'list',
            items: [
              '1. Step 1: Employee files written grievance with immediate supervisor',
              '2. Step 2: Department head review if unresolved at Step 1',
              '3. Step 3: HR and senior management review',
              '4. Step 4: Mediation (optional in some contracts)',
              '5. Step 5: Binding arbitration by neutral third party'
            ],
            ordered: true
          },
          keyTakeaway: 'Multi-step grievance procedures provide structured dispute resolution, with most union contracts culminating in binding arbitration.'
        },
        {
          kind: 'slide',
          id: 'd3-lr-s7',
          title: 'Workplace Harassment and Title VII',
          content: 'Title VII prohibits both quid pro quo harassment and hostile work environment harassment based on protected characteristics. Hospitals must maintain anti-harassment policies, provide regular training, establish reporting mechanisms, and promptly investigate all complaints. The #MeToo era has heightened awareness and expectations for swift institutional response.',
          visual: {
            type: 'list',
            items: [
              'Maintain a clear, accessible anti-harassment policy',
              'Provide annual harassment prevention training for all staff',
              'Establish multiple reporting channels (HR, hotline, ombudsman)',
              'Investigate all complaints promptly and thoroughly',
              'Protect complainants from retaliation',
              'Document all investigations and outcomes',
              'Take corrective action proportional to findings'
            ],
            ordered: false
          },
          keyTakeaway: 'Hospitals must maintain robust anti-harassment programs with multiple reporting channels, prompt investigations, and anti-retaliation protections.'
        }
      ]
    },
    {
      id: 'd3-lr-practice',
      topicId: 'd3-labor-relations',
      title: 'Labor Relations & Employment Law Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd3-lr-q1',
          type: 'multiple-choice',
          prompt: 'Under FMLA, how many weeks of unpaid leave is an eligible employee entitled to per year?',
          options: ['6 weeks', '8 weeks', '12 weeks', '16 weeks'],
          correctAnswer: '12 weeks',
          explanation: 'FMLA provides eligible employees up to 12 weeks of unpaid, job-protected leave per 12-month period for qualifying reasons. Military caregiver leave extends to 26 weeks.',
          difficulty: 1,
          tags: ['fmla', 'leave', 'entitlement']
        },
        {
          kind: 'question',
          id: 'd3-lr-q2',
          type: 'multiple-choice',
          prompt: 'How many hours must an employee have worked in the prior 12 months to be eligible for FMLA leave?',
          options: ['1,000 hours', '1,250 hours', '1,500 hours', '2,080 hours'],
          correctAnswer: '1,250 hours',
          explanation: 'FMLA eligibility requires both 12 months of employment and at least 1,250 hours worked during the 12-month period prior to the leave request.',
          difficulty: 1,
          tags: ['fmla', 'eligibility', 'requirements']
        },
        {
          kind: 'question',
          id: 'd3-lr-q3',
          type: 'true-false',
          prompt: 'Under the NLRA, healthcare unions must provide 10 days written notice before initiating a strike.',
          correctAnswer: 'true',
          explanation: 'The NLRA includes a healthcare-specific provision requiring unions to give 10 days written notice before a strike, allowing hospitals time to arrange for continuity of patient care.',
          difficulty: 1,
          tags: ['nlra', 'strike', 'healthcare']
        },
        {
          kind: 'question',
          id: 'd3-lr-q4',
          type: 'multiple-choice',
          prompt: 'Which of the following is a mandatory subject of collective bargaining?',
          options: [
            'Board of directors composition',
            'Internal union governance',
            'Wages, hours, and scheduling practices',
            'Hospital strategic planning decisions'
          ],
          correctAnswer: 'Wages, hours, and scheduling practices',
          explanation: 'Wages, hours, and working conditions (including scheduling) are mandatory subjects that must be bargained in good faith. Items like board composition and strategic planning are permissive subjects.',
          difficulty: 2,
          tags: ['collective-bargaining', 'mandatory-subjects', 'unions']
        },
        {
          kind: 'question',
          id: 'd3-lr-q5',
          type: 'matching',
          prompt: 'Match each employment law to its primary protection.',
          matchPairs: [
            { term: 'Title VII', definition: 'Prohibits discrimination based on race, color, religion, sex, national origin' },
            { term: 'ADA', definition: 'Requires reasonable accommodations for qualified individuals with disabilities' },
            { term: 'ADEA', definition: 'Protects workers age 40 and older from age discrimination' },
            { term: 'FMLA', definition: 'Provides 12 weeks unpaid job-protected leave for qualifying reasons' }
          ],
          correctAnswer: ['Title VII:Prohibits discrimination based on race, color, religion, sex, national origin', 'ADA:Requires reasonable accommodations for qualified individuals with disabilities', 'ADEA:Protects workers age 40 and older from age discrimination', 'FMLA:Provides 12 weeks unpaid job-protected leave for qualifying reasons'],
          explanation: 'Each federal employment law addresses specific protections and applies to employers meeting different size thresholds.',
          difficulty: 2,
          tags: ['employment-law', 'protections', 'federal']
        },
        {
          kind: 'question',
          id: 'd3-lr-q6',
          type: 'fill-blank',
          prompt: 'Title VII and the ADA apply to employers with ____ or more employees.',
          correctAnswer: '15',
          explanation: 'Both Title VII and the ADA apply to employers with 15 or more employees. The ADEA has a higher threshold of 20 employees, while FMLA applies to employers with 50 or more employees.',
          difficulty: 2,
          tags: ['employment-law', 'thresholds', 'compliance']
        },
        {
          kind: 'question',
          id: 'd3-lr-q7',
          type: 'multiple-choice',
          prompt: 'In most union collective bargaining agreements, what is the final step of the grievance process?',
          options: ['Department head review', 'HR investigation', 'Binding arbitration', 'Employee vote'],
          correctAnswer: 'Binding arbitration',
          explanation: 'Most CBA grievance procedures culminate in binding arbitration, where a neutral third-party arbitrator makes a final and binding decision on the dispute.',
          difficulty: 2,
          tags: ['grievance', 'arbitration', 'unions']
        },
        {
          kind: 'question',
          id: 'd3-lr-q8',
          type: 'true-false',
          prompt: 'Section 7 of the NLRA only protects employees who are members of a union.',
          correctAnswer: 'false',
          explanation: 'Section 7 rights protect all employees, both union and non-union, including the right to engage in concerted activity for mutual aid and protection, such as discussing wages or working conditions.',
          difficulty: 2,
          tags: ['nlra', 'section-7', 'rights']
        },
        {
          kind: 'question',
          id: 'd3-lr-q9',
          type: 'multiple-choice',
          prompt: 'How many distinct bargaining units are recognized for acute care hospitals under NLRA regulations?',
          options: ['3', '5', '8', '12'],
          correctAnswer: '8',
          explanation: 'The NLRB established 8 appropriate bargaining units for acute care hospitals: RNs, physicians, other professionals, technical employees, skilled maintenance, business office clerical, guards, and all other nonprofessional employees.',
          difficulty: 3,
          tags: ['nlra', 'bargaining-units', 'hospitals']
        },
        {
          kind: 'question',
          id: 'd3-lr-q10',
          type: 'scenario',
          prompt: 'A nurse with 5 years of tenure requests a schedule modification to accommodate a newly diagnosed chronic condition. She asks to work only day shifts instead of rotating day/night shifts. What is the legally required response?',
          scenarioContext: 'The nurse has medical documentation supporting her request. The unit currently operates with rotating 12-hour shifts. Three other nurses on the unit have expressed concerns about fairness if one nurse receives a permanent day-shift schedule. The unit has 6 open day-shift and 8 open night-shift positions.',
          options: [
            'Deny the request because it would be unfair to other staff',
            'Grant the request immediately without any process',
            'Engage in the ADA interactive process to evaluate reasonable accommodation options including the schedule modification',
            'Terminate the nurse because she cannot perform the essential functions of the job'
          ],
          correctAnswer: 'Engage in the ADA interactive process to evaluate reasonable accommodation options including the schedule modification',
          explanation: 'The ADA requires an interactive process between employer and employee to identify reasonable accommodations. A schedule modification may be reasonable depending on operational impact. Fairness concerns from coworkers alone do not constitute undue hardship.',
          difficulty: 3,
          tags: ['ada', 'accommodation', 'interactive-process', 'scenario']
        },
        {
          kind: 'question',
          id: 'd3-lr-q11',
          type: 'drag-drop',
          prompt: 'Categorize each bargaining subject as mandatory or permissive.',
          categories: [
            { name: 'Mandatory Subjects', items: ['Wage scales', 'Work schedules', 'Discipline procedures', 'Health insurance benefits'] },
            { name: 'Permissive Subjects', items: ['Board composition', 'Internal union governance', 'Strategic planning decisions', 'Supervisory compensation'] }
          ],
          correctAnswer: ['Wage scales:Mandatory Subjects', 'Work schedules:Mandatory Subjects', 'Discipline procedures:Mandatory Subjects', 'Health insurance benefits:Mandatory Subjects', 'Board composition:Permissive Subjects', 'Internal union governance:Permissive Subjects', 'Strategic planning decisions:Permissive Subjects', 'Supervisory compensation:Permissive Subjects'],
          explanation: 'Mandatory subjects relate directly to wages, hours, and working conditions and must be bargained in good faith. Permissive subjects may be discussed but neither party can insist on bargaining them to impasse.',
          difficulty: 2,
          tags: ['collective-bargaining', 'mandatory-vs-permissive', 'subjects']
        },
        {
          kind: 'question',
          id: 'd3-lr-q12',
          type: 'multiple-choice',
          prompt: 'Which of the following actions by a hospital would constitute an unfair labor practice under the NLRA?',
          options: [
            'Sharing factual information about unionization with employees',
            'Threatening employees with termination for supporting a union',
            'Expressing the hospital\'s opinion about unionization',
            'Implementing previously planned wage increases during an organizing campaign'
          ],
          correctAnswer: 'Threatening employees with termination for supporting a union',
          explanation: 'Threatening employees for union activity violates the NLRA. The TIPS framework (Threaten, Interrogate, Promise, Spy) identifies prohibited employer behaviors during union organizing.',
          difficulty: 2,
          tags: ['nlra', 'unfair-labor-practice', 'tips']
        }
      ]
    }
  ]
};
