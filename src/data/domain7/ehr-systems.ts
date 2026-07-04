import type { Topic } from '../../types';

export const ehrSystems: Topic = {
  id: 'd7-ehr-systems',
  domainId: 'facilities-technology',
  title: 'EHR Systems & Health IT Infrastructure',
  description:
    'EHR optimization, clinical decision support (CDS), interoperability standards (HL7 FHIR, ADT feeds), downtime procedures, Promoting Interoperability, and clinical informatics governance.',
  lessons: [
    {
      id: 'd7-ehr-learn',
      topicId: 'd7-ehr-systems',
      title: 'EHR Systems & Health IT Infrastructure',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd7-ehr-s1',
          title: 'Electronic Health Records in Hospital Operations',
          content:
            'An Electronic Health Record (EHR) is the digital repository of a patient\'s medical history, maintained by the healthcare organization. EHRs serve as the backbone of clinical documentation, order entry, results reporting, and care coordination. Major EHR vendors in the hospital space include Epic, Oracle Health (formerly Cerner), and MEDITECH. EHR optimization — continuously improving workflows, reducing clicks, and enhancing usability — is critical for clinician satisfaction and patient safety.',
          visual: {
            type: 'list',
            items: [
              'Clinical documentation: physician and nursing notes',
              'CPOE: computerized provider order entry for medications, labs, imaging',
              'Results management: lab values, radiology reports, pathology',
              'Care coordination: referrals, transitions, discharge planning',
              'Revenue cycle integration: charge capture, coding support',
            ],
          },
          keyTakeaway:
            'EHRs are the operational backbone of modern hospitals, integrating clinical documentation, orders, results, and revenue cycle functions.',
        },
        {
          kind: 'slide',
          id: 'd7-ehr-s2',
          title: 'Clinical Decision Support (CDS)',
          content:
            'Clinical Decision Support systems provide clinicians with knowledge and patient-specific information at the point of care to enhance decision-making. CDS can be passive (information displays) or active (alerts and reminders). The CDS Five Rights framework states that effective CDS delivers the right information, to the right person, in the right format, through the right channel, at the right time in the workflow. Alert fatigue — when clinicians become desensitized to excessive alerts — is the primary challenge in CDS implementation.',
          visual: {
            type: 'table',
            headers: ['CDS Type', 'Example', 'Risk'],
            rows: [
              ['Drug-drug interaction alerts', 'Warning when two contraindicated medications are ordered', 'Alert fatigue if too sensitive'],
              ['Order sets', 'Pre-built order bundles for common diagnoses', 'May become outdated if not maintained'],
              ['Diagnostic reminders', 'Prompt for sepsis screening based on vital signs', 'False positives reduce trust'],
              ['Dosing calculators', 'Weight-based dosing for pediatric medications', 'Incorrect weight data leads to errors'],
            ],
          },
          keyTakeaway:
            'Effective CDS follows the Five Rights framework; alert fatigue from excessive notifications is the most common barrier to adoption.',
        },
        {
          kind: 'slide',
          id: 'd7-ehr-s3',
          title: 'Interoperability: HL7 & FHIR Standards',
          content:
            'Interoperability is the ability of different health IT systems to exchange, interpret, and use data. HL7 v2 messaging has been the workhorse standard for decades, handling ADT (Admit-Discharge-Transfer) feeds, lab results, and orders. HL7 FHIR (Fast Healthcare Interoperability Resources) is the modern RESTful API-based standard that enables easier data exchange, mobile app integration, and patient access to their records. The 21st Century Cures Act mandates information blocking prevention and supports FHIR-based APIs.',
          visual: {
            type: 'comparison',
            left: {
              label: 'HL7 v2 (Legacy)',
              items: [
                'Pipe-delimited message format',
                'Point-to-point interfaces',
                'Decades of widespread adoption',
                'Complex to implement and maintain',
              ],
            },
            right: {
              label: 'HL7 FHIR (Modern)',
              items: [
                'RESTful API with JSON/XML',
                'Resource-based data model',
                'Supports mobile and web apps',
                'Mandated by 21st Century Cures Act',
              ],
            },
          },
          keyTakeaway:
            'FHIR is the modern interoperability standard mandated by the 21st Century Cures Act, enabling API-based data exchange and patient access.',
        },
        {
          kind: 'slide',
          id: 'd7-ehr-s4',
          title: 'Promoting Interoperability Program',
          content:
            'The Promoting Interoperability (PI) program, formerly Meaningful Use, ties Medicare reimbursement incentives (and penalties) to the adoption and meaningful use of certified EHR technology. The program requires hospitals to report on measures including e-prescribing, health information exchange, patient electronic access, and public health reporting. Failure to participate results in a downward payment adjustment to the Medicare inpatient prospective payment system (IPPS) rate.',
          visual: {
            type: 'list',
            items: [
              'e-Prescribing: electronic transmission of prescriptions',
              'Health Information Exchange: sending and receiving care summaries',
              'Patient Electronic Access: providing patients portal access within required timeframes',
              'Public Health Reporting: electronic submission of immunization, syndromic, and case data',
              'Security Risk Assessment: annual assessment required for attestation',
            ],
          },
          keyTakeaway:
            'Promoting Interoperability ties Medicare payment adjustments to EHR adoption metrics; non-participation results in reimbursement penalties.',
        },
        {
          kind: 'slide',
          id: 'd7-ehr-s5',
          title: 'EHR Downtime Procedures',
          content:
            'EHR downtime — whether planned (upgrades, maintenance) or unplanned (system failure, cyberattack) — requires robust business continuity procedures. Downtime procedures must ensure continued patient care, medication safety, and documentation integrity. Hospitals must maintain paper-based backup forms, downtime workstations with read-only access to recent data, and clear communication protocols for announcing and recovering from downtime events.',
          visual: {
            type: 'list',
            items: [
              'Downtime kits: pre-printed order forms, medication administration records, and labels',
              'Read-only downtime workstations: cached patient data accessible during outages',
              'Communication plan: notification tree for IT, clinical leadership, and frontline staff',
              'Recovery procedures: data reconciliation and back-entry protocols after restoration',
              'Regular drills: scheduled practice of downtime procedures at least annually',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Hospitals must maintain and regularly drill downtime procedures including paper-based backup forms and data reconciliation protocols.',
        },
        {
          kind: 'slide',
          id: 'd7-ehr-s6',
          title: 'Clinical Informatics Governance',
          content:
            'Clinical informatics governance establishes the decision-making structure for EHR configuration, optimization, and change management. A governance committee typically includes a Chief Medical Information Officer (CMIO), Chief Nursing Informatics Officer (CNIO), IT leadership, and clinical end-user representatives. Governance ensures that EHR changes are clinically validated, properly tested, and aligned with organizational priorities.',
          visual: {
            type: 'table',
            headers: ['Role', 'Responsibility', 'Focus Area'],
            rows: [
              ['CMIO', 'Physician informatics leadership', 'Clinical workflow, physician adoption'],
              ['CNIO', 'Nursing informatics leadership', 'Nursing documentation, clinical alerts'],
              ['CIO/CISO', 'IT infrastructure and security', 'System performance, data security'],
              ['End-User Representatives', 'Frontline clinician input', 'Usability, workflow efficiency'],
            ],
          },
          keyTakeaway:
            'Clinical informatics governance ensures EHR changes are clinically validated through a structured committee led by CMIO and CNIO roles.',
        },
        {
          kind: 'slide',
          id: 'd7-ehr-s7',
          title: 'Health IT Infrastructure & Integration',
          content:
            'Hospital IT infrastructure includes servers, networks, storage, and the integration engine that connects disparate systems. An integration engine (interface engine) routes messages between the EHR and ancillary systems such as laboratory information systems (LIS), radiology information systems (RIS), pharmacy systems, and medical devices. Redundancy, failover capability, and disaster recovery are essential for maintaining 99.9%+ uptime requirements.',
          visual: {
            type: 'formula',
            expression: 'System Availability = (Total Time - Downtime) / Total Time × 100',
            variables: {
              'Total Time': 'Total hours in the measurement period',
              Downtime: 'Hours the system was unavailable',
              'System Availability': 'Percentage uptime (target: 99.9%+)',
            },
          },
          keyTakeaway:
            'Integration engines connect the EHR to ancillary systems; hospitals target 99.9%+ system availability through redundancy and failover.',
        },
      ],
    },
    {
      id: 'd7-ehr-practice',
      topicId: 'd7-ehr-systems',
      title: 'EHR Systems & Health IT Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd7-ehr-q1',
          type: 'multiple-choice',
          prompt: 'What is the modern interoperability standard mandated by the 21st Century Cures Act?',
          options: ['HL7 v2', 'HL7 FHIR', 'DICOM', 'X12 EDI'],
          correctAnswer: 'HL7 FHIR',
          explanation:
            'HL7 FHIR (Fast Healthcare Interoperability Resources) is the modern RESTful API-based standard mandated by the 21st Century Cures Act to enable data exchange and prevent information blocking.',
          difficulty: 1,
          tags: ['interoperability', 'fhir', 'cures-act'],
        },
        {
          kind: 'question',
          id: 'd7-ehr-q2',
          type: 'multiple-choice',
          prompt: 'What is the primary challenge associated with Clinical Decision Support (CDS) alerts?',
          options: [
            'Alert fatigue from excessive notifications',
            'Insufficient computing power to run alerts',
            'Lack of clinical evidence for alert logic',
            'High licensing costs for alert modules',
          ],
          correctAnswer: 'Alert fatigue from excessive notifications',
          explanation:
            'Alert fatigue occurs when clinicians become desensitized to excessive CDS alerts, leading them to override or ignore potentially critical warnings. Studies show override rates exceeding 90% in some systems.',
          difficulty: 1,
          tags: ['cds', 'alert-fatigue', 'patient-safety'],
        },
        {
          kind: 'question',
          id: 'd7-ehr-q3',
          type: 'multiple-choice',
          prompt: 'Which CDS framework specifies delivering the right information, to the right person, in the right format, through the right channel, at the right time?',
          options: [
            'CDS Five Rights',
            'Meaningful Use Stage 3',
            'PDSA Cycle',
            'Clinical Workflow Analysis',
          ],
          correctAnswer: 'CDS Five Rights',
          explanation:
            'The CDS Five Rights framework defines effective clinical decision support as delivering the right information, to the right person, in the right format, through the right channel, at the right time in the workflow.',
          difficulty: 2,
          tags: ['cds', 'five-rights', 'framework'],
        },
        {
          kind: 'question',
          id: 'd7-ehr-q4',
          type: 'multiple-choice',
          prompt: 'What is the consequence for hospitals that fail to participate in the Promoting Interoperability program?',
          options: [
            'A downward payment adjustment to Medicare IPPS rates',
            'Loss of Joint Commission accreditation',
            'Mandatory EHR system replacement',
            'Prohibition from accepting Medicare patients',
          ],
          correctAnswer: 'A downward payment adjustment to Medicare IPPS rates',
          explanation:
            'Non-participating hospitals face a downward payment adjustment to their Medicare inpatient prospective payment system (IPPS) rate, which can significantly impact revenue.',
          difficulty: 2,
          tags: ['promoting-interoperability', 'medicare', 'penalties'],
        },
        {
          kind: 'question',
          id: 'd7-ehr-q5',
          type: 'multiple-choice',
          prompt: 'Which role is primarily responsible for physician informatics leadership and EHR adoption?',
          options: ['CMIO', 'CNIO', 'CIO', 'CFO'],
          correctAnswer: 'CMIO',
          explanation:
            'The Chief Medical Information Officer (CMIO) leads physician informatics strategy, including EHR workflow optimization, physician adoption, and clinical decision support configuration.',
          difficulty: 1,
          tags: ['governance', 'cmio', 'leadership'],
        },
        {
          kind: 'question',
          id: 'd7-ehr-q6',
          type: 'true-false',
          prompt: 'HL7 v2 uses a RESTful API-based architecture for data exchange.',
          correctAnswer: 'false',
          explanation:
            'HL7 v2 uses a pipe-delimited message format with point-to-point interfaces. HL7 FHIR is the standard that uses RESTful APIs with JSON/XML for data exchange.',
          difficulty: 1,
          tags: ['hl7', 'interoperability', 'standards'],
        },
        {
          kind: 'question',
          id: 'd7-ehr-q7',
          type: 'true-false',
          prompt: 'An annual security risk assessment is required for Promoting Interoperability program attestation.',
          correctAnswer: 'true',
          explanation:
            'The Promoting Interoperability program requires hospitals to conduct and attest to an annual security risk assessment as a prerequisite for program participation.',
          difficulty: 2,
          tags: ['promoting-interoperability', 'security', 'attestation'],
        },
        {
          kind: 'question',
          id: 'd7-ehr-q8',
          type: 'fill-blank',
          prompt: 'Hospitals typically target a system availability of ____% or higher for critical EHR systems.',
          correctAnswer: '99.9',
          explanation:
            'Critical EHR systems target 99.9% or higher availability (often called "three nines"), which translates to no more than approximately 8.76 hours of downtime per year.',
          difficulty: 2,
          tags: ['infrastructure', 'availability', 'uptime'],
        },
        {
          kind: 'question',
          id: 'd7-ehr-q9',
          type: 'matching',
          prompt: 'Match each health IT component with its function.',
          matchPairs: [
            { term: 'Integration Engine', definition: 'Routes messages between EHR and ancillary systems' },
            { term: 'CPOE', definition: 'Enables electronic entry of clinical orders' },
            { term: 'LIS', definition: 'Manages laboratory test orders and results' },
            { term: 'Patient Portal', definition: 'Provides patients electronic access to health records' },
          ],
          correctAnswer: ['Integration Engine', 'CPOE', 'LIS', 'Patient Portal'],
          explanation:
            'Understanding the role of each health IT component is essential for managing hospital technology infrastructure effectively.',
          difficulty: 2,
          tags: ['health-it', 'systems', 'definitions'],
        },
        {
          kind: 'question',
          id: 'd7-ehr-q10',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a planned downtime preparation or an unplanned downtime response action.',
          categories: [
            {
              name: 'Planned Downtime Preparation',
              items: ['Schedule during low-census periods', 'Pre-stage downtime kits on units', 'Notify staff 72 hours in advance'],
            },
            {
              name: 'Unplanned Downtime Response',
              items: ['Activate communication notification tree', 'Deploy cached read-only workstations', 'Initiate data reconciliation after restoration'],
            },
          ],
          correctAnswer: ['Planned Downtime Preparation', 'Unplanned Downtime Response'],
          explanation:
            'Planned downtimes allow proactive preparation, while unplanned downtimes require rapid response protocols to maintain patient safety.',
          difficulty: 2,
          tags: ['downtime', 'business-continuity', 'procedures'],
        },
        {
          kind: 'question',
          id: 'd7-ehr-q11',
          type: 'scenario',
          prompt:
            'What should the CMIO recommend as the most effective approach to address this issue?',
          scenarioContext:
            'A hospital\'s EHR generates over 1,200 clinical alerts per provider per day. Analysis shows a 94% override rate across all alert types. Three near-miss medication errors were reported in the past month where providers overrode critical drug-allergy alerts. The pharmacy and therapeutics committee has requested action.',
          options: [
            'Reduce alert volume by suppressing low-severity alerts and tiering remaining alerts by clinical significance',
            'Require providers to document a reason for every alert override',
            'Disable all CDS alerts and rely on pharmacist review',
            'Implement a hard stop that prevents overriding any alert',
          ],
          correctAnswer: 'Reduce alert volume by suppressing low-severity alerts and tiering remaining alerts by clinical significance',
          explanation:
            'The root cause is alert fatigue from excessive notifications. Reducing overall alert volume and tiering by severity ensures that high-risk alerts (like drug-allergy interactions) receive appropriate attention. Requiring override documentation adds burden without addressing volume, and hard stops disrupt workflow.',
          difficulty: 3,
          tags: ['scenario', 'cds', 'alert-fatigue', 'patient-safety'],
        },
        {
          kind: 'question',
          id: 'd7-ehr-q12',
          type: 'multiple-choice',
          prompt: 'What does ADT stand for in the context of HL7 messaging?',
          options: [
            'Admit, Discharge, Transfer',
            'Application Data Transfer',
            'Automated Document Transmission',
            'Ancillary Data Tracking',
          ],
          correctAnswer: 'Admit, Discharge, Transfer',
          explanation:
            'ADT (Admit, Discharge, Transfer) messages are among the most common HL7 v2 message types, used to communicate patient movement events across hospital systems.',
          difficulty: 1,
          tags: ['hl7', 'adt', 'messaging'],
        },
      ],
    },
  ],
};
