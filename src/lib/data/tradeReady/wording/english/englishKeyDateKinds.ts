import type { KeyDateKind } from '../../keyDates/keyDates';
import type { KeyDateWording } from '../keyDatesWordingType';
import { englishDayAndMonth } from './englishMonths';

export const englishKeyDateKinds: Record<KeyDateKind, KeyDateWording> = {
	register: {
		title: 'Register for Self Assessment',
		detail: ({ taxYear }) => `If you started working for yourself in the ${taxYear} tax year and have not registered, do it by today.`
	},
	paperReturn: {
		title: 'Paper return deadline',
		detail: ({ taxYear }) => `Only if you send your ${taxYear} return on paper. Most people file online instead, which gives longer.`
	},
	payThroughTaxCode: {
		title: 'Pay through your tax code',
		detail: ({ taxYear }) => `Only if you also have a PAYE job and want what you owe for ${taxYear} collected through your wages. File online by today.`
	},
	onlineReturn: {
		title: 'Tax return deadline',
		detail: ({ taxYear }) => `Online return for ${taxYear}, plus any tax owed and your first payment on account.`
	},
	secondPaymentOnAccount: {
		title: 'Second payment on account',
		detail: () => 'Only if HMRC has asked you for payments on account.'
	},
	quarterlyUpdate: {
		title: 'MTD quarterly update',
		detail: ({ periodEndsOn, dueOn }) => `For the quarter to ${englishDayAndMonth(periodEndsOn ?? dueOn)}.`
	},
	taxYearEnds: {
		title: 'Tax year ends',
		detail: ({ taxYear }) => `Everything up to today counts towards the ${taxYear} tax year.`
	},
	taxYearStarts: {
		title: 'New tax year starts',
		detail: () => 'New allowances and rates start. File last year’s return early to get any refund sooner.'
	}
};
