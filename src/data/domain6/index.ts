import type { Topic } from '../../types';
import { qualityFrameworks } from './quality-frameworks';
import { patientSafetyCulture } from './patient-safety-culture';
import { clinicalQualityMetrics } from './clinical-quality-metrics';
import { rootCauseAnalysis } from './root-cause-analysis';
import { infectionPrevention } from './infection-prevention';
import { patientExperience } from './patient-experience';
import { riskManagement } from './risk-management';
import { dataAnalytics } from './data-analytics';

export const domain6Topics: Topic[] = [
  qualityFrameworks,
  patientSafetyCulture,
  clinicalQualityMetrics,
  rootCauseAnalysis,
  infectionPrevention,
  patientExperience,
  riskManagement,
  dataAnalytics,
];
