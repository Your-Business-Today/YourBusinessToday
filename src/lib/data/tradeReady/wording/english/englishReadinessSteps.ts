import type { MakingTaxDigitalWording } from '../makingTaxDigitalWordingType';

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function dayAndMonth(isoDate: string): string {
	const [, month, day] = isoDate.split('-').map(Number);
	return `${day} ${monthNames[month - 1]}`;
}

export const englishReadinessSteps: Pick<MakingTaxDigitalWording, 'steps' | 'diary'> = {
	steps: {
		software: {
			label: 'Choose software on HMRC’s recognised list',
			detail: 'Some are free for simple records. A spreadsheet works only with bridging software that sends the updates.'
		},
		recordAsYouGo: {
			label: 'Record every payment and cost as it happens',
			detail: 'Each sale and each cost goes into the software, not a shoebox at the end of the year. Snap receipts as you go.'
		},
		workAccount: {
			label: 'Use a separate bank account for work',
			detail: 'Most software can read it directly, which does most of the recording for you.'
		},
		statements: {
			label: 'Record CIS statements each month',
			detail: 'Put in the gross pay and the CIS taken off, so your updates and refund match what contractors reported.'
		},
		signUp: {
			label: 'Sign up for Making Tax Digital on GOV.UK',
			detail: 'HMRC writes to tell you, but you still sign up yourself before your first update is due.'
		},
		agent: {
			label: 'Tell your accountant or bookkeeper',
			detail: 'If someone does your tax return, agree who sends the updates and authorise them as your agent.'
		}
	},
	diary: {
		label: 'Put the four update dates in your phone',
		detail: (dueDays) => `${dueDays.map(dayAndMonth).join(', ')}. Set a reminder a week before each.`
	}
};
