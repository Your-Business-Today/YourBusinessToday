import type { ChecklistWording } from '../checklistWordingType';
import { romanianStakeWording } from './romanianStakeWording';

export const romanianChecklistWording: ChecklistWording = {
	heading: 'Lista ta',
	lead: 'Întâi sumele cele mai mari. Rezolvă primul punct și restul devine mai ușor.',
	startingOut: 'Abia începi, așa că pornește cu numărul fiscal (UTR) și înregistrarea la CIS, apoi mergi în jos pe listă.',
	notSureHowYouWork: 'Nu știai cum lucrezi, așa că îți arătăm lista pentru liber profesioniști. Dacă ai propria firmă, schimbă răspunsurile.',
	biggestItem: 'cel mai mare punct',
	inPlace: 'rezolvate',
	daysTo: (deadline) => `zile până la: ${deadline}`,
	basis: ({ pay, payFrom, rate, workCosts, costsFrom }) =>
		`Sumele presupun aproximativ ${pay} pe an plătiți ție (${payFrom}), ${rate} reținut și cheltuieli de lucru de aproximativ ${workCosts} (${costsFrom}). Estimări aproximative, nu consultanță.`,
	fromRefundCheck: 'din verificarea rambursării',
	fromYourAnswer: 'din răspunsul tău',
	yourFigure: 'suma ta',
	ourGuess: (share) => `estimarea noastră aproximativă de ${share}`,
	useOwnFigures: 'Folosește sumele tale',
	changeAnswers: 'Schimbă răspunsurile',
	goToPlan: 'Planul meu',
	stopsYouWorking: 'Te oprește de la lucru',
	stopsYouWorkingLead: 'Aici nu e nicio sumă, dar fără ele nu intri pe șantier.',
	sortedCount: (count) => `Rezolvate: ${count}`,
	allSorted: 'Totul e rezolvat. Revino în fiecare aprilie, când se schimbă regulile și sumele.',
	planHeading: 'Planul tău de acțiune',
	planLead: 'Tot ce nu e încă făcut, întâi sumele cele mai mari.',
	print: 'Tipărește sau salvează ca PDF',
	howToSortIt: 'Cum rezolvi',
	rankLabel: (rank) => `Numărul ${rank}`,
	statusLabel: 'Stare',
	statuses: { done: 'Făcut', notDone: 'Nefăcut', unsure: 'Nu știu' },
	groups: {
		gettingPaidRight: 'Plătit corect',
		taxYouCanSave: 'Impozit pe care îl poți economisi',
		deadlinesAndRules: 'Termene și reguli',
		onSite: 'Pe șantier'
	},
	stakes: romanianStakeWording
};
