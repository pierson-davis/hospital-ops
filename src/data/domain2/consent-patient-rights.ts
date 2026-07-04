import type { Topic } from '../../types';

export const consentPatientRights: Topic = {
  id: 'd2-consent-patient-rights',
  domainId: 'regulatory-compliance',
  title: 'Informed Consent & Patient Rights',
  description:
    'Learn about informed consent processes, patient rights under CMS, advance directives, AMA discharges, and restraint/seclusion regulations.',
  lessons: [
    {
      id: 'd2-cpr-learn',
      topicId: 'd2-consent-patient-rights',
      title: 'Informed Consent & Patient Rights',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd2-cpr-s1',
          title: 'Foundations of Informed Consent',
          content:
            'Informed consent is a legal and ethical process in which a patient voluntarily agrees to a proposed treatment or procedure after being fully informed of its nature, risks, benefits, and alternatives. The concept originates from the legal principle of patient autonomy and the right to self-determination. Informed consent is required for invasive procedures, surgery, anesthesia, blood transfusions, and participation in research.',
          visual: {
            type: 'list',
            items: [
              'Rooted in patient autonomy and self-determination',
              'Required for surgery, invasive procedures, anesthesia, and research',
              'Must be obtained by the physician performing the procedure',
              'Patient must have decision-making capacity',
              'Must be voluntary — no coercion or undue influence',
              'Documented in the medical record with patient signature',
            ],
          },
          keyTakeaway:
            'Informed consent is a voluntary process requiring disclosure of risks, benefits, and alternatives by the performing physician to a patient with decision-making capacity.',
        },
        {
          kind: 'slide',
          id: 'd2-cpr-s2',
          title: 'Elements of Valid Informed Consent',
          content:
            'Valid informed consent requires five essential elements: disclosure of information, patient comprehension, voluntariness, competence (decision-making capacity), and authorization. The physician must explain the diagnosis, proposed treatment, risks, benefits, alternatives, and what would happen without treatment. Information must be communicated in language the patient understands, including interpreter services when needed.',
          visual: {
            type: 'table',
            headers: ['Element', 'Description'],
            rows: [
              ['Disclosure', 'Nature of procedure, risks, benefits, alternatives explained'],
              ['Comprehension', 'Patient demonstrates understanding of information provided'],
              ['Voluntariness', 'Decision is free from coercion or manipulation'],
              ['Competence', 'Patient has capacity to make healthcare decisions'],
              ['Authorization', 'Patient agrees and provides documented consent'],
            ],
          },
          keyTakeaway:
            'Valid informed consent requires disclosure, comprehension, voluntariness, competence, and patient authorization.',
        },
        {
          kind: 'slide',
          id: 'd2-cpr-s3',
          title: 'Exceptions to Informed Consent',
          content:
            'There are recognized exceptions where treatment may proceed without standard informed consent. Emergency situations where the patient cannot consent and delay would be life-threatening invoke the emergency exception (implied consent). Therapeutic privilege allows withholding information if disclosure would cause serious harm to the patient. A patient may also voluntarily waive their right to be informed.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Consent Exceptions',
              items: [
                'Emergency — life-threatening, patient incapacitated',
                'Therapeutic privilege — information would harm patient',
                'Patient waiver — voluntary refusal of information',
                'Incompetent patient — surrogate decision-maker',
              ],
            },
            right: {
              label: 'Not Valid Exceptions',
              items: [
                'Convenience of the physician',
                'Patient is uninsured',
                'Language barrier (must provide interpreter)',
                'Patient is elderly or cognitively slow',
              ],
            },
          },
          keyTakeaway:
            'Exceptions to informed consent are narrow: emergencies, therapeutic privilege, patient waiver, and surrogate consent for incompetent patients.',
        },
        {
          kind: 'slide',
          id: 'd2-cpr-s4',
          title: 'Patient Rights Under CMS (§482.13)',
          content:
            'CMS Condition of Participation §482.13 establishes comprehensive patient rights that all Medicare-participating hospitals must uphold. Patients must be informed of their rights upon admission, have access to a grievance process, receive care in a safe setting, and have their privacy and dignity respected. The hospital must have a written patient rights policy and ensure staff are trained on these requirements.',
          visual: {
            type: 'list',
            items: [
              'Right to be informed of rights at admission',
              'Right to participate in care planning and treatment decisions',
              'Right to formulate advance directives',
              'Right to privacy and confidentiality',
              'Right to be free from restraints except for clinical safety',
              'Right to file grievances without retaliation',
              'Right to access medical records',
              'Right to receive care in a safe environment',
            ],
          },
          keyTakeaway:
            'CMS §482.13 guarantees patients the right to information, participation in care, privacy, safety, and a formal grievance process.',
        },
        {
          kind: 'slide',
          id: 'd2-cpr-s5',
          title: 'Advance Directives',
          content:
            'Under the Patient Self-Determination Act (1990) and CMS CoPs, hospitals must ask patients upon admission whether they have an advance directive, document the response, and provide information about advance directive options. Advance directives include living wills, healthcare powers of attorney (healthcare proxy), and do-not-resuscitate (DNR) orders. Hospitals cannot condition care on having or not having an advance directive.',
          visual: {
            type: 'table',
            headers: ['Directive Type', 'Purpose'],
            rows: [
              ['Living Will', 'Specifies desired treatment in specific end-of-life situations'],
              ['Healthcare Power of Attorney', 'Designates a surrogate to make decisions if patient is incapacitated'],
              ['DNR Order', 'Instructs not to perform CPR if heart/breathing stops'],
              ['POLST/MOLST', 'Physician-signed orders for scope of treatment, often for seriously ill patients'],
            ],
          },
          keyTakeaway:
            'Hospitals must ask about advance directives at admission and cannot condition care on whether the patient has one.',
        },
        {
          kind: 'slide',
          id: 'd2-cpr-s6',
          title: 'AMA Discharges & Patient Refusal',
          content:
            'Patients have the right to refuse treatment and leave the hospital against medical advice (AMA). When a patient expresses intent to leave AMA, the physician must explain the risks of leaving, document the discussion thoroughly, and ensure the patient has decision-making capacity. The hospital should offer follow-up instructions and prescriptions. AMA discharge does not automatically void insurance coverage, though this is a common misconception.',
          visual: {
            type: 'formula',
            expression: 'AMA Process = Capacity Assessment + Risk Discussion + Documentation + Discharge Instructions',
            variables: {
              'Capacity Assessment': 'Verify patient can make informed decisions',
              'Risk Discussion': 'Explain specific risks of leaving against medical advice',
              'Documentation': 'Thorough medical record documentation of discussion and patient response',
              'Discharge Instructions': 'Provide follow-up care instructions, prescriptions, and contact information',
            },
          },
          keyTakeaway:
            'AMA discharges require capacity assessment, risk explanation, thorough documentation, and provision of follow-up care instructions.',
        },
        {
          kind: 'slide',
          id: 'd2-cpr-s7',
          title: 'Restraint & Seclusion Regulations',
          content:
            'CMS and Joint Commission have strict regulations governing the use of restraints and seclusion. Restraints may only be used when less restrictive alternatives have failed and the patient poses an immediate risk to self or others. A physician or LIP must evaluate the patient within 1 hour of restraint application for violent/self-destructive behavior. Orders must be time-limited: 4 hours for adults, 2 hours for ages 9-17, and 1 hour for children under 9.',
          visual: {
            type: 'table',
            headers: ['Requirement', 'Behavioral Restraint', 'Medical Restraint'],
            rows: [
              ['Physician evaluation', 'Within 1 hour of application', 'Physician order required'],
              ['Order duration (adults)', '4 hours maximum', 'Per clinical judgment, reassessed regularly'],
              ['Order duration (age 9-17)', '2 hours maximum', 'Per clinical judgment'],
              ['Order duration (under 9)', '1 hour maximum', 'Per clinical judgment'],
              ['Monitoring', 'Continuous or every 15 minutes', 'Per hospital policy, at least every 2 hours'],
              ['Renewal', 'Face-to-face assessment required', 'Renewed based on clinical need'],
            ],
          },
          keyTakeaway:
            'Restraints require physician evaluation within 1 hour for behavioral use, with time-limited orders that vary by patient age.',
        },
        {
          kind: 'slide',
          id: 'd2-cpr-s8',
          title: 'Grievance Process & Patient Complaints',
          content:
            'CMS requires hospitals to establish a formal grievance process separate from routine complaint handling. A grievance is a formal written or verbal complaint that the patient requests be addressed as a grievance. The hospital must acknowledge receipt, investigate thoroughly, and provide a written response with findings and corrective actions. Grievances must be reviewed by a designated committee, and the patient must be informed of their right to contact the state health department.',
          visual: {
            type: 'list',
            items: [
              'Formal grievance process must be established and publicized',
              'Patient informed of grievance rights at admission',
              'Written acknowledgment of grievance receipt',
              'Investigation by grievance committee or designated body',
              'Written response to patient with findings and actions taken',
              'Right to contact state agency or accrediting body',
              'No retaliation for filing a grievance',
            ],
            ordered: true,
          },
          keyTakeaway:
            'The formal grievance process requires acknowledgment, investigation, written response, and patient information about external complaint options.',
        },
      ],
    },
    {
      id: 'd2-cpr-practice',
      topicId: 'd2-consent-patient-rights',
      title: 'Informed Consent & Patient Rights Practice Questions',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd2-cpr-q1',
          type: 'multiple-choice',
          prompt: 'Which of the following is NOT one of the five elements of valid informed consent?',
          options: ['Disclosure', 'Comprehension', 'Insurance verification', 'Voluntariness'],
          correctAnswer: 'Insurance verification',
          explanation:
            'The five elements of valid informed consent are disclosure, comprehension, voluntariness, competence (capacity), and authorization. Insurance status is irrelevant to consent validity.',
          difficulty: 1,
          tags: ['informed-consent', 'elements'],
        },
        {
          kind: 'question',
          id: 'd2-cpr-q2',
          type: 'multiple-choice',
          prompt: 'Who is responsible for obtaining informed consent for a surgical procedure?',
          options: [
            'The admitting nurse',
            'The surgeon performing the procedure',
            'Any available physician',
            'The patient registration clerk',
          ],
          correctAnswer: 'The surgeon performing the procedure',
          explanation:
            'Informed consent must be obtained by the physician who will perform the procedure, as they are the one who can adequately explain risks, benefits, and alternatives.',
          difficulty: 1,
          tags: ['informed-consent', 'responsibility'],
        },
        {
          kind: 'question',
          id: 'd2-cpr-q3',
          type: 'multiple-choice',
          prompt: 'Under CMS CoPs, within how long must a physician evaluate a patient after behavioral restraints are applied?',
          options: ['30 minutes', '1 hour', '2 hours', '4 hours'],
          correctAnswer: '1 hour',
          explanation:
            'For violent or self-destructive behavior restraints, a physician or LIP must conduct a face-to-face evaluation within 1 hour of restraint application.',
          difficulty: 2,
          tags: ['patient-rights', 'restraints', 'cms'],
        },
        {
          kind: 'question',
          id: 'd2-cpr-q4',
          type: 'multiple-choice',
          prompt: 'What is the maximum order duration for behavioral restraints for an adult patient?',
          options: ['1 hour', '2 hours', '4 hours', '8 hours'],
          correctAnswer: '4 hours',
          explanation:
            'Behavioral restraint orders for adults are limited to 4 hours maximum, with renewal requiring a face-to-face assessment.',
          difficulty: 2,
          tags: ['patient-rights', 'restraints'],
        },
        {
          kind: 'question',
          id: 'd2-cpr-q5',
          type: 'multiple-choice',
          prompt: 'Which federal law requires hospitals to ask patients about advance directives upon admission?',
          options: [
            'EMTALA',
            'Patient Self-Determination Act',
            'HIPAA',
            'Affordable Care Act',
          ],
          correctAnswer: 'Patient Self-Determination Act',
          explanation:
            'The Patient Self-Determination Act of 1990 requires Medicare-participating hospitals to ask patients about advance directives at admission and provide information about their options.',
          difficulty: 2,
          tags: ['advance-directives', 'psda'],
        },
        {
          kind: 'question',
          id: 'd2-cpr-q6',
          type: 'true-false',
          prompt: 'A hospital can refuse to admit a patient who does not have an advance directive.',
          correctAnswer: 'false',
          explanation:
            'Hospitals cannot condition the provision of care or otherwise discriminate against patients based on whether they have or do not have an advance directive.',
          difficulty: 1,
          tags: ['advance-directives', 'patient-rights'],
        },
        {
          kind: 'question',
          id: 'd2-cpr-q7',
          type: 'true-false',
          prompt: 'An AMA discharge automatically voids the patient\'s insurance coverage for that hospital visit.',
          correctAnswer: 'false',
          explanation:
            'AMA discharge does not automatically void insurance coverage. This is a common misconception. Coverage depends on the specific insurance policy and circumstances.',
          difficulty: 1,
          tags: ['ama-discharge', 'insurance'],
        },
        {
          kind: 'question',
          id: 'd2-cpr-q8',
          type: 'true-false',
          prompt: 'In an emergency where the patient is unconscious and no surrogate is available, treatment can proceed under implied consent.',
          correctAnswer: 'true',
          explanation:
            'The emergency exception to informed consent allows treatment when the patient is incapacitated, no surrogate is available, and delay would risk serious harm or death.',
          difficulty: 1,
          tags: ['informed-consent', 'emergency-exception'],
        },
        {
          kind: 'question',
          id: 'd2-cpr-q9',
          type: 'fill-blank',
          prompt: 'The CMS Condition of Participation for Patient Rights is found in §482.___.',
          correctAnswer: '13',
          explanation:
            'Patient Rights are codified under CMS CoP §482.13, which covers all aspects of patient rights including consent, grievances, privacy, and restraints.',
          difficulty: 2,
          tags: ['patient-rights', 'cms', 'cops'],
        },
        {
          kind: 'question',
          id: 'd2-cpr-q10',
          type: 'matching',
          prompt: 'Match each advance directive type with its purpose.',
          matchPairs: [
            { term: 'Living Will', definition: 'Specifies desired treatment in end-of-life situations' },
            { term: 'Healthcare Power of Attorney', definition: 'Designates a surrogate decision-maker' },
            { term: 'DNR Order', definition: 'Instructs providers not to perform CPR' },
            { term: 'POLST/MOLST', definition: 'Physician-signed orders specifying scope of treatment' },
          ],
          correctAnswer: ['Living Will', 'Healthcare Power of Attorney', 'DNR Order', 'POLST/MOLST'],
          explanation:
            'Each advance directive type serves a different purpose in documenting patient wishes for future care when they may not be able to communicate.',
          difficulty: 1,
          tags: ['advance-directives', 'types'],
        },
        {
          kind: 'question',
          id: 'd2-cpr-q11',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a valid exception to informed consent or NOT a valid exception.',
          categories: [
            {
              name: 'Valid Exception',
              items: ['Life-threatening emergency with incapacitated patient', 'Therapeutic privilege', 'Patient voluntary waiver of information'],
            },
            {
              name: 'NOT a Valid Exception',
              items: ['Physician convenience', 'Patient is uninsured', 'Language barrier without interpreter', 'Patient is elderly'],
            },
          ],
          correctAnswer: ['Life-threatening emergency with incapacitated patient', 'Therapeutic privilege', 'Patient voluntary waiver of information', 'Physician convenience', 'Patient is uninsured', 'Language barrier without interpreter', 'Patient is elderly'],
          explanation:
            'Valid consent exceptions are narrow and legally defined. Convenience, financial status, language barriers, and age are never valid reasons to bypass informed consent.',
          difficulty: 2,
          tags: ['informed-consent', 'exceptions'],
        },
        {
          kind: 'question',
          id: 'd2-cpr-q12',
          type: 'scenario',
          prompt: 'What is the most appropriate action for the care team?',
          scenarioContext:
            'A 78-year-old patient with mild cognitive impairment is scheduled for a hip replacement. The patient\'s daughter insists that her mother should not be told about the surgical risks because it would cause too much anxiety. The surgeon is unsure how to proceed.',
          correctAnswer: 'Assess the patient\'s decision-making capacity; if she has capacity, inform her directly of all risks and obtain her consent',
          options: [
            'Honor the daughter\'s request and obtain consent from the daughter instead',
            'Assess the patient\'s decision-making capacity; if she has capacity, inform her directly of all risks and obtain her consent',
            'Cancel the surgery until the family agrees on the consent process',
            'Proceed with surgery since it is medically necessary and the family is aware',
          ],
          explanation:
            'Mild cognitive impairment does not automatically remove decision-making capacity. The physician must assess the patient\'s capacity and, if present, the patient has the right to be fully informed and provide her own consent regardless of family preferences.',
          difficulty: 3,
          tags: ['informed-consent', 'capacity', 'scenario'],
        },
      ],
    },
  ],
};
