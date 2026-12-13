import type { RefundWording } from '../refundWordingType';

export const englishRefundWording: RefundWording = {
	heading: 'Are you owed a CIS refund?',
	lead: 'Three quick answers. No sign-up. Nothing leaves your phone.',
	plainCis: 'CIS is the Construction Industry Scheme. Contractors take tax off your pay before you get it.',
	paidLabel: 'Total paid to you before CIS was taken off',
	paidHint: 'This tax year so far, or all of last year. A rough figure is fine.',
	rateLabel: 'How much gets taken off?',
	rateChoices: {
		registered: { label: '20%', detail: 'Registered for CIS' },
		unregistered: { label: '30%', detail: 'Not registered yet' },
		unsure: { label: 'Not sure', detail: 'We will use 20%' }
	},
	exactToggle: 'I know the exact amount taken off',
	exactLabel: 'CIS taken off (from your statements)',
	costsLabel: 'Your work costs',
	costsHint: 'Tools, van, fuel, phone, PPE, materials. Not sure? Put 0. Most subbies spend more than they think.',
	typeToSee: 'Type what you have been paid to see your estimate.',
	owed: 'You could be owed about',
	owe: 'You may owe about',
	nothingEitherWay: 'Nothing owed either way',
	tiedUp: 'Tied up by the 30% rate',
	tiedUpDetail: 'Taken but not owed. Register for CIS and this stops coming out.',
	lostIfNothingDone: 'Lost if you do nothing',
	lostDetail: (lateFiling, daily, years) =>
		`A late return costs ${lateFiling} on day one, then ${daily} a day after three months. After ${years} years the refund is gone for good.`,
	yourTax: 'Your tax and National Insurance',
	yourTaxDetail: (taxYear) => `Worked out on your profit for ${taxYear}.`,
	deducted: 'CIS taken off',
	claimAdvice: 'Claim it on your Self Assessment tax return. File early, get paid early.',
	oweAdvice: 'Set this aside for 31 January. Check you have counted every cost first.',
	guidance:
		'Guidance, not advice. A rough estimate. It leaves out other income, student loans and payments on account. Your tax return works out the real figure.',
	example: (refund) => `Example: £30,000 paid, 20% taken, £3,000 costs. About ${refund} back.`,
	startChecklist: 'Get my full checklist',
	openChecklist: 'Open my checklist',
	checklistPromise: '2 minutes. Ranked by money at stake.',
	workingsHeading: 'See how this was worked out',
	workingRows: {
		profit: 'Profit (paid minus costs)',
		personalAllowance: 'Tax-free Personal Allowance',
		taxableProfit: 'Taxable profit',
		incomeTax: 'Income tax',
		class4: 'Class 4 National Insurance',
		due: 'Total tax and NI due',
		deducted: 'CIS already taken off',
		difference: 'Difference'
	},
	class2Note: (smallProfitsThreshold, weeklyRate) =>
		`Profit is under ${smallProfitsThreshold}, so you can pay voluntary Class 2 at ${weeklyRate} a week to protect your State Pension. Not included above.`
};
