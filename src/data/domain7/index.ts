import type { Topic } from '../../types';
import { supplyChain } from './supply-chain';
import { ehrSystems } from './ehr-systems';
import { facilityManagement } from './facility-management';
import { disasterPreparedness } from './disaster-preparedness';
import { biomedicalEngineering } from './biomedical-engineering';
import { capitalPlanning } from './capital-planning';
import { dataSecurity } from './data-security';
import { sustainability } from './sustainability';

export const domain7Topics: Topic[] = [
  supplyChain,
  ehrSystems,
  facilityManagement,
  disasterPreparedness,
  biomedicalEngineering,
  capitalPlanning,
  dataSecurity,
  sustainability,
];
