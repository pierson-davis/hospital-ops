import type { Topic } from '../../types';

export const credentialing: Topic = {
  id: 'd3-credentialing',
  domainId: 'workforce-management',
  title: 'Credentialing & Privileging',
  description: 'Medical staff credentialing, privilege delineation, FPPE/OPPE processes, NPDB queries, temporary privileges, and reappointment cycles.',
  lessons: [
    {
      id: 'd3-cr-learn',
      topicId: 'd3-credentialing',
      title: 'Credentialing & Privileging',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd3-cr-s1',
          title: 'Credentialing vs. Privileging',
          content: 'Credentialing is the process of verifying a practitioner\'s qualifications including education, training, licensure, and work history. Privileging is the separate process of granting specific clinical activities a practitioner may perform at a given facility. Both are required by The Joint Commission and CMS Conditions of Participation.',
          visual: {
            type: 'comparison',
            left: { label: 'Credentialing', items: ['Verify education and training', 'Confirm current licensure', 'Check board certification', 'Review malpractice history', 'Query NPDB'] },
            right: { label: 'Privileging', items: ['Define scope of practice', 'Grant specific procedures', 'Based on competency evidence', 'Facility-specific decisions', 'Requires department recommendation'] }
          },
          keyTakeaway: 'Credentialing verifies who a practitioner is; privileging determines what they are authorized to do at your facility.'
        },
        {
          kind: 'slide',
          id: 'd3-cr-s2',
          title: 'The Credentialing Process',
          content: 'Initial credentialing follows a structured process that typically takes 60-120 days. Primary source verification (PSV) is required for education, training, licensure, and board status. The credentials committee reviews applications and makes recommendations to the medical executive committee (MEC) and governing board for final approval.',
          visual: {
            type: 'list',
            items: [
              '1. Application submission with supporting documents',
              '2. Primary source verification of credentials',
              '3. NPDB query and OIG/SAM exclusion checks',
              '4. Peer references and competency assessment',
              '5. Credentials committee review and recommendation',
              '6. Medical executive committee (MEC) review',
              '7. Governing board approval'
            ],
            ordered: true
          },
          keyTakeaway: 'The credentialing process requires primary source verification and multiple levels of committee review before governing board approval.'
        },
        {
          kind: 'slide',
          id: 'd3-cr-s3',
          title: 'National Practitioner Data Bank (NPDB)',
          content: 'The NPDB is a federal repository of adverse actions and malpractice payments involving healthcare practitioners. Hospitals are required to query the NPDB at initial credentialing and every two years at reappointment. Hospitals must also report certain adverse actions to the NPDB within 30 days. Continuous query enrollment provides real-time alerts.',
          visual: {
            type: 'table',
            headers: ['NPDB Requirement', 'When', 'Responsible Party'],
            rows: [
              ['Query - Initial', 'At credentialing', 'Hospital'],
              ['Query - Reappointment', 'Every 2 years', 'Hospital'],
              ['Report - Adverse Action', 'Within 30 days', 'Hospital'],
              ['Report - Malpractice Payment', 'Within 30 days', 'Insurer'],
              ['Continuous Query', 'Real-time (optional)', 'Hospital']
            ]
          },
          keyTakeaway: 'NPDB queries are mandatory at initial credentialing and reappointment, and hospitals must report adverse actions within 30 days.'
        },
        {
          kind: 'slide',
          id: 'd3-cr-s4',
          title: 'FPPE and OPPE',
          content: 'Focused Professional Practice Evaluation (FPPE) is required for all newly privileged practitioners to confirm competency. Ongoing Professional Practice Evaluation (OPPE) is continuous monitoring of all privileged practitioners. OPPE data feeds into the reappointment process. Both are Joint Commission requirements under the Medical Staff standards.',
          visual: {
            type: 'comparison',
            left: { label: 'FPPE (Focused)', items: ['New privileges or new practitioner', 'Time-limited (typically 6-12 months)', 'Direct observation or chart review', 'May include proctoring', 'Triggered by concerns'] },
            right: { label: 'OPPE (Ongoing)', items: ['All privileged practitioners', 'Continuous monitoring', 'Uses quality metrics and data', 'Reviewed at least every 6 months', 'Informs reappointment decisions'] }
          },
          keyTakeaway: 'FPPE evaluates new privileges through direct assessment, while OPPE provides continuous competency monitoring using quality data.'
        },
        {
          kind: 'slide',
          id: 'd3-cr-s5',
          title: 'Privilege Delineation',
          content: 'Privilege delineation defines the specific clinical activities each practitioner is authorized to perform. Privileges are organized by specialty and procedure type, with core privileges covering routine activities and special privileges for advanced or high-risk procedures. Each privilege requires evidence of training, experience, and current competence.',
          visual: {
            type: 'table',
            headers: ['Privilege Category', 'Description', 'Example'],
            rows: [
              ['Core Privileges', 'Routine procedures for the specialty', 'General surgery: appendectomy'],
              ['Special Privileges', 'Advanced or high-risk procedures', 'Robotic-assisted surgery'],
              ['Temporary Privileges', 'Time-limited for urgent needs', 'Locum tenens coverage'],
              ['Emergency Privileges', 'Any licensed practitioner in emergency', 'Life-threatening situation'],
              ['Disaster Privileges', 'Granted during declared disaster', 'Mass casualty event']
            ]
          },
          keyTakeaway: 'Privilege delineation ensures each practitioner is only authorized to perform procedures for which they have demonstrated competence.'
        },
        {
          kind: 'slide',
          id: 'd3-cr-s6',
          title: 'Temporary and Emergency Privileges',
          content: 'Temporary privileges may be granted for up to 120 days to meet patient care needs or when a new applicant with a complete and clean application awaits full committee review. Emergency privileges allow any qualified practitioner to provide life-saving care regardless of medical staff status. Disaster privileges follow a separate expedited process.',
          visual: {
            type: 'list',
            items: [
              'Temporary: requires completed application, clean NPDB, and department chair approval',
              'Temporary: limited to 120 days, not renewable',
              'Emergency: any licensed practitioner may act in life-threatening situations',
              'Emergency: does not require prior credentialing',
              'Disaster: granted during officially declared disaster per hospital plan',
              'Disaster: requires verification of identity and licensure within 72 hours'
            ],
            ordered: false
          },
          keyTakeaway: 'Temporary privileges are limited to 120 days, while emergency and disaster privileges have separate expedited criteria.'
        },
        {
          kind: 'slide',
          id: 'd3-cr-s7',
          title: 'Reappointment and Recredentialing',
          content: 'Reappointment occurs at least every two years as required by CMS and The Joint Commission. The process incorporates OPPE data, NPDB re-query, license reverification, peer recommendations, and health status attestation. Practitioners who fail to complete reappointment requirements may have privileges suspended or terminated.',
          visual: {
            type: 'list',
            items: [
              '1. Review OPPE data and quality metrics',
              '2. Re-query NPDB and verify current licensure',
              '3. Obtain peer references and department chair recommendation',
              '4. Practitioner completes application with health attestation',
              '5. Credentials committee and MEC review',
              '6. Governing board approves reappointment'
            ],
            ordered: true
          },
          keyTakeaway: 'Reappointment every two years integrates ongoing performance data with re-verification of credentials to ensure continued competence.'
        },
        {
          kind: 'slide',
          id: 'd3-cr-s8',
          title: 'Fair Hearing and Due Process',
          content: 'The Health Care Quality Improvement Act (HCQIA) requires hospitals to provide fair hearing and appeal rights when adverse privilege decisions are made. Due process protections include written notice, a hearing before an impartial panel, legal representation, and the right to appeal. Compliance with HCQIA provides immunity from damages for good-faith peer review.',
          visual: {
            type: 'table',
            headers: ['Due Process Element', 'Requirement', 'Timeline'],
            rows: [
              ['Written Notice', 'Reasons for proposed action', 'At least 30 days before hearing'],
              ['Hearing Request', 'Practitioner requests hearing', 'Within 30 days of notice'],
              ['Hearing', 'Impartial panel, right to counsel', 'Within 30 days of request'],
              ['Written Decision', 'Panel findings and recommendation', 'Within 30 days of hearing'],
              ['Appeal', 'Governing board or appellate review', 'As defined in bylaws']
            ]
          },
          keyTakeaway: 'HCQIA fair hearing requirements protect both practitioners and hospitals, providing due process and peer review immunity.'
        }
      ]
    },
    {
      id: 'd3-cr-practice',
      topicId: 'd3-credentialing',
      title: 'Credentialing & Privileging Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd3-cr-q1',
          type: 'multiple-choice',
          prompt: 'What is the maximum duration for temporary privileges as defined by accreditation standards?',
          options: ['30 days', '60 days', '90 days', '120 days'],
          correctAnswer: '120 days',
          explanation: 'Temporary privileges may be granted for up to 120 days to meet patient care needs while the full credentialing process is completed. They are not renewable.',
          difficulty: 1,
          tags: ['temporary-privileges', 'accreditation', 'timeline']
        },
        {
          kind: 'question',
          id: 'd3-cr-q2',
          type: 'multiple-choice',
          prompt: 'Which body has final authority to approve medical staff credentialing and privileging decisions?',
          options: ['Credentials committee', 'Medical executive committee', 'Department chair', 'Governing board'],
          correctAnswer: 'Governing board',
          explanation: 'The governing board holds ultimate authority for credentialing and privileging decisions. While the credentials committee and MEC make recommendations, the governing board has final approval responsibility.',
          difficulty: 1,
          tags: ['governance', 'credentialing-process', 'authority']
        },
        {
          kind: 'question',
          id: 'd3-cr-q3',
          type: 'true-false',
          prompt: 'Hospitals are required to query the NPDB only at initial credentialing, not at reappointment.',
          correctAnswer: 'false',
          explanation: 'Hospitals are required to query the NPDB both at initial credentialing and at every reappointment cycle (at least every two years). Many hospitals also enroll in continuous query for real-time alerts.',
          difficulty: 1,
          tags: ['npdb', 'requirements', 'reappointment']
        },
        {
          kind: 'question',
          id: 'd3-cr-q4',
          type: 'multiple-choice',
          prompt: 'What does FPPE stand for, and when is it required?',
          options: [
            'Focused Professional Practice Evaluation; required for all newly privileged practitioners',
            'Full Professional Performance Exam; required annually',
            'Facility Professional Practice Evaluation; required at reappointment',
            'Focused Physician Practice Examination; required for surgeons only'
          ],
          correctAnswer: 'Focused Professional Practice Evaluation; required for all newly privileged practitioners',
          explanation: 'FPPE (Focused Professional Practice Evaluation) is required by The Joint Commission for all newly privileged practitioners and may also be triggered when concerns arise about an existing practitioner.',
          difficulty: 2,
          tags: ['fppe', 'joint-commission', 'competency']
        },
        {
          kind: 'question',
          id: 'd3-cr-q5',
          type: 'matching',
          prompt: 'Match each privilege type to its correct description.',
          matchPairs: [
            { term: 'Core Privileges', definition: 'Routine procedures standard for the specialty' },
            { term: 'Special Privileges', definition: 'Advanced or high-risk procedures requiring additional competency' },
            { term: 'Temporary Privileges', definition: 'Time-limited privileges up to 120 days' },
            { term: 'Emergency Privileges', definition: 'Any licensed practitioner may act in life-threatening situations' }
          ],
          correctAnswer: ['Core Privileges:Routine procedures standard for the specialty', 'Special Privileges:Advanced or high-risk procedures requiring additional competency', 'Temporary Privileges:Time-limited privileges up to 120 days', 'Emergency Privileges:Any licensed practitioner may act in life-threatening situations'],
          explanation: 'Understanding the different categories of privileges is essential for proper delineation and patient safety.',
          difficulty: 2,
          tags: ['privileges', 'delineation', 'categories']
        },
        {
          kind: 'question',
          id: 'd3-cr-q6',
          type: 'multiple-choice',
          prompt: 'How often must OPPE data be reviewed for privileged practitioners?',
          options: ['Monthly', 'At least every 6 months', 'Annually', 'Only at reappointment'],
          correctAnswer: 'At least every 6 months',
          explanation: 'The Joint Commission requires that OPPE data be reviewed at regular intervals not to exceed every six months to ensure ongoing competency monitoring between reappointment cycles.',
          difficulty: 2,
          tags: ['oppe', 'monitoring', 'timeline']
        },
        {
          kind: 'question',
          id: 'd3-cr-q7',
          type: 'fill-blank',
          prompt: 'Hospitals must report adverse actions against practitioners to the NPDB within ____ days.',
          correctAnswer: '30',
          explanation: 'Federal law requires hospitals to report adverse professional review actions to the NPDB within 30 days of the action being taken.',
          difficulty: 2,
          tags: ['npdb', 'reporting', 'compliance']
        },
        {
          kind: 'question',
          id: 'd3-cr-q8',
          type: 'true-false',
          prompt: 'Primary source verification means accepting a copy of a diploma or certificate provided by the practitioner.',
          correctAnswer: 'false',
          explanation: 'Primary source verification requires contacting the original issuing source (medical school, licensing board, specialty board) directly or through an approved agent. Copies from the practitioner are not primary source verification.',
          difficulty: 2,
          tags: ['psv', 'verification', 'credentialing']
        },
        {
          kind: 'question',
          id: 'd3-cr-q9',
          type: 'multiple-choice',
          prompt: 'Which federal law provides immunity from damages for hospitals conducting good-faith peer review?',
          options: [
            'EMTALA',
            'Health Care Quality Improvement Act (HCQIA)',
            'HIPAA',
            'Stark Law'
          ],
          correctAnswer: 'Health Care Quality Improvement Act (HCQIA)',
          explanation: 'HCQIA (1986) provides immunity from damages for professional review actions taken in good faith, with adequate notice and hearing procedures, and based on reasonable belief the action furthers quality care.',
          difficulty: 3,
          tags: ['hcqia', 'peer-review', 'immunity']
        },
        {
          kind: 'question',
          id: 'd3-cr-q10',
          type: 'scenario',
          prompt: 'A surgeon newly hired from another state has completed credentialing but has not yet started FPPE. She requests to perform a complex robotic procedure on her first day. How should you respond?',
          scenarioContext: 'The surgeon holds board certification in general surgery, has documented robotic surgery fellowship training, and the hospital has verified 200+ robotic cases at her prior facility. Her application for robotic surgery privileges is pending committee review. A patient requires the procedure within the next 48 hours.',
          options: [
            'Allow the procedure since she is credentialed and board certified',
            'Grant temporary privileges for the robotic procedure with proctoring as part of FPPE',
            'Deny the procedure until full committee review of robotic privileges is complete',
            'Transfer the patient to another facility'
          ],
          correctAnswer: 'Grant temporary privileges for the robotic procedure with proctoring as part of FPPE',
          explanation: 'Temporary privileges with proctoring balances patient access to needed care with safety oversight. The surgeon has verified competency from her prior facility, and proctoring provides the focused evaluation needed for new privileges.',
          difficulty: 3,
          tags: ['fppe', 'temporary-privileges', 'robotic-surgery', 'scenario']
        },
        {
          kind: 'question',
          id: 'd3-cr-q11',
          type: 'drag-drop',
          prompt: 'Place the credentialing process steps in the correct order from first to last.',
          categories: [
            { name: 'Steps 1-3', items: ['Application submission', 'Primary source verification', 'NPDB query and exclusion checks'] },
            { name: 'Steps 4-6', items: ['Peer references and competency review', 'Credentials committee recommendation', 'Governing board approval'] }
          ],
          correctAnswer: ['Application submission:Steps 1-3', 'Primary source verification:Steps 1-3', 'NPDB query and exclusion checks:Steps 1-3', 'Peer references and competency review:Steps 4-6', 'Credentials committee recommendation:Steps 4-6', 'Governing board approval:Steps 4-6'],
          explanation: 'The credentialing process follows a structured sequence from application through verification, committee review, and final governing board approval.',
          difficulty: 2,
          tags: ['credentialing-process', 'sequence', 'governance']
        },
        {
          kind: 'question',
          id: 'd3-cr-q12',
          type: 'multiple-choice',
          prompt: 'During a declared disaster, how soon must a hospital verify the identity and licensure of practitioners granted disaster privileges?',
          options: ['24 hours', '48 hours', '72 hours', '7 days'],
          correctAnswer: '72 hours',
          explanation: 'During a declared disaster, hospitals may grant disaster privileges to licensed practitioners, but must verify their identity and licensure within 72 hours.',
          difficulty: 3,
          tags: ['disaster-privileges', 'emergency', 'verification']
        }
      ]
    }
  ]
};
