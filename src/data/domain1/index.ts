import type { Topic } from '../../types';

import { patientFlow } from './patient-flow';
import { bedManagement } from './bed-management';
import { edOperations } from './ed-operations';
import { orScheduling } from './or-scheduling';
import { perioperative } from './perioperative';
import { ancillaryServices } from './ancillary-services';
import { outpatientOperations } from './outpatient-operations';
import { careCoordination } from './care-coordination';
import { nursingOperations } from './nursing-operations';

export const domain1Topics: Topic[] = [
  patientFlow,
  bedManagement,
  edOperations,
  orScheduling,
  perioperative,
  ancillaryServices,
  outpatientOperations,
  careCoordination,
  nursingOperations,
];
