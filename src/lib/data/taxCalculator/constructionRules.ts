import type { ConstructionIndustrySchemeRules, GrossPaymentStatusRules } from './constructionRuleTypes';
import { ruleSources } from './ruleSources';

export const sharedConstructionIndustryScheme: ConstructionIndustrySchemeRules = {
	registeredRate: 0.2,
	unregisteredRate: 0.3,
	taxMonthEndsOnDay: 5,
	statementDueDaysAfterTaxMonth: 14,
	sourceUrl: ruleSources.cisSubcontractorPay
};

export const sharedGrossPaymentStatus: GrossPaymentStatusRules = {
	turnoverPerPerson: 30000,
	turnoverForWholeBusiness: 100000,
	sourceUrl: ruleSources.cisGrossPaymentStatus
};

/** Figures the prototype could not confirm on GOV.UK, shown with a note until they are checked. */
export const grossStatusFiguresToVerify = {
	closeCompanyControllers: 5,
	monthsBeforeReapplying: 12,
	isStillToVerify: true,
	sourceUrl: ruleSources.cisGrossPaymentStatus
};

export const constructionRulesCheckedOn = '2026-09-27';
