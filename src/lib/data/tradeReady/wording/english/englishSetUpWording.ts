import type { SetUpWording } from '../setUpWordingType';
import { englishDayAndMonth } from './englishMonths';

export const englishSetUpWording: SetUpWording = {
	heading: 'Getting set up as a subbie',
	lead: ({ registeredRate, unregisteredRate }) =>
		`From nothing to being paid at ${registeredRate} instead of ${unregisteredRate}. Most people can do it in an evening, then wait for one letter.`,
	stepsLabel: 'Steps to get set up',
	getReadyHeading: 'Get these ready',
	getReadyItems: [
		'Your National Insurance number (on a payslip, P60 or in the HMRC app)',
		'Your home address and date of birth',
		'The date you started, or will start, working for yourself',
		'What your trade is',
		'A phone number and email address'
	],
	registerHeading: 'Register for Self Assessment',
	register:
		'On GOV.UK, search “register for Self Assessment” and choose the self-employed option. You will sign in to, or create, your HMRC online account. It takes about 15 minutes.',
	registerWhy: (registerBy) =>
		`Do it as soon as you start. The latest is ${englishDayAndMonth(registerBy)} after the tax year you started in, or you risk a penalty.`,
	waitHeading: 'Wait for your UTR letter',
	wait: (workingDays) =>
		`HMRC posts your Unique Taxpayer Reference, usually within ${workingDays} working days, longer if you are abroad. Once it is issued it also shows in the free HMRC app. Here is roughly what the letter looks like:`,
	letterLabel: 'Example letter with a 10-digit UTR in the top right',
	letterOffice: 'Tax office letter',
	letterReference: 'Unique Taxpayer Reference',
	letterWelcome: 'Welcome to Self Assessment',
	exampleOnly: 'Example only',
	waitWhy: 'Your UTR is always 10 digits. It is different from your National Insurance number, which has letters in it. Keep the letter safe.',
	cisHeading: 'Register for CIS as a subcontractor',
	cisBeforeNumber: 'With your UTR, register online on GOV.UK or call the CIS helpline on',
	tellHeading: 'Tell every contractor',
	tell: ({ registeredRate, unregisteredRate }) =>
		`Give them your name, UTR and National Insurance number. They verify you with HMRC, then take ${registeredRate} instead of ${unregisteredRate}. If they already took ${unregisteredRate}, you get the extra back on your tax return.`,
	paperworkHeading: 'Set up your paperwork',
	paperwork: (returnDueOn, makingTaxDigitalThreshold) =>
		`A separate bank account for work, a folder for monthly CIS statements and receipts, and a reminder for ${englishDayAndMonth(returnDueOn)}. If you are paid over ${makingTaxDigitalThreshold} a year, choose Making Tax Digital software too.`,
	seeKeyDates: 'See the key dates',
	companyHeading: 'Working through your own limited company?',
	company:
		'The company gets its own UTR by post after it is set up at Companies House. It registers as an employer and as a CIS subcontractor, and claims CIS back through payroll each month. This is worth doing with an accountant.'
};
