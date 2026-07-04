import type { Topic } from '../../types';

export const infectionControlReg: Topic = {
  id: 'd2-infection-control-reg',
  domainId: 'regulatory-compliance',
  title: 'Infection Control Regulations & Reporting',
  description:
    'Understand CMS infection reporting requirements, HAI prevention mandates, antibiotic stewardship program requirements, and CDC NHSN reporting obligations.',
  lessons: [
    {
      id: 'd2-icr-learn',
      topicId: 'd2-infection-control-reg',
      title: 'Infection Control Regulations & Reporting',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd2-icr-s1',
          title: 'Regulatory Framework for Infection Control',
          content:
            'Hospital infection control is governed by a layered regulatory framework involving CMS Conditions of Participation, Joint Commission standards, state health department mandates, and CDC guidelines. CMS CoP §482.42 requires every hospital to have an active infection prevention and control program. These regulations work together to reduce healthcare-associated infections (HAIs), which affect approximately 1 in 31 hospital patients on any given day.',
          visual: {
            type: 'table',
            headers: ['Regulatory Body', 'Role in Infection Control'],
            rows: [
              ['CMS', 'CoP §482.42 mandates hospital infection control program'],
              ['Joint Commission', 'NPSG.07.01.01 requires hand hygiene compliance'],
              ['CDC', 'Provides evidence-based guidelines and NHSN reporting system'],
              ['State Health Depts', 'Mandate reportable disease notification and HAI reporting'],
              ['OSHA', 'Bloodborne pathogen and workplace exposure standards'],
            ],
          },
          keyTakeaway:
            'Infection control in hospitals is regulated by CMS, TJC, CDC, state agencies, and OSHA, each with specific requirements and focus areas.',
        },
        {
          kind: 'slide',
          id: 'd2-icr-s2',
          title: 'CMS Infection Control CoP (§482.42)',
          content:
            'Under §482.42, hospitals must maintain an active infection prevention and control program that provides a sanitary environment and prevents the transmission of infections. The program must include surveillance, prevention, and control activities. A designated infection preventionist (IP) must be qualified and have dedicated time for infection control duties. The hospital must also have an antibiotic stewardship program as of 2019.',
          visual: {
            type: 'list',
            items: [
              'Active surveillance for infections across all departments',
              'Designated, qualified infection preventionist required',
              'Written infection control policies and procedures',
              'Integration with QAPI program for data-driven improvement',
              'Antibiotic stewardship program required since 2019',
              'Must address construction and renovation infection risks',
              'Staff education on infection prevention practices',
            ],
          },
          keyTakeaway:
            'CMS §482.42 requires a comprehensive infection control program with a dedicated infection preventionist and antibiotic stewardship.',
        },
        {
          kind: 'slide',
          id: 'd2-icr-s3',
          title: 'Healthcare-Associated Infections (HAIs)',
          content:
            'HAIs are infections patients acquire during the course of receiving healthcare. The most common HAIs include central line-associated bloodstream infections (CLABSIs), catheter-associated urinary tract infections (CAUTIs), surgical site infections (SSIs), ventilator-associated pneumonia (VAP), and Clostridioides difficile infections. CMS links HAI rates to payment through value-based purchasing and the Hospital-Acquired Condition Reduction Program.',
          visual: {
            type: 'table',
            headers: ['HAI Type', 'Primary Prevention Strategy'],
            rows: [
              ['CLABSI', 'Central line insertion bundles, daily necessity review'],
              ['CAUTI', 'Nurse-driven catheter removal protocols, early removal'],
              ['SSI', 'Preoperative antibiotics, normothermia, glucose control'],
              ['VAP', 'Head-of-bed elevation, oral care, daily sedation vacations'],
              ['C. difficile', 'Antibiotic stewardship, contact precautions, environmental cleaning'],
            ],
          },
          keyTakeaway:
            'HAIs are preventable infections linked to CMS payment programs, with specific evidence-based bundles for each infection type.',
        },
        {
          kind: 'slide',
          id: 'd2-icr-s4',
          title: 'CDC NHSN Reporting',
          content:
            'The National Healthcare Safety Network (NHSN) is the CDC\'s surveillance system used by hospitals to track and report HAIs, antimicrobial use, and other safety data. CMS requires acute care hospitals to report specific HAI data through NHSN as a condition of payment under the Inpatient Quality Reporting (IQR) Program. Failure to report results in a 2% reduction in the annual payment update.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Required NHSN Reporting',
              items: [
                'CLABSI in ICUs',
                'CAUTI in ICUs',
                'SSI for select procedures',
                'MRSA bloodstream infections',
                'C. difficile infections',
                'Antimicrobial use data',
              ],
            },
            right: {
              label: 'Non-Reporting Consequences',
              items: [
                '2% reduction in annual payment update',
                'Public reporting on Hospital Compare',
                'Impacts Hospital Value-Based Purchasing score',
                'May affect accreditation standing',
              ],
            },
          },
          keyTakeaway:
            'CMS requires NHSN HAI reporting as a payment condition, with a 2% payment reduction for failure to report.',
        },
        {
          kind: 'slide',
          id: 'd2-icr-s5',
          title: 'Antibiotic Stewardship Requirements',
          content:
            'Since 2019, CMS requires all acute care hospitals to have an antibiotic stewardship program (ASP) as part of the Infection Control CoP. The program must include a leadership commitment, a physician or pharmacist leader, drug expertise, tracking antibiotic use and resistance, reporting data, education, and evidence-based guidelines. The Joint Commission also has specific antibiotic stewardship standards (MM.09.01.01).',
          visual: {
            type: 'list',
            items: [
              'Leadership commitment and organizational support',
              'Physician or pharmacist-led program',
              'Prospective audit and feedback mechanisms',
              'Tracking of antibiotic prescribing and resistance patterns',
              'Education for prescribers on appropriate use',
              'Formulary restrictions and preauthorization where appropriate',
              'Annual evaluation of program effectiveness',
            ],
            ordered: true,
          },
          keyTakeaway:
            'CMS mandates antibiotic stewardship programs with physician or pharmacist leadership, tracking, and evidence-based prescribing practices.',
        },
        {
          kind: 'slide',
          id: 'd2-icr-s6',
          title: 'State Reporting Requirements',
          content:
            'All states require hospitals to report certain communicable diseases to public health authorities, though specific reportable conditions vary by state. Many states also mandate HAI reporting beyond federal requirements. Reporting timelines range from immediately (for conditions like measles or meningococcal disease) to within a few days for less urgent conditions. Failure to report can result in state penalties and jeopardize licensure.',
          visual: {
            type: 'table',
            headers: ['Reporting Category', 'Typical Timeline', 'Examples'],
            rows: [
              ['Immediately reportable', 'Within hours', 'Measles, meningococcal disease, anthrax'],
              ['Urgently reportable', 'Within 24 hours', 'Pertussis, hepatitis A, E. coli O157'],
              ['Routinely reportable', 'Within 3-7 days', 'Hepatitis B/C, Lyme disease, salmonella'],
              ['HAI reporting', 'Quarterly or as required', 'CLABSI, CAUTI, SSI rates per state mandate'],
            ],
          },
          keyTakeaway:
            'State reporting timelines vary from immediate to weekly depending on disease severity, with additional HAI reporting mandates in many states.',
        },
        {
          kind: 'slide',
          id: 'd2-icr-s7',
          title: 'HAI-Linked Payment Programs',
          content:
            'CMS uses multiple payment programs to incentivize HAI reduction. The Hospital-Acquired Condition Reduction Program (HACRP) penalizes the worst-performing 25% of hospitals with a 1% payment reduction. The Hospital Value-Based Purchasing (VBP) Program includes HAI measures in its safety domain. Public reporting on Care Compare makes HAI rates transparent to consumers. These financial incentives have driven significant improvements in HAI prevention.',
          visual: {
            type: 'formula',
            expression: 'Financial Impact = HACRP Penalty (1%) + VBP Safety Domain Score + IQR Non-Reporting Penalty (2%)',
            variables: {
              'HACRP Penalty': 'Bottom 25% of hospitals lose 1% of Medicare payments',
              'VBP Safety Domain': 'HAI measures affect value-based purchasing bonus/penalty',
              'IQR Non-Reporting': '2% reduction for failing to report through NHSN',
            },
          },
          keyTakeaway:
            'CMS links HAI performance to payment through HACRP penalties, VBP scoring, and mandatory NHSN reporting requirements.',
        },
      ],
    },
    {
      id: 'd2-icr-practice',
      topicId: 'd2-infection-control-reg',
      title: 'Infection Control Regulations Practice Questions',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd2-icr-q1',
          type: 'multiple-choice',
          prompt: 'Which CMS Condition of Participation specifically addresses infection control?',
          options: ['§482.12', '§482.21', '§482.42', '§482.43'],
          correctAnswer: '§482.42',
          explanation:
            'CMS CoP §482.42 is the Infection Prevention and Control CoP, requiring hospitals to maintain an active infection prevention program.',
          difficulty: 2,
          tags: ['infection-control', 'cms', 'cops'],
        },
        {
          kind: 'question',
          id: 'd2-icr-q2',
          type: 'multiple-choice',
          prompt: 'What is the CDC surveillance system used by hospitals to report HAI data to CMS?',
          options: [
            'NEDSS (National Electronic Disease Surveillance System)',
            'NHSN (National Healthcare Safety Network)',
            'NNIS (National Nosocomial Infections Surveillance)',
            'ArboNET',
          ],
          correctAnswer: 'NHSN (National Healthcare Safety Network)',
          explanation:
            'NHSN is the CDC\'s system for tracking HAIs, antimicrobial use, and other safety data. CMS requires NHSN reporting as a condition of the IQR Program.',
          difficulty: 1,
          tags: ['infection-control', 'nhsn', 'cdc'],
        },
        {
          kind: 'question',
          id: 'd2-icr-q3',
          type: 'multiple-choice',
          prompt: 'What payment penalty does CMS impose on hospitals that fail to report HAI data through the Inpatient Quality Reporting Program?',
          options: [
            '1% reduction in annual payment update',
            '2% reduction in annual payment update',
            '3% reduction in annual payment update',
            '5% reduction in annual payment update',
          ],
          correctAnswer: '2% reduction in annual payment update',
          explanation:
            'Hospitals that fail to meet IQR Program reporting requirements, including NHSN HAI reporting, face a 2% reduction in their annual payment update.',
          difficulty: 2,
          tags: ['infection-control', 'cms', 'iqr', 'penalties'],
        },
        {
          kind: 'question',
          id: 'd2-icr-q4',
          type: 'multiple-choice',
          prompt: 'Since what year has CMS required hospitals to have an antibiotic stewardship program?',
          options: ['2015', '2017', '2019', '2021'],
          correctAnswer: '2019',
          explanation:
            'CMS finalized the requirement for antibiotic stewardship programs in acute care hospitals as part of the Infection Control CoP effective in 2019.',
          difficulty: 2,
          tags: ['infection-control', 'antibiotic-stewardship', 'cms'],
        },
        {
          kind: 'question',
          id: 'd2-icr-q5',
          type: 'multiple-choice',
          prompt: 'What percentage of hospitals are penalized under the Hospital-Acquired Condition Reduction Program (HACRP)?',
          options: ['Bottom 10%', 'Bottom 15%', 'Bottom 25%', 'Bottom 50%'],
          correctAnswer: 'Bottom 25%',
          explanation:
            'The HACRP penalizes the worst-performing 25% of hospitals with a 1% reduction in Medicare payments based on HAI and other safety measures.',
          difficulty: 2,
          tags: ['infection-control', 'hacrp', 'cms'],
        },
        {
          kind: 'question',
          id: 'd2-icr-q6',
          type: 'true-false',
          prompt: 'Approximately 1 in 31 hospital patients has at least one healthcare-associated infection on any given day.',
          correctAnswer: 'true',
          explanation:
            'According to CDC data, approximately 1 in 31 hospital patients has at least one HAI on any given day, highlighting the ongoing significance of infection prevention.',
          difficulty: 1,
          tags: ['infection-control', 'hai', 'statistics'],
        },
        {
          kind: 'question',
          id: 'd2-icr-q7',
          type: 'true-false',
          prompt: 'The Joint Commission standard for antibiotic stewardship is NPSG.07.01.01.',
          correctAnswer: 'false',
          explanation:
            'NPSG.07.01.01 addresses hand hygiene. The Joint Commission antibiotic stewardship standard is MM.09.01.01 (Medication Management chapter).',
          difficulty: 3,
          tags: ['infection-control', 'joint-commission', 'antibiotic-stewardship'],
        },
        {
          kind: 'question',
          id: 'd2-icr-q8',
          type: 'fill-blank',
          prompt: 'The primary prevention strategy for CAUTI is ___-driven catheter removal protocols.',
          correctAnswer: 'nurse',
          explanation:
            'Nurse-driven catheter removal protocols empower nurses to remove urinary catheters based on established criteria, reducing unnecessary catheter days and CAUTI risk.',
          difficulty: 1,
          tags: ['infection-control', 'cauti', 'prevention'],
        },
        {
          kind: 'question',
          id: 'd2-icr-q9',
          type: 'matching',
          prompt: 'Match each HAI type with its primary prevention bundle element.',
          matchPairs: [
            { term: 'CLABSI', definition: 'Central line insertion bundle and daily necessity review' },
            { term: 'CAUTI', definition: 'Nurse-driven catheter removal and early discontinuation' },
            { term: 'SSI', definition: 'Preoperative antibiotics and normothermia maintenance' },
            { term: 'C. difficile', definition: 'Antibiotic stewardship and contact precautions' },
          ],
          correctAnswer: ['CLABSI', 'CAUTI', 'SSI', 'C. difficile'],
          explanation:
            'Each HAI type has specific evidence-based prevention bundles that have been shown to significantly reduce infection rates when consistently implemented.',
          difficulty: 2,
          tags: ['infection-control', 'hai', 'prevention-bundles'],
        },
        {
          kind: 'question',
          id: 'd2-icr-q10',
          type: 'drag-drop',
          prompt: 'Categorize each reporting obligation as either a Federal/CMS requirement or a typical State requirement.',
          categories: [
            {
              name: 'Federal/CMS',
              items: ['NHSN HAI reporting', 'IQR Program data submission', 'Antibiotic use reporting'],
            },
            {
              name: 'State',
              items: ['Communicable disease notification', 'State-mandated HAI public reporting', 'Immediate reporting of measles cases'],
            },
          ],
          correctAnswer: ['NHSN HAI reporting', 'IQR Program data submission', 'Antibiotic use reporting', 'Communicable disease notification', 'State-mandated HAI public reporting', 'Immediate reporting of measles cases'],
          explanation:
            'Federal and state reporting obligations overlap but serve different purposes — CMS focuses on quality-linked payment while states focus on public health surveillance.',
          difficulty: 2,
          tags: ['infection-control', 'reporting', 'federal', 'state'],
        },
        {
          kind: 'question',
          id: 'd2-icr-q11',
          type: 'scenario',
          prompt: 'What is the most appropriate regulatory response to this situation?',
          scenarioContext:
            'A 400-bed hospital discovers a cluster of 8 MRSA bloodstream infections in the ICU over 2 weeks, well above its baseline rate. The infection preventionist has identified a possible common source related to central line care practices.',
          correctAnswer: 'Activate the infection control response, implement enhanced prevention measures, report through NHSN, and conduct a root cause analysis',
          options: [
            'Report to OSHA as a workplace hazard and await their investigation',
            'Wait until the quarterly NHSN reporting deadline to include the data',
            'Activate the infection control response, implement enhanced prevention measures, report through NHSN, and conduct a root cause analysis',
            'Close the ICU to new admissions until the state health department investigates',
          ],
          explanation:
            'An infection cluster requires immediate activation of the infection control response plan, enhanced prevention measures, timely NHSN reporting, and root cause analysis to identify and address the source.',
          difficulty: 3,
          tags: ['infection-control', 'outbreak-response', 'mrsa'],
        },
        {
          kind: 'question',
          id: 'd2-icr-q12',
          type: 'multiple-choice',
          prompt: 'Which of the following is a required element of a CMS-compliant antibiotic stewardship program?',
          options: [
            'Mandatory infectious disease consultation for all antibiotic orders',
            'Complete ban on broad-spectrum antibiotic use',
            'Tracking of antibiotic prescribing patterns and resistance data',
            'Pharmacist approval required before any antibiotic is dispensed',
          ],
          correctAnswer: 'Tracking of antibiotic prescribing patterns and resistance data',
          explanation:
            'CMS requires antibiotic stewardship programs to track prescribing patterns and resistance data as one of the core elements, along with leadership support, expertise, education, and reporting.',
          difficulty: 2,
          tags: ['infection-control', 'antibiotic-stewardship', 'cms'],
        },
      ],
    },
  ],
};
