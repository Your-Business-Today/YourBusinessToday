import type { CisDeductionStatus } from './cisRegistrationRules';

/** A subcontractor's standing under CIS, as HMRC gave it when it was verified. */
export type CisRegistration = {
	uniqueTaxpayerReference: string;
	verificationNumber: string;
	deductionStatus: CisDeductionStatus;
	verifiedOn: string;
};
