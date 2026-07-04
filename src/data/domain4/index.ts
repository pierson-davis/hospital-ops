import type { Topic } from '../../types';
import { revenueCycleOverview } from './revenue-cycle-overview';
import { patientAccess } from './patient-access';
import { codingDocumentation } from './coding-documentation';
import { chargeCapture } from './charge-capture';
import { claimsBilling } from './claims-billing';
import { denialManagement } from './denial-management';
import { reimbursementModels } from './reimbursement-models';
import { managedCare } from './managed-care';
import { valueBasedCare } from './value-based-care';
import { payerStrategy } from './payer-strategy';
import { arCashManagement } from './ar-cash-management';

export const domain4Topics: Topic[] = [
  revenueCycleOverview,
  patientAccess,
  codingDocumentation,
  chargeCapture,
  claimsBilling,
  denialManagement,
  reimbursementModels,
  managedCare,
  valueBasedCare,
  payerStrategy,
  arCashManagement,
];
