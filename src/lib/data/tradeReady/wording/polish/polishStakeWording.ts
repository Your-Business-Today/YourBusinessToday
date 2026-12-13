import type { StakeWording } from '../checklistWordingType';

export const polishStakeWording: StakeWording = {
	neededToClaimRefund: () => 'potrzebne, aby odzyskać jakikolwiek zwrot',
	tiedUpUntilReference: ({ unregisteredRate }) => `rocznie zamrożone przy ${unregisteredRate}, dopóki go nie masz`,
	alreadyRegistered: () => 'już zarejestrowany: niech tak zostanie',
	tiedUpUntilRegistered: ({ unregisteredRate }) => `rocznie zamrożone przy ${unregisteredRate}, dopóki się nie zarejestrujesz`,
	proofOfTaxPaid: () => 'rocznie podatku zapłaconego za Ciebie: to Twój dowód',
	keptInYourAccount: () => 'rocznie zostaje na Twoim koncie, zamiast czekać na zwrot',
	setAgainstPayroll: () => 'rocznie do odliczenia od Twojego PAYE',
	couldBeOwedBack: () => 'może Ci się należeć zwrot',
	probablyNothingOwed: () => 'przy tych kwotach pewnie nic się nie należy',
	savedByClaimingCosts: () => 'rocznie oszczędności dzięki wpisaniu kosztów',
	makesEverythingEasier: () => 'ułatwia wszystko inne na tej liście',
	readyForJanuary: () => 'do przygotowania na 31 stycznia',
	deductionsCoverTheBill: () => 'przy tych kwotach CIS pewnie pokrywa Twój podatek',
	notInYet: () => 'jeszcze nie dotyczy',
	penaltyAfterLateUpdates: ({ makingTaxDigitalPoints }) => `kara po ${makingTaxDigitalPoints} spóźnionych raportach, potem tyle samo za każde kolejne`,
	penaltiesIfSixMonthsLate: () => 'kar przy pół roku spóźnienia, bez odsetek',
	dueInAdvance: () => 'dodatkowo płatne z góry 31 stycznia',
	unlikelyWhileDeductionsCover: () => 'raczej nie dotyczy, dopóki CIS pokrywa Twój podatek',
	vatFromYourPocket: () => 'rocznie VAT z własnej kieszeni, jeśli zarejestrujesz się za późno',
	vatHmrcCouldChase: () => 'rocznie VAT, którego HMRC może od Ciebie żądać przy błędnych fakturach',
	stopsYouGettingOnSite: () => 'nie wpuszczą Cię na budowę'
};
