import type { Topic } from '../../types';
import { jointCommission } from './joint-commission';
import { cmsConditions } from './cms-conditions';
import { hipaa } from './hipaa';
import { emtala } from './emtala';
import { oshaWorkplace } from './osha-workplace';
import { infectionControlReg } from './infection-control-reg';
import { consentPatientRights } from './consent-patient-rights';
import { stateFederalSurveys } from './state-federal-surveys';

export const domain2Topics: Topic[] = [
  jointCommission,
  cmsConditions,
  hipaa,
  emtala,
  oshaWorkplace,
  infectionControlReg,
  consentPatientRights,
  stateFederalSurveys,
];
