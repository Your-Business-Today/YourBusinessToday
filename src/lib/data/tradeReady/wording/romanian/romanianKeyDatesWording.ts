import type { KeyDatesWording } from '../keyDatesWordingType';
import { romanianKeyDateKinds } from './romanianKeyDateKinds';
import { romanianMonthAndYear } from './romanianMonths';

function romanianDaysAway(daysAway: number): string {
	if (daysAway === 0) return 'azi';
	if (daysAway === 1) return 'mâine';
	return `peste ${daysAway} zile`;
}

export const romanianKeyDatesWording: KeyDatesWording = {
	heading: 'Termene importante',
	lead: 'Fiecare termen de care are nevoie un subcontractor liber profesionist, în ordinea în care vin.',
	answerChecklist: 'Răspunde la întrebările din listă ca să vezi dacă te privesc termenele Making Tax Digital.',
	nextLabel: 'Urmează',
	nextIn: (title, daysAway) => `${title}, ${romanianDaysAway(daysAway)}`,
	dayOf: (isoDate) => String(Number(isoDate.split('-')[2])),
	monthAndYearOf: romanianMonthAndYear,
	datesLabel: 'Termene, de la cel mai apropiat',
	kinds: romanianKeyDateKinds,
	makingTaxDigitalTag: 'Making Tax Digital',
	statementDay: (day) => `${day}`,
	monthly: 'lunar',
	statementTitle: 'Termenul extrasului CIS',
	statementDetail: (days) => `Contractorii trebuie să-ți dea un extras în ${days} zile de la sfârșitul lunii fiscale, care se termină pe 5.`,
	missedHeading: 'Dacă ratezi un termen',
	missedRows: (figures) => [
		{ label: 'Declarație întârziată', detail: `${figures.lateFiling} imediat, chiar dacă nu datorezi nimic` },
		{ label: '3 luni întârziere', detail: `${figures.daily} pe zi, până la ${figures.mostInDaily}` },
		{ label: '6 luni întârziere', detail: `${figures.sixMonthsLate} sau ${figures.shareOfTax} din impozitul datorat, oricare e mai mare` },
		{ label: '12 luni întârziere', detail: `Încă ${figures.sixMonthsLate} sau ${figures.shareOfTax}, uneori mai mult` },
		{
			label: 'Impozit plătit cu întârziere',
			detail: `Dobândă din ziua scadenței, plus amenzi. În Making Tax Digital: ${figures.firstShare} la ${figures.firstAfterDays} zile, încă ${figures.secondShare} la ${figures.secondAfterDays} zile, apoi ${figures.yearlyRate} pe an.`
		}
	],
	pointsPenalty: (points, penalty) =>
		`În Making Tax Digital, fiecare raport trimestrial întârziat aduce un punct de penalizare. La ${points} puncte plătești ${penalty} și câte ${penalty} pentru fiecare întârziere după aceea.`,
	missedAdvice: 'Ai ratat un termen? Depune cât poți de repede și sună la HMRC: amenzile pot fi anulate dacă ai avut un motiv întemeiat.'
};
