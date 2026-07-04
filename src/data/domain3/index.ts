import type { Topic } from '../../types';
import { workforcePlanning } from './workforce-planning';
import { schedulingLabor } from './scheduling-labor';
import { credentialing } from './credentialing';
import { trainingCompetency } from './training-competency';
import { retentionEngagement } from './retention-engagement';
import { laborRelations } from './labor-relations';
import { physicianAlignment } from './physician-alignment';

export const domain3Topics: Topic[] = [
  workforcePlanning,
  schedulingLabor,
  credentialing,
  trainingCompetency,
  retentionEngagement,
  laborRelations,
  physicianAlignment,
];
