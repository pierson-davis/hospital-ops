import type { Topic } from '../../types';

export const disasterPreparedness: Topic = {
  id: 'd7-disaster-preparedness',
  domainId: 'facilities-technology',
  title: 'Disaster & Emergency Preparedness',
  description:
    'Emergency operations plans (EOP), Hospital Incident Command System (HICS), surge capacity, evacuation procedures, hazard vulnerability analysis (HVA), exercises/drills, and 96-hour sustainability.',
  lessons: [
    {
      id: 'd7-dp-learn',
      topicId: 'd7-disaster-preparedness',
      title: 'Disaster & Emergency Preparedness',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd7-dp-s1',
          title: 'Emergency Operations Plan (EOP)',
          content:
            'The Emergency Operations Plan is a comprehensive document that describes how a hospital will respond to emergencies and disasters. CMS requires hospitals to develop an all-hazards EOP based on a risk assessment, establish policies and procedures, maintain a communication plan, and conduct training and exercises. The EOP must address both natural hazards (hurricanes, earthquakes, floods) and human-caused events (active shooter, mass casualty, infrastructure failure).',
          visual: {
            type: 'list',
            items: [
              'Risk assessment: hazard vulnerability analysis (HVA)',
              'Policies and procedures: response protocols for identified hazards',
              'Communication plan: internal notification, external coordination, media',
              'Training and testing: staff education, exercises, and drills',
              'Continuity of operations: maintaining essential functions during disruption',
            ],
          },
          keyTakeaway:
            'CMS requires an all-hazards EOP with four core elements: risk assessment, policies/procedures, communication plan, and training/testing.',
        },
        {
          kind: 'slide',
          id: 'd7-dp-s2',
          title: 'Hazard Vulnerability Analysis (HVA)',
          content:
            'A Hazard Vulnerability Analysis systematically evaluates potential hazards based on their probability of occurrence, severity of impact, and the organization\'s preparedness level. The HVA prioritizes which hazards deserve the most planning attention and resource allocation. Hospitals must update the HVA annually and after any significant event. Common HVA frameworks score each hazard on dimensions of probability, human impact, property impact, business impact, and internal/external preparedness.',
          visual: {
            type: 'table',
            headers: ['HVA Dimension', 'What It Measures', 'Scoring Approach'],
            rows: [
              ['Probability', 'Likelihood of occurrence', 'Low (1) to High (3)'],
              ['Human Impact', 'Potential for death, injury, or displacement', 'Low (1) to High (3)'],
              ['Property Impact', 'Physical damage and infrastructure loss', 'Low (1) to High (3)'],
              ['Business Impact', 'Operational and financial disruption', 'Low (1) to High (3)'],
              ['Preparedness', 'Current readiness to respond', 'Good (1) to Poor (3)'],
            ],
          },
          keyTakeaway:
            'The HVA is an annually updated risk assessment that prioritizes hazards by probability, impact, and preparedness to guide emergency planning.',
        },
        {
          kind: 'slide',
          id: 'd7-dp-s3',
          title: 'Hospital Incident Command System (HICS)',
          content:
            'The Hospital Incident Command System is an incident management framework adapted from the National Incident Management System (NIMS) for healthcare settings. HICS provides a standardized organizational structure with predefined roles, responsibilities, and reporting relationships. The system is scalable — activating only the positions needed for the scope of the incident. Key command positions include Incident Commander, Public Information Officer, Safety Officer, and Liaison Officer.',
          visual: {
            type: 'table',
            headers: ['HICS Section', 'Leader Title', 'Primary Responsibility'],
            rows: [
              ['Command', 'Incident Commander', 'Overall incident management and authority'],
              ['Operations', 'Operations Section Chief', 'Directing tactical patient care operations'],
              ['Planning', 'Planning Section Chief', 'Collecting information, developing action plans'],
              ['Logistics', 'Logistics Section Chief', 'Supplies, equipment, staffing, food, shelter'],
              ['Finance/Admin', 'Finance Section Chief', 'Cost tracking, procurement, time recording'],
            ],
          },
          keyTakeaway:
            'HICS provides a scalable, standardized command structure with five sections: Command, Operations, Planning, Logistics, and Finance/Admin.',
        },
        {
          kind: 'slide',
          id: 'd7-dp-s4',
          title: 'Surge Capacity Planning',
          content:
            'Surge capacity is a hospital\'s ability to expand beyond normal operations to meet increased demand during mass casualty or disaster events. Surge planning addresses three key areas: staff (calling in off-duty personnel, using volunteers), stuff (stockpiling supplies, activating caches), and space (converting non-clinical areas, early discharge of stable patients). Hospitals should plan for three surge tiers: conventional, contingency, and crisis standards of care.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Conventional Surge',
              items: [
                'Use existing capacity more efficiently',
                'Cancel elective procedures',
                'Expedite discharges',
                'Standard of care maintained',
              ],
            },
            right: {
              label: 'Crisis Surge',
              items: [
                'Non-traditional care spaces activated',
                'Altered staffing ratios',
                'Alternative supplies and equipment',
                'Crisis standards of care may apply',
              ],
            },
          },
          keyTakeaway:
            'Surge capacity planning addresses staff, stuff, and space across three tiers: conventional, contingency, and crisis standards of care.',
        },
        {
          kind: 'slide',
          id: 'd7-dp-s5',
          title: 'Evacuation Procedures',
          content:
            'Hospital evacuation is a last-resort action due to the extreme risk to vulnerable patients. Evacuation procedures follow a progressive approach: horizontal (within the same floor to a safe smoke compartment), vertical (to a lower floor), and building evacuation (complete exit). Patients are triaged for evacuation order based on mobility and acuity. Critical care patients on life support require the most resources and planning to move safely.',
          visual: {
            type: 'list',
            items: [
              'Horizontal evacuation: move to adjacent smoke compartment on same floor (defend in place)',
              'Vertical evacuation: move to lower floors via stairwells',
              'Building evacuation: complete exit to designated assembly areas',
              'Ambulatory patients evacuate first (most mobile)',
              'Wheelchair patients evacuate second',
              'Non-ambulatory patients evacuate with assistance (evacuation sleds/chairs)',
              'Critical care patients evacuate last (highest resource need)',
            ],
            ordered: true,
          },
          keyTakeaway:
            'Hospital evacuation progresses from horizontal to vertical to building evacuation, with ambulatory patients moved first and critical care last.',
        },
        {
          kind: 'slide',
          id: 'd7-dp-s6',
          title: 'Exercises and Drills',
          content:
            'CMS requires hospitals to conduct two emergency preparedness exercises per year, with at least one being a community-wide or facility-based full-scale exercise. The second may be a tabletop exercise. Exercises test the EOP, identify gaps, and validate training. After-action reports document findings and drive improvement plans. Drills differ from exercises in that they test a single specific function (such as fire response or infant abduction).',
          visual: {
            type: 'table',
            headers: ['Exercise Type', 'Description', 'Frequency'],
            rows: [
              ['Tabletop', 'Discussion-based review of response plans', 'May count as 1 of 2 annual exercises'],
              ['Functional', 'Tests specific functions in simulated conditions', 'Optional; exceeds minimum requirement'],
              ['Full-Scale', 'Simulated real-time response with resource deployment', 'At least 1 per year required by CMS'],
              ['Drill', 'Tests a single, specific procedure', 'As needed (fire, code, abduction)'],
            ],
          },
          keyTakeaway:
            'CMS requires two annual exercises (at least one full-scale); after-action reports drive continuous improvement of emergency plans.',
        },
        {
          kind: 'slide',
          id: 'd7-dp-s7',
          title: '96-Hour Sustainability',
          content:
            'The CMS Emergency Preparedness Rule requires hospitals to plan for sustaining operations for a minimum of 96 hours (4 days) during an emergency when external support may be unavailable. This includes fuel for generators, food and water for patients and staff, pharmaceutical supplies, medical supplies, and communication systems. The 96-hour benchmark reflects the typical time before federal disaster assistance arrives in a large-scale event.',
          visual: {
            type: 'list',
            items: [
              'Fuel: 96-hour generator fuel supply on-site or contracted',
              'Water: potable water for patients, staff, and equipment',
              'Food: dietary supplies for all occupants including special diets',
              'Pharmaceuticals: critical medication stockpile',
              'Medical supplies: essential clinical supplies inventory',
              'Communications: redundant communication systems (satellite phones, ham radio)',
            ],
          },
          keyTakeaway:
            'Hospitals must plan for 96-hour self-sustainability covering fuel, water, food, medications, supplies, and communications.',
        },
      ],
    },
    {
      id: 'd7-dp-practice',
      topicId: 'd7-disaster-preparedness',
      title: 'Disaster & Emergency Preparedness Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd7-dp-q1',
          type: 'multiple-choice',
          prompt: 'What are the four core elements of a hospital Emergency Operations Plan as required by CMS?',
          options: [
            'Risk assessment, policies/procedures, communication plan, and training/testing',
            'Staffing plan, supply cache, evacuation routes, and media strategy',
            'Incident command, triage protocol, decontamination, and surge capacity',
            'Fire safety, utility backup, security lockdown, and mass notification',
          ],
          correctAnswer: 'Risk assessment, policies/procedures, communication plan, and training/testing',
          explanation:
            'CMS requires hospital EOPs to include four core elements: a risk assessment (HVA), policies and procedures, a communication plan, and a training and testing program.',
          difficulty: 1,
          tags: ['eop', 'cms', 'emergency-preparedness'],
        },
        {
          kind: 'question',
          id: 'd7-dp-q2',
          type: 'multiple-choice',
          prompt: 'What does HICS stand for?',
          options: [
            'Hospital Incident Command System',
            'Healthcare Integrated Communication System',
            'Hospital Infrastructure Control Standard',
            'Hazard Identification and Control System',
          ],
          correctAnswer: 'Hospital Incident Command System',
          explanation:
            'HICS (Hospital Incident Command System) is an incident management framework adapted from the National Incident Management System (NIMS) specifically for healthcare settings.',
          difficulty: 1,
          tags: ['hics', 'incident-command', 'definitions'],
        },
        {
          kind: 'question',
          id: 'd7-dp-q3',
          type: 'multiple-choice',
          prompt: 'In surge capacity planning, what are the three key resource areas commonly referenced?',
          options: [
            'Staff, stuff, and space',
            'Money, materials, and manpower',
            'People, process, and technology',
            'Supply, demand, and capacity',
          ],
          correctAnswer: 'Staff, stuff, and space',
          explanation:
            'Surge capacity planning addresses three key areas: staff (personnel), stuff (supplies and equipment), and space (physical locations for patient care).',
          difficulty: 2,
          tags: ['surge-capacity', 'planning', 'resources'],
        },
        {
          kind: 'question',
          id: 'd7-dp-q4',
          type: 'multiple-choice',
          prompt: 'How many emergency preparedness exercises does CMS require hospitals to conduct annually?',
          options: ['1', '2', '4', '6'],
          correctAnswer: '2',
          explanation:
            'CMS requires two annual emergency preparedness exercises, with at least one being a community-wide or facility-based full-scale exercise. The second may be a tabletop exercise.',
          difficulty: 1,
          tags: ['exercises', 'cms', 'requirements'],
        },
        {
          kind: 'question',
          id: 'd7-dp-q5',
          type: 'multiple-choice',
          prompt: 'During a hospital evacuation, which patient group should be evacuated first?',
          options: [
            'Ambulatory patients',
            'Critical care patients on ventilators',
            'Non-ambulatory wheelchair patients',
            'Surgical patients in the OR',
          ],
          correctAnswer: 'Ambulatory patients',
          explanation:
            'Ambulatory patients are evacuated first because they require the least resources and can move most quickly, freeing staff to assist more dependent patients in subsequent waves.',
          difficulty: 2,
          tags: ['evacuation', 'triage', 'procedures'],
        },
        {
          kind: 'question',
          id: 'd7-dp-q6',
          type: 'true-false',
          prompt: 'A tabletop exercise satisfies the CMS requirement for a full-scale exercise.',
          correctAnswer: 'false',
          explanation:
            'CMS requires at least one full-scale or community-wide exercise per year. A tabletop exercise may count as the second required exercise but cannot substitute for the full-scale requirement.',
          difficulty: 2,
          tags: ['exercises', 'cms', 'tabletop'],
        },
        {
          kind: 'question',
          id: 'd7-dp-q7',
          type: 'true-false',
          prompt: 'The Hazard Vulnerability Analysis must be updated annually.',
          correctAnswer: 'true',
          explanation:
            'Hospitals must review and update the HVA at least annually and after any significant event that reveals new hazards or changes in the organization\'s risk profile.',
          difficulty: 1,
          tags: ['hva', 'annual-review', 'compliance'],
        },
        {
          kind: 'question',
          id: 'd7-dp-q8',
          type: 'fill-blank',
          prompt: 'CMS requires hospitals to plan for sustaining operations for a minimum of ____ hours during an emergency.',
          correctAnswer: '96',
          explanation:
            'The CMS Emergency Preparedness Rule requires hospitals to plan for 96-hour (4-day) self-sustainability, covering fuel, water, food, medications, and communications.',
          difficulty: 1,
          tags: ['96-hour', 'sustainability', 'cms'],
        },
        {
          kind: 'question',
          id: 'd7-dp-q9',
          type: 'matching',
          prompt: 'Match each HICS section with its primary responsibility.',
          matchPairs: [
            { term: 'Operations', definition: 'Directing tactical patient care activities' },
            { term: 'Planning', definition: 'Collecting information and developing action plans' },
            { term: 'Logistics', definition: 'Providing supplies, equipment, and staffing' },
            { term: 'Finance/Admin', definition: 'Cost tracking and procurement authorization' },
          ],
          correctAnswer: ['Operations', 'Planning', 'Logistics', 'Finance/Admin'],
          explanation:
            'Each HICS section has a distinct responsibility that contributes to the overall incident management structure.',
          difficulty: 2,
          tags: ['hics', 'sections', 'responsibilities'],
        },
        {
          kind: 'question',
          id: 'd7-dp-q10',
          type: 'drag-drop',
          prompt: 'Categorize each activity as either a surge capacity strategy or an evacuation procedure.',
          categories: [
            {
              name: 'Surge Capacity Strategy',
              items: ['Cancel elective procedures', 'Convert conference rooms to patient areas', 'Call in off-duty staff'],
            },
            {
              name: 'Evacuation Procedure',
              items: ['Move patients to adjacent smoke compartment', 'Use evacuation sleds for non-ambulatory patients', 'Proceed to designated assembly area'],
            },
          ],
          correctAnswer: ['Surge Capacity Strategy', 'Evacuation Procedure'],
          explanation:
            'Surge capacity focuses on expanding care capacity in place, while evacuation procedures focus on safely moving patients out of danger.',
          difficulty: 2,
          tags: ['surge', 'evacuation', 'categorization'],
        },
        {
          kind: 'question',
          id: 'd7-dp-q11',
          type: 'scenario',
          prompt:
            'What should the Incident Commander\'s first action be?',
          scenarioContext:
            'A Category 4 hurricane is projected to make landfall within 48 hours. The hospital is in the projected path and is a designated shelter facility. Current census is 280 patients with 75 on critical care units. The governor has declared a state of emergency. The hospital has not yet activated its incident command structure.',
          options: [
            'Activate HICS, convene the command team, and initiate the hurricane-specific EOP annex',
            'Begin immediate full building evacuation of all patients',
            'Wait for the hurricane to arrive before activating emergency plans',
            'Transfer only critical care patients and shelter in place for all others',
          ],
          correctAnswer: 'Activate HICS, convene the command team, and initiate the hurricane-specific EOP annex',
          explanation:
            'With 48 hours of lead time, the priority is activating HICS and convening the command team to implement the hurricane-specific annex of the EOP. This allows for organized decision-making about shelter-in-place vs. evacuation, supply staging, and staffing plans. Immediate evacuation without command structure coordination could be chaotic and dangerous.',
          difficulty: 3,
          tags: ['scenario', 'hics', 'hurricane', 'decision-making'],
        },
        {
          kind: 'question',
          id: 'd7-dp-q12',
          type: 'multiple-choice',
          prompt: 'What is the first type of evacuation attempted in a hospital fire emergency?',
          options: [
            'Horizontal evacuation to an adjacent smoke compartment',
            'Vertical evacuation to the ground floor',
            'Full building evacuation to the parking lot',
            'Rooftop evacuation for helicopter transport',
          ],
          correctAnswer: 'Horizontal evacuation to an adjacent smoke compartment',
          explanation:
            'Horizontal evacuation (defend in place) moves patients to an adjacent smoke compartment on the same floor. This is attempted first because it is fastest, requires the fewest resources, and keeps patients closest to their care area.',
          difficulty: 1,
          tags: ['evacuation', 'fire-safety', 'defend-in-place'],
        },
      ],
    },
  ],
};
