import type { ItemWording } from '../itemWordingType';
import { deductionAnswers } from '../../checklistAnswers';

export const englishPaidRightItems: Record<'taxReference' | 'cisRegistration' | 'statements' | 'grossPayment' | 'companyDeductions', ItemWording> = {
	taxReference: {
		title: () => 'You have a UTR from HMRC',
		why: () => 'Your Unique Taxpayer Reference is a 10-digit number. You need it to register for CIS, send your tax return and claim refunds.',
		how: ({ figures }) =>
			`Register for Self Assessment as self-employed on GOV.UK. It takes about 15 minutes. The UTR arrives by post, usually within ${figures.taxReferenceWaitDays} working days, longer if you are abroad. Stuck? Call the Self Assessment helpline on ${figures.selfAssessmentHelpline}.`
	},
	cisRegistration: {
		title: () => 'You are registered for CIS as a subcontractor',
		why: ({ answers, figures, tiedUp }) =>
			answers.deduction === deductionAnswers.unregistered
				? `${figures.unregisteredRate} is being taken instead of ${figures.registeredRate}. That is about ${tiedUp} a year tied up until you file. Not lost, but not in your account either.`
				: `If you are not registered, contractors must take ${figures.unregisteredRate} instead of ${figures.registeredRate}.`,
		how: ({ figures }) =>
			`Once you have your UTR, register online or call the CIS helpline on ${figures.cisHelpline}. Then give each contractor your name, UTR and National Insurance number so they can verify you.`
	},
	statements: {
		title: () => 'You keep every monthly CIS statement',
		why: () => 'Each statement is proof of the tax already paid for you. Without them it is harder to claim it back.',
		how: ({ figures }) =>
			`Contractors must give you one within ${figures.statementDueDays} days of the tax month ending on the 5th, so by the ${figures.statementDueDay}th. If one is missing, ask. Photograph each one and keep them in one folder per tax year.`,
		toolLink: 'Log your statements'
	},
	grossPayment: {
		title: () => 'Check if you could be paid gross',
		why: () => 'With gross payment status nothing is taken off, so the money stays in your account until your tax is due.',
		how: ({ figures }) =>
			`You usually need at least ${figures.grossTurnoverPerPerson} a year of construction work (not counting VAT or materials), paid through a bank account, and your tax returns and payments on time. Apply online or call ${figures.cisHelpline}.`,
		toolLink: 'Check if you qualify'
	},
	companyDeductions: {
		title: () => 'Your company claims CIS back through payroll',
		why: () => 'A limited company does not claim CIS back on a tax return. It sets it against the PAYE it owes each month.',
		how: () => 'Your payroll software sends an Employer Payment Summary each month showing the CIS suffered. Ask whoever runs your payroll.'
	}
};
