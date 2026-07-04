import type { Topic } from '../../types';

export const claimsBilling: Topic = {
  id: 'd4-claims-billing',
  domainId: 'revenue-cycle',
  title: 'Claims Submission & Billing',
  description:
    'UB-04 and CMS-1500 claim forms, electronic claim submission (837I/837P), remittance advice (835), clearinghouses, timely filing limits, and coordination of benefits.',
  lessons: [
    {
      id: 'd4-claims-billing-learn',
      topicId: 'd4-claims-billing',
      title: 'Claims Submission & Billing',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd4-cb-s01',
          title: 'Claim Forms: UB-04 and CMS-1500',
          content:
            'Two primary claim forms are used in healthcare billing. The UB-04 (CMS-1450) is the institutional claim form used by hospitals, SNFs, home health agencies, and other facility-based providers. The CMS-1500 is the professional claim form used by physicians and non-institutional providers. Each form has specific field requirements (called form locators on UB-04 and field numbers on CMS-1500) that must be completed accurately for claim acceptance.',
          visual: {
            type: 'comparison',
            left: {
              label: 'UB-04 (Institutional)',
              items: [
                'Used by hospitals, SNFs, HHA, hospice',
                '81 form locators',
                'Revenue codes required',
                'Condition codes and occurrence codes',
                'Value codes for deductible/coinsurance',
                'Electronic equivalent: 837I',
              ],
            },
            right: {
              label: 'CMS-1500 (Professional)',
              items: [
                'Used by physicians, NPs, PAs, therapists',
                '33 fields/boxes',
                'Place of service codes',
                'Referring/ordering provider info',
                'Diagnosis pointer linking',
                'Electronic equivalent: 837P',
              ],
            },
          },
          keyTakeaway:
            'UB-04 is for institutional (facility) billing and CMS-1500 is for professional billing; hospitals often submit both for the same patient encounter.',
        },
        {
          kind: 'slide',
          id: 'd4-cb-s02',
          title: 'Electronic Claim Submission: 837I and 837P',
          content:
            'HIPAA mandates electronic submission of claims using the ASC X12 837 transaction set. The 837I (Institutional) is the electronic equivalent of the UB-04, and the 837P (Professional) is the electronic equivalent of the CMS-1500. Electronic claims are processed 30-40% faster than paper and have a higher clean claim rate. Nearly 97% of claims are now submitted electronically, though some workers compensation and certain payers still require paper.',
          visual: {
            type: 'table',
            headers: ['Transaction', 'Purpose', 'Form Equivalent', 'Key Data Elements'],
            rows: [
              ['837I', 'Institutional claims', 'UB-04', 'Revenue codes, condition codes, value codes, DRG'],
              ['837P', 'Professional claims', 'CMS-1500', 'CPT codes, place of service, modifiers, diagnosis pointers'],
              ['835', 'Remittance advice', 'Paper EOB/RA', 'Payment amounts, adjustments, denial reasons (CARCs/RARCs)'],
              ['837D', 'Dental claims', 'ADA form', 'Tooth numbers, surfaces, procedure codes'],
            ],
          },
          keyTakeaway:
            'Electronic 837 claim submission reduces processing time by 30-40% and is required by HIPAA for all covered entities.',
        },
        {
          kind: 'slide',
          id: 'd4-cb-s03',
          title: 'The Clearinghouse Function',
          content:
            'Clearinghouses are intermediaries that receive electronic claims from providers, scrub them against payer-specific edits, reformat as needed, and route to the correct payer. They also return claim status and electronic remittance advice. The claim scrubbing function is critical — it catches errors before submission that would cause payer rejection. Major clearinghouses include Availity, Change Healthcare (now part of Optum), Waystar, and Trizetto.',
          visual: {
            type: 'list',
            items: [
              'Receive claims from provider billing systems',
              'Scrub against NCCI edits, payer-specific rules, and data validation',
              'Reformat claims to each payer\'s specific requirements',
              'Route claims to correct payer electronically',
              'Return real-time claim status and rejection reports',
              'Process 835 remittance advice back to provider',
              'Provide analytics on claim acceptance and denial trends',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Clearinghouses serve as the quality control gateway between providers and payers, catching claim errors that would cause rejections before they reach the payer.',
        },
        {
          kind: 'slide',
          id: 'd4-cb-s04',
          title: 'Remittance Advice and Payment Posting',
          content:
            'The 835 Electronic Remittance Advice (ERA) provides detailed payment information from payers, including payment amounts, contractual adjustments, patient responsibility, and denial reasons using standardized Claim Adjustment Reason Codes (CARCs) and Remittance Advice Remark Codes (RARCs). Automated payment posting from 835 files reduces manual data entry, improves accuracy, and accelerates account resolution. Auto-posting rates above 85% are considered best-in-class.',
          visual: {
            type: 'table',
            headers: ['Code Type', 'Purpose', 'Example'],
            rows: [
              ['CARC', 'Claim Adjustment Reason Code — why payment differs from billed', 'CO-45: Charges exceed fee schedule allowable'],
              ['RARC', 'Remittance Advice Remark Code — additional explanation', 'N362: Missing/incomplete/invalid Medicare information'],
              ['Group Code CO', 'Contractual Obligation — provider adjustment', 'Write-off to contractual allowance'],
              ['Group Code PR', 'Patient Responsibility', 'Deductible, copay, coinsurance amounts'],
              ['Group Code OA', 'Other Adjustment', 'Non-standard adjustments'],
            ],
          },
          keyTakeaway:
            'Automated 835 payment posting with CARC/RARC analysis enables faster account resolution and provides data for denial trending and root cause analysis.',
        },
        {
          kind: 'slide',
          id: 'd4-cb-s05',
          title: 'Claim Scrubbing and Edit Management',
          content:
            'Claim scrubbing applies automated edits to claims before submission to catch errors that would cause rejection or denial. Edits include data validation (missing or invalid fields), NCCI bundling edits, diagnosis-procedure consistency checks, modifier validation, and payer-specific requirements. A multi-layered scrubbing approach — EHR edits, clearinghouse edits, and payer portal edits — maximizes the clean claim rate.',
          visual: {
            type: 'list',
            items: [
              'Layer 1: EHR/billing system front-end edits during charge entry',
              'Layer 2: Internal claim edit engine (pre-submission)',
              'Layer 3: Clearinghouse payer-specific scrubbing',
              'Layer 4: Payer front-end edits (real-time acknowledgment)',
              'Layer 5: Payer adjudication edits (post-acceptance)',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Each scrubbing layer catches different error types; organizations with 5 layers of claim editing achieve clean claim rates above 97%.',
        },
        {
          kind: 'slide',
          id: 'd4-cb-s06',
          title: 'Timely Filing Limits',
          content:
            'Every payer imposes a timely filing deadline — the maximum number of days from the date of service (or discharge) within which a claim must be submitted. Missing the timely filing deadline results in permanent denial with no appeal rights. Medicare allows 365 days (1 calendar year) from the date of service. Medicaid varies by state. Commercial payers range from 60-365 days depending on the contract. Tracking and managing timely filing risk is essential.',
          visual: {
            type: 'table',
            headers: ['Payer Type', 'Typical Filing Limit', 'Risk Management Strategy'],
            rows: [
              ['Medicare', '365 days from date of service', 'Monitor DNFB and coding backlog'],
              ['Medicaid', '90-365 days (varies by state)', 'Track state-specific deadlines'],
              ['Commercial (typical)', '90-180 days', 'Automated timely filing alerts in billing system'],
              ['Commercial (aggressive)', '60-90 days', 'Priority billing queue for short-deadline payers'],
              ['Workers Comp', 'Varies widely by state/carrier', 'Dedicated WC billing team'],
            ],
          },
          keyTakeaway:
            'Timely filing denials are 100% preventable and represent permanent revenue loss; automated deadline tracking and priority queuing are essential controls.',
        },
        {
          kind: 'slide',
          id: 'd4-cb-s07',
          title: 'Coordination of Benefits (COB)',
          content:
            'When a patient has coverage under two or more insurance plans, coordination of benefits rules determine which plan pays first (primary) and which pays second (secondary). Incorrect COB is one of the top five denial reasons. The birthday rule determines primary coverage for dependents (the parent whose birthday falls earlier in the calendar year has primary coverage). Medicare Secondary Payer (MSP) rules are particularly complex and heavily audited.',
          visual: {
            type: 'table',
            headers: ['Scenario', 'Primary Payer', 'Rule'],
            rows: [
              ['Employee with own coverage and spouse coverage', 'Own employer plan', 'Own plan always primary'],
              ['Dependent child, parents not divorced', 'Parent whose birthday is earlier in year', 'Birthday rule'],
              ['Medicare + employer group (>20 employees)', 'Employer group plan', 'MSP working aged rule'],
              ['Medicare + employer group (<20 employees)', 'Medicare', 'Small employer exception'],
              ['Medicare + auto accident', 'Auto insurance', 'MSP liability rule'],
              ['Retiree with Medicare + retiree plan', 'Medicare', 'Retiree plan is supplemental'],
            ],
          },
          keyTakeaway:
            'Correct identification of primary vs. secondary payer at registration prevents COB denials and ensures proper claim routing and payment sequencing.',
        },
        {
          kind: 'slide',
          id: 'd4-cb-s08',
          title: 'Claim Status Tracking',
          content:
            'After submission, claims enter the payer adjudication process. The 276/277 transaction set enables electronic claim status inquiry and response. Proactive claim status tracking identifies stalled or problematic claims before they age. Best practice is to begin follow-up on unpaid claims at 30 days post-submission, with escalating urgency for claims approaching 60 and 90 days. Automated claim status checking reduces manual follow-up workload by 40-60%.',
          visual: {
            type: 'list',
            items: [
              '276 transaction: Claim status inquiry sent to payer',
              '277 transaction: Claim status response from payer',
              'Automated batch status checks on all unpaid claims > 30 days',
              'Worklist prioritization based on dollar value and aging',
              'Escalation protocols for claims > 45 days without response',
              'Payer representative contacts for manual intervention when needed',
            ],
          },
          keyTakeaway:
            'Proactive claim status tracking beginning at 30 days post-submission prevents claims from aging into difficult-to-resolve territory.',
        },
        {
          kind: 'slide',
          id: 'd4-cb-s09',
          title: 'Patient Billing Statements',
          content:
            'After payer adjudication, the patient receives a bill for their financial responsibility (deductible, copay, coinsurance). Effective patient billing requires clear, easy-to-understand statements with a single balance, multiple payment options, and contact information for questions. Best practice includes consolidating all balances onto a single statement, offering online payment portals, and providing payment plan options for balances above a threshold (typically $200-$500).',
          visual: {
            type: 'comparison',
            left: {
              label: 'Effective Patient Statement',
              items: [
                'Single consolidated balance',
                'Clear description of services',
                'Insurance payment and adjustment shown',
                'Multiple payment options (online, phone, mail)',
                'QR code for mobile payment',
                'Financial assistance information included',
              ],
            },
            right: {
              label: 'Ineffective Patient Statement',
              items: [
                'Multiple confusing line items',
                'Technical billing codes without descriptions',
                'No explanation of insurance processing',
                'Mail-in check only',
                'Small print and complex layout',
                'No financial assistance information',
              ],
            },
          },
          keyTakeaway:
            'Clear, consumer-friendly patient statements with multiple payment options increase patient collection rates by 20-30% compared to traditional confusing billing formats.',
        },
        {
          kind: 'slide',
          id: 'd4-cb-s10',
          title: 'Secondary and Tertiary Billing',
          content:
            'When a patient has multiple insurance plans, the hospital must bill the primary payer first, then submit the balance with the primary ERA/EOB to the secondary payer, and potentially to a tertiary payer. Automated crossover programs (like Medicare/Medicaid automatic crossover) streamline this process. For non-crossover claims, the billing team must manually or semi-automatically submit secondary claims with primary payment information. Secondary billing delays can significantly impact AR days.',
          visual: {
            type: 'list',
            items: [
              'Primary claim submitted and adjudicated',
              'Primary ERA received with payment and adjustment details',
              'Secondary claim generated with primary payment information',
              'Secondary claim submitted within secondary payer filing limit',
              'Secondary ERA received; remaining balance billed to patient or tertiary',
              'Patient responsibility statement generated for any remaining balance',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Automated crossover programs and timely secondary claim submission prevent revenue leakage from secondary insurance that should be paying the patient\'s remaining balance.',
        },
        {
          kind: 'slide',
          id: 'd4-cb-s11',
          title: 'Billing Compliance and the False Claims Act',
          content:
            'The False Claims Act (FCA) imposes penalties of $11,000-$23,000 per false claim plus treble damages. Billing compliance requires accurate coding, proper modifier use, medical necessity documentation, and correct billing of services actually rendered. Qui tam provisions allow whistleblowers to file FCA lawsuits on behalf of the government and receive 15-30% of recovery. Effective compliance programs include claim audits, coder education, and a reporting hotline.',
          visual: {
            type: 'table',
            headers: ['FCA Risk Area', 'Example', 'Prevention'],
            rows: [
              ['Upcoding', 'Billing a higher E/M level than documented', 'Documentation audits and coder education'],
              ['Unbundling', 'Separately billing components of a bundled procedure', 'NCCI edit enforcement in billing system'],
              ['Billing for services not rendered', 'Charging for tests not performed', 'Charge reconciliation audits'],
              ['Kickback-related billing', 'Billing for referred patients under arrangement', 'Anti-kickback compliance review'],
              ['Medically unnecessary services', 'Billing for services without medical justification', 'Medical necessity documentation and LCD/NCD checks'],
            ],
          },
          keyTakeaway:
            'False Claims Act violations can result in penalties exceeding the original claim amount by 6-10x; proactive compliance programs are far less expensive than settlements.',
        },
      ],
    },
    {
      id: 'd4-claims-billing-practice',
      topicId: 'd4-claims-billing',
      title: 'Claims Submission & Billing Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd4-cb-q01',
          type: 'multiple-choice',
          prompt: 'Which claim form is used for hospital (institutional) billing?',
          options: ['CMS-1500', 'UB-04', 'ADA dental form', 'W-2'],
          correctAnswer: 1,
          explanation:
            'The UB-04 (CMS-1450) is the institutional claim form used by hospitals, SNFs, home health, and other facility providers. The CMS-1500 is used for professional (physician) billing.',
          difficulty: 1,
          tags: ['claims', 'forms', 'UB-04'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q02',
          type: 'matching',
          prompt: 'Match each electronic transaction set with its purpose.',
          matchPairs: [
            { term: '837I', definition: 'Electronic institutional claim submission' },
            { term: '837P', definition: 'Electronic professional claim submission' },
            { term: '835', definition: 'Electronic remittance advice (payment information)' },
            { term: '276/277', definition: 'Claim status inquiry and response' },
          ],
          correctAnswer: ['Electronic institutional claim submission', 'Electronic professional claim submission', 'Electronic remittance advice (payment information)', 'Claim status inquiry and response'],
          explanation:
            'These HIPAA-mandated transaction sets standardize electronic healthcare billing. The 837 variants handle claims, 835 handles payment information, and 276/277 handles claim status checking.',
          difficulty: 1,
          tags: ['claims', 'transactions', 'HIPAA'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q03',
          type: 'true-false',
          prompt: 'Medicare allows 180 days from the date of service for timely claim filing.',
          correctAnswer: 'false',
          explanation:
            'Medicare allows 365 days (one calendar year) from the date of service for timely filing. Many commercial payers have shorter windows (90-180 days), which is why the 180-day figure may be confused with Medicare. Always verify payer-specific deadlines.',
          difficulty: 2,
          tags: ['claims', 'timely-filing', 'Medicare'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q04',
          type: 'scenario',
          scenarioContext:
            'A hospital submitted 50,000 claims last month. The clearinghouse report shows: 47,000 claims accepted on first pass, 2,000 claims rejected for data validation errors, 500 claims rejected for NCCI edit violations, and 500 claims rejected for payer-specific edit failures. The average cost to rework a rejected claim is $28.',
          prompt: 'What is the clean claim rate and the monthly cost of claim rejections?',
          options: [
            'Clean claim rate: 94%; Rework cost: $84,000',
            'Clean claim rate: 94%; Rework cost: $56,000',
            'Clean claim rate: 96%; Rework cost: $56,000',
            'Clean claim rate: 97%; Rework cost: $42,000',
          ],
          correctAnswer: 0,
          explanation:
            'Clean claim rate = 47,000 / 50,000 = 94%. Total rejections = 3,000. Rework cost = 3,000 x $28 = $84,000 per month ($1,008,000 annually). The clean claim rate is below the 95% benchmark, and the largest rejection category (data validation at 2,000) points to registration and coding accuracy as the priority fix.',
          difficulty: 2,
          tags: ['claims', 'clean-claim-rate', 'calculation', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q05',
          type: 'fill-blank',
          prompt: 'CARC stands for Claim Adjustment ___ Code.',
          correctAnswer: 'Reason',
          explanation:
            'CARC stands for Claim Adjustment Reason Code. CARCs are standardized codes on the 835 remittance advice that explain why a claim payment differs from the billed amount (e.g., CO-45 for fee schedule reduction).',
          difficulty: 1,
          tags: ['claims', 'CARC', 'remittance'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q06',
          type: 'multiple-choice',
          prompt: 'Under the birthday rule for coordination of benefits, which parent\'s plan is primary for a dependent child?',
          options: [
            'The father\'s plan is always primary',
            'The mother\'s plan is always primary',
            'The parent whose birthday falls earlier in the calendar year',
            'The parent with the higher-paying plan',
          ],
          correctAnswer: 2,
          explanation:
            'The birthday rule states that the plan of the parent whose birthday (month and day, not year) falls earlier in the calendar year is primary for dependent children. If both parents have the same birthday, the plan that has been in effect longer is primary.',
          difficulty: 2,
          tags: ['claims', 'COB', 'birthday-rule'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q07',
          type: 'drag-drop',
          prompt: 'Arrange the claim scrubbing layers in the correct order from first to last.',
          categories: [
            { name: 'Scrubbing Order (First to Last)', items: ['EHR front-end edits during charge entry', 'Internal claim edit engine pre-submission', 'Clearinghouse payer-specific scrubbing', 'Payer front-end edits at acceptance', 'Payer adjudication edits post-acceptance'] },
          ],
          correctAnswer: ['EHR front-end edits during charge entry', 'Internal claim edit engine pre-submission', 'Clearinghouse payer-specific scrubbing', 'Payer front-end edits at acceptance', 'Payer adjudication edits post-acceptance'],
          explanation:
            'Claims pass through five scrubbing layers: (1) EHR edits at charge entry, (2) internal pre-submission edits, (3) clearinghouse scrubbing, (4) payer front-end edits, and (5) payer adjudication. Each layer catches different error types, and earlier detection is less costly to correct.',
          difficulty: 2,
          tags: ['claims', 'scrubbing', 'workflow'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q08',
          type: 'scenario',
          scenarioContext:
            'A 65-year-old patient is employed full-time at a company with 25 employees. The patient has employer group health insurance and is also enrolled in Medicare. The hospital billed Medicare as primary and received a partial payment. Three months later, CMS notified the hospital of a Medicare Secondary Payer (MSP) violation.',
          prompt: 'Why was billing Medicare as primary incorrect?',
          options: [
            'Medicare is never primary for anyone over 65',
            'The employer group plan is primary because the employer has 20+ employees and the patient is a current employee (working aged MSP rule)',
            'Workers compensation is always primary over Medicare',
            'The patient should not have Medicare if they are still employed',
          ],
          correctAnswer: 1,
          explanation:
            'Under Medicare Secondary Payer rules, for working-aged beneficiaries (65+) who are actively employed and whose employer has 20 or more employees, the employer group health plan is primary and Medicare is secondary. The hospital should have billed the employer plan first, then submitted the balance to Medicare as secondary.',
          difficulty: 3,
          tags: ['claims', 'MSP', 'COB', 'Medicare', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q09',
          type: 'true-false',
          prompt: 'Auto-posting rates of 835 remittance advice above 85% are considered best-in-class.',
          correctAnswer: 'true',
          explanation:
            'Auto-posting rates above 85% are considered best-in-class for 835 electronic remittance processing. The remaining 15% typically requires manual review due to complex adjustments, partial payments, or denial codes that need human intervention.',
          difficulty: 2,
          tags: ['claims', 'payment-posting', '835', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q10',
          type: 'multiple-choice',
          prompt: 'False Claims Act penalties per false claim currently range from:',
          options: [
            '$1,000-$5,000 per claim',
            '$5,000-$11,000 per claim',
            '$11,000-$23,000 per claim plus treble damages',
            '$50,000-$100,000 per claim',
          ],
          correctAnswer: 2,
          explanation:
            'FCA penalties range from approximately $11,000 to $23,000 per false claim (adjusted periodically for inflation), plus treble damages (three times the amount of damages the government sustained). A single billing error pattern across thousands of claims can result in penalties in the hundreds of millions.',
          difficulty: 2,
          tags: ['claims', 'FCA', 'compliance', 'penalties'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q11',
          type: 'fill-blank',
          prompt: 'Electronic claims are processed ___-___% faster than paper claims.',
          correctAnswer: '30-40',
          explanation:
            'Electronic claims are processed 30-40% faster than paper claims because they eliminate manual data entry at the payer, pass through automated edits, and are routed electronically. This time savings translates directly into reduced AR days.',
          difficulty: 1,
          tags: ['claims', 'electronic', 'speed'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q12',
          type: 'matching',
          prompt: 'Match each group code on the 835 remittance with its meaning.',
          matchPairs: [
            { term: 'CO (Contractual Obligation)', definition: 'Provider write-off per payer contract terms' },
            { term: 'PR (Patient Responsibility)', definition: 'Amount the patient owes (deductible, copay, coinsurance)' },
            { term: 'OA (Other Adjustment)', definition: 'Non-standard adjustment not fitting CO or PR categories' },
            { term: 'PI (Payer Initiated)', definition: 'Reduction for reasons not related to contract or patient' },
          ],
          correctAnswer: ['Provider write-off per payer contract terms', 'Amount the patient owes (deductible, copay, coinsurance)', 'Non-standard adjustment not fitting CO or PR categories', 'Reduction for reasons not related to contract or patient'],
          explanation:
            'Group codes on the 835 classify who is responsible for the adjustment. CO adjustments are contractual write-offs, PR amounts are collected from the patient, OA covers miscellaneous adjustments, and PI indicates payer-initiated reductions.',
          difficulty: 2,
          tags: ['claims', '835', 'group-codes', 'remittance'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q13',
          type: 'scenario',
          scenarioContext:
            'A hospital billing department discovers that a commercial payer with a 90-day timely filing limit has 450 claims totaling $2.7 million that were submitted on day 88. The clearinghouse rejected all 450 claims for a batch formatting error. The billing team fixed the formatting issue and resubmitted on day 93.',
          prompt: 'What is the likely outcome and what should the hospital do?',
          options: [
            'The payer must accept the claims because the original submission was within the filing limit',
            'The claims will likely be denied for timely filing; the hospital should appeal with clearinghouse proof of original day-88 submission',
            'The hospital should write off all $2.7 million immediately',
            'The clearinghouse is liable for the lost revenue',
          ],
          correctAnswer: 1,
          explanation:
            'The payer may deny for timely filing based on the day-93 resubmission date. However, the hospital should appeal using the clearinghouse transmission report proving the original submission was on day 88 within the filing deadline. Many payer contracts include provisions for clearinghouse or system failures. The hospital should also negotiate with the payer using the proof of timely original submission.',
          difficulty: 3,
          tags: ['claims', 'timely-filing', 'appeals', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q14',
          type: 'multiple-choice',
          prompt: 'What is the primary function of a healthcare clearinghouse?',
          options: [
            'To determine the correct payment amount for claims',
            'To scrub, format, and route electronic claims between providers and payers',
            'To manage patient payment plans',
            'To assign DRG codes to inpatient claims',
          ],
          correctAnswer: 1,
          explanation:
            'Clearinghouses receive electronic claims from providers, scrub them against payer-specific edits, reformat as needed for each payer, and route them electronically. They do not determine payment amounts, manage payment plans, or assign DRGs.',
          difficulty: 1,
          tags: ['claims', 'clearinghouse', 'function'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q15',
          type: 'drag-drop',
          prompt: 'Categorize each item as found on the UB-04 or the CMS-1500.',
          categories: [
            { name: 'UB-04 (Institutional)', items: ['Revenue codes', 'Condition codes', 'Value codes', 'Type of bill'] },
            { name: 'CMS-1500 (Professional)', items: ['Place of service code', 'Referring provider', 'Diagnosis pointer', 'Rendering provider NPI'] },
          ],
          correctAnswer: ['Revenue codes', 'Condition codes', 'Value codes', 'Type of bill', 'Place of service code', 'Referring provider', 'Diagnosis pointer', 'Rendering provider NPI'],
          explanation:
            'Revenue codes, condition codes, value codes, and type of bill are specific to the UB-04 institutional claim. Place of service, referring provider, diagnosis pointers, and rendering provider NPI are specific to the CMS-1500 professional claim.',
          difficulty: 2,
          tags: ['claims', 'UB-04', 'CMS-1500', 'fields'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q16',
          type: 'true-false',
          prompt: 'Under the False Claims Act qui tam provisions, whistleblowers can receive 15-30% of the government\'s recovery.',
          correctAnswer: 'true',
          explanation:
            'Qui tam (whistleblower) provisions allow private citizens to file FCA lawsuits on behalf of the government. If the government intervenes and the case succeeds, the whistleblower receives 15-25% of recovery. If the government does not intervene and the whistleblower proceeds independently, they can receive 25-30%.',
          difficulty: 2,
          tags: ['claims', 'FCA', 'qui-tam', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q17',
          type: 'scenario',
          scenarioContext:
            'A hospital receives an 835 remittance showing the following for a surgical claim billed at $45,000: Payment = $18,000, CO adjustment = $22,000, PR (patient deductible) = $3,000, PR (coinsurance) = $2,000. The patient has a secondary insurance plan.',
          prompt: 'What is the correct sequence of next steps?',
          options: [
            'Bill the patient $5,000 for their deductible and coinsurance',
            'Write off the $22,000 contractual adjustment, then submit a secondary claim for the $5,000 patient responsibility with the primary ERA',
            'Appeal the $22,000 contractual adjustment as too high',
            'Write off the entire $27,000 in adjustments and patient responsibility',
          ],
          correctAnswer: 1,
          explanation:
            'The correct sequence: (1) Post the $18,000 payment, (2) write off the $22,000 CO contractual adjustment per contract terms, (3) submit a secondary claim to the patient\'s secondary insurance for the $5,000 patient responsibility ($3,000 deductible + $2,000 coinsurance) along with the primary ERA showing what was paid and adjusted. The secondary payer will determine their payment based on their contract terms.',
          difficulty: 3,
          tags: ['claims', 'payment-posting', 'secondary-billing', '835', 'scenario'],
        },
        {
          kind: 'question',
          id: 'd4-cb-q18',
          type: 'multiple-choice',
          prompt: 'When should proactive claim follow-up begin for unpaid claims?',
          options: [
            '7 days after submission',
            '14 days after submission',
            '30 days after submission',
            '60 days after submission',
          ],
          correctAnswer: 2,
          explanation:
            'Best practice is to begin proactive follow-up on unpaid claims at 30 days post-submission. This allows sufficient time for normal payer adjudication while catching stalled claims early. Claims approaching 60 and 90 days should receive escalated priority.',
          difficulty: 1,
          tags: ['claims', 'follow-up', 'AR', 'timing'],
        },
      ],
    },
  ],
};
