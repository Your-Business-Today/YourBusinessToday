import type { StakeWording } from '../checklistWordingType';

export const englishStakeWording: StakeWording = {
	neededToClaimRefund: () => 'needed to claim any refund',
	tiedUpUntilReference: ({ unregisteredRate }) => `a year tied up at ${unregisteredRate} until you have one`,
	alreadyRegistered: () => 'already registered: keep it that way',
	tiedUpUntilRegistered: ({ unregisteredRate }) => `a year tied up at ${unregisteredRate} until you register`,
	proofOfTaxPaid: () => 'a year of tax paid for you: these are your proof',
	keptInYourAccount: () => 'a year kept in your account instead of waiting for it',
	setAgainstPayroll: () => 'a year to set against your PAYE',
	couldBeOwedBack: () => 'you could be owed back',
	probablyNothingOwed: () => 'probably nothing owed at your figures',
	savedByClaimingCosts: () => 'a year saved by claiming your costs',
	makesEverythingEasier: () => 'makes everything else on this list easier',
	readyForJanuary: () => 'to have ready for 31 January',
	deductionsCoverTheBill: () => 'CIS probably covers your bill at these figures',
	notInYet: () => 'not in yet',
	penaltyAfterLateUpdates: ({ makingTaxDigitalPoints }) => `penalty at ${makingTaxDigitalPoints} late updates, then the same again each miss`,
	penaltiesIfSixMonthsLate: () => 'in penalties if six months late, before interest',
	dueInAdvance: () => 'extra due in advance on 31 January',
	unlikelyWhileDeductionsCover: () => 'unlikely to apply while CIS covers your bill',
	vatFromYourPocket: () => 'a year of VAT from your own pocket if you register late',
	vatHmrcCouldChase: () => 'a year of VAT HMRC could chase you for if invoices are wrong',
	stopsYouGettingOnSite: () => 'stops you getting on site'
};
