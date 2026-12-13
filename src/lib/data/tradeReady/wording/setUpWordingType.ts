export type SetUpFigures = { registeredRate: string; unregisteredRate: string };

export type SetUpWording = {
	heading: string;
	lead: (figures: SetUpFigures) => string;
	stepsLabel: string;
	getReadyHeading: string;
	getReadyItems: string[];
	registerHeading: string;
	register: string;
	registerWhy: (registerBy: string) => string;
	waitHeading: string;
	wait: (workingDays: number) => string;
	letterLabel: string;
	letterOffice: string;
	letterReference: string;
	letterWelcome: string;
	exampleOnly: string;
	waitWhy: string;
	cisHeading: string;
	cisBeforeNumber: string;
	tellHeading: string;
	tell: (figures: SetUpFigures) => string;
	paperworkHeading: string;
	paperwork: (returnDueOn: string, makingTaxDigitalThreshold: string) => string;
	seeKeyDates: string;
	companyHeading: string;
	company: string;
};
