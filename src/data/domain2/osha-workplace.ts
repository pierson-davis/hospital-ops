import type { Topic } from '../../types';

export const oshaWorkplace: Topic = {
  id: 'd2-osha-workplace',
  domainId: 'regulatory-compliance',
  title: 'OSHA & Workplace Safety Regulations',
  description:
    'Learn about OSHA regulations for healthcare including bloodborne pathogens standard, hazard communication, ergonomics, OSHA 300 log, and workplace violence prevention.',
  lessons: [
    {
      id: 'd2-osha-learn',
      topicId: 'd2-osha-workplace',
      title: 'OSHA & Workplace Safety Regulations',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd2-osha-s1',
          title: 'OSHA in Healthcare Settings',
          content:
            'The Occupational Safety and Health Administration (OSHA) is a federal agency under the Department of Labor that sets and enforces workplace safety standards. In healthcare, OSHA regulates hazards specific to clinical environments including bloodborne pathogen exposure, chemical hazards, ergonomic injuries, and workplace violence. Hospitals must comply with both general industry standards and healthcare-specific requirements.',
          visual: {
            type: 'list',
            items: [
              'Federal agency under Department of Labor',
              'General Duty Clause requires safe workplace for all employees',
              'Specific standards for bloodborne pathogens and hazardous chemicals',
              'Can conduct inspections without advance notice',
              'Penalties up to $156,259 per willful violation (2024 amounts)',
              'State OSHA plans must meet or exceed federal standards',
            ],
          },
          keyTakeaway:
            'OSHA enforces workplace safety in hospitals through both general duty requirements and specific standards for healthcare hazards.',
        },
        {
          kind: 'slide',
          id: 'd2-osha-s2',
          title: 'Bloodborne Pathogens Standard (29 CFR 1910.1030)',
          content:
            'The Bloodborne Pathogens (BBP) Standard is one of the most critical OSHA regulations for hospitals. It requires an Exposure Control Plan that identifies employees with occupational exposure and details prevention measures. The standard mandates universal precautions, engineering controls (safety needles, sharps containers), provision of PPE, hepatitis B vaccination, and post-exposure evaluation and follow-up.',
          visual: {
            type: 'table',
            headers: ['BBP Requirement', 'Details'],
            rows: [
              ['Exposure Control Plan', 'Written plan reviewed and updated annually'],
              ['Universal/Standard Precautions', 'Treat all blood and body fluids as potentially infectious'],
              ['Engineering Controls', 'Safety needles, sharps containers, needleless systems'],
              ['PPE', 'Gloves, gowns, face protection provided at no cost'],
              ['Hepatitis B Vaccine', 'Offered within 10 days of assignment, at no cost'],
              ['Post-Exposure Protocol', 'Immediate evaluation, testing, and follow-up after exposure'],
            ],
          },
          keyTakeaway:
            'The BBP Standard requires an Exposure Control Plan, engineering controls, free PPE, hepatitis B vaccination, and post-exposure protocols.',
        },
        {
          kind: 'slide',
          id: 'd2-osha-s3',
          title: 'Hazard Communication Standard (HazCom / GHS)',
          content:
            'The Hazard Communication Standard (29 CFR 1910.1200) ensures that employees are informed about chemical hazards in the workplace. Under the Globally Harmonized System (GHS), hospitals must maintain Safety Data Sheets (SDS) for all hazardous chemicals, label containers properly, and train employees on chemical hazards. SDS must be readily accessible to employees during their work shift.',
          visual: {
            type: 'list',
            items: [
              'Written Hazard Communication Program required',
              'Safety Data Sheets (SDS) for every hazardous chemical',
              'SDS must be accessible during all work shifts',
              'GHS-compliant labeling with pictograms and signal words',
              'Employee training on chemical hazards before initial assignment',
              'Common hospital chemicals: glutaraldehyde, formaldehyde, ethylene oxide, chemotherapy agents',
            ],
            ordered: true,
          },
          keyTakeaway:
            'HazCom requires SDS accessibility, GHS-compliant labeling, and employee training on all hazardous chemicals in the workplace.',
        },
        {
          kind: 'slide',
          id: 'd2-osha-s4',
          title: 'Ergonomics & Musculoskeletal Injury Prevention',
          content:
            'Healthcare workers experience some of the highest rates of musculoskeletal disorders (MSDs) due to patient handling, repetitive tasks, and prolonged standing. While OSHA has no specific ergonomics standard, it enforces ergonomic hazards under the General Duty Clause. Best practices include safe patient handling programs, mechanical lift equipment, no-lift policies, and ergonomic workstation design.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Risk Factors',
              items: [
                'Manual patient lifting and repositioning',
                'Repetitive motions (keyboard, instruments)',
                'Prolonged standing or awkward postures',
                'Working in confined spaces',
              ],
            },
            right: {
              label: 'Prevention Strategies',
              items: [
                'Mechanical lift equipment',
                'No-lift or minimal-lift policies',
                'Ergonomic workstation assessments',
                'Safe patient handling training',
              ],
            },
          },
          keyTakeaway:
            'Ergonomic hazards are enforced under the General Duty Clause, with safe patient handling programs as the primary prevention strategy.',
        },
        {
          kind: 'slide',
          id: 'd2-osha-s5',
          title: 'OSHA 300 Log & Recordkeeping',
          content:
            'OSHA requires hospitals to maintain injury and illness records using the OSHA 300 Log (Log of Work-Related Injuries and Illnesses), OSHA 300A (annual summary), and OSHA 301 (individual incident reports). Hospitals with 250+ employees must electronically submit data annually. The 300A summary must be posted in the workplace from February 1 through April 30 each year. Recordable events include injuries requiring medical treatment beyond first aid, lost workdays, or restricted duty.',
          visual: {
            type: 'table',
            headers: ['Form', 'Purpose', 'Retention'],
            rows: [
              ['OSHA 300', 'Log of all recordable injuries/illnesses', '5 years'],
              ['OSHA 300A', 'Annual summary — must be posted Feb 1–Apr 30', '5 years'],
              ['OSHA 301', 'Individual incident report for each case', '5 years'],
            ],
          },
          keyTakeaway:
            'OSHA recordkeeping requires the 300 Log, 300A annual summary (posted Feb-Apr), and 301 incident reports, all retained for 5 years.',
        },
        {
          kind: 'slide',
          id: 'd2-osha-s6',
          title: 'Workplace Violence Prevention',
          content:
            'Healthcare workers are five times more likely to experience workplace violence than workers in other industries. While OSHA has no specific workplace violence standard, it enforces prevention under the General Duty Clause and has published guidelines for healthcare facilities. Effective programs include risk assessment, written prevention policies, employee training, incident reporting systems, and post-incident support.',
          visual: {
            type: 'list',
            items: [
              'Healthcare workers at highest risk among all industries',
              'Enforced under OSHA General Duty Clause',
              'Risk assessment to identify high-risk areas (ED, psych, waiting rooms)',
              'Environmental design: panic alarms, security cameras, controlled access',
              'De-escalation training for all clinical staff',
              'Zero-tolerance policies with clear reporting procedures',
              'Post-incident debriefing and support',
            ],
          },
          keyTakeaway:
            'Workplace violence prevention in healthcare requires risk assessment, environmental controls, de-escalation training, and clear reporting systems.',
        },
        {
          kind: 'slide',
          id: 'd2-osha-s7',
          title: 'OSHA Inspections & Penalties',
          content:
            'OSHA can conduct unannounced inspections triggered by imminent danger, fatalities, employee complaints, referrals, or planned programs. During inspections, OSHA officers review records, interview employees, and observe work conditions. Violations are categorized as willful, serious, other-than-serious, or repeated. Willful violations carry the highest penalties and repeated violations incur multiplied fines.',
          visual: {
            type: 'table',
            headers: ['Violation Type', 'Maximum Penalty', 'Description'],
            rows: [
              ['Willful', '$156,259', 'Intentional disregard of OSHA requirements'],
              ['Serious', '$15,625', 'Substantial probability of death or serious harm'],
              ['Other-than-Serious', '$15,625', 'Direct relationship to safety but unlikely to cause death'],
              ['Repeated', '$156,259', 'Same or similar violation within 5 years'],
              ['Failure to Abate', '$15,625/day', 'Failure to correct cited violation by deadline'],
            ],
          },
          keyTakeaway:
            'OSHA inspections are unannounced, and willful or repeated violations carry penalties exceeding $156,000 per violation.',
        },
      ],
    },
    {
      id: 'd2-osha-practice',
      topicId: 'd2-osha-workplace',
      title: 'OSHA & Workplace Safety Practice Questions',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd2-osha-q1',
          type: 'multiple-choice',
          prompt: 'Which OSHA standard specifically addresses bloodborne pathogen exposure in healthcare?',
          options: [
            '29 CFR 1910.134',
            '29 CFR 1910.1030',
            '29 CFR 1910.1200',
            '29 CFR 1910.147',
          ],
          correctAnswer: '29 CFR 1910.1030',
          explanation:
            '29 CFR 1910.1030 is the Bloodborne Pathogens Standard. 1910.134 is Respiratory Protection, 1910.1200 is Hazard Communication, and 1910.147 is Lockout/Tagout.',
          difficulty: 2,
          tags: ['osha', 'bbp', 'standards'],
        },
        {
          kind: 'question',
          id: 'd2-osha-q2',
          type: 'multiple-choice',
          prompt: 'Within how many days of job assignment must an employer offer the hepatitis B vaccine to an at-risk employee?',
          options: ['5 days', '10 days', '14 days', '30 days'],
          correctAnswer: '10 days',
          explanation:
            'Under the BBP Standard, the hepatitis B vaccine must be offered within 10 days of initial assignment to duties with occupational exposure, at no cost to the employee.',
          difficulty: 2,
          tags: ['osha', 'bbp', 'hepatitis-b'],
        },
        {
          kind: 'question',
          id: 'd2-osha-q3',
          type: 'multiple-choice',
          prompt: 'When must the OSHA 300A annual summary be posted in the workplace?',
          options: [
            'January 1 through March 31',
            'February 1 through April 30',
            'January 1 through June 30',
            'Year-round',
          ],
          correctAnswer: 'February 1 through April 30',
          explanation:
            'The OSHA 300A summary must be posted in a conspicuous location in the workplace from February 1 through April 30 each year.',
          difficulty: 2,
          tags: ['osha', 'recordkeeping', '300a'],
        },
        {
          kind: 'question',
          id: 'd2-osha-q4',
          type: 'multiple-choice',
          prompt: 'How long must OSHA 300 Log records be retained?',
          options: ['1 year', '3 years', '5 years', '7 years'],
          correctAnswer: '5 years',
          explanation:
            'OSHA requires that Forms 300, 300A, and 301 be retained for 5 years following the end of the calendar year they cover.',
          difficulty: 1,
          tags: ['osha', 'recordkeeping', 'retention'],
        },
        {
          kind: 'question',
          id: 'd2-osha-q5',
          type: 'multiple-choice',
          prompt: 'Under which OSHA provision are ergonomic hazards enforced in healthcare, given there is no specific ergonomics standard?',
          options: [
            'Bloodborne Pathogens Standard',
            'General Duty Clause',
            'Hazard Communication Standard',
            'Respiratory Protection Standard',
          ],
          correctAnswer: 'General Duty Clause',
          explanation:
            'OSHA enforces ergonomic hazards under the General Duty Clause (Section 5(a)(1) of the OSH Act), which requires employers to provide a workplace free from recognized hazards.',
          difficulty: 2,
          tags: ['osha', 'ergonomics', 'general-duty'],
        },
        {
          kind: 'question',
          id: 'd2-osha-q6',
          type: 'true-false',
          prompt: 'OSHA is required to give hospitals at least 48 hours notice before conducting a workplace inspection.',
          correctAnswer: 'false',
          explanation:
            'OSHA inspections are generally unannounced. Advance notice is only given in very limited circumstances and is actually a criminal offense in most cases.',
          difficulty: 1,
          tags: ['osha', 'inspections'],
        },
        {
          kind: 'question',
          id: 'd2-osha-q7',
          type: 'true-false',
          prompt: 'Healthcare workers are five times more likely to experience workplace violence than workers in other industries.',
          correctAnswer: 'true',
          explanation:
            'According to OSHA data, healthcare workers face significantly elevated risks of workplace violence, with rates approximately five times higher than the general workforce.',
          difficulty: 1,
          tags: ['osha', 'workplace-violence'],
        },
        {
          kind: 'question',
          id: 'd2-osha-q8',
          type: 'fill-blank',
          prompt: 'The OSHA Exposure Control Plan for bloodborne pathogens must be reviewed and updated at least ___.',
          correctAnswer: 'annually',
          explanation:
            'The Bloodborne Pathogens Standard requires that the Exposure Control Plan be reviewed and updated at least annually to reflect changes in tasks, procedures, and technology.',
          difficulty: 1,
          tags: ['osha', 'bbp', 'exposure-control'],
        },
        {
          kind: 'question',
          id: 'd2-osha-q9',
          type: 'matching',
          prompt: 'Match each OSHA violation type with its description.',
          matchPairs: [
            { term: 'Willful', definition: 'Intentional disregard of OSHA requirements' },
            { term: 'Serious', definition: 'Substantial probability of death or serious harm' },
            { term: 'Repeated', definition: 'Same or similar violation found within 5 years' },
            { term: 'Failure to Abate', definition: 'Failure to correct a cited violation by the deadline' },
          ],
          correctAnswer: ['Willful', 'Serious', 'Repeated', 'Failure to Abate'],
          explanation:
            'OSHA categorizes violations by severity and intent, with willful and repeated violations carrying the highest penalties.',
          difficulty: 2,
          tags: ['osha', 'violations', 'penalties'],
        },
        {
          kind: 'question',
          id: 'd2-osha-q10',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a Bloodborne Pathogens Standard requirement or a Hazard Communication Standard requirement.',
          categories: [
            {
              name: 'Bloodborne Pathogens Standard',
              items: ['Exposure Control Plan', 'Hepatitis B vaccination', 'Sharps containers', 'Post-exposure follow-up'],
            },
            {
              name: 'Hazard Communication Standard',
              items: ['Safety Data Sheets', 'GHS-compliant labeling', 'Chemical hazard training'],
            },
          ],
          correctAnswer: ['Exposure Control Plan', 'Hepatitis B vaccination', 'Sharps containers', 'Post-exposure follow-up', 'Safety Data Sheets', 'GHS-compliant labeling', 'Chemical hazard training'],
          explanation:
            'The BBP Standard and HazCom Standard are distinct OSHA regulations addressing different workplace hazards in healthcare settings.',
          difficulty: 2,
          tags: ['osha', 'bbp', 'hazcom'],
        },
        {
          kind: 'question',
          id: 'd2-osha-q11',
          type: 'scenario',
          prompt: 'What is the most appropriate immediate action for the hospital to take?',
          scenarioContext:
            'A nurse sustains a needlestick injury while drawing blood from an HIV-positive patient. The nurse immediately washes the wound with soap and water and reports the incident to her supervisor.',
          correctAnswer: 'Initiate post-exposure evaluation and follow-up per the Exposure Control Plan, including offering PEP within hours',
          options: [
            'Document the incident on the OSHA 300 Log and file the case',
            'Initiate post-exposure evaluation and follow-up per the Exposure Control Plan, including offering PEP within hours',
            'Place the nurse on administrative leave pending investigation',
            'Report the incident to OSHA within 24 hours',
          ],
          explanation:
            'The BBP Standard requires immediate post-exposure evaluation and follow-up, including HIV post-exposure prophylaxis (PEP), which is most effective when started within hours of exposure.',
          difficulty: 3,
          tags: ['osha', 'bbp', 'needlestick', 'post-exposure'],
        },
        {
          kind: 'question',
          id: 'd2-osha-q12',
          type: 'multiple-choice',
          prompt: 'Which document must be readily accessible to employees during their work shift for every hazardous chemical in the workplace?',
          options: [
            'OSHA 300 Log',
            'Exposure Control Plan',
            'Safety Data Sheet (SDS)',
            'Material Safety Data Sheet (MSDS) — the old format',
          ],
          correctAnswer: 'Safety Data Sheet (SDS)',
          explanation:
            'Under the Hazard Communication Standard, Safety Data Sheets must be readily accessible to employees during their work shift for every hazardous chemical in their work area.',
          difficulty: 1,
          tags: ['osha', 'hazcom', 'sds'],
        },
      ],
    },
  ],
};
