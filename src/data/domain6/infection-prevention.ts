import type { Topic } from '../../types';

export const infectionPrevention: Topic = {
  id: 'd6-infection-prevention',
  domainId: 'quality-safety',
  title: 'Infection Prevention & Control Programs',
  description:
    'HAI surveillance (CLABSI, CAUTI, SSI, CDI, MRSA), hand hygiene compliance, isolation protocols, environmental cleaning validation, care bundles, and antibiotic stewardship.',
  lessons: [
    {
      id: 'd6-infection-prevention-learn',
      topicId: 'd6-infection-prevention',
      title: 'Infection Prevention & Control Programs',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd6-ip-s1',
          title: 'Healthcare-Associated Infections (HAIs) Overview',
          content:
            'Healthcare-associated infections are infections patients acquire during the course of receiving healthcare treatment. HAIs affect approximately 1 in 31 hospital patients on any given day. They are a leading cause of preventable harm and death, costing the U.S. healthcare system an estimated $28-45 billion annually. CMS publicly reports HAI rates and ties them to financial penalties through VBP and HAC Reduction programs.',
          visual: {
            type: 'table',
            headers: ['HAI Type', 'Abbreviation', 'Primary Risk Factor'],
            rows: [
              ['Central line-associated bloodstream infection', 'CLABSI', 'Central venous catheter'],
              ['Catheter-associated urinary tract infection', 'CAUTI', 'Indwelling urinary catheter'],
              ['Surgical site infection', 'SSI', 'Surgical procedure'],
              ['Clostridioides difficile infection', 'CDI', 'Antibiotic exposure, age'],
              ['MRSA bacteremia', 'MRSA', 'Invasive devices, prior colonization'],
            ],
          },
          keyTakeaway:
            'HAIs affect 1 in 31 hospital patients, cost $28-45 billion annually, and are tied to CMS financial penalties.',
        },
        {
          kind: 'slide',
          id: 'd6-ip-s2',
          title: 'HAI Surveillance & NHSN Reporting',
          content:
            'The CDC National Healthcare Safety Network (NHSN) is the national HAI surveillance system. Hospitals report HAI data to NHSN, which calculates Standardized Infection Ratios (SIRs) comparing actual infections to predicted infections based on national baseline data. SIR < 1.0 means fewer infections than predicted; SIR > 1.0 means more. CMS uses SIR data for public reporting and payment programs.',
          visual: {
            type: 'formula',
            expression: 'SIR = Observed Infections / Predicted Infections',
            variables: {
              'Observed Infections': 'Actual number of HAIs identified using NHSN definitions',
              'Predicted Infections': 'Expected count based on national baseline, adjusted for risk factors',
              'SIR < 1.0': 'Fewer infections than predicted (better than baseline)',
              'SIR > 1.0': 'More infections than predicted (worse than baseline)',
            },
          },
          keyTakeaway:
            'NHSN calculates Standardized Infection Ratios (SIR) comparing observed to predicted infections; SIR < 1.0 is better than baseline.',
        },
        {
          kind: 'slide',
          id: 'd6-ip-s3',
          title: 'Evidence-Based Care Bundles',
          content:
            'Care bundles are a set of evidence-based practices that, when performed together and reliably, improve patient outcomes. The bundle concept was pioneered by IHI. Compliance requires completing ALL elements; partial compliance does not count. Bundle compliance rates are tracked as all-or-nothing measures.',
          visual: {
            type: 'comparison',
            left: {
              label: 'CLABSI Prevention Bundle',
              items: [
                'Hand hygiene before insertion',
                'Maximal sterile barrier precautions',
                'Chlorhexidine skin antisepsis',
                'Optimal catheter site selection (avoid femoral)',
                'Daily review of line necessity',
              ],
            },
            right: {
              label: 'CAUTI Prevention Bundle',
              items: [
                'Insert only for appropriate indications',
                'Use aseptic technique for insertion',
                'Maintain closed drainage system',
                'Daily assessment of continued need',
                'Remove catheter as soon as possible',
              ],
            },
          },
          keyTakeaway:
            'Care bundles require ALL elements performed together; partial compliance does not count. CLABSI and CAUTI bundles are the most widely adopted.',
        },
        {
          kind: 'slide',
          id: 'd6-ip-s4',
          title: 'Hand Hygiene Compliance',
          content:
            'Hand hygiene is the single most effective measure for preventing HAIs, yet compliance rates average only 40-60% in many hospitals. The WHO "5 Moments for Hand Hygiene" framework defines when hand hygiene is required. Organizations use direct observation, electronic monitoring, and product usage data to measure and improve compliance.',
          visual: {
            type: 'list',
            items: [
              'Moment 1: Before touching a patient',
              'Moment 2: Before a clean/aseptic procedure',
              'Moment 3: After body fluid exposure risk',
              'Moment 4: After touching a patient',
              'Moment 5: After touching patient surroundings',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Hand hygiene is the most effective HAI prevention measure; WHO defines 5 Moments when it is required.',
        },
        {
          kind: 'slide',
          id: 'd6-ip-s5',
          title: 'Isolation Protocols',
          content:
            'Transmission-based precautions supplement standard precautions when patients are known or suspected to be infected with certain pathogens. Three categories exist based on the mode of transmission. Proper donning and doffing of personal protective equipment (PPE) is critical; incorrect technique is a leading cause of self-contamination.',
          visual: {
            type: 'table',
            headers: ['Precaution Type', 'PPE Required', 'Example Conditions'],
            rows: [
              ['Contact', 'Gown and gloves', 'MRSA, VRE, C. difficile, scabies'],
              ['Droplet', 'Surgical mask (within 6 feet)', 'Influenza, pertussis, meningococcal disease'],
              ['Airborne', 'N95 respirator, negative-pressure room', 'Tuberculosis, measles, varicella, COVID-19 (aerosol-generating)'],
            ],
          },
          keyTakeaway:
            'Three isolation categories (contact, droplet, airborne) match PPE requirements to pathogen transmission mode.',
        },
        {
          kind: 'slide',
          id: 'd6-ip-s6',
          title: 'Environmental Cleaning & Disinfection',
          content:
            'Environmental contamination contributes to HAI transmission, particularly for C. difficile and MRSA. Enhanced cleaning programs include daily and terminal cleaning protocols, UV-C disinfection, hydrogen peroxide vapor, and fluorescent marker or ATP bioluminescence monitoring to validate cleaning thoroughness. Terminal cleaning occurs after patient discharge or transfer.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Cleaning Validation Methods',
              items: [
                'Direct observation of cleaning process',
                'Fluorescent marker (reveals uncleaned surfaces)',
                'ATP bioluminescence (measures organic residue)',
                'Microbiological cultures (gold standard, slow)',
              ],
            },
            right: {
              label: 'Enhanced Disinfection Technologies',
              items: [
                'UV-C light disinfection robots',
                'Hydrogen peroxide vapor (HPV)',
                'Electrostatic sprayers',
                'Copper-infused surfaces (continuous)',
              ],
            },
          },
          keyTakeaway:
            'Environmental cleaning validation uses fluorescent markers and ATP testing; enhanced technologies like UV-C supplement manual cleaning.',
        },
        {
          kind: 'slide',
          id: 'd6-ip-s7',
          title: 'Antibiotic Stewardship Programs',
          content:
            'Antibiotic stewardship aims to optimize antibiotic use to improve patient outcomes, reduce C. difficile and resistant organism emergence, and decrease costs. The CDC Core Elements require hospital leadership commitment, accountability, drug expertise (pharmacy), tracking, reporting, and education. Common strategies include prospective audit and feedback, formulary restriction, and automatic stop orders.',
          visual: {
            type: 'list',
            items: [
              'CDC Core Element: Leadership commitment and resources',
              'CDC Core Element: Physician leader accountability',
              'CDC Core Element: Pharmacy expertise for drug selection',
              'CDC Core Element: Action through prospective audit & feedback or preauthorization',
              'CDC Core Element: Tracking antibiotic use and resistance patterns',
              'CDC Core Element: Reporting data to prescribers',
              'CDC Core Element: Education for clinicians on optimal prescribing',
            ],
          },
          keyTakeaway:
            'Antibiotic stewardship follows CDC Core Elements to optimize prescribing, reduce CDI and resistance, and improve outcomes.',
        },
      ],
    },
    {
      id: 'd6-infection-prevention-practice',
      topicId: 'd6-infection-prevention',
      title: 'Infection Prevention Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd6-ip-q1',
          type: 'multiple-choice',
          prompt: 'What is the single most effective measure for preventing healthcare-associated infections?',
          options: [
            'Antibiotic prophylaxis',
            'Hand hygiene',
            'Environmental disinfection',
            'Isolation precautions',
          ],
          correctAnswer: 1,
          explanation:
            'Hand hygiene is universally recognized as the single most effective measure for preventing healthcare-associated infections.',
          difficulty: 1,
          tags: ['hand-hygiene', 'prevention'],
        },
        {
          kind: 'question',
          id: 'd6-ip-q2',
          type: 'multiple-choice',
          prompt:
            'An SIR (Standardized Infection Ratio) of 0.75 means:',
          options: [
            '75% of patients developed infections',
            'The hospital had 25% fewer infections than predicted',
            'The hospital had 75% more infections than predicted',
            'Hand hygiene compliance was 75%',
          ],
          correctAnswer: 1,
          explanation:
            'SIR = Observed/Predicted. An SIR of 0.75 means the hospital had 25% fewer infections than the national baseline predicted.',
          difficulty: 2,
          tags: ['sir', 'surveillance'],
        },
        {
          kind: 'question',
          id: 'd6-ip-q3',
          type: 'true-false',
          prompt:
            'A care bundle is considered compliant if at least 80% of its elements are performed.',
          options: ['True', 'False'],
          correctAnswer: 1,
          explanation:
            'Care bundle compliance requires ALL elements to be performed together. It is an all-or-nothing measure; partial compliance does not count.',
          difficulty: 1,
          tags: ['care-bundles', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd6-ip-q4',
          type: 'matching',
          prompt: 'Match each isolation type to the correct PPE requirement.',
          matchPairs: [
            { term: 'Contact precautions', definition: 'Gown and gloves' },
            { term: 'Droplet precautions', definition: 'Surgical mask' },
            { term: 'Airborne precautions', definition: 'N95 respirator and negative-pressure room' },
          ],
          correctAnswer: [
            'Gown and gloves',
            'Surgical mask',
            'N95 respirator and negative-pressure room',
          ],
          explanation:
            'Contact requires gown/gloves, droplet requires a surgical mask within 6 feet, and airborne requires an N95 respirator with the patient in a negative-pressure room.',
          difficulty: 1,
          tags: ['isolation', 'ppe'],
        },
        {
          kind: 'question',
          id: 'd6-ip-q5',
          type: 'multiple-choice',
          prompt: 'Which HAI is most strongly associated with indwelling urinary catheter use?',
          options: ['CLABSI', 'CAUTI', 'SSI', 'CDI'],
          correctAnswer: 1,
          explanation:
            'CAUTI (Catheter-Associated Urinary Tract Infection) is directly associated with indwelling urinary catheter use.',
          difficulty: 1,
          tags: ['cauti', 'hai'],
        },
        {
          kind: 'question',
          id: 'd6-ip-q6',
          type: 'multiple-choice',
          prompt:
            'Which of the following is NOT part of the CLABSI prevention bundle?',
          options: [
            'Maximal sterile barrier precautions',
            'Chlorhexidine skin antisepsis',
            'Prophylactic antibiotics before insertion',
            'Daily review of line necessity',
          ],
          correctAnswer: 2,
          explanation:
            'The CLABSI bundle includes hand hygiene, maximal barriers, chlorhexidine prep, optimal site selection, and daily necessity review. Prophylactic antibiotics are NOT part of the central line bundle.',
          difficulty: 2,
          tags: ['clabsi', 'bundle'],
        },
        {
          kind: 'question',
          id: 'd6-ip-q7',
          type: 'fill-blank',
          prompt:
            'The WHO hand hygiene framework defines ________ Moments for Hand Hygiene.',
          correctAnswer: '5',
          explanation:
            'The WHO "5 Moments for Hand Hygiene" framework defines five specific moments when hand hygiene is required during patient care.',
          difficulty: 1,
          tags: ['hand-hygiene', 'who'],
        },
        {
          kind: 'question',
          id: 'd6-ip-q8',
          type: 'true-false',
          prompt:
            'C. difficile requires airborne isolation precautions.',
          options: ['True', 'False'],
          correctAnswer: 1,
          explanation:
            'C. difficile is transmitted via the fecal-oral route through contact with spores. It requires contact precautions (gown and gloves), not airborne precautions. Notably, alcohol-based hand rub does not kill C. difficile spores; soap and water are required.',
          difficulty: 2,
          tags: ['c-difficile', 'isolation'],
        },
        {
          kind: 'question',
          id: 'd6-ip-q9',
          type: 'scenario',
          scenarioContext:
            'A hospital reports CLABSI data to NHSN and receives an SIR of 1.35. The infection preventionist presents this data to the quality committee and recommends action.',
          prompt: 'What does an SIR of 1.35 indicate, and what should the committee prioritize?',
          options: [
            'Fewer infections than expected; maintain current practices',
            '35% more infections than predicted; investigate bundle compliance and insertion practices',
            'The data is within normal limits; no action needed',
            '35% fewer infections; celebrate the achievement',
          ],
          correctAnswer: 1,
          explanation:
            'An SIR of 1.35 means 35% more CLABSIs than predicted by the national baseline. The committee should investigate insertion bundle compliance, maintenance practices, and line necessity reviews.',
          difficulty: 2,
          tags: ['sir', 'clabsi', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd6-ip-q10',
          type: 'multiple-choice',
          prompt:
            'Which environmental cleaning validation method uses a handheld device to measure organic residue on surfaces?',
          options: [
            'Fluorescent marker',
            'ATP bioluminescence',
            'UV-C detection',
            'Microbiological culture',
          ],
          correctAnswer: 1,
          explanation:
            'ATP (adenosine triphosphate) bioluminescence testing uses a handheld device to measure organic residue on surfaces, providing rapid quantitative feedback on cleaning effectiveness.',
          difficulty: 2,
          tags: ['environmental-cleaning', 'atp'],
        },
        {
          kind: 'question',
          id: 'd6-ip-q11',
          type: 'drag-drop',
          prompt: 'Categorize each condition by its required isolation precaution type.',
          categories: [
            {
              name: 'Contact Precautions',
              items: ['MRSA', 'C. difficile'],
            },
            {
              name: 'Airborne Precautions',
              items: ['Tuberculosis', 'Measles'],
            },
          ],
          correctAnswer: ['MRSA', 'C. difficile', 'Tuberculosis', 'Measles'],
          explanation:
            'MRSA and C. difficile spread via contact and require gown/gloves. Tuberculosis and measles are airborne and require N95 respirators and negative-pressure rooms.',
          difficulty: 2,
          tags: ['isolation', 'conditions'],
        },
      ],
    },
  ],
};
