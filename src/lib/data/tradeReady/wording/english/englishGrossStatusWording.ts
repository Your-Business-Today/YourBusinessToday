import { businessForms } from '../../grossStatus/grossStatusAnswers';
import type { GrossStatusWording } from '../grossStatusWordingType';

export const englishGrossStatusWording: GrossStatusWording = {
	heading: 'Could you be paid gross?',
	lead: 'With gross payment status contractors stop taking CIS off your pay. You pay your tax yourself when it is due. Answer a few questions to see if you pass HMRC’s three tests.',
	formLabel: 'How do you work?',
	forms: { soleTrader: 'Sole trader', partnership: 'Partnership', limitedCompany: 'Limited company' },
	peopleLabel: { partnership: 'How many partners?', limitedCompany: 'How many directors?' },
	turnoverLabel: 'Construction work paid to you in the last 12 months',
	turnoverHint: {
		soleTrader: 'Before CIS is taken off. Do not count VAT or materials.',
		business: 'Before CIS is taken off. Do not count VAT or materials. For a partnership or company, the total for the business.'
	},
	replies: { yes: 'Yes', no: 'No', unsure: 'Not sure' },
	questions: {
		registered: { question: 'Are you registered for CIS as a subcontractor?', hint: 'You need to be registered before you can apply.' },
		bankAccount: {
			question: 'Do you do construction work in the UK and run the business through a bank account?',
			hint: 'Contractors pay into the account and you pay work costs out of it. This is the business test.'
		},
		returnsOnTime: {
			question: 'In the last 12 months, did every tax return go in on time?',
			hint: 'Self Assessment, and any CIS, PAYE, VAT or Corporation Tax returns you or the business have to send. This is part of the compliance test.'
		},
		paidOnTime: {
			question: 'In the last 12 months, was all your tax paid on time?',
			hint: 'Including tax you or the business owe for Self Assessment, PAYE, CIS or VAT. HMRC can let some small slips go; GOV.UK lists which.'
		}
	},
	tests: { registered: 'Registered for CIS', business: 'Business test', turnover: 'Turnover test', compliance: 'Compliance test' },
	verdicts: {
		pass: { headline: 'Looks like you qualify', detail: 'On these answers you pass all three tests. HMRC makes the decision.' },
		fail: { headline: 'Not yet', detail: 'Fix the items marked below, then check again.' },
		check: { headline: 'Check these first', detail: 'Nothing rules you out, but you are not sure about some answers.' }
	},
	typeToSee: 'Answer the questions to see if you qualify.',
	turnoverNeeded: 'Turnover you need',
	turnoverNeededDetail: ({ perPerson, people, form, wholeBusiness }) => {
		if (form === businessForms.soleTrader) return `${perPerson} a year.`;
		const who = form === businessForms.partnership ? 'partners' : 'directors';
		return `${perPerson} for each of your ${people} ${who}, or ${wholeBusiness} for the business, whichever is lower.`;
	},
	closeCompany: (controllers, perPerson) =>
		`If your company is controlled by ${controllers} people or fewer, HMRC may test ${perPerson} for each of them instead.`,
	shortBy: 'Short by',
	kept: 'Kept in your account instead',
	keptDetail: (eachMonth, rate) => `About ${eachMonth} a month that is not taken off at ${rate}. You still owe the tax, so set it aside.`,
	applyHeading: 'How to apply',
	apply: (helpline) =>
		`Apply online through your HMRC business tax account, or call the CIS helpline on ${helpline}. Have your tax reference and details of the last 12 months of work ready.`,
	keepingHeading: 'Keeping it',
	keeping: (months) =>
		`HMRC checks every year that you still pass. Miss returns or pay late and it can be taken away, and you then wait ${months} months before you can apply again.`
};
