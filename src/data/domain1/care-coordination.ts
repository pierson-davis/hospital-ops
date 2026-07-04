import type { Topic } from '../../types';

export const careCoordination: Topic = {
  id: 'd1-care-coordination',
  domainId: 'clinical-operations',
  title: 'Care Coordination & Case Management',
  description:
    'Discharge planning, utilization review, care transitions, readmission prevention, and length of stay management.',
  lessons: [
    {
      id: 'd1-cc-learn',
      topicId: 'd1-care-coordination',
      title: 'Care Coordination & Case Management',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd1-cc-s1',
          title: 'Care Coordination Overview',
          content:
            'Care coordination ensures that patient care activities across multiple providers and settings are organized and information is shared effectively. Case managers and social workers serve as the primary coordinators, working alongside physicians, nurses, and ancillary staff. Effective care coordination reduces length of stay, prevents readmissions, and improves patient outcomes.',
          visual: {
            type: 'list',
            items: [
              'Case managers: clinical coordination, utilization review, and discharge planning',
              'Social workers: psychosocial assessment, resource connection, and barrier resolution',
              'Utilization review nurses: medical necessity determination and payer communication',
              'Transition coaches: post-discharge follow-up and readmission prevention',
              'Multidisciplinary rounding: daily coordination of care plan and discharge barriers',
            ],
          },
          keyTakeaway:
            'Care coordination is a team effort that requires defined roles for case managers, social workers, and utilization review staff.',
        },
        {
          kind: 'slide',
          id: 'd1-cc-s2',
          title: 'Discharge Planning',
          content:
            'Discharge planning should begin at admission to ensure a safe, timely transition from hospital to the next level of care. Early identification of discharge barriers (insurance, transportation, home support) prevents last-minute delays. Effective discharge planning reduces avoidable days and readmissions while improving patient satisfaction.',
          visual: {
            type: 'table',
            headers: ['Discharge Barrier', 'Prevalence', 'Mitigation Strategy'],
            rows: [
              ['Post-acute placement (SNF, rehab)', '15-25% of patients', 'Early screening and referral at admission'],
              ['Home services setup (DME, home health)', '10-20% of patients', 'Orders placed 24-48 hours before discharge'],
              ['Insurance authorization', '10-15% of patients', 'Concurrent review with payer throughout stay'],
              ['Patient/family readiness', '5-15% of patients', 'Teach-back education starting day one'],
              ['Pending test results', '10-20% of patients', 'Transition to outpatient follow-up when appropriate'],
            ],
          },
          keyTakeaway:
            'Discharge planning that starts at admission and addresses barriers proactively reduces avoidable hospital days.',
        },
        {
          kind: 'slide',
          id: 'd1-cc-s3',
          title: 'Utilization Review and Medical Necessity',
          content:
            'Utilization review (UR) ensures that inpatient stays meet medical necessity criteria established by CMS and commercial payers. UR nurses apply standardized criteria such as InterQual or Milliman to determine appropriate admission status and continued stay justification. Concurrent review catches status issues in real time rather than at billing.',
          visual: {
            type: 'comparison',
            left: {
              label: 'InterQual Criteria',
              items: [
                'Developed by Change Healthcare',
                'Clinical-evidence based decision rules',
                'Widely used by hospitals and payers',
                'Covers admission, continued stay, and discharge',
              ],
            },
            right: {
              label: 'Milliman Care Guidelines (MCG)',
              items: [
                'Developed by Milliman Inc.',
                'Evidence-based best practices',
                'Focus on optimal recovery benchmarks',
                'Includes ambulatory care guidelines',
              ],
            },
          },
          keyTakeaway:
            'Utilization review using InterQual or MCG criteria ensures medical necessity documentation and protects against payer denials.',
        },
        {
          kind: 'slide',
          id: 'd1-cc-s4',
          title: 'Length of Stay (LOS) Management',
          content:
            'Length of stay management aims to ensure patients receive the right care in the right setting for the right duration. Excess LOS increases costs, infection risk, and functional decline while reducing bed availability. LOS is benchmarked against expected values derived from diagnosis-related groups (DRGs) and severity adjustments.',
          visual: {
            type: 'formula',
            expression: 'LOS Index = Actual LOS / Expected LOS (Geometric Mean)',
            variables: {
              'Actual LOS': 'The patient\'s actual number of inpatient days',
              'Expected LOS': 'The geometric mean LOS for the patient\'s DRG and severity',
              'LOS Index': 'A ratio where 1.0 means actual equals expected; > 1.0 means longer than expected',
            },
          },
          keyTakeaway:
            'LOS Index benchmarks actual versus expected stay duration by DRG, with a target index of 1.0 or below.',
        },
        {
          kind: 'slide',
          id: 'd1-cc-s5',
          title: 'Readmission Prevention',
          content:
            'Hospital readmissions within 30 days are both a quality measure and a financial penalty under CMS\'s Hospital Readmissions Reduction Program (HRRP). Targeted conditions include heart failure, pneumonia, COPD, hip/knee replacement, and AMI. Effective prevention requires addressing clinical, educational, and social determinants of health before discharge.',
          visual: {
            type: 'table',
            headers: ['Prevention Strategy', 'Evidence Level', 'Implementation'],
            rows: [
              ['Medication reconciliation at discharge', 'Strong', 'Pharmacist-led review before discharge'],
              ['Teach-back patient education', 'Strong', 'Nurse verifies patient understanding'],
              ['Follow-up appointment within 7 days', 'Strong', 'Schedule before discharge, confirm attendance'],
              ['Transitional care management (TCM)', 'Strong', 'Phone call within 48 hours post-discharge'],
              ['Care transition programs (e.g., Coleman CTI)', 'Moderate-Strong', 'Patient coaching across care transitions'],
            ],
          },
          keyTakeaway:
            'Readmission prevention requires a bundle of evidence-based interventions spanning medication, education, follow-up, and transition support.',
        },
        {
          kind: 'slide',
          id: 'd1-cc-s6',
          title: 'Care Transitions and Post-Acute Coordination',
          content:
            'Care transitions occur when patients move between care settings, such as hospital to skilled nursing facility or hospital to home. Transition failures — including incomplete medication lists, unclear follow-up plans, and poor communication — are the primary drivers of readmissions. Standardized handoff tools like IDEAL Discharge Planning reduce transition errors.',
          visual: {
            type: 'list',
            items: [
              'I: Include the patient and family in discharge planning',
              'D: Discuss key topics (diagnosis, medications, red flags, follow-up)',
              'E: Educate using teach-back methodology',
              'A: Assess patient understanding and readiness',
              'L: Listen to patient concerns and preferences',
            ],
            ordered: false,
          },
          keyTakeaway:
            'The IDEAL Discharge Planning framework structures patient-centered transitions to reduce errors and readmissions.',
        },
        {
          kind: 'slide',
          id: 'd1-cc-s7',
          title: 'Observation vs. Inpatient Status',
          content:
            'Observation status is an outpatient classification for patients who need monitoring but may not meet inpatient admission criteria. The distinction affects patient out-of-pocket costs, hospital reimbursement, and SNF coverage eligibility. CMS requires patients to have 3 midnights of inpatient status before Medicare covers SNF placement.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Inpatient Status',
              items: [
                'Meets medical necessity for admission',
                'Billed under Part A (DRG-based)',
                'Lower patient cost-sharing',
                'Counts toward SNF 3-midnight rule',
              ],
            },
            right: {
              label: 'Observation Status',
              items: [
                'Does not meet inpatient criteria',
                'Billed under Part B (per service)',
                'Higher patient cost-sharing (20% copay)',
                'Does NOT count toward SNF eligibility',
              ],
            },
          },
          keyTakeaway:
            'The distinction between observation and inpatient status significantly impacts reimbursement, patient costs, and SNF eligibility.',
        },
      ],
    },
    {
      id: 'd1-cc-practice',
      topicId: 'd1-care-coordination',
      title: 'Care Coordination & Case Management Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd1-cc-q1',
          type: 'multiple-choice',
          prompt: 'When should discharge planning ideally begin for a newly admitted patient?',
          options: ['At admission', '24 hours before discharge', '48 hours after admission', 'When the physician writes the discharge order'],
          correctAnswer: 'At admission',
          explanation:
            'Discharge planning should begin at admission to identify barriers early, initiate referrals, and ensure a timely, safe transition. Starting at admission reduces avoidable hospital days.',
          difficulty: 1,
          tags: ['discharge-planning', 'timing', 'best-practice'],
        },
        {
          kind: 'question',
          id: 'd1-cc-q2',
          type: 'multiple-choice',
          prompt: 'Which of the following is a standardized criteria set used for utilization review to determine medical necessity?',
          options: ['InterQual', 'HCAHPS', 'Leapfrog', 'HEDIS'],
          correctAnswer: 'InterQual',
          explanation:
            'InterQual (by Change Healthcare) and Milliman Care Guidelines (MCG) are the two most widely used standardized criteria sets for utilization review and medical necessity determination.',
          difficulty: 1,
          tags: ['utilization-review', 'interqual', 'criteria'],
        },
        {
          kind: 'question',
          id: 'd1-cc-q3',
          type: 'multiple-choice',
          prompt: 'Under the Hospital Readmissions Reduction Program (HRRP), which of the following conditions is NOT one of the targeted conditions?',
          options: ['Appendicitis', 'Heart failure', 'Pneumonia', 'COPD'],
          correctAnswer: 'Appendicitis',
          explanation:
            'CMS HRRP targets heart failure, pneumonia, COPD, AMI, hip/knee replacement, and CABG surgery. Appendicitis is not one of the targeted conditions.',
          difficulty: 2,
          tags: ['hrrp', 'readmissions', 'cms'],
        },
        {
          kind: 'question',
          id: 'd1-cc-q4',
          type: 'multiple-choice',
          prompt: 'A patient has an actual LOS of 6 days and an expected LOS (geometric mean) of 4 days. What is the LOS Index?',
          options: ['1.50', '0.67', '1.00', '2.00'],
          correctAnswer: '1.50',
          explanation:
            'LOS Index = Actual LOS / Expected LOS = 6 / 4 = 1.50. An index above 1.0 indicates the patient stayed 50% longer than the DRG-adjusted expected stay.',
          difficulty: 2,
          tags: ['los', 'calculations', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd1-cc-q5',
          type: 'multiple-choice',
          prompt: 'How many midnights of inpatient status must a Medicare patient have before Medicare covers skilled nursing facility (SNF) placement?',
          options: ['3 midnights', '1 midnight', '5 midnights', '7 midnights'],
          correctAnswer: '3 midnights',
          explanation:
            'CMS requires 3 midnights of inpatient status (not observation) before Medicare Part A will cover SNF placement. Observation time does not count toward this requirement.',
          difficulty: 2,
          tags: ['observation', 'snf', 'medicare', 'midnights'],
        },
        {
          kind: 'question',
          id: 'd1-cc-q6',
          type: 'true-false',
          prompt: 'Observation status counts toward the 3-midnight requirement for Medicare SNF coverage.',
          correctAnswer: 'false',
          explanation:
            'Observation status is classified as outpatient and does NOT count toward the 3-midnight inpatient requirement for Medicare SNF coverage. Only inpatient status midnights qualify.',
          difficulty: 2,
          tags: ['observation', 'snf', 'medicare'],
        },
        {
          kind: 'question',
          id: 'd1-cc-q7',
          type: 'true-false',
          prompt: 'Transitional care management (TCM) requires a phone call to the patient within 48 hours of hospital discharge.',
          correctAnswer: 'true',
          explanation:
            'CMS TCM guidelines require interactive contact (phone or face-to-face) within 2 business days of discharge, plus a face-to-face visit within 7 or 14 days depending on complexity.',
          difficulty: 2,
          tags: ['tcm', 'transitions', 'cms'],
        },
        {
          kind: 'question',
          id: 'd1-cc-q8',
          type: 'fill-blank',
          prompt: 'The CMS Hospital Readmissions Reduction Program penalizes hospitals for excess readmissions within ____ days of discharge.',
          correctAnswer: '30',
          explanation:
            'HRRP measures unplanned readmissions within 30 days of discharge for targeted conditions. Hospitals with excess readmissions face reductions in Medicare base operating DRG payments.',
          difficulty: 1,
          tags: ['hrrp', 'readmissions', '30-day'],
        },
        {
          kind: 'question',
          id: 'd1-cc-q9',
          type: 'matching',
          prompt: 'Match each care coordination role with its primary responsibility.',
          matchPairs: [
            { term: 'Case Manager', definition: 'Clinical coordination, utilization review, and discharge planning' },
            { term: 'Social Worker', definition: 'Psychosocial assessment and community resource connection' },
            { term: 'Utilization Review Nurse', definition: 'Medical necessity determination and payer communication' },
            { term: 'Transition Coach', definition: 'Post-discharge follow-up and readmission prevention' },
          ],
          correctAnswer: ['Case Manager', 'Social Worker', 'Utilization Review Nurse', 'Transition Coach'],
          explanation:
            'Each role in the care coordination team has distinct responsibilities that together ensure safe, efficient patient transitions.',
          difficulty: 1,
          tags: ['roles', 'care-coordination', 'matching'],
        },
        {
          kind: 'question',
          id: 'd1-cc-q10',
          type: 'drag-drop',
          prompt: 'Categorize each item as either an inpatient status characteristic or an observation status characteristic.',
          categories: [
            {
              name: 'Inpatient Status',
              items: ['Billed under Medicare Part A', 'Lower patient cost-sharing', 'Counts toward SNF 3-midnight rule'],
            },
            {
              name: 'Observation Status',
              items: ['Billed under Medicare Part B', 'Higher patient cost-sharing (20% copay)', 'Does not count toward SNF eligibility'],
            },
          ],
          correctAnswer: ['Inpatient Status', 'Observation Status'],
          explanation:
            'Understanding the differences between inpatient and observation status is critical for case managers and affects patient financial exposure and post-acute care options.',
          difficulty: 2,
          tags: ['observation', 'inpatient', 'status', 'categorization'],
        },
        {
          kind: 'question',
          id: 'd1-cc-q11',
          type: 'scenario',
          prompt: 'What is the most appropriate action for the case manager?',
          scenarioContext:
            'A 78-year-old Medicare patient with heart failure was admitted 4 days ago and is now medically ready for discharge. She lives alone, requires home oxygen and a walker, and has no family nearby. Her physician has ordered home health nursing and physical therapy. The patient expresses anxiety about going home alone. The hospital has a 22% heart failure readmission rate (national average: 21.5%).',
          options: [
            'Arrange home health services, DME delivery, and enroll the patient in a transitional care program with 48-hour phone follow-up',
            'Discharge the patient home with printed instructions and a follow-up appointment in 2 weeks',
            'Keep the patient in the hospital until she feels comfortable going home',
            'Transfer the patient to a skilled nursing facility for further monitoring',
          ],
          correctAnswer: 'Arrange home health services, DME delivery, and enroll the patient in a transitional care program with 48-hour phone follow-up',
          explanation:
            'This patient has multiple readmission risk factors: heart failure, living alone, equipment needs, and anxiety. A comprehensive discharge plan with home health, DME, and transitional care management addresses these risks while avoiding unnecessary extended hospitalization or SNF placement.',
          difficulty: 3,
          tags: ['scenario', 'discharge-planning', 'readmission-prevention', 'heart-failure'],
        },
        {
          kind: 'question',
          id: 'd1-cc-q12',
          type: 'multiple-choice',
          prompt: 'What does the "E" in the IDEAL Discharge Planning framework stand for?',
          options: [
            'Educate using teach-back methodology',
            'Evaluate patient vital signs',
            'Establish a post-discharge care plan',
            'Ensure insurance authorization',
          ],
          correctAnswer: 'Educate using teach-back methodology',
          explanation:
            'In the IDEAL framework: I = Include patient/family, D = Discuss key topics, E = Educate using teach-back, A = Assess understanding, L = Listen to concerns.',
          difficulty: 1,
          tags: ['ideal', 'discharge', 'patient-education'],
        },
      ],
    },
  ],
};
