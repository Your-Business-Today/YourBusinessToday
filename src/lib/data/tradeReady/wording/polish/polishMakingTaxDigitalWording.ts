import type { MakingTaxDigitalWording } from '../makingTaxDigitalWordingType';
import { polishReadinessSteps } from './polishReadinessSteps';

export const polishMakingTaxDigitalWording: MakingTaxDigitalWording = {
	heading: 'Czy jesteś gotowy na Making Tax Digital?',
	lead: 'Making Tax Digital for Income Tax oznacza prowadzenie dokumentacji w programie i wysyłanie do HMRC krótkiego raportu co trzy miesiące. Sprawdź, kiedy Cię to obejmie, i przygotuj się.',
	limitedCompany:
		'Twojej spółki nie obejmuje Making Tax Digital for Income Tax. Dotyczy Cię osobiście tylko wtedy, gdy masz też dochód z samozatrudnienia lub z najmu.',
	turnoverLabel: 'Obrót z samozatrudnienia za pełny rok podatkowy',
	turnoverHint: 'Wszystko, co Ci zapłacono, przed CIS i przed kosztami. Nie zysk.',
	rentLabel: 'Czynsz z nieruchomości, jeśli jest',
	rentHint: 'Przed kosztami. Zostaw puste, jeśli nie ma. Pensja z etatu się nie liczy.',
	taxYearLabel: 'Za który to rok podatkowy?',
	taxYearHint: 'HMRC decyduje na podstawie zeznania sprzed dwóch lat przed każdą datą startu.',
	qualifyingIncome: 'Twój dochód kwalifikujący',
	qualifyingIncomeDetail: 'Obrót plus czynsz, przed kosztami.',
	verdicts: {
		inNow: {
			headline: () => 'Obejmuje Cię już teraz',
			detail: ({ taxYear, threshold, appliesFrom }) => `Twoje zeznanie za ${taxYear} pokazuje więcej niż ${threshold}, więc obowiązuje Cię od ${appliesFrom}.`
		},
		from: {
			headline: ({ appliesFrom }) => `Obejmie Cię od ${appliesFrom}`,
			detail: ({ taxYear, threshold, daysAway }) => `Twoje zeznanie za ${taxYear} pokaże więcej niż ${threshold}. To za ${daysAway} dni.`
		},
		notYet: {
			headline: () => 'Nie przy kwocie z tego roku',
			detail: ({ taxYear, threshold, appliesFrom }) =>
				`Od ${appliesFrom} HMRC wymaga ponad ${threshold} w zeznaniu za ${taxYear}. Sprawdzaj ponownie przy każdym nowym zeznaniu.`
		}
	},
	typeToSee: 'Wpisz obrót, aby zobaczyć, kiedy zaczynasz.',
	nextUpdate: 'Następny raport kwartalny',
	nextUpdateDetail: (dueOn, daysAway) => `${dueOn}, za ${daysAway} dni. Samo zeznanie nadal składasz do 31 stycznia.`,
	penalty: 'Kara za spóźnione raporty',
	penaltyDetail: (points, penalty) => `Punkt za każdy spóźniony raport. Przy ${points} punktach płacisz ${penalty} i ${penalty} za każde kolejne spóźnienie.`,
	readyHeading: 'Przygotuj się',
	readyLead: 'Odhaczaj każdy punkt, gdy go załatwisz. Zapisane tylko na tym telefonie.',
	readyScore: (ready, total) => `Gotowe: ${ready} z ${total}`,
	...polishReadinessSteps
};
