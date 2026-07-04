import type { Topic } from '../../types';

export const capitalPlanning: Topic = {
  id: 'd7-capital-planning',
  domainId: 'facilities-technology',
  title: 'Capital Planning & Construction Projects',
  description:
    'Capital request process, project management methods (design-bid-build, design-build), Infection Control Risk Assessment (ICRA), regulatory requirements for construction, certificate of occupancy, and OSHPD.',
  lessons: [
    {
      id: 'd7-cp-learn',
      topicId: 'd7-capital-planning',
      title: 'Capital Planning & Construction Projects',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd7-cp-s1',
          title: 'Capital Request & Approval Process',
          content:
            'Hospital capital planning is the systematic process of evaluating, prioritizing, and funding major investments in facilities, equipment, and technology. Capital requests typically follow a structured process: department submission, financial analysis, strategic alignment review, prioritization scoring, and executive/board approval. Capital budgets are usually set annually, with requests competing for limited funds. Projects are scored on criteria including patient safety impact, regulatory compliance, revenue generation, and strategic alignment.',
          visual: {
            type: 'list',
            items: [
              'Department submits capital request with clinical and financial justification',
              'Finance team validates cost estimates and calculates ROI/payback period',
              'Capital committee scores and ranks all requests against criteria',
              'Senior leadership reviews ranked list and makes funding decisions',
              'Board of directors approves the annual capital budget',
              'Approved projects enter project planning and execution phase',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Capital requests are scored and ranked by a capital committee using criteria that include safety, compliance, revenue, and strategic alignment.',
        },
        {
          kind: 'slide',
          id: 'd7-cp-s2',
          title: 'Project Delivery Methods',
          content:
            'Hospital construction projects use several delivery methods, each with different risk allocation, cost control, and schedule implications. Design-Bid-Build (DBB) is the traditional sequential approach where design is completed before bidding construction. Design-Build (DB) combines design and construction under a single contract, enabling faster delivery and single-point accountability. Construction Manager at Risk (CMAR) adds an early construction partner during design who guarantees a maximum price.',
          visual: {
            type: 'table',
            headers: ['Delivery Method', 'Key Feature', 'Best For'],
            rows: [
              ['Design-Bid-Build', 'Sequential design, then competitive bid', 'Well-defined scope, cost certainty'],
              ['Design-Build', 'Single contract for design and construction', 'Speed, single-point accountability'],
              ['CMAR', 'CM hired during design, guarantees max price', 'Complex projects, early cost input'],
              ['Integrated Project Delivery', 'Owner, architect, contractor share risk/reward', 'Large, complex healthcare projects'],
            ],
          },
          keyTakeaway:
            'Design-Bid-Build provides cost certainty for defined scopes; Design-Build offers speed; CMAR provides early cost input on complex projects.',
        },
        {
          kind: 'slide',
          id: 'd7-cp-s3',
          title: 'Infection Control Risk Assessment (ICRA)',
          content:
            'An ICRA is required before any construction, renovation, or maintenance activity in or adjacent to patient care areas. The ICRA evaluates the risk of construction-related infections — particularly aspergillosis from disturbed dust and mold spores. The assessment uses a matrix that considers the project type (activity level A-D) and the patient risk group (lowest to highest) to determine the required containment and mitigation measures. Infection preventionists must be involved in ICRA planning.',
          visual: {
            type: 'table',
            headers: ['ICRA Class', 'Containment Level', 'Measures Required'],
            rows: [
              ['Class I', 'Minimal', 'Dust control during work, immediate cleanup'],
              ['Class II', 'Moderate', 'Barriers, mist work to control dust, HEPA vacuum'],
              ['Class III', 'Significant', 'Hard-wall barriers, negative pressure, anteroom'],
              ['Class IV', 'Maximum', 'Sealed barriers, negative pressure, HEPA filtration, dedicated HVAC'],
            ],
          },
          keyTakeaway:
            'ICRA is mandatory for all construction near patient areas; containment class is determined by project activity level and patient risk group.',
        },
        {
          kind: 'slide',
          id: 'd7-cp-s4',
          title: 'Regulatory Requirements for Hospital Construction',
          content:
            'Hospital construction is subject to extensive regulatory oversight beyond standard commercial building codes. The Facility Guidelines Institute (FGI) Guidelines for Design and Construction of Hospitals set minimum space, ventilation, and design standards adopted by most states. ADA compliance is mandatory for accessibility. State health department plan review and approval is typically required before construction begins. Fire marshal inspections ensure NFPA compliance throughout the project.',
          visual: {
            type: 'list',
            items: [
              'FGI Guidelines: minimum room sizes, ventilation rates, finish materials',
              'ADA/ABA Standards: accessibility requirements for patients and visitors',
              'State health department: plan review, permits, and inspections',
              'Fire marshal: NFPA 101 compliance review and inspections',
              'CMS/Joint Commission: life safety and environment of care standards',
              'Local building department: building permits, zoning, and code compliance',
            ],
          },
          keyTakeaway:
            'Hospital construction requires FGI guideline compliance, state health department plan review, ADA accessibility, and multiple regulatory inspections.',
        },
        {
          kind: 'slide',
          id: 'd7-cp-s5',
          title: 'OSHPD and State Facility Oversight',
          content:
            'In California, the Office of Statewide Health Planning and Development (OSHPD), now part of the Department of Health Care Access and Information (HCAI), has jurisdiction over hospital construction approval and inspection. OSHPD enforces seismic safety requirements unique to California and conducts plan review, permit issuance, and construction inspection for all hospital building projects. Other states have analogous agencies (e.g., AHCA in Florida, DPH in Massachusetts). Understanding the jurisdictional authority in each state is critical for project planning and timelines.',
          visual: {
            type: 'comparison',
            left: {
              label: 'OSHPD/HCAI (California)',
              items: [
                'Seismic compliance (SB 1953)',
                'State plan review and permitting',
                'On-site state inspection during construction',
                'Extended review timelines (months)',
              ],
            },
            right: {
              label: 'Other State Models',
              items: [
                'State health department plan review',
                'Local building department permits',
                'Fire marshal inspections',
                'Variable review timelines by state',
              ],
            },
          },
          keyTakeaway:
            'OSHPD/HCAI in California and analogous agencies in other states add state-level plan review, permitting, and inspection requirements to hospital construction.',
        },
        {
          kind: 'slide',
          id: 'd7-cp-s6',
          title: 'Certificate of Occupancy & Project Closeout',
          content:
            'A Certificate of Occupancy (CO) is the final regulatory approval that authorizes the use of a newly constructed or renovated hospital space. Obtaining the CO requires passing inspections from the local building department, fire marshal, and state health department. Project closeout also includes commissioning of all building systems, staff training, equipment installation and testing, and transfer of as-built documentation. The CO must be obtained before any patient care activities begin in the new space.',
          visual: {
            type: 'list',
            items: [
              'Final building inspection: structural, electrical, plumbing, mechanical',
              'Fire marshal inspection: fire alarm, sprinkler, barrier, egress compliance',
              'State health department inspection: FGI compliance, infection control verification',
              'Systems commissioning: HVAC, medical gases, emergency power, nurse call',
              'Staff training: new workflows, equipment, evacuation routes',
              'Certificate of Occupancy issued: space authorized for patient care',
            ],
            ordered: true,
          },
          keyTakeaway:
            'No patient care can begin in new construction until a Certificate of Occupancy is obtained after passing all required inspections.',
        },
        {
          kind: 'slide',
          id: 'd7-cp-s7',
          title: 'Construction Project Financial Management',
          content:
            'Hospital construction project financial management requires tracking budgets, change orders, contingencies, and cash flow throughout the project lifecycle. A construction contingency of 5-15% is typically included for unforeseen conditions. Change orders — modifications to the original scope — are the primary driver of cost overruns and must be rigorously controlled through a formal approval process. Owner\'s representatives help monitor contractor performance, budget adherence, and schedule compliance.',
          visual: {
            type: 'formula',
            expression: 'Total Project Cost = Hard Costs + Soft Costs + FF&E + Contingency',
            variables: {
              'Hard Costs': 'Construction labor and materials (60-70% of total)',
              'Soft Costs': 'Design, permits, inspections, project management (15-25%)',
              'FF&E': 'Furniture, fixtures, and equipment (10-15%)',
              Contingency: 'Reserve for unforeseen conditions (5-15%)',
            },
          },
          keyTakeaway:
            'Construction budgets include hard costs, soft costs, FF&E, and 5-15% contingency; change orders are the primary driver of cost overruns.',
        },
      ],
    },
    {
      id: 'd7-cp-practice',
      topicId: 'd7-capital-planning',
      title: 'Capital Planning & Construction Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd7-cp-q1',
          type: 'multiple-choice',
          prompt: 'Which project delivery method combines design and construction under a single contract?',
          options: ['Design-Bid-Build', 'Design-Build', 'CMAR', 'Lump Sum'],
          correctAnswer: 'Design-Build',
          explanation:
            'Design-Build combines design and construction services under a single contract, providing single-point accountability and typically faster project delivery than the sequential Design-Bid-Build method.',
          difficulty: 1,
          tags: ['delivery-methods', 'design-build', 'construction'],
        },
        {
          kind: 'question',
          id: 'd7-cp-q2',
          type: 'multiple-choice',
          prompt: 'What does ICRA stand for in the context of hospital construction?',
          options: [
            'Infection Control Risk Assessment',
            'Integrated Construction Review Authority',
            'Infrastructure Compliance and Regulatory Audit',
            'Internal Capital Request Approval',
          ],
          correctAnswer: 'Infection Control Risk Assessment',
          explanation:
            'ICRA (Infection Control Risk Assessment) evaluates the risk of construction-related infections and determines the containment measures required to protect patients.',
          difficulty: 1,
          tags: ['icra', 'infection-control', 'construction'],
        },
        {
          kind: 'question',
          id: 'd7-cp-q3',
          type: 'multiple-choice',
          prompt: 'Which ICRA class requires the most stringent containment measures including sealed barriers and HEPA filtration?',
          options: ['Class I', 'Class II', 'Class III', 'Class IV'],
          correctAnswer: 'Class IV',
          explanation:
            'ICRA Class IV requires maximum containment including sealed hard-wall barriers, negative pressure, HEPA filtration, and dedicated HVAC — used for major construction adjacent to the highest-risk patient populations.',
          difficulty: 2,
          tags: ['icra', 'containment', 'classes'],
        },
        {
          kind: 'question',
          id: 'd7-cp-q4',
          type: 'multiple-choice',
          prompt: 'What organization publishes the Guidelines for Design and Construction of Hospitals used by most states?',
          options: [
            'Facility Guidelines Institute (FGI)',
            'American Hospital Association (AHA)',
            'Centers for Medicare & Medicaid Services (CMS)',
            'Occupational Safety and Health Administration (OSHA)',
          ],
          correctAnswer: 'Facility Guidelines Institute (FGI)',
          explanation:
            'The Facility Guidelines Institute (FGI) publishes the Guidelines for Design and Construction of Hospitals, which set minimum standards for room sizes, ventilation, and design that most states adopt by reference.',
          difficulty: 2,
          tags: ['fgi', 'guidelines', 'design-standards'],
        },
        {
          kind: 'question',
          id: 'd7-cp-q5',
          type: 'multiple-choice',
          prompt: 'What is the primary purpose of a Certificate of Occupancy?',
          options: [
            'Authorizes the use of a newly constructed or renovated space for its intended purpose',
            'Certifies that the construction budget was not exceeded',
            'Confirms that the architect has been paid in full',
            'Grants permission to begin the construction project',
          ],
          correctAnswer: 'Authorizes the use of a newly constructed or renovated space for its intended purpose',
          explanation:
            'A Certificate of Occupancy is the final regulatory approval that confirms the space meets all code requirements and is authorized for use. No patient care can begin until the CO is obtained.',
          difficulty: 1,
          tags: ['certificate-of-occupancy', 'closeout', 'regulatory'],
        },
        {
          kind: 'question',
          id: 'd7-cp-q6',
          type: 'true-false',
          prompt: 'Patient care activities can begin in newly renovated hospital space before a Certificate of Occupancy is issued if the construction is substantially complete.',
          correctAnswer: 'false',
          explanation:
            'No patient care activities can begin in new or renovated space until a Certificate of Occupancy is officially issued after all required inspections are passed. "Substantially complete" is not sufficient.',
          difficulty: 2,
          tags: ['certificate-of-occupancy', 'compliance', 'patient-safety'],
        },
        {
          kind: 'question',
          id: 'd7-cp-q7',
          type: 'true-false',
          prompt: 'Change orders are the primary driver of cost overruns in hospital construction projects.',
          correctAnswer: 'true',
          explanation:
            'Change orders — modifications to the original project scope during construction — are widely recognized as the primary driver of cost overruns. Rigorous scope definition and change order control processes are essential for budget management.',
          difficulty: 1,
          tags: ['change-orders', 'budget', 'cost-control'],
        },
        {
          kind: 'question',
          id: 'd7-cp-q8',
          type: 'fill-blank',
          prompt: 'A typical construction contingency budget ranges from ____% to 15% of the project budget.',
          correctAnswer: '5',
          explanation:
            'Construction contingencies typically range from 5-15% of the project budget to cover unforeseen conditions. Renovation projects generally carry higher contingencies (10-15%) than new construction (5-10%).',
          difficulty: 2,
          tags: ['contingency', 'budget', 'financial-management'],
        },
        {
          kind: 'question',
          id: 'd7-cp-q9',
          type: 'matching',
          prompt: 'Match each project delivery method with its key characteristic.',
          matchPairs: [
            { term: 'Design-Bid-Build', definition: 'Sequential process with competitive construction bidding' },
            { term: 'Design-Build', definition: 'Single contract combining design and construction' },
            { term: 'CMAR', definition: 'Construction manager provides early cost input and guaranteed maximum price' },
            { term: 'Integrated Project Delivery', definition: 'Owner, architect, and contractor share risk and reward' },
          ],
          correctAnswer: ['Design-Bid-Build', 'Design-Build', 'CMAR', 'Integrated Project Delivery'],
          explanation:
            'Each delivery method offers different advantages in cost control, schedule, and risk allocation that should be matched to project complexity and organizational priorities.',
          difficulty: 2,
          tags: ['delivery-methods', 'comparison', 'construction'],
        },
        {
          kind: 'question',
          id: 'd7-cp-q10',
          type: 'drag-drop',
          prompt: 'Categorize each cost element as either a hard cost or a soft cost in hospital construction.',
          categories: [
            {
              name: 'Hard Costs',
              items: ['Concrete and steel', 'Electrical installation', 'Plumbing rough-in'],
            },
            {
              name: 'Soft Costs',
              items: ['Architectural design fees', 'Permit and inspection fees', 'Project management services'],
            },
          ],
          correctAnswer: ['Hard Costs', 'Soft Costs'],
          explanation:
            'Hard costs are physical construction labor and materials (60-70% of budget), while soft costs include professional services, permits, and administrative expenses (15-25%).',
          difficulty: 2,
          tags: ['hard-costs', 'soft-costs', 'budget'],
        },
        {
          kind: 'question',
          id: 'd7-cp-q11',
          type: 'scenario',
          prompt:
            'What should the project manager do first?',
          scenarioContext:
            'A hospital is renovating a medical-surgical unit to add 12 patient rooms. During demolition, the contractor discovers asbestos-containing materials in the ceiling tiles that were not identified in the pre-construction survey. The project is on a tight timeline to meet a planned opening date, and the adjacent unit is occupied with patients. The ICRA is currently rated as Class III.',
          options: [
            'Stop work immediately, notify the safety officer, engage a licensed abatement contractor, and reassess the ICRA classification',
            'Continue demolition while wearing additional PPE to maintain the schedule',
            'Cover the asbestos with plastic sheeting and proceed with construction',
            'Close the adjacent patient unit and resume demolition the next day',
          ],
          correctAnswer: 'Stop work immediately, notify the safety officer, engage a licensed abatement contractor, and reassess the ICRA classification',
          explanation:
            'Discovery of asbestos requires an immediate work stoppage. Federal and state regulations mandate that asbestos abatement be performed by licensed contractors following specific containment protocols. The ICRA must be reassessed given the new hazard, and the adjacent occupied patient unit must be protected. Schedule pressure does not justify continuing work in the presence of an uncontrolled asbestos hazard.',
          difficulty: 3,
          tags: ['scenario', 'asbestos', 'icra', 'safety'],
        },
        {
          kind: 'question',
          id: 'd7-cp-q12',
          type: 'multiple-choice',
          prompt: 'In California, which agency has jurisdiction over hospital construction plan review and inspection?',
          options: [
            'OSHPD / HCAI',
            'Cal/OSHA',
            'California Building Standards Commission',
            'California Department of Public Health',
          ],
          correctAnswer: 'OSHPD / HCAI',
          explanation:
            'OSHPD (now part of the Department of Health Care Access and Information, HCAI) has jurisdiction over hospital construction in California, including plan review, permit issuance, and construction inspection with unique seismic safety requirements.',
          difficulty: 2,
          tags: ['oshpd', 'hcai', 'california', 'regulatory'],
        },
      ],
    },
  ],
};
