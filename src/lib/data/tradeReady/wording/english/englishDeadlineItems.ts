import type { ItemWording, ItemWordingContext } from '../itemWordingType';
import { payBrackets } from '../../checklistAnswers';

function makingTaxDigitalTitle({ answers, figures }: ItemWordingContext): string {
	const [fromFirstStage, fromSecondStage, fromThirdStage] = figures.makingTaxDigitalStarts;
	const titles = {
		over50: `Making Tax Digital: you are in from ${fromFirstStage}`,
		from30To50: `Making Tax Digital: you are in from ${fromSecondStage}`,
		from20To30: `Making Tax Digital: likely from ${fromThirdStage}`,
		under20: 'Making Tax Digital: not yet'
	};
	return titles[answers.payBracket ?? payBrackets.under20];
}

function makingTaxDigitalReason({ answers, figures }: ItemWordingContext): string {
	if (answers.payBracket === payBrackets.under20) {
		return `Under ${figures.makingTaxDigitalLowestThreshold} you are not in yet. Keeping records well now makes the switch easy later.`;
	}
	const [fromFirstStage, fromSecondStage, fromThirdStage] = figures.makingTaxDigitalStarts;
	const startsOn = { over50: fromFirstStage, from30To50: fromSecondStage, from20To30: fromThirdStage, under20: fromThirdStage };
	const start = startsOn[answers.payBracket ?? payBrackets.under20];
	return `HMRC looks at the full amount you are paid before CIS and before costs, not your profit. At your level you must keep digital records from ${start}.`;
}

export const englishDeadlineItems: Record<'makingTaxDigital' | 'taxReturn' | 'paymentsOnAccount' | 'vatThreshold' | 'reverseCharge', ItemWording> = {
	makingTaxDigital: {
		title: makingTaxDigitalTitle,
		why: makingTaxDigitalReason,
		how: () =>
			'Pick software on HMRC’s recognised list, record income and costs as you go, and send a short update every three months. The final return is still due by 31 January.',
		toolLink: 'Check when you start and get ready'
	},
	taxReturn: {
		title: () => 'Your tax return goes in by 31 January',
		why: ({ figures }) =>
			`A late return costs ${figures.lateFilingPenalty} straight away, and more the longer it is late. It is also how you get your CIS refund.`,
		how: () => 'The tax year ends on 5 April. File as soon after that as you can: the earlier you file, the earlier any refund arrives.'
	},
	paymentsOnAccount: {
		title: () => 'You know about payments on account',
		why: ({ figures }) =>
			`If your tax bill is over ${figures.paymentsOnAccountSmallestBill} and less than ${figures.paymentsOnAccountShareCollected} of it was taken at source, HMRC asks for half of next year’s bill in advance on 31 January and 31 July.`,
		how: () => 'Check your tax calculation for payments on account and plan for both dates. If your income has dropped, you can ask to reduce them.'
	},
	vatThreshold: {
		title: () => 'You are watching the VAT threshold',
		why: ({ figures }) =>
			`If your sales go over ${figures.vatThreshold} in any rolling 12 months, you must register for VAT within ${figures.vatDaysToRegister} days of the end of that month.`,
		how: () => 'At the end of each month, add up your last 12 months of sales. If it is getting close, get advice before you go over.'
	},
	reverseCharge: {
		title: () => 'Your invoices use the domestic reverse charge',
		why: () =>
			'When you invoice a VAT-registered contractor for CIS work, you usually do not charge them VAT. They account for it instead. Get it wrong and HMRC can chase you for the VAT.',
		how: ({ figures }) =>
			`Your invoice should say: “${figures.reverseChargeWording}” and show the VAT the contractor must account for. It does not apply when you work directly for a homeowner.`,
		toolLink: 'Build an invoice'
	}
};
