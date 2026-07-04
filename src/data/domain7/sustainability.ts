import type { Topic } from '../../types';

export const sustainability: Topic = {
  id: 'd7-sustainability',
  domainId: 'facilities-technology',
  title: 'Sustainability & Environmental Services',
  description:
    'Regulated medical waste management (DOT, EPA), green building initiatives (LEED), energy management programs, EVS operations (cleaning protocols, terminal cleaning), water conservation, and sustainability reporting.',
  lessons: [
    {
      id: 'd7-sus-learn',
      topicId: 'd7-sustainability',
      title: 'Sustainability & Environmental Services',
      type: 'learn',
      items: [
        {
          kind: 'slide',
          id: 'd7-sus-s1',
          title: 'Regulated Medical Waste Management',
          content:
            'Regulated medical waste (RMW), also called biohazardous or infectious waste, requires special handling, treatment, and disposal per federal (OSHA, DOT, EPA) and state regulations. RMW includes sharps, pathological waste, blood-soaked materials, and cultures/stocks of infectious agents. Proper segregation at the point of generation is the most critical step — incorrect segregation increases costs (RMW disposal costs 4-10 times more than regular waste) and creates compliance risk.',
          visual: {
            type: 'table',
            headers: ['Waste Type', 'Container', 'Regulatory Authority'],
            rows: [
              ['Sharps', 'Puncture-resistant red container', 'OSHA, state health dept'],
              ['Pathological', 'Red bag or approved container', 'State regulations, EPA'],
              ['Blood/body fluids', 'Red bag, leak-proof', 'OSHA Bloodborne Pathogens Standard'],
              ['Pharmaceutical waste', 'Black container (RCRA hazardous) or blue (non-RCRA)', 'EPA RCRA, DEA (controlled substances)'],
              ['Chemotherapy waste', 'Yellow container', 'EPA, OSHA, state regulations'],
            ],
          },
          keyTakeaway:
            'Proper waste segregation at the point of generation is critical; RMW disposal costs 4-10 times more than regular waste.',
        },
        {
          kind: 'slide',
          id: 'd7-sus-s2',
          title: 'Environmental Services (EVS) Operations',
          content:
            'Environmental Services is responsible for maintaining cleanliness and sanitation throughout the hospital. EVS directly impacts healthcare-associated infection (HAI) rates, patient satisfaction (HCAHPS cleanliness scores), and regulatory compliance. Evidence-based cleaning protocols use EPA-registered hospital-grade disinfectants with proper contact time. Terminal cleaning — the thorough cleaning performed after patient discharge — is critical for preventing cross-contamination between patients.',
          visual: {
            type: 'comparison',
            left: {
              label: 'Daily/Concurrent Cleaning',
              items: [
                'High-touch surfaces cleaned every shift',
                'Bathroom sanitization daily',
                'Floor care and trash removal',
                'Focus on frequently touched areas',
              ],
            },
            right: {
              label: 'Terminal Cleaning',
              items: [
                'Complete room cleaning after discharge',
                'All surfaces including walls and fixtures',
                'Bed frame and mattress disinfection',
                'May include UV-C or hydrogen peroxide fogging',
              ],
            },
          },
          keyTakeaway:
            'EVS impacts HAI rates and HCAHPS scores; terminal cleaning after discharge is critical for preventing cross-contamination.',
        },
        {
          kind: 'slide',
          id: 'd7-sus-s3',
          title: 'Green Building & LEED Certification',
          content:
            'LEED (Leadership in Energy and Environmental Design) is the most widely used green building certification program globally. Healthcare-specific LEED credits address indoor environmental quality, energy efficiency, water conservation, sustainable materials, and site design. Green building design can reduce hospital operating costs by 10-25% through energy and water savings while improving indoor air quality for patients and staff. Many health systems now require LEED certification for new construction.',
          visual: {
            type: 'table',
            headers: ['LEED Level', 'Points Required', 'Hospital Benefit'],
            rows: [
              ['Certified', '40-49 points', 'Baseline sustainable design'],
              ['Silver', '50-59 points', 'Improved energy efficiency'],
              ['Gold', '60-79 points', 'Significant operating cost savings'],
              ['Platinum', '80+ points', 'Maximum sustainability and wellness'],
            ],
          },
          keyTakeaway:
            'LEED certification can reduce hospital operating costs by 10-25% through energy and water savings while improving indoor environmental quality.',
        },
        {
          kind: 'slide',
          id: 'd7-sus-s4',
          title: 'Energy Management Programs',
          content:
            'Hospitals are among the most energy-intensive commercial buildings, consuming 2.5 times more energy per square foot than typical commercial buildings. Energy management programs identify and implement conservation measures through building automation systems (BAS), LED lighting conversions, HVAC optimization, and equipment scheduling. Energy benchmarking using ENERGY STAR Portfolio Manager helps hospitals compare performance against peers and track improvement over time.',
          visual: {
            type: 'formula',
            expression: 'Energy Use Intensity (EUI) = Total Energy Consumed / Gross Floor Area',
            variables: {
              'Total Energy Consumed': 'Annual energy consumption in kBtu',
              'Gross Floor Area': 'Total building square footage',
              EUI: 'Energy use per square foot (kBtu/sf) — lower is better',
            },
          },
          keyTakeaway:
            'Hospitals consume 2.5x more energy than typical commercial buildings; EUI benchmarking drives targeted conservation measures.',
        },
        {
          kind: 'slide',
          id: 'd7-sus-s5',
          title: 'Water Conservation',
          content:
            'Hospitals are significant water consumers due to cooling towers, sterilization processes, laundry, food service, and clinical operations. Water conservation strategies include installing low-flow fixtures, recycling cooling tower blowdown water, capturing condensate from HVAC systems, and using water-efficient landscaping (xeriscaping). A water management program also addresses water quality for patient safety, including Legionella prevention, dialysis water purity, and sterile processing water standards.',
          visual: {
            type: 'list',
            items: [
              'Low-flow fixtures: toilets, faucets, and showerheads',
              'Cooling tower optimization: cycles of concentration, chemical treatment',
              'HVAC condensate recovery: capturing and reusing condensate water',
              'Laundry efficiency: water-efficient washers, ozone laundry systems',
              'Irrigation: xeriscaping, drip irrigation, rainwater harvesting',
              'Water quality monitoring: Legionella testing, dialysis water purity',
            ],
          },
          keyTakeaway:
            'Water conservation addresses both sustainability goals and patient safety through quality management programs including Legionella prevention.',
        },
        {
          kind: 'slide',
          id: 'd7-sus-s6',
          title: 'Sustainability Reporting & Metrics',
          content:
            'Sustainability reporting tracks environmental performance and communicates progress to stakeholders. Practice Greenhealth is the leading sustainability membership organization for healthcare, providing benchmarking tools and recognition programs. Key metrics include waste diversion rate, energy intensity, water consumption, greenhouse gas emissions, and sustainable purchasing percentages. Many health systems now publish annual sustainability reports aligned with Global Reporting Initiative (GRI) standards.',
          visual: {
            type: 'table',
            headers: ['Metric', 'What It Measures', 'Benchmark Target'],
            rows: [
              ['Waste Diversion Rate', '% of total waste recycled or composted', '> 30% (leading: > 50%)'],
              ['Energy Use Intensity', 'kBtu per square foot annually', '< 200 kBtu/sf (varies by climate)'],
              ['Water Use Intensity', 'Gallons per square foot annually', '< 50 gal/sf (varies by services)'],
              ['GHG Emissions', 'Metric tons CO2 equivalent', 'Year-over-year reduction'],
            ],
          },
          keyTakeaway:
            'Practice Greenhealth provides healthcare-specific sustainability benchmarking; leading hospitals achieve waste diversion rates above 50%.',
        },
        {
          kind: 'slide',
          id: 'd7-sus-s7',
          title: 'Hazardous Materials & Chemical Safety',
          content:
            'Hospitals use hundreds of hazardous chemicals including disinfectants, laboratory reagents, chemotherapy drugs, and anesthetic gases. OSHA requires a Hazard Communication (HazCom) program including Safety Data Sheets (SDS) accessible within each work area, container labeling using the Globally Harmonized System (GHS), and employee training on chemical hazards. Spill response procedures, proper ventilation, and personal protective equipment (PPE) requirements must be defined for each hazardous material used.',
          visual: {
            type: 'list',
            items: [
              'Safety Data Sheets (SDS) available for every chemical in the workplace',
              'GHS-compliant labeling on all chemical containers',
              'Employee training on hazards, PPE, and spill response',
              'Chemical inventory maintained and reviewed annually',
              'Spill kits appropriate for chemicals used in each area',
              'Proper ventilation for areas using volatile chemicals',
            ],
          },
          keyTakeaway:
            'OSHA HazCom requires SDS accessibility, GHS labeling, and employee training for all hazardous chemicals used in the hospital.',
        },
      ],
    },
    {
      id: 'd7-sus-practice',
      topicId: 'd7-sustainability',
      title: 'Sustainability & Environmental Services Practice',
      type: 'practice',
      items: [
        {
          kind: 'question',
          id: 'd7-sus-q1',
          type: 'multiple-choice',
          prompt: 'How much more does regulated medical waste disposal typically cost compared to regular waste?',
          options: ['2 times more', '4-10 times more', '15-20 times more', 'About the same'],
          correctAnswer: '4-10 times more',
          explanation:
            'Regulated medical waste disposal costs 4-10 times more than regular solid waste disposal, making proper waste segregation at the point of generation critical for cost control.',
          difficulty: 1,
          tags: ['medical-waste', 'costs', 'segregation'],
        },
        {
          kind: 'question',
          id: 'd7-sus-q2',
          type: 'multiple-choice',
          prompt: 'What type of cleaning is performed after a patient is discharged from a hospital room?',
          options: [
            'Terminal cleaning',
            'Concurrent cleaning',
            'Preventive cleaning',
            'Maintenance cleaning',
          ],
          correctAnswer: 'Terminal cleaning',
          explanation:
            'Terminal cleaning is the thorough, comprehensive cleaning performed after patient discharge, including all surfaces, bed frame, mattress, bathroom, and may include enhanced disinfection technologies like UV-C or hydrogen peroxide fogging.',
          difficulty: 1,
          tags: ['evs', 'terminal-cleaning', 'infection-control'],
        },
        {
          kind: 'question',
          id: 'd7-sus-q3',
          type: 'multiple-choice',
          prompt: 'Hospitals consume approximately how many times more energy per square foot than typical commercial buildings?',
          options: ['1.5 times', '2.5 times', '5 times', '10 times'],
          correctAnswer: '2.5 times',
          explanation:
            'Hospitals consume approximately 2.5 times more energy per square foot than typical commercial buildings due to 24/7 operations, ventilation requirements, specialized equipment, and stringent environmental controls.',
          difficulty: 2,
          tags: ['energy', 'benchmarking', 'sustainability'],
        },
        {
          kind: 'question',
          id: 'd7-sus-q4',
          type: 'multiple-choice',
          prompt: 'Which certification program is most widely used for green building in healthcare?',
          options: ['LEED', 'WELL', 'Green Globes', 'Living Building Challenge'],
          correctAnswer: 'LEED',
          explanation:
            'LEED (Leadership in Energy and Environmental Design) is the most widely used green building certification program globally, with healthcare-specific credits addressing indoor environmental quality, energy efficiency, and sustainable design.',
          difficulty: 1,
          tags: ['leed', 'green-building', 'certification'],
        },
        {
          kind: 'question',
          id: 'd7-sus-q5',
          type: 'multiple-choice',
          prompt: 'Which color container is used for sharps disposal in a hospital?',
          options: ['Red', 'Yellow', 'Blue', 'Black'],
          correctAnswer: 'Red',
          explanation:
            'Sharps waste (needles, scalpel blades, broken glass) must be placed in puncture-resistant red containers per OSHA Bloodborne Pathogens Standard requirements.',
          difficulty: 1,
          tags: ['sharps', 'waste-segregation', 'osha'],
        },
        {
          kind: 'question',
          id: 'd7-sus-q6',
          type: 'true-false',
          prompt: 'LEED-certified hospital buildings can reduce operating costs by 10-25% through energy and water savings.',
          correctAnswer: 'true',
          explanation:
            'Green building design meeting LEED standards can reduce hospital operating costs by 10-25% through improved energy efficiency, water conservation, and reduced waste, while also improving indoor environmental quality.',
          difficulty: 1,
          tags: ['leed', 'cost-savings', 'sustainability'],
        },
        {
          kind: 'question',
          id: 'd7-sus-q7',
          type: 'true-false',
          prompt: 'Safety Data Sheets (SDS) only need to be available in the pharmacy and laboratory departments.',
          correctAnswer: 'false',
          explanation:
            'OSHA requires Safety Data Sheets to be readily accessible in every work area where hazardous chemicals are used. This includes nursing units, EVS closets, maintenance shops, and any area where employees may encounter hazardous chemicals.',
          difficulty: 1,
          tags: ['sds', 'osha', 'hazcom'],
        },
        {
          kind: 'question',
          id: 'd7-sus-q8',
          type: 'fill-blank',
          prompt: 'Leading hospitals achieve a waste diversion rate (recycling and composting) of greater than ____%.',
          correctAnswer: '50',
          explanation:
            'While the general benchmark target for waste diversion is greater than 30%, leading healthcare organizations achieve diversion rates above 50% through comprehensive recycling, composting, and waste reduction programs.',
          difficulty: 2,
          tags: ['waste-diversion', 'sustainability', 'benchmarks'],
        },
        {
          kind: 'question',
          id: 'd7-sus-q9',
          type: 'matching',
          prompt: 'Match each waste container color with the correct waste type.',
          matchPairs: [
            { term: 'Red container', definition: 'Biohazardous/infectious waste and sharps' },
            { term: 'Yellow container', definition: 'Chemotherapy/cytotoxic waste' },
            { term: 'Black container', definition: 'RCRA hazardous pharmaceutical waste' },
            { term: 'Blue container', definition: 'Non-RCRA pharmaceutical waste' },
          ],
          correctAnswer: ['Red container', 'Yellow container', 'Black container', 'Blue container'],
          explanation:
            'Color-coded waste containers are essential for proper waste segregation. Incorrect segregation creates compliance risk and unnecessary disposal costs.',
          difficulty: 2,
          tags: ['waste-segregation', 'containers', 'color-coding'],
        },
        {
          kind: 'question',
          id: 'd7-sus-q10',
          type: 'drag-drop',
          prompt: 'Categorize each initiative as either an energy conservation measure or a water conservation measure.',
          categories: [
            {
              name: 'Energy Conservation',
              items: ['LED lighting conversion', 'Building automation system optimization', 'HVAC scheduling'],
            },
            {
              name: 'Water Conservation',
              items: ['Low-flow fixtures installation', 'Cooling tower blowdown recycling', 'HVAC condensate recovery'],
            },
          ],
          correctAnswer: ['Energy Conservation', 'Water Conservation'],
          explanation:
            'Hospitals pursue both energy and water conservation through targeted infrastructure improvements and operational changes.',
          difficulty: 2,
          tags: ['energy', 'water', 'conservation'],
        },
        {
          kind: 'question',
          id: 'd7-sus-q11',
          type: 'scenario',
          prompt:
            'What should the EVS director implement first to address the problem?',
          scenarioContext:
            'A hospital\'s infection prevention team has identified a cluster of Clostridioides difficile (C. diff) infections on a medical-surgical unit. Analysis shows that 3 of the 5 cases were admitted to rooms previously occupied by C. diff-positive patients. The current terminal cleaning protocol uses a quaternary ammonium disinfectant. HCAHPS cleanliness scores for the unit are at the 30th percentile.',
          options: [
            'Switch to a sporicidal disinfectant (bleach-based) for terminal cleaning of rooms with known C. diff patients and add UV-C disinfection',
            'Increase the frequency of concurrent cleaning from once to twice per shift',
            'Replace all soft furnishings in patient rooms',
            'Add more hand sanitizer dispensers in the hallways',
          ],
          correctAnswer: 'Switch to a sporicidal disinfectant (bleach-based) for terminal cleaning of rooms with known C. diff patients and add UV-C disinfection',
          explanation:
            'C. diff spores are resistant to quaternary ammonium disinfectants. Switching to a sporicidal (bleach-based) product for terminal cleaning of C. diff rooms is evidence-based practice. Adding UV-C disinfection provides an additional kill step. Hand sanitizer is ineffective against C. diff spores (hand washing with soap and water is required).',
          difficulty: 3,
          tags: ['scenario', 'c-diff', 'terminal-cleaning', 'infection-control'],
        },
        {
          kind: 'question',
          id: 'd7-sus-q12',
          type: 'multiple-choice',
          prompt: 'Which organization provides healthcare-specific sustainability benchmarking and recognition programs?',
          options: [
            'Practice Greenhealth',
            'ENERGY STAR',
            'U.S. Green Building Council',
            'Environmental Protection Agency',
          ],
          correctAnswer: 'Practice Greenhealth',
          explanation:
            'Practice Greenhealth is the leading sustainability membership organization specifically for healthcare, providing benchmarking tools, best practices, and recognition programs like the Environmental Excellence Awards.',
          difficulty: 2,
          tags: ['practice-greenhealth', 'benchmarking', 'sustainability'],
        },
      ],
    },
  ],
};
