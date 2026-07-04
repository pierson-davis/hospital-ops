import type { Topic } from '../../types';
import { financialStatements } from './financial-statements';
import { financialRatios } from './financial-ratios';
import { budgeting } from './budgeting';
import { costAccounting } from './cost-accounting';
import { mergersAcquisitions } from './mergers-acquisitions';
import { maIntegration } from './ma-integration';
import { maRegulatory } from './ma-regulatory';
import { capitalMarkets } from './capital-markets';
import { physicianCompensation } from './physician-compensation';
import { strategicPlanning } from './strategic-planning';
import { treasuryInvestments } from './treasury-investments';

export const domain5Topics: Topic[] = [
  financialStatements,
  financialRatios,
  budgeting,
  costAccounting,
  mergersAcquisitions,
  maIntegration,
  maRegulatory,
  capitalMarkets,
  physicianCompensation,
  strategicPlanning,
  treasuryInvestments,
];
