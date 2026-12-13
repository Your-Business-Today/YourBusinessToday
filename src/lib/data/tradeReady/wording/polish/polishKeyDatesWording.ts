import type { KeyDatesWording } from '../keyDatesWordingType';
import { polishKeyDateKinds } from './polishKeyDateKinds';
import { polishMonthAndYear } from './polishMonths';

function polishDaysAway(daysAway: number): string {
	if (daysAway === 0) return 'dziś';
	if (daysAway === 1) return 'jutro';
	return `za ${daysAway} dni`;
}

export const polishKeyDatesWording: KeyDatesWording = {
	heading: 'Ważne terminy',
	lead: 'Wszystkie terminy, których potrzebuje samozatrudniony podwykonawca, w kolejności, w jakiej nadchodzą.',
	answerChecklist: 'Odpowiedz na pytania z listy, aby sprawdzić, czy dotyczą Cię terminy Making Tax Digital.',
	nextLabel: 'Najbliższy termin',
	nextIn: (title, daysAway) => `${title}, ${polishDaysAway(daysAway)}`,
	dayOf: (isoDate) => String(Number(isoDate.split('-')[2])),
	monthAndYearOf: polishMonthAndYear,
	datesLabel: 'Ważne terminy, od najbliższego',
	kinds: polishKeyDateKinds,
	makingTaxDigitalTag: 'Making Tax Digital',
	statementDay: (day) => `${day}.`,
	monthly: 'co miesiąc',
	statementTitle: 'Termin zaświadczenia CIS',
	statementDetail: (days) => `Zleceniodawcy muszą wydać zaświadczenie w ciągu ${days} dni od końca miesiąca podatkowego, który kończy się 5.`,
	missedHeading: 'Jeśli przegapisz termin',
	missedRows: (figures) => [
		{ label: 'Spóźnione zeznanie', detail: `${figures.lateFiling} od razu, nawet jeśli nie masz nic do zapłaty` },
		{ label: '3 miesiące spóźnienia', detail: `${figures.daily} dziennie, maksymalnie ${figures.mostInDaily}` },
		{ label: '6 miesięcy spóźnienia', detail: `${figures.sixMonthsLate} lub ${figures.shareOfTax} należnego podatku, w zależności od tego, co wyższe` },
		{ label: '12 miesięcy spóźnienia', detail: `Kolejne ${figures.sixMonthsLate} lub ${figures.shareOfTax}, czasem więcej` },
		{
			label: 'Spóźniona wpłata podatku',
			detail: `Odsetki od dnia terminu plus kary. W Making Tax Digital: ${figures.firstShare} po ${figures.firstAfterDays} dniach, kolejne ${figures.secondShare} po ${figures.secondAfterDays} dniach, potem ${figures.yearlyRate} rocznie.`
		}
	],
	pointsPenalty: (points, penalty) =>
		`W Making Tax Digital każdy spóźniony raport kwartalny to punkt karny. Przy ${points} punktach płacisz ${penalty} i ${penalty} za każde kolejne spóźnienie.`,
	missedAdvice: 'Przegapiłeś termin? Złóż jak najszybciej i zadzwoń do HMRC: kary mogą zostać anulowane, jeśli miałeś dobry powód.'
};
