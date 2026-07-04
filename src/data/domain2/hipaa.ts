import type { Topic } from '../../types';

export const hipaa: Topic = {
  id: 'd2-hipaa',
  domainId: 'regulatory-compliance',
  title: 'HIPAA Privacy & Security Compliance',
  description:
    'Master HIPAA fundamentals including PHI protections, minimum necessary standard, breach notification rule, security rule safeguards, business associate agreements, and patient access rights.',
  lessons: [
    {
      id: 'd2-hipaa-learn',
      topicId: 'd2-hipaa',
      title: 'HIPAA Privacy & Security Compliance',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd2-hipaa-s1',
          title: 'HIPAA Overview & Covered Entities',
          content:
            'The Health Insurance Portability and Accountability Act (HIPAA) of 1996 establishes national standards for protecting patient health information. HIPAA applies to covered entities: health plans, healthcare clearinghouses, and healthcare providers who transmit health information electronically. The law includes the Privacy Rule, Security Rule, Breach Notification Rule, and Enforcement Rule.',
          visual: {
            type: 'list',
            items: [
              'Enacted in 1996, expanded by HITECH Act of 2009',
              'Covered entities: health plans, clearinghouses, providers',
              'Business associates also subject to HIPAA requirements',
              'Privacy Rule — governs use and disclosure of PHI',
              'Security Rule — protects electronic PHI (ePHI)',
              'Enforced by HHS Office for Civil Rights (OCR)',
            ],
          },
          keyTakeaway:
            'HIPAA establishes national standards for PHI protection and applies to covered entities and their business associates.',
        },
        {
          kind: 'slide',
          id: 'd2-hipaa-s2',
          title: 'Protected Health Information (PHI)',
          content:
            'PHI is any individually identifiable health information held or transmitted by a covered entity. This includes demographic data, medical records, billing information, and any data that can identify a patient. HIPAA defines 18 specific identifiers that make health information individually identifiable. De-identified data that has had all 18 identifiers removed is not subject to HIPAA restrictions.',
          visual: {
            type: 'table',
            headers: ['PHI Identifier', 'Examples'],
            rows: [
              ['Names', 'Full name, maiden name'],
              ['Geographic data', 'Address, zip code (first 3 digits if population <20,000)'],
              ['Dates', 'Birth date, admission date, discharge date'],
              ['Contact information', 'Phone numbers, fax numbers, email addresses'],
              ['ID numbers', 'SSN, MRN, health plan number, account numbers'],
              ['Biometric data', 'Fingerprints, voiceprints, photos'],
            ],
          },
          keyTakeaway:
            'PHI includes any of 18 specific identifiers linked to health information; removing all 18 creates de-identified data exempt from HIPAA.',
        },
        {
          kind: 'slide',
          id: 'd2-hipaa-s3',
          title: 'Minimum Necessary Standard',
          content:
            'The minimum necessary standard requires covered entities to limit PHI use, disclosure, and requests to the minimum amount needed to accomplish the intended purpose. This applies to internal uses, routine disclosures, and requests for PHI from other entities. Exceptions include disclosures for treatment purposes, disclosures to the individual, and disclosures required by law.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Minimum Necessary Applies',
              items: [
                'Payment and operations disclosures',
                'Internal access by workforce members',
                'Requests to other covered entities',
                'Research purposes',
              ],
            },
            right: {
              label: 'Exceptions (Full Record OK)',
              items: [
                'Treatment purposes between providers',
                'Disclosures to the patient themselves',
                'Required by law or court order',
                'HHS investigations and enforcement',
              ],
            },
          },
          keyTakeaway:
            'The minimum necessary standard limits PHI access to what is needed for the task, with key exceptions for treatment and legal requirements.',
        },
        {
          kind: 'slide',
          id: 'd2-hipaa-s4',
          title: 'Breach Notification Rule',
          content:
            'A breach is the unauthorized acquisition, access, use, or disclosure of unsecured PHI. When a breach occurs, covered entities must notify affected individuals within 60 days of discovery. Breaches affecting 500+ individuals in a jurisdiction require immediate notification to prominent media outlets and to HHS. Breaches affecting fewer than 500 individuals are logged and reported to HHS annually.',
          visual: {
            type: 'table',
            headers: ['Breach Size', 'Individual Notice', 'HHS Notification', 'Media Notice'],
            rows: [
              ['500+ in a state', 'Within 60 days', 'Within 60 days', 'Required — prominent media'],
              ['Under 500', 'Within 60 days', 'Annual log submission', 'Not required'],
            ],
          },
          keyTakeaway:
            'Breach notification requires individual notice within 60 days, with additional media and expedited HHS reporting for large breaches.',
        },
        {
          kind: 'slide',
          id: 'd2-hipaa-s5',
          title: 'Security Rule Safeguards',
          content:
            'The Security Rule requires covered entities to implement administrative, physical, and technical safeguards to protect electronic PHI (ePHI). Administrative safeguards include risk analysis and workforce training. Physical safeguards cover facility access controls and workstation security. Technical safeguards address access controls, encryption, and audit controls.',
          visual: {
            type: 'table',
            headers: ['Safeguard Type', 'Examples'],
            rows: [
              ['Administrative', 'Risk analysis, security officer designation, workforce training, contingency plans'],
              ['Physical', 'Facility access controls, workstation use policies, device and media controls'],
              ['Technical', 'Access controls, audit controls, integrity controls, transmission security/encryption'],
            ],
          },
          keyTakeaway:
            'The Security Rule mandates three categories of safeguards — administrative, physical, and technical — to protect ePHI.',
        },
        {
          kind: 'slide',
          id: 'd2-hipaa-s6',
          title: 'Business Associate Agreements (BAAs)',
          content:
            'A business associate (BA) is any entity that creates, receives, maintains, or transmits PHI on behalf of a covered entity. Before sharing PHI, the covered entity must execute a Business Associate Agreement (BAA) that specifies permitted uses, required safeguards, and breach notification obligations. The HITECH Act made business associates directly liable for HIPAA compliance.',
          visual: {
            type: 'list',
            items: [
              'Common BAs: IT vendors, billing companies, cloud storage providers, shredding services',
              'BAA must specify permitted and required uses of PHI',
              'BA must implement appropriate safeguards',
              'BA must report breaches to the covered entity',
              'HITECH Act (2009) made BAs directly liable for violations',
              'Subcontractors of BAs also require BAAs',
            ],
          },
          keyTakeaway:
            'Business Associate Agreements are legally required before sharing PHI with any vendor or partner that handles patient data.',
        },
        {
          kind: 'slide',
          id: 'd2-hipaa-s7',
          title: 'Patient Access Rights & HIPAA Enforcement',
          content:
            'Under HIPAA, patients have the right to access, inspect, and obtain a copy of their medical records within 30 days of a request (one 30-day extension permitted). Patients can request amendments and receive an accounting of disclosures. HIPAA violations carry tiered civil monetary penalties ranging from $100 to $50,000+ per violation, with annual caps. Criminal penalties can reach $250,000 and 10 years imprisonment.',
          visual: {
            type: 'table',
            headers: ['Penalty Tier', 'Knowledge Level', 'Per Violation', 'Annual Maximum'],
            rows: [
              ['Tier 1', 'Did not know / would not have known', '$100 – $50,000', '$25,000'],
              ['Tier 2', 'Reasonable cause, not willful neglect', '$1,000 – $50,000', '$100,000'],
              ['Tier 3', 'Willful neglect, corrected within 30 days', '$10,000 – $50,000', '$250,000'],
              ['Tier 4', 'Willful neglect, not corrected', '$50,000+', '$1,500,000'],
            ],
          },
          keyTakeaway:
            'Patients have a right to access records within 30 days, and HIPAA violations carry tiered penalties up to $1.5 million annually.',
        },
        {
          kind: 'slide',
          id: 'd2-hipaa-s8',
          title: 'HITECH Act & Meaningful Use Impact',
          content:
            'The HITECH Act of 2009 strengthened HIPAA enforcement by extending direct liability to business associates, increasing penalty amounts, and mandating breach notification. It also promoted the adoption of electronic health records through the Meaningful Use program. HITECH required HHS to conduct periodic audits of covered entities and business associates for HIPAA compliance.',
          visual: {
            type: 'formula',
            expression: 'HITECH = Extended Liability + Increased Penalties + Breach Notification Mandate + EHR Incentives',
            variables: {
              'Extended Liability': 'Business associates directly liable for HIPAA violations',
              'Increased Penalties': 'Higher civil and criminal penalty amounts',
              'Breach Notification Mandate': 'Required notification for all PHI breaches',
              'EHR Incentives': 'Meaningful Use program for EHR adoption',
            },
          },
          keyTakeaway:
            'The HITECH Act significantly strengthened HIPAA by extending BA liability, increasing penalties, and mandating breach notification.',
        },
      ],
    },
    {
      id: 'd2-hipaa-practice',
      topicId: 'd2-hipaa',
      title: 'HIPAA Compliance Practice Questions',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd2-hipaa-q1',
          type: 'multiple-choice',
          prompt: 'How many identifiers does HIPAA define that make health information individually identifiable?',
          options: ['12', '15', '18', '21'],
          correctAnswer: '18',
          explanation:
            'HIPAA defines 18 specific identifiers (names, dates, SSN, etc.) that make health information individually identifiable as PHI.',
          difficulty: 1,
          tags: ['hipaa', 'phi', 'identifiers'],
        },
        {
          kind: 'question',
          id: 'd2-hipaa-q2',
          type: 'multiple-choice',
          prompt: 'Within how many days must a covered entity notify affected individuals of a breach?',
          options: ['30 days', '45 days', '60 days', '90 days'],
          correctAnswer: '60 days',
          explanation:
            'The Breach Notification Rule requires covered entities to notify affected individuals without unreasonable delay and no later than 60 days from discovery of the breach.',
          difficulty: 1,
          tags: ['hipaa', 'breach-notification'],
        },
        {
          kind: 'question',
          id: 'd2-hipaa-q3',
          type: 'multiple-choice',
          prompt: 'Which of the following is an exception to the minimum necessary standard?',
          options: [
            'Insurance claims processing',
            'Disclosures for treatment purposes between providers',
            'Quality improvement data requests',
            'Research data access',
          ],
          correctAnswer: 'Disclosures for treatment purposes between providers',
          explanation:
            'Treatment-related disclosures between providers are exempt from the minimum necessary standard, allowing full record sharing when needed for patient care.',
          difficulty: 2,
          tags: ['hipaa', 'minimum-necessary'],
        },
        {
          kind: 'question',
          id: 'd2-hipaa-q4',
          type: 'multiple-choice',
          prompt: 'Which federal agency enforces HIPAA?',
          options: [
            'CMS (Centers for Medicare & Medicaid Services)',
            'FDA (Food and Drug Administration)',
            'HHS Office for Civil Rights (OCR)',
            'OIG (Office of Inspector General)',
          ],
          correctAnswer: 'HHS Office for Civil Rights (OCR)',
          explanation:
            'The HHS Office for Civil Rights (OCR) is responsible for enforcing HIPAA Privacy and Security Rules through investigations, audits, and penalty assessments.',
          difficulty: 1,
          tags: ['hipaa', 'enforcement', 'ocr'],
        },
        {
          kind: 'question',
          id: 'd2-hipaa-q5',
          type: 'multiple-choice',
          prompt: 'What threshold triggers the requirement for media notification of a PHI breach?',
          options: [
            '100 individuals in a state',
            '250 individuals in a state',
            '500 individuals in a state or jurisdiction',
            '1,000 individuals nationwide',
          ],
          correctAnswer: '500 individuals in a state or jurisdiction',
          explanation:
            'Breaches affecting 500 or more individuals in a single state or jurisdiction require notification to prominent media outlets serving that area.',
          difficulty: 2,
          tags: ['hipaa', 'breach-notification', 'media'],
        },
        {
          kind: 'question',
          id: 'd2-hipaa-q6',
          type: 'true-false',
          prompt: 'Under HIPAA, patients have the right to obtain a copy of their medical records within 30 days of request.',
          correctAnswer: 'true',
          explanation:
            'HIPAA grants patients the right to access and obtain copies of their medical records within 30 days, with one permitted 30-day extension.',
          difficulty: 1,
          tags: ['hipaa', 'patient-access-rights'],
        },
        {
          kind: 'question',
          id: 'd2-hipaa-q7',
          type: 'true-false',
          prompt: 'Business associates were first made directly liable for HIPAA compliance under the original 1996 HIPAA law.',
          correctAnswer: 'false',
          explanation:
            'Business associates became directly liable for HIPAA compliance under the HITECH Act of 2009, not the original 1996 HIPAA legislation.',
          difficulty: 2,
          tags: ['hipaa', 'hitech', 'business-associates'],
        },
        {
          kind: 'question',
          id: 'd2-hipaa-q8',
          type: 'fill-blank',
          prompt: 'The three categories of safeguards required by the HIPAA Security Rule are administrative, physical, and ___.',
          correctAnswer: 'technical',
          explanation:
            'The Security Rule requires three types of safeguards: administrative (policies, training), physical (facility access, workstations), and technical (encryption, access controls).',
          difficulty: 1,
          tags: ['hipaa', 'security-rule', 'safeguards'],
        },
        {
          kind: 'question',
          id: 'd2-hipaa-q9',
          type: 'matching',
          prompt: 'Match each HIPAA component with its primary function.',
          matchPairs: [
            { term: 'Privacy Rule', definition: 'Governs the use and disclosure of PHI' },
            { term: 'Security Rule', definition: 'Protects electronic PHI through safeguards' },
            { term: 'Breach Notification Rule', definition: 'Requires notification when unsecured PHI is compromised' },
            { term: 'Enforcement Rule', definition: 'Establishes investigation procedures and penalty structures' },
          ],
          correctAnswer: ['Privacy Rule', 'Security Rule', 'Breach Notification Rule', 'Enforcement Rule'],
          explanation:
            'HIPAA consists of distinct but interconnected rules, each addressing a specific aspect of health information protection and enforcement.',
          difficulty: 2,
          tags: ['hipaa', 'rules'],
        },
        {
          kind: 'question',
          id: 'd2-hipaa-q10',
          type: 'drag-drop',
          prompt: 'Categorize each safeguard as either Administrative, Physical, or Technical under the HIPAA Security Rule.',
          categories: [
            {
              name: 'Administrative',
              items: ['Risk analysis', 'Workforce training', 'Security officer designation'],
            },
            {
              name: 'Physical',
              items: ['Facility access controls', 'Workstation security'],
            },
            {
              name: 'Technical',
              items: ['Encryption', 'Audit controls', 'Access controls'],
            },
          ],
          correctAnswer: ['Risk analysis', 'Workforce training', 'Security officer designation', 'Facility access controls', 'Workstation security', 'Encryption', 'Audit controls', 'Access controls'],
          explanation:
            'Each safeguard category protects ePHI differently: administrative through policies, physical through environment controls, and technical through technology solutions.',
          difficulty: 2,
          tags: ['hipaa', 'security-rule', 'safeguards'],
        },
        {
          kind: 'question',
          id: 'd2-hipaa-q11',
          type: 'scenario',
          prompt: 'An IT analyst discovers that a hospital laptop containing unencrypted ePHI for 750 patients was stolen from an employee\'s car. What notifications are required?',
          scenarioContext:
            'The laptop was reported stolen two days ago. The patients are spread across three states. The hospital has confirmed that the data was not encrypted.',
          correctAnswer: 'Notify all 750 affected individuals within 60 days, report to HHS within 60 days, and notify prominent media in each state where 500+ individuals are affected',
          options: [
            'Notify only HHS; individual notification is optional for theft',
            'Notify all 750 affected individuals within 60 days, report to HHS within 60 days, and notify prominent media in each state where 500+ individuals are affected',
            'Notify all individuals within 30 days and submit annual log to HHS',
            'No notification required because the breach was caused by theft, not employee negligence',
          ],
          explanation:
            'Since 750 individuals are affected and the data was unencrypted, individual notification (within 60 days), HHS notification (within 60 days), and media notification in any state with 500+ affected individuals are all required.',
          difficulty: 3,
          tags: ['hipaa', 'breach-notification', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd2-hipaa-q12',
          type: 'multiple-choice',
          prompt: 'What is the maximum annual penalty for Tier 4 HIPAA violations (willful neglect, not corrected)?',
          options: ['$25,000', '$100,000', '$250,000', '$1,500,000'],
          correctAnswer: '$1,500,000',
          explanation:
            'Tier 4 violations involving willful neglect that is not corrected carry penalties of $50,000+ per violation with an annual maximum of $1,500,000 (statutory cap, before annual inflation adjustment; HHS adjusts these amounts for inflation each year).',
          difficulty: 3,
          tags: ['hipaa', 'penalties', 'enforcement'],
        },
      ],
    },
  ],
};
