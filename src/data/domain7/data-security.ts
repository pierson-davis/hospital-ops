import type { Topic } from '../../types';

export const dataSecurity: Topic = {
  id: 'd7-data-security',
  domainId: 'facilities-technology',
  title: 'Cybersecurity & Data Protection',
  description:
    'Network security (segmentation, firewalls), ransomware prevention/response, incident response plans, HITECH Act security requirements, medical device security, phishing prevention, and business continuity/disaster recovery (BC/DR).',
  lessons: [
    {
      id: 'd7-ds-learn',
      topicId: 'd7-data-security',
      title: 'Cybersecurity & Data Protection',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd7-ds-s1',
          title: 'Healthcare Cybersecurity Landscape',
          content:
            'Healthcare is one of the most targeted industries for cyberattacks due to the high value of protected health information (PHI) and the critical nature of hospital operations. A stolen health record is worth 10-40 times more than a stolen credit card number on the dark web. The average cost of a healthcare data breach exceeds $10 million. Hospitals face unique challenges: 24/7 operations, legacy systems, thousands of connected medical devices, and a workforce primarily focused on patient care rather than cybersecurity.',
          visual: {
            type: 'list',
            items: [
              'Ransomware: encrypts data and demands payment for decryption',
              'Phishing: deceptive emails designed to steal credentials or install malware',
              'Insider threats: unauthorized access by employees or contractors',
              'Medical device vulnerabilities: unpatched devices on clinical networks',
              'Supply chain attacks: compromised vendor software or connections',
            ],
          },
          keyTakeaway:
            'Healthcare is a top cyberattack target; the average breach costs over $10 million, driven by the high value of PHI and operational complexity.',
        },
        {
          kind: 'slide',
          id: 'd7-ds-s2',
          title: 'Network Security: Segmentation & Firewalls',
          content:
            'Network segmentation divides the hospital network into isolated zones (VLANs or subnets) so that a breach in one area cannot easily spread to others. Critical segments include clinical systems, medical devices, guest Wi-Fi, administrative systems, and building management. Firewalls enforce access rules between segments. A zero-trust architecture verifies every user and device before granting access, regardless of network location.',
          visual: {
            type: 'table',
            headers: ['Network Segment', 'Contains', 'Security Level'],
            rows: [
              ['Clinical Network', 'EHR, CPOE, clinical workstations', 'Highest — restricted access, encrypted'],
              ['Medical Device Network', 'Infusion pumps, monitors, imaging', 'High — isolated from internet, monitored'],
              ['Administrative Network', 'Email, HR, finance systems', 'Moderate — standard enterprise security'],
              ['Guest Network', 'Patient and visitor Wi-Fi', 'Lowest — isolated from all other segments'],
            ],
          },
          keyTakeaway:
            'Network segmentation isolates clinical, device, administrative, and guest networks to contain breaches and protect critical systems.',
        },
        {
          kind: 'slide',
          id: 'd7-ds-s3',
          title: 'Ransomware Prevention & Response',
          content:
            'Ransomware attacks on hospitals can shut down EHR systems, divert ambulances, and delay surgeries — directly threatening patient safety. Prevention requires a defense-in-depth approach: email filtering, endpoint detection and response (EDR), regular patching, network segmentation, and immutable backups. Response procedures must be pre-planned and rehearsed: isolate affected systems, activate the incident response team, notify law enforcement (FBI/CISA), and begin recovery from clean backups.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Prevention Measures',
              items: [
                'Email filtering and anti-phishing tools',
                'Endpoint detection and response (EDR)',
                'Regular patching and vulnerability management',
                'Immutable, air-gapped backup copies',
              ],
            },
            right: {
              label: 'Response Actions',
              items: [
                'Isolate affected systems immediately',
                'Activate incident response team',
                'Notify FBI/CISA and legal counsel',
                'Restore from verified clean backups',
              ],
            },
          },
          keyTakeaway:
            'Ransomware defense requires both prevention (filtering, patching, immutable backups) and pre-planned response (isolation, notification, recovery).',
        },
        {
          kind: 'slide',
          id: 'd7-ds-s4',
          title: 'HITECH Act & Security Requirements',
          content:
            'The HITECH Act (2009) strengthened HIPAA security requirements and established breach notification rules. It expanded the definition of business associates, increased civil and criminal penalties for violations, and required notification of individuals affected by breaches involving more than 500 records. The HHS Office for Civil Rights (OCR) enforces HITECH through audits and investigations. Annual security risk assessments are a foundational requirement that many hospitals fail to complete adequately.',
          visual: {
            type: 'list',
            items: [
              'Breach notification: individuals must be notified within 60 days',
              'Breaches affecting 500+ individuals must be reported to HHS and media',
              'Business associates are directly liable for HIPAA compliance',
              'Penalties range from $100 to $50,000 per violation (up to $1.5M per year per category)',
              'Annual security risk assessment is required',
              'Encryption of PHI at rest and in transit is an addressable safeguard',
            ],
          },
          keyTakeaway:
            'HITECH strengthened HIPAA enforcement with breach notification requirements, increased penalties, and direct business associate liability.',
        },
        {
          kind: 'slide',
          id: 'd7-ds-s5',
          title: 'Medical Device Security',
          content:
            'Connected medical devices (IoMT — Internet of Medical Things) represent a significant cybersecurity challenge. Many devices run legacy operating systems that cannot be patched, have default passwords that cannot be changed, and were not designed with security in mind. A compromised medical device could alter patient data, disrupt treatment delivery, or serve as a gateway to the broader hospital network. The FDA now requires cybersecurity documentation in premarket device submissions.',
          visual: {
            type: 'table',
            headers: ['Device Security Challenge', 'Risk', 'Mitigation'],
            rows: [
              ['Legacy operating systems', 'Unpatched vulnerabilities', 'Network isolation, compensating controls'],
              ['Default credentials', 'Unauthorized access', 'Change defaults where possible, monitor access'],
              ['Lack of encryption', 'Data interception', 'Encrypted network segments, VPN tunnels'],
              ['No update mechanism', 'Persistent vulnerabilities', 'Virtual patching via network firewall rules'],
            ],
          },
          keyTakeaway:
            'Medical devices require network isolation and compensating controls because many cannot be patched or updated like standard IT systems.',
        },
        {
          kind: 'slide',
          id: 'd7-ds-s6',
          title: 'Phishing Prevention & Security Awareness',
          content:
            'Phishing is the most common initial attack vector in healthcare breaches. Security awareness training must be ongoing, not just annual, and should include simulated phishing campaigns to test and reinforce employee vigilance. Multi-factor authentication (MFA) is the single most effective technical control against credential-based attacks. A strong security culture empowers staff to report suspicious emails without fear of blame.',
          visual: {
            type: 'list',
            items: [
              'Regular phishing simulation campaigns with follow-up training',
              'Multi-factor authentication (MFA) on all remote and privileged access',
              'Clear reporting process: one-click phishing report button in email client',
              'Role-based training: targeted content for high-risk roles (executives, finance)',
              'Recognition program: reward staff who report suspicious activity',
            ],
          },
          keyTakeaway:
            'Phishing is the top attack vector; MFA is the most effective technical control, and ongoing simulation training builds a security-aware culture.',
        },
        {
          kind: 'slide',
          id: 'd7-ds-s7',
          title: 'Business Continuity & Disaster Recovery (BC/DR)',
          content:
            'Business Continuity (BC) ensures that critical operations continue during a disruption, while Disaster Recovery (DR) focuses on restoring IT systems after an outage. BC/DR planning requires identifying critical systems, defining recovery time objectives (RTO) and recovery point objectives (RPO), establishing backup strategies, and conducting regular testing. For hospitals, EHR downtime procedures are a critical component of the BC plan.',
          visual: {
            type: 'formula',
            expression: 'Data Loss Window = Current Time - Last Backup (RPO)',
            variables: {
              RPO: 'Recovery Point Objective — maximum acceptable data loss measured in time',
              RTO: 'Recovery Time Objective — maximum acceptable time to restore system functionality',
              'Data Loss Window': 'Amount of data at risk between the last backup and the incident',
            },
          },
          keyTakeaway:
            'BC/DR planning defines RTO (time to restore) and RPO (acceptable data loss) for critical systems, with regular testing to validate recovery capability.',
        },
      ],
    },
    {
      id: 'd7-ds-practice',
      topicId: 'd7-data-security',
      title: 'Cybersecurity & Data Protection Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd7-ds-q1',
          type: 'multiple-choice',
          prompt: 'What is the most common initial attack vector in healthcare data breaches?',
          options: ['Phishing', 'Physical theft of laptops', 'USB drive malware', 'SQL injection'],
          correctAnswer: 'Phishing',
          explanation:
            'Phishing — deceptive emails designed to steal credentials or install malware — is consistently the most common initial attack vector in healthcare breaches, making email security and user training critical defenses.',
          difficulty: 1,
          tags: ['phishing', 'attack-vectors', 'breaches'],
        },
        {
          kind: 'question',
          id: 'd7-ds-q2',
          type: 'multiple-choice',
          prompt: 'What is the single most effective technical control against credential-based cyberattacks?',
          options: [
            'Multi-factor authentication (MFA)',
            'Complex password requirements',
            'Quarterly password changes',
            'Biometric screening at building entrance',
          ],
          correctAnswer: 'Multi-factor authentication (MFA)',
          explanation:
            'MFA requires users to provide two or more verification factors, making stolen credentials alone insufficient for unauthorized access. It is widely recognized as the most effective technical control against credential-based attacks.',
          difficulty: 1,
          tags: ['mfa', 'authentication', 'controls'],
        },
        {
          kind: 'question',
          id: 'd7-ds-q3',
          type: 'multiple-choice',
          prompt: 'What does network segmentation accomplish in a hospital cybersecurity program?',
          options: [
            'Isolates network zones so a breach in one area cannot easily spread to others',
            'Eliminates the need for firewalls between network zones',
            'Encrypts all data transmitted across the network',
            'Prevents employees from connecting personal devices',
          ],
          correctAnswer: 'Isolates network zones so a breach in one area cannot easily spread to others',
          explanation:
            'Network segmentation divides the hospital network into isolated zones (clinical, device, administrative, guest) with firewall rules controlling traffic between them, containing the blast radius of any breach.',
          difficulty: 2,
          tags: ['network-segmentation', 'firewalls', 'architecture'],
        },
        {
          kind: 'question',
          id: 'd7-ds-q4',
          type: 'multiple-choice',
          prompt: 'Under HITECH, within how many days must individuals be notified of a breach of their PHI?',
          options: ['30 days', '60 days', '90 days', '120 days'],
          correctAnswer: '60 days',
          explanation:
            'The HITECH Act requires covered entities to notify affected individuals of a breach of unsecured PHI without unreasonable delay and no later than 60 days from the date of discovery.',
          difficulty: 2,
          tags: ['hitech', 'breach-notification', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd7-ds-q5',
          type: 'multiple-choice',
          prompt: 'What is the primary cybersecurity challenge with connected medical devices (IoMT)?',
          options: [
            'Many run legacy systems that cannot be patched or updated',
            'They consume too much network bandwidth',
            'They are too expensive to replace',
            'They do not generate useful clinical data',
          ],
          correctAnswer: 'Many run legacy systems that cannot be patched or updated',
          explanation:
            'Many connected medical devices run legacy operating systems with known vulnerabilities that cannot be patched. This requires compensating controls such as network isolation and virtual patching through firewall rules.',
          difficulty: 2,
          tags: ['medical-devices', 'iomt', 'legacy-systems'],
        },
        {
          kind: 'question',
          id: 'd7-ds-q6',
          type: 'true-false',
          prompt: 'Under HITECH, business associates are directly liable for HIPAA security compliance.',
          correctAnswer: 'true',
          explanation:
            'The HITECH Act extended direct HIPAA liability to business associates, meaning they face the same civil and criminal penalties as covered entities for security violations.',
          difficulty: 2,
          tags: ['hitech', 'business-associates', 'liability'],
        },
        {
          kind: 'question',
          id: 'd7-ds-q7',
          type: 'true-false',
          prompt: 'Paying a ransomware demand guarantees that the hospital will receive working decryption keys and that data will not be further exploited.',
          correctAnswer: 'false',
          explanation:
            'Paying ransom does not guarantee data recovery or prevent future exploitation. FBI and CISA advise against paying ransoms, as it funds criminal operations and there is no guarantee of receiving working decryption keys.',
          difficulty: 1,
          tags: ['ransomware', 'incident-response', 'fbi'],
        },
        {
          kind: 'question',
          id: 'd7-ds-q8',
          type: 'fill-blank',
          prompt: 'Breaches affecting ____ or more individuals must be reported to both HHS and the media under HITECH.',
          correctAnswer: '500',
          explanation:
            'HITECH requires that breaches involving 500 or more individuals be reported to HHS OCR and prominent media outlets in the affected state or jurisdiction, in addition to individual notification.',
          difficulty: 2,
          tags: ['hitech', 'breach-notification', 'threshold'],
        },
        {
          kind: 'question',
          id: 'd7-ds-q9',
          type: 'matching',
          prompt: 'Match each cybersecurity term with its correct definition.',
          matchPairs: [
            { term: 'RPO', definition: 'Maximum acceptable data loss measured in time' },
            { term: 'RTO', definition: 'Maximum acceptable time to restore system functionality' },
            { term: 'EDR', definition: 'Endpoint detection and response for threat monitoring' },
            { term: 'Zero Trust', definition: 'Verifies every user and device before granting access' },
          ],
          correctAnswer: ['RPO', 'RTO', 'EDR', 'Zero Trust'],
          explanation:
            'Understanding these cybersecurity concepts is essential for developing and evaluating hospital security and business continuity programs.',
          difficulty: 2,
          tags: ['definitions', 'bc-dr', 'security-concepts'],
        },
        {
          kind: 'question',
          id: 'd7-ds-q10',
          type: 'drag-drop',
          prompt: 'Categorize each action as either a ransomware prevention measure or a ransomware response action.',
          categories: [
            {
              name: 'Prevention Measure',
              items: ['Deploy endpoint detection and response (EDR)', 'Maintain immutable air-gapped backups', 'Implement email filtering'],
            },
            {
              name: 'Response Action',
              items: ['Isolate affected systems from the network', 'Notify FBI/CISA and legal counsel', 'Restore from verified clean backups'],
            },
          ],
          correctAnswer: ['Prevention Measure', 'Response Action'],
          explanation:
            'Effective ransomware defense requires both proactive prevention measures and pre-planned response actions that can be executed rapidly.',
          difficulty: 2,
          tags: ['ransomware', 'prevention', 'response'],
        },
        {
          kind: 'question',
          id: 'd7-ds-q11',
          type: 'scenario',
          prompt:
            'What should the CISO direct as the first response action?',
          scenarioContext:
            'At 3:00 AM on a Saturday, the hospital\'s Security Operations Center (SOC) detects ransomware encrypting files on servers in the clinical network. The EHR is still operational but multiple file shares containing clinical documents are being encrypted. The attack appears to be spreading laterally across the network. Approximately 15% of servers are affected so far.',
          options: [
            'Immediately isolate affected network segments to stop lateral spread and activate the incident response plan',
            'Shut down the entire hospital network including the EHR',
            'Contact the ransomware operators to negotiate payment terms',
            'Wait until Monday morning when the full IT team is available',
          ],
          correctAnswer: 'Immediately isolate affected network segments to stop lateral spread and activate the incident response plan',
          explanation:
            'The priority is containing the spread by isolating affected network segments while preserving unaffected systems (including the still-operational EHR). Shutting down everything would be unnecessarily disruptive, waiting would allow full encryption, and negotiating payment is premature and inadvisable.',
          difficulty: 3,
          tags: ['scenario', 'ransomware', 'incident-response', 'decision-making'],
        },
        {
          kind: 'question',
          id: 'd7-ds-q12',
          type: 'multiple-choice',
          prompt: 'What is the approximate average cost of a healthcare data breach?',
          options: [
            'Over $10 million',
            'Approximately $1 million',
            'Under $500,000',
            'Approximately $5 million',
          ],
          correctAnswer: 'Over $10 million',
          explanation:
            'According to industry reports, the average cost of a healthcare data breach consistently exceeds $10 million, making healthcare the most expensive industry for data breaches for over a decade.',
          difficulty: 1,
          tags: ['breach-costs', 'statistics', 'healthcare'],
        },
      ],
    },
  ],
};
