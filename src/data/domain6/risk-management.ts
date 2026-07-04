import type { Topic } from '../../types';

export const riskManagement: Topic = {
  id: 'd6-risk-management',
  domainId: 'quality-safety',
  title: 'Risk Management & Claims Prevention',
  description:
    'Incident reporting systems, malpractice claims prevention, enterprise risk management (ERM), risk financing options, high-risk clinical areas, and disclosure and apology programs.',
  lessons: [
    {
      id: 'd6-risk-management-learn',
      topicId: 'd6-risk-management',
      title: 'Risk Management & Claims Prevention',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd6-rm-s1',
          title: 'Healthcare Risk Management Overview',
          content:
            'Healthcare risk management encompasses the identification, evaluation, and mitigation of risks that could result in patient harm, financial loss, or reputational damage. Modern risk management has evolved from a reactive, insurance-focused function to a proactive, integrated discipline that partners with quality, safety, and compliance. The risk manager serves as a bridge between clinical operations, legal counsel, and the C-suite.',
          visual: {
            type: 'list',
            items: [
              'Evolved from insurance/claims focus to proactive risk mitigation',
              'Partners with quality, safety, compliance, and legal',
              'Addresses clinical, operational, financial, and strategic risks',
              'Risk manager bridges frontline operations and executive leadership',
              'Goal: prevent harm and reduce organizational liability exposure',
            ],
          },
          keyTakeaway:
            'Modern healthcare risk management proactively identifies and mitigates clinical, operational, financial, and strategic risks.',
        },
        {
          kind: 'slide',
          id: 'd6-rm-s2',
          title: 'Incident Reporting Systems',
          content:
            'Incident reporting captures events, near-misses, and unsafe conditions. Effective systems are accessible, user-friendly, non-punitive, and generate timely feedback. Reports are triaged by severity using standardized scales (e.g., the Safety Assessment Code matrix). High-severity events trigger immediate investigation; trends in lower-severity events reveal systemic risks.',
          visual: {
            type: 'table',
            headers: ['SAC Score', 'Severity', 'Response Required'],
            rows: [
              ['SAC 1', 'Catastrophic (death or major permanent harm)', 'Immediate RCA, executive notification'],
              ['SAC 2', 'Major (permanent lessening of function)', 'RCA within defined timeline'],
              ['SAC 3', 'Moderate (increased LOS, additional treatment)', 'Apparent cause analysis, trending'],
              ['SAC 4', 'Minor (no harm or minimal harm)', 'Trending and aggregate review'],
            ],
          },
          keyTakeaway:
            'Incident reports are triaged by severity using the Safety Assessment Code; high-severity events trigger immediate investigation.',
        },
        {
          kind: 'slide',
          id: 'd6-rm-s3',
          title: 'Malpractice Claims Prevention',
          content:
            'Most malpractice claims stem from diagnostic errors, surgical complications, medication errors, and communication failures. Research shows that communication quality -- not clinical competence alone -- is a major predictor of whether patients sue. High-risk areas include obstetrics, emergency medicine, surgery, and anesthesia. Documentation quality, informed consent processes, and handoff communication are key preventive strategies.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Top Claim Categories',
              items: [
                'Diagnostic errors (missed/delayed diagnosis)',
                'Surgical/procedural complications',
                'Medication errors',
                'Obstetric events (birth injury)',
                'Falls and hospital-acquired conditions',
              ],
            },
            right: {
              label: 'Prevention Strategies',
              items: [
                'Structured communication (SBAR, handoffs)',
                'Complete, timely documentation',
                'Robust informed consent processes',
                'Diagnostic safety programs (checklists, second reads)',
                'Disclosure and apology when harm occurs',
              ],
            },
          },
          keyTakeaway:
            'Communication quality is a major predictor of malpractice claims; structured communication and documentation are key preventive strategies.',
        },
        {
          kind: 'slide',
          id: 'd6-rm-s4',
          title: 'Enterprise Risk Management (ERM) Framework',
          content:
            'Enterprise Risk Management provides a structured, organization-wide approach to identifying and managing all categories of risk. ERM uses a risk register to catalog risks, assess their likelihood and impact, and track mitigation strategies. The framework typically follows COSO or ISO 31000 standards and integrates risk management into strategic planning and governance.',
          visual: {
            type: 'table',
            headers: ['ERM Component', 'Description'],
            rows: [
              ['Risk Identification', 'Catalog all risks across clinical, operational, financial, strategic, compliance, and technology domains'],
              ['Risk Assessment', 'Score each risk for likelihood and impact; plot on heat map'],
              ['Risk Mitigation', 'Develop controls and action plans for high-priority risks'],
              ['Risk Monitoring', 'Ongoing tracking via dashboards, KRIs, and periodic reassessment'],
              ['Risk Reporting', 'Regular reporting to board, executive team, and governance committees'],
            ],
          },
          keyTakeaway:
            'ERM provides an organization-wide framework for systematically identifying, assessing, mitigating, and monitoring all risk categories.',
        },
        {
          kind: 'slide',
          id: 'd6-rm-s5',
          title: 'Risk Financing Options',
          content:
            'Healthcare organizations must finance their malpractice and liability exposure through various mechanisms. The choice depends on organization size, risk tolerance, claims history, and financial capacity. Many large health systems use a combination of self-insurance for predictable losses and excess commercial coverage for catastrophic events.',
          visual: {
            type: 'table',
            headers: ['Financing Method', 'Description', 'Best For'],
            rows: [
              ['Commercial Insurance', 'Purchase policies from insurance carriers', 'Smaller organizations with limited capital'],
              ['Self-Insurance', 'Fund claims from organizational reserves', 'Large systems with predictable claims'],
              ['Captive Insurance', 'Organization-owned insurance subsidiary', 'Mid-to-large systems wanting control'],
              ['Risk Retention Group', 'Group of similar entities pooling risk', 'Multi-hospital systems, specialty groups'],
              ['Excess/Umbrella', 'Coverage above self-insured retention', 'Catastrophic event protection'],
            ],
          },
          keyTakeaway:
            'Risk financing ranges from commercial insurance to self-insurance and captives; large systems often blend approaches.',
        },
        {
          kind: 'slide',
          id: 'd6-rm-s6',
          title: 'Disclosure & Apology Programs',
          content:
            'Communication and Resolution Programs (CRPs) replace the traditional "deny and defend" approach with proactive disclosure when harm occurs. Evidence shows that honest disclosure, genuine apology, and fair compensation reduce claims, litigation costs, and time to resolution. Many states have apology laws that protect expressions of sympathy from being used as evidence of liability.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Deny & Defend (Traditional)',
              items: [
                'Withhold information from patient/family',
                'Avoid acknowledging errors',
                'Rely on litigation to resolve claims',
                'Higher legal costs, longer resolution',
                'Damages trust and reputation',
              ],
            },
            right: {
              label: 'Communication & Resolution (CRP)',
              items: [
                'Prompt, transparent disclosure to patient/family',
                'Genuine apology and accountability',
                'Proactive investigation and learning',
                'Fair compensation when warranted',
                'Lower costs, faster resolution, preserved trust',
              ],
            },
          },
          keyTakeaway:
            'Communication and Resolution Programs reduce claims costs and litigation through honest disclosure, apology, and fair compensation.',
        },
        {
          kind: 'slide',
          id: 'd6-rm-s7',
          title: 'High-Risk Clinical Areas',
          content:
            'Certain clinical areas carry disproportionate malpractice risk due to high acuity, time pressure, diagnostic uncertainty, and the severity of potential outcomes. Risk management programs should provide targeted support to these areas through enhanced documentation standards, peer review, simulation training, and dedicated risk assessments.',
          visual: {
            type: 'list',
            items: [
              'Obstetrics: Birth injuries, shoulder dystocia, fetal monitoring interpretation',
              'Emergency Medicine: Missed diagnoses (MI, stroke, sepsis), high volume, time pressure',
              'Surgery: Wrong-site procedures, retained foreign objects, informed consent',
              'Anesthesia: Airway management, medication errors, monitoring failures',
              'Radiology: Missed findings, communication of critical results',
              'Behavioral Health: Suicide risk, elopement, violence',
            ],
          },
          keyTakeaway:
            'Obstetrics, emergency medicine, surgery, anesthesia, radiology, and behavioral health carry the highest malpractice risk.',
        },
      ],
    },
    {
      id: 'd6-risk-management-practice',
      topicId: 'd6-risk-management',
      title: 'Risk Management Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd6-rm-q1',
          type: 'multiple-choice',
          prompt: 'Which clinical area is consistently among the highest for malpractice claims payouts?',
          options: ['Dermatology', 'Obstetrics', 'Ophthalmology', 'Rehabilitation'],
          correctAnswer: 1,
          explanation:
            'Obstetrics consistently ranks among the highest for malpractice payouts due to the severity of birth injuries and the long statute of limitations for minors.',
          difficulty: 1,
          tags: ['high-risk', 'malpractice'],
        },
        {
          kind: 'question',
          id: 'd6-rm-q2',
          type: 'multiple-choice',
          prompt:
            'Research shows that the strongest predictor of whether a patient files a malpractice claim is:',
          options: [
            'Severity of the clinical outcome',
            'Quality of communication with the patient',
            'Hospital size',
            'Whether the physician is board-certified',
          ],
          correctAnswer: 1,
          explanation:
            'Studies consistently show that communication quality is a stronger predictor of litigation than the clinical outcome itself. Patients who feel heard and respected are less likely to sue.',
          difficulty: 2,
          tags: ['claims-prevention', 'communication'],
        },
        {
          kind: 'question',
          id: 'd6-rm-q3',
          type: 'true-false',
          prompt:
            'A captive insurance company is an insurance subsidiary owned by the healthcare organization it insures.',
          options: ['True', 'False'],
          correctAnswer: 0,
          explanation:
            'A captive insurance company is formed and owned by the organization it insures, providing more control over claims management, pricing, and investment of premiums.',
          difficulty: 2,
          tags: ['risk-financing', 'captive'],
        },
        {
          kind: 'question',
          id: 'd6-rm-q4',
          type: 'multiple-choice',
          prompt: 'In the Safety Assessment Code (SAC) matrix, a SAC 1 event requires:',
          options: [
            'Trending only',
            'Apparent cause analysis',
            'Immediate RCA and executive notification',
            'No action if no harm occurred',
          ],
          correctAnswer: 2,
          explanation:
            'SAC 1 events are catastrophic (death or major permanent harm) and require immediate root cause analysis, executive notification, and comprehensive corrective action.',
          difficulty: 1,
          tags: ['sac', 'incident-reporting'],
        },
        {
          kind: 'question',
          id: 'd6-rm-q5',
          type: 'matching',
          prompt: 'Match each risk financing method to its description.',
          matchPairs: [
            { term: 'Self-insurance', definition: 'Fund claims from organizational reserves' },
            { term: 'Captive insurance', definition: 'Organization-owned insurance subsidiary' },
            { term: 'Commercial insurance', definition: 'Purchase policies from external carriers' },
            { term: 'Risk retention group', definition: 'Pool of similar entities sharing risk' },
          ],
          correctAnswer: [
            'Fund claims from organizational reserves',
            'Organization-owned insurance subsidiary',
            'Purchase policies from external carriers',
            'Pool of similar entities sharing risk',
          ],
          explanation:
            'Each financing method offers different levels of control, cost, and risk exposure appropriate for different organization sizes and risk profiles.',
          difficulty: 2,
          tags: ['risk-financing', 'methods'],
        },
        {
          kind: 'question',
          id: 'd6-rm-q6',
          type: 'multiple-choice',
          prompt:
            'Communication and Resolution Programs (CRPs) have been shown to:',
          options: [
            'Increase litigation costs but improve patient satisfaction',
            'Reduce claims, litigation costs, and time to resolution',
            'Have no measurable impact on outcomes',
            'Increase the number of claims filed',
          ],
          correctAnswer: 1,
          explanation:
            'Evidence from organizations like the University of Michigan shows CRPs reduce claims, lower litigation costs, and shorten resolution times while maintaining trust.',
          difficulty: 2,
          tags: ['crp', 'disclosure'],
        },
        {
          kind: 'question',
          id: 'd6-rm-q7',
          type: 'true-false',
          prompt:
            'Apology laws protect expressions of sympathy from being used as evidence of liability in court.',
          options: ['True', 'False'],
          correctAnswer: 0,
          explanation:
            'Many states have enacted apology laws that protect statements of sympathy and expressions of regret from being admitted as evidence of fault in malpractice proceedings.',
          difficulty: 2,
          tags: ['apology-laws', 'legal'],
        },
        {
          kind: 'question',
          id: 'd6-rm-q8',
          type: 'fill-blank',
          prompt:
            'The five ERM components are: Risk Identification, Risk Assessment, Risk Mitigation, Risk ________, and Risk Reporting.',
          correctAnswer: 'Monitoring',
          explanation:
            'The ERM cycle includes Identification, Assessment, Mitigation, Monitoring (ongoing tracking), and Reporting to governance bodies.',
          difficulty: 2,
          tags: ['erm', 'components'],
        },
        {
          kind: 'question',
          id: 'd6-rm-q9',
          type: 'scenario',
          scenarioContext:
            'A surgical patient suffers a retained sponge discovered on post-op imaging. The surgeon and risk manager discuss how to communicate with the patient and family.',
          prompt: 'According to Communication and Resolution Program best practices, what is the appropriate first step?',
          options: [
            'Wait for the patient to discover the issue and file a complaint',
            'Disclose the event promptly and honestly to the patient and family',
            'Refer the matter immediately to legal counsel with no patient communication',
            'Document the event but delay disclosure until the full investigation is complete',
          ],
          correctAnswer: 1,
          explanation:
            'CRP best practices require prompt, honest disclosure to the patient and family. Early disclosure, paired with investigation and appropriate apology, is both ethical and effective.',
          difficulty: 2,
          tags: ['disclosure', 'crp', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd6-rm-q10',
          type: 'multiple-choice',
          prompt: 'Which of the following is the MOST common category of malpractice claims?',
          options: [
            'Medication errors',
            'Falls',
            'Diagnostic errors',
            'Surgical site infections',
          ],
          correctAnswer: 2,
          explanation:
            'Diagnostic errors (missed, delayed, or wrong diagnoses) are the most common and highest-cost category of malpractice claims across healthcare.',
          difficulty: 2,
          tags: ['malpractice', 'diagnostic-errors'],
        },
        {
          kind: 'question',
          id: 'd6-rm-q11',
          type: 'drag-drop',
          prompt: 'Categorize each risk financing approach by organization size fit.',
          categories: [
            {
              name: 'Smaller Organizations',
              items: ['Commercial insurance policies', 'Risk retention group membership'],
            },
            {
              name: 'Large Health Systems',
              items: ['Self-insurance with reserves', 'Captive insurance subsidiary'],
            },
          ],
          correctAnswer: ['Commercial insurance policies', 'Risk retention group membership', 'Self-insurance with reserves', 'Captive insurance subsidiary'],
          explanation:
            'Smaller organizations typically rely on commercial insurance or risk pools, while large health systems can afford self-insurance programs and captive subsidiaries.',
          difficulty: 3,
          tags: ['risk-financing', 'organization-size'],
        },
        {
          kind: 'question',
          id: 'd6-rm-q12',
          type: 'multiple-choice',
          prompt:
            'An ERM risk register typically scores each identified risk on which two dimensions?',
          options: [
            'Cost and duration',
            'Likelihood and impact',
            'Frequency and severity',
            'Prevalence and mortality',
          ],
          correctAnswer: 1,
          explanation:
            'ERM risk registers score risks on likelihood (probability of occurrence) and impact (consequence if it occurs), then plot them on a heat map to prioritize mitigation efforts.',
          difficulty: 1,
          tags: ['erm', 'risk-register'],
        },
      ],
    },
  ],
};
