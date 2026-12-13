import type { StakeWording } from '../checklistWordingType';

export const romanianStakeWording: StakeWording = {
	neededToClaimRefund: () => 'necesar pentru orice rambursare',
	tiedUpUntilReference: ({ unregisteredRate }) => `pe an blocați la ${unregisteredRate} până îl ai`,
	alreadyRegistered: () => 'deja înregistrat: păstrează așa',
	tiedUpUntilRegistered: ({ unregisteredRate }) => `pe an blocați la ${unregisteredRate} până te înregistrezi`,
	proofOfTaxPaid: () => 'pe an impozit plătit pentru tine: acestea sunt dovada',
	keptInYourAccount: () => 'pe an rămân în contul tău în loc să-i aștepți',
	setAgainstPayroll: () => 'pe an de scăzut din PAYE',
	couldBeOwedBack: () => 'ți s-ar putea cuveni înapoi',
	probablyNothingOwed: () => 'probabil nu se datorează nimic la aceste sume',
	savedByClaimingCosts: () => 'pe an economisiți trecând cheltuielile',
	makesEverythingEasier: () => 'face mai ușor tot restul listei',
	readyForJanuary: () => 'de pregătit pentru 31 ianuarie',
	deductionsCoverTheBill: () => 'la aceste sume CIS probabil îți acoperă impozitul',
	notInYet: () => 'încă nu se aplică',
	penaltyAfterLateUpdates: ({ makingTaxDigitalPoints }) => `amendă la ${makingTaxDigitalPoints} rapoarte întârziate, apoi la fel pentru fiecare întârziere`,
	penaltiesIfSixMonthsLate: () => 'amenzi la șase luni întârziere, fără dobândă',
	dueInAdvance: () => 'în plus, de plătit în avans pe 31 ianuarie',
	unlikelyWhileDeductionsCover: () => 'puțin probabil cât timp CIS îți acoperă impozitul',
	vatFromYourPocket: () => 'pe an TVA din buzunarul tău dacă te înregistrezi târziu',
	vatHmrcCouldChase: () => 'pe an TVA pe care HMRC ți-l poate cere dacă facturile sunt greșite',
	stopsYouGettingOnSite: () => 'nu te lasă pe șantier'
};
