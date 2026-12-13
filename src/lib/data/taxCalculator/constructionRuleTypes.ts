export type ConstructionIndustrySchemeRules = {
	registeredRate: number;
	unregisteredRate: number;
	taxMonthEndsOnDay: number;
	statementDueDaysAfterTaxMonth: number;
	sourceUrl: string;
};

export type GrossPaymentStatusRules = {
	turnoverPerPerson: number;
	turnoverForWholeBusiness: number;
	sourceUrl: string;
};
