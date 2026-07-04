import type { Topic } from '../../types';

export const facilityManagement: Topic = {
  id: 'd7-facility-management',
  domainId: 'facilities-technology',
  title: 'Facility Management & Environment of Care',
  description:
    'Life safety code (NFPA 101), utility management, medical equipment management, space planning, EOC rounds, interim life safety measures (ILSM), and above-ceiling permits.',
  lessons: [
    {
      id: 'd7-fm-learn',
      topicId: 'd7-facility-management',
      title: 'Facility Management & Environment of Care',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd7-fm-s1',
          title: 'Environment of Care Standards',
          content:
            'The Environment of Care (EOC) encompasses the physical setting in which patient care is delivered. The Joint Commission requires hospitals to manage seven EOC areas: safety, security, hazardous materials, fire safety, medical equipment, utilities, and emergency management. EOC rounds — regular inspections of the physical environment — identify and correct hazards before they cause harm. These rounds are typically conducted by multidisciplinary teams including facilities, nursing, and safety officers.',
          visual: {
            type: 'list',
            items: [
              'Safety: slip/trip/fall hazards, egress obstruction, general safety',
              'Security: access control, infant security, workplace violence prevention',
              'Hazardous materials: chemical storage, SDS availability, spill procedures',
              'Fire safety: extinguishers, pull stations, exits, smoke compartments',
              'Medical equipment: maintenance tags, biomedical alerts, safety checks',
              'Utilities: emergency power, medical gases, water quality',
              'Emergency management: preparedness plans, signage, evacuation routes',
            ],
          },
          keyTakeaway:
            'The Joint Commission requires hospitals to manage seven EOC areas through regular multidisciplinary rounding and hazard correction.',
        },
        {
          kind: 'slide',
          id: 'd7-fm-s2',
          title: 'Life Safety Code (NFPA 101)',
          content:
            'The Life Safety Code (NFPA 101) establishes minimum building design, construction, operation, and maintenance requirements to protect occupants from fire and related hazards. CMS adopts NFPA 101 as a Condition of Participation, making compliance mandatory for Medicare-certified hospitals. Key requirements include maintaining fire-rated barriers, ensuring adequate egress, maintaining fire detection and suppression systems, and conducting regular fire drills. The Joint Commission surveys specifically assess NFPA 101 compliance.',
          visual: {
            type: 'table',
            headers: ['NFPA 101 Element', 'Requirement', 'Common Deficiency'],
            rows: [
              ['Fire barriers', 'Maintain rated fire walls, doors, and dampers', 'Penetrations from cable/pipe runs'],
              ['Means of egress', 'Clear, unobstructed exit paths', 'Blocked corridors, locked exits'],
              ['Fire drills', 'Quarterly per shift for each building', 'Missed drills, poor documentation'],
              ['Smoke compartments', 'Limit smoke spread; defend in place', 'Damaged door gaskets, propped doors'],
            ],
          },
          keyTakeaway:
            'NFPA 101 compliance is a CMS Condition of Participation; fire barrier integrity and egress maintenance are the most commonly cited deficiencies.',
        },
        {
          kind: 'slide',
          id: 'd7-fm-s3',
          title: 'Interim Life Safety Measures (ILSM)',
          content:
            'Interim Life Safety Measures (ILSM) are temporary administrative and operational actions taken when Life Safety Code deficiencies cannot be immediately corrected, typically during construction or renovation. ILSMs compensate for compromised fire safety features and must remain in effect until the deficiency is resolved. The hospital must perform a risk assessment to determine which ILSMs to implement and document daily verification that measures are maintained.',
          visual: {
            type: 'list',
            items: [
              'Increase fire watch patrols in affected areas',
              'Provide temporary fire detection or suppression where systems are impaired',
              'Post fire watch personnel at key locations',
              'Train staff on alternative evacuation routes',
              'Ensure free and unobstructed egress paths',
              'Notify the fire department of impaired fire protection systems',
              'Conduct additional fire drills in affected areas',
            ],
          },
          keyTakeaway:
            'ILSMs are mandatory temporary compensatory measures when life safety features are impaired, requiring daily verification and documentation.',
        },
        {
          kind: 'slide',
          id: 'd7-fm-s4',
          title: 'Utility Management Systems',
          content:
            'Hospital utility management covers electrical, water, HVAC, medical gas, vacuum, and communication systems. Emergency power systems must be tested monthly (generator load test) and annually (full building transfer test). Medical gas systems (oxygen, medical air, nitrous oxide) require zone valve inspections and alarm testing. Water management programs must address Legionella prevention through temperature monitoring, flushing protocols, and routine testing.',
          visual: {
            type: 'table',
            headers: ['Utility System', 'Testing Frequency', 'Key Requirement'],
            rows: [
              ['Emergency generator', 'Monthly load test, annual full transfer', '10-second start, 96-hour fuel supply'],
              ['Medical gas systems', 'Quarterly zone valve testing', 'Alarm verification, pipeline integrity'],
              ['Water management', 'Per facility water management plan', 'Legionella prevention, temperature monitoring'],
              ['HVAC systems', 'Per maintenance schedule', 'Pressure relationships, air changes per hour'],
            ],
          },
          keyTakeaway:
            'Emergency generators must start within 10 seconds and maintain 96-hour fuel supply; water management programs must address Legionella risk.',
        },
        {
          kind: 'slide',
          id: 'd7-fm-s5',
          title: 'Above-Ceiling Permits & Construction Safety',
          content:
            'Above-ceiling work in hospitals requires a formal permit process because the space above the ceiling contains fire-rated barriers, sprinkler piping, medical gas lines, and electrical systems. An above-ceiling permit ensures that work is reviewed for life safety impact, fire watch is established if barriers are breached, and all penetrations are properly sealed upon completion. Unauthorized above-ceiling access is a significant regulatory risk and a common Joint Commission finding.',
          visual: {
            type: 'list',
            items: [
              'Submit permit request describing scope and location of work',
              'Facilities team assesses life safety and infection control impact',
              'Fire watch assigned if fire barriers will be breached',
              'Work area isolated with appropriate containment',
              'All penetrations sealed with fire-rated materials upon completion',
              'Facilities team inspects and closes the permit',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Above-ceiling permits are mandatory to protect fire-rated barriers and medical gas systems; unauthorized access is a significant regulatory risk.',
        },
        {
          kind: 'slide',
          id: 'd7-fm-s6',
          title: 'Space Planning & Facility Master Planning',
          content:
            'Hospital space planning involves analyzing current utilization, forecasting future demand, and designing facilities that optimize patient flow and operational efficiency. A facility master plan typically covers a 10-20 year horizon and addresses clinical growth, infrastructure aging, technology changes, and regulatory requirements. Key metrics include square feet per bed, department adjacencies, and room utilization rates.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Space Planning Inputs',
              items: [
                'Volume projections by service line',
                'Current utilization rates',
                'Regulatory space requirements',
                'Clinical adjacency needs',
              ],
            },
            right: {
              label: 'Space Planning Outputs',
              items: [
                'Phased construction plan',
                'Capital budget requirements',
                'Operational impact analysis',
                'Regulatory compliance roadmap',
              ],
            },
          },
          keyTakeaway:
            'Facility master plans cover 10-20 year horizons and integrate volume forecasts, aging infrastructure, and regulatory requirements.',
        },
        {
          kind: 'slide',
          id: 'd7-fm-s7',
          title: 'Medical Equipment Management',
          content:
            'The medical equipment management program ensures all clinical equipment is safe, functional, and properly maintained. Equipment is inventoried, risk-assessed, and assigned a maintenance strategy based on criticality, function, and regulatory requirements. High-risk equipment (life support, sterilizers, diagnostic imaging) requires the most rigorous preventive maintenance schedules. Equipment failures must be reported, investigated, and resolved with documentation maintained for regulatory review.',
          visual: {
            type: 'table',
            headers: ['Equipment Risk Level', 'Examples', 'Maintenance Strategy'],
            rows: [
              ['Critical/Life Support', 'Ventilators, defibrillators, anesthesia machines', 'Strict PM schedule, redundant units available'],
              ['High Risk', 'Infusion pumps, patient monitors, sterilizers', 'Regular PM, operator checks'],
              ['Moderate Risk', 'Exam tables, scales, blood pressure cuffs', 'Periodic inspection, user maintenance'],
              ['Low Risk', 'Wheelchairs, IV poles, overbed tables', 'Inspect on report of issue'],
            ],
          },
          keyTakeaway:
            'Medical equipment management assigns maintenance strategies based on risk level, with life-support devices receiving the most rigorous oversight.',
        },
      ],
    },
    {
      id: 'd7-fm-practice',
      topicId: 'd7-facility-management',
      title: 'Facility Management & Environment of Care Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd7-fm-q1',
          type: 'multiple-choice',
          prompt: 'How many Environment of Care areas does The Joint Commission require hospitals to manage?',
          options: ['3', '5', '7', '10'],
          correctAnswer: '7',
          explanation:
            'The Joint Commission requires hospitals to manage seven EOC areas: safety, security, hazardous materials, fire safety, medical equipment, utilities, and emergency management.',
          difficulty: 1,
          tags: ['eoc', 'joint-commission', 'standards'],
        },
        {
          kind: 'question',
          id: 'd7-fm-q2',
          type: 'multiple-choice',
          prompt: 'What is the code standard that CMS adopts as a Condition of Participation for fire and life safety in hospitals?',
          options: ['NFPA 101', 'NFPA 99', 'OSHA 1910', 'IBC 2021'],
          correctAnswer: 'NFPA 101',
          explanation:
            'NFPA 101 (Life Safety Code) is adopted by CMS as a Condition of Participation, making compliance mandatory for all Medicare-certified hospitals.',
          difficulty: 1,
          tags: ['nfpa-101', 'cms', 'life-safety'],
        },
        {
          kind: 'question',
          id: 'd7-fm-q3',
          type: 'multiple-choice',
          prompt: 'How often must hospital fire drills be conducted per NFPA 101?',
          options: [
            'Quarterly per shift for each building',
            'Monthly for all shifts',
            'Annually for each department',
            'Semi-annually for each building',
          ],
          correctAnswer: 'Quarterly per shift for each building',
          explanation:
            'NFPA 101 requires fire drills to be conducted quarterly per shift for each building to ensure all staff are trained and prepared regardless of when they work.',
          difficulty: 2,
          tags: ['fire-drills', 'nfpa-101', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd7-fm-q4',
          type: 'multiple-choice',
          prompt: 'Within how many seconds must an emergency generator start and assume load?',
          options: ['10 seconds', '30 seconds', '60 seconds', '5 minutes'],
          correctAnswer: '10 seconds',
          explanation:
            'NFPA 110 and Joint Commission standards require emergency generators to start and assume load within 10 seconds of a utility power failure to maintain life safety systems and critical patient care equipment.',
          difficulty: 2,
          tags: ['generator', 'emergency-power', 'utilities'],
        },
        {
          kind: 'question',
          id: 'd7-fm-q5',
          type: 'multiple-choice',
          prompt: 'What is the primary purpose of Interim Life Safety Measures (ILSMs)?',
          options: [
            'To compensate for impaired fire safety features during construction or repair',
            'To replace the need for a permanent sprinkler system',
            'To reduce the frequency of required fire drills',
            'To waive Joint Commission life safety requirements',
          ],
          correctAnswer: 'To compensate for impaired fire safety features during construction or repair',
          explanation:
            'ILSMs are temporary measures that compensate for compromised life safety features (such as breached fire barriers during construction) until the deficiency is permanently corrected.',
          difficulty: 2,
          tags: ['ilsm', 'construction', 'life-safety'],
        },
        {
          kind: 'question',
          id: 'd7-fm-q6',
          type: 'true-false',
          prompt: 'Above-ceiling work in a hospital can be performed without a permit as long as the work is completed within one hour.',
          correctAnswer: 'false',
          explanation:
            'All above-ceiling work in hospitals requires a formal permit regardless of duration. The space contains fire-rated barriers, sprinkler piping, and medical gas lines that require assessment before any access.',
          difficulty: 1,
          tags: ['above-ceiling', 'permits', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd7-fm-q7',
          type: 'true-false',
          prompt: 'Hospital water management programs must include Legionella prevention measures.',
          correctAnswer: 'true',
          explanation:
            'CMS and The Joint Commission require hospitals to implement water management programs that address Legionella risk through temperature monitoring, flushing, and testing protocols.',
          difficulty: 1,
          tags: ['water-management', 'legionella', 'utilities'],
        },
        {
          kind: 'question',
          id: 'd7-fm-q8',
          type: 'fill-blank',
          prompt: 'A hospital emergency generator must have a minimum fuel supply to sustain operations for ____ hours.',
          correctAnswer: '96',
          explanation:
            'Hospitals are required to maintain a 96-hour fuel supply for emergency generators to ensure sustained operations during extended power outages, as specified by CMS emergency preparedness requirements.',
          difficulty: 2,
          tags: ['generator', 'fuel-supply', 'emergency-power'],
        },
        {
          kind: 'question',
          id: 'd7-fm-q9',
          type: 'matching',
          prompt: 'Match each EOC area with the correct example of a compliance activity.',
          matchPairs: [
            { term: 'Fire Safety', definition: 'Quarterly fire drills per shift' },
            { term: 'Hazardous Materials', definition: 'Maintaining Safety Data Sheets (SDS)' },
            { term: 'Security', definition: 'Infant abduction prevention drills' },
            { term: 'Utilities', definition: 'Monthly emergency generator load testing' },
          ],
          correctAnswer: ['Fire Safety', 'Hazardous Materials', 'Security', 'Utilities'],
          explanation:
            'Each EOC area has specific compliance activities that hospitals must perform and document for regulatory surveys.',
          difficulty: 2,
          tags: ['eoc', 'compliance', 'activities'],
        },
        {
          kind: 'question',
          id: 'd7-fm-q10',
          type: 'drag-drop',
          prompt: 'Categorize each item as either a Life Safety Code requirement or a medical equipment management requirement.',
          categories: [
            {
              name: 'Life Safety Code (NFPA 101)',
              items: ['Fire-rated barrier integrity', 'Clear means of egress', 'Smoke compartment maintenance'],
            },
            {
              name: 'Medical Equipment Management',
              items: ['Preventive maintenance schedules', 'Equipment risk assessment scoring', 'Device failure investigation'],
            },
          ],
          correctAnswer: ['Life Safety Code (NFPA 101)', 'Medical Equipment Management'],
          explanation:
            'Life safety focuses on building fire protection features, while medical equipment management ensures clinical devices are safe and functional.',
          difficulty: 2,
          tags: ['life-safety', 'equipment', 'categorization'],
        },
        {
          kind: 'question',
          id: 'd7-fm-q11',
          type: 'scenario',
          prompt:
            'What is the most appropriate immediate action for the facilities director?',
          scenarioContext:
            'During a routine EOC round on a medical-surgical unit, the team discovers that a fire door in a smoke compartment barrier has been propped open with a wedge. The door\'s magnetic hold-open device (connected to the fire alarm system) appears to be non-functional. A construction project is underway on the adjacent unit.',
          options: [
            'Remove the wedge immediately, submit a work order for the hold-open device, and assess the need for ILSMs',
            'Leave the door propped open until the construction project is complete',
            'Close the door and tape a note asking staff not to prop it open',
            'Report the finding at the next monthly safety committee meeting',
          ],
          correctAnswer: 'Remove the wedge immediately, submit a work order for the hold-open device, and assess the need for ILSMs',
          explanation:
            'A propped fire door in a smoke compartment barrier is an immediate life safety hazard. The wedge must be removed immediately, a work order submitted to repair the magnetic hold-open device, and ILSMs assessed since the barrier integrity is compromised.',
          difficulty: 3,
          tags: ['scenario', 'fire-safety', 'eoc', 'ilsm'],
        },
        {
          kind: 'question',
          id: 'd7-fm-q12',
          type: 'multiple-choice',
          prompt: 'Which type of medical equipment requires the most rigorous preventive maintenance schedule?',
          options: [
            'Life-support equipment (ventilators, defibrillators)',
            'Patient transport equipment (wheelchairs, stretchers)',
            'Examination room furniture',
            'Administrative office equipment',
          ],
          correctAnswer: 'Life-support equipment (ventilators, defibrillators)',
          explanation:
            'Life-support equipment such as ventilators, defibrillators, and anesthesia machines directly sustain patient life and require the most rigorous preventive maintenance schedules with redundant units available.',
          difficulty: 1,
          tags: ['equipment', 'preventive-maintenance', 'risk'],
        },
      ],
    },
  ],
};
