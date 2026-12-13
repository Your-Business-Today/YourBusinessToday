import type { FreeHelpKey } from '../whoToCall/freeHelp';

export type WhoToCallWording = {
	heading: string;
	lead: (opensAtHour: number, closesAtHour: number) => string;
	helplinesLabel: string;
	selfAssessmentHeading: string;
	selfAssessmentCovers: string;
	cisHeading: string;
	cisCovers: string;
	callNumber: (number: string) => string;
	haveReadyHeading: string;
	haveReadyItems: string[];
	noReadOut: string;
	ratherNotPhoneHeading: string;
	ratherNotPhone: string;
	fakeCallHeading: string;
	fakeCall: string;
	freeHelpHeading: string;
	freeHelp: Record<FreeHelpKey, { label: string; purpose: string }>;
	freeHelpAfter: string;
};
