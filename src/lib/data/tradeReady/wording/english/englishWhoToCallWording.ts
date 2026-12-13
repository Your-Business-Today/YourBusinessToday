import type { WhoToCallWording } from '../whoToCallWordingType';

const middayHour = 12;

function englishHour(hour: number): string {
	const hourOnClockFace = hour % middayHour || middayHour;
	return hour < middayHour ? `${hourOnClockFace}am` : `${hourOnClockFace}pm`;
}

export const englishWhoToCallWording: WhoToCallWording = {
	heading: 'Who to call',
	lead: (opensAtHour, closesAtHour) =>
		`HMRC’s own numbers, Monday to Friday, ${englishHour(opensAtHour)} to ${englishHour(closesAtHour)}. Lines are quietest early in the morning, and busiest in January.`,
	helplinesLabel: 'HMRC helplines',
	selfAssessmentHeading: 'Self Assessment helpline',
	selfAssessmentCovers: 'Registering, your UTR, tax returns, payments on account, penalties.',
	cisHeading: 'CIS helpline',
	cisCovers: 'Registering for CIS, gross payment status, missing deductions.',
	callNumber: (number) => `Call ${number}`,
	haveReadyHeading: 'Before you call, have ready',
	haveReadyItems: ['Your National Insurance number', 'Your UTR, if you have one', 'Your address and date of birth', 'Any HMRC letter you are calling about'],
	noReadOut: 'HMRC will not read your UTR out over the phone. They will post it to you.',
	ratherNotPhoneHeading: 'Rather not phone?',
	ratherNotPhone: 'Use HMRC’s webchat on GOV.UK, or the free HMRC app to see your UTR, tax code and tax you owe.',
	fakeCallHeading: 'Spot a fake HMRC call',
	fakeCall:
		'HMRC will never threaten you with arrest, ask you to pay with gift cards or crypto, or text you a link to claim a refund. Hang up and call the number above yourself. Only trust numbers found on GOV.UK.',
	freeHelpHeading: 'Free, independent help',
	freeHelp: {
		cisGuide: {
			label: 'GOV.UK guide to CIS',
			purpose: 'what the scheme is and how it works'
		},
		moneyHelper: { label: 'MoneyHelper', purpose: 'for money guidance' },
		taxAid: {
			label: 'TaxAid',
			purpose: 'for free tax help if you are on a low income'
		}
	},
	freeHelpAfter: 'For anything complicated, speak to an accountant or bookkeeper.'
};
