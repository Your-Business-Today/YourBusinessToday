import type { ChecklistWording } from '../checklistWordingType';
import { polishStakeWording } from './polishStakeWording';

export const polishChecklistWording: ChecklistWording = {
	heading: 'Twoja lista',
	lead: 'Najpierw największe kwoty. Załatw pierwszą pozycję, a reszta pójdzie łatwiej.',
	startingOut: 'Dopiero zaczynasz, więc zacznij od numeru podatnika (UTR) i rejestracji w CIS, a potem idź w dół listy.',
	notSureHowYouWork: 'Nie wiesz, jak pracujesz, więc pokazujemy listę dla samozatrudnionych. Jeśli masz własną spółkę, zmień odpowiedzi.',
	biggestItem: 'największa pozycja',
	inPlace: 'załatwione',
	daysTo: (deadline) => `dni do: ${deadline}`,
	basis: ({ pay, payFrom, rate, workCosts, costsFrom }) =>
		`Kwoty zakładają około ${pay} rocznie wypłacone Tobie (${payFrom}), potrącenie ${rate} i koszty pracy około ${workCosts} (${costsFrom}). Przybliżone szacunki, nie porada.`,
	fromRefundCheck: 'z Twojego sprawdzenia zwrotu',
	fromYourAnswer: 'z Twojej odpowiedzi',
	yourFigure: 'Twoja kwota',
	ourGuess: (share) => `nasz przybliżony szacunek: ${share}`,
	useOwnFigures: 'Użyj własnych kwot',
	changeAnswers: 'Zmień moje odpowiedzi',
	goToPlan: 'Mój plan działania',
	stopsYouWorking: 'Blokuje pracę',
	stopsYouWorkingLead: 'Tu nie ma kwoty, ale bez tego nie wejdziesz na budowę.',
	sortedCount: (count) => `Załatwione: ${count}`,
	allSorted: 'Wszystko załatwione. Zajrzyj tu w każdym kwietniu, kiedy zmieniają się przepisy i kwoty.',
	planHeading: 'Twój plan działania',
	planLead: 'Wszystko, co jeszcze nie jest zrobione, najpierw największe kwoty.',
	print: 'Drukuj lub zapisz jako PDF',
	howToSortIt: 'Jak to załatwić',
	rankLabel: (rank) => `Numer ${rank}`,
	statusLabel: 'Stan',
	statuses: { done: 'Zrobione', notDone: 'Niezrobione', unsure: 'Nie wiem' },
	groups: {
		gettingPaidRight: 'Prawidłowa zapłata',
		taxYouCanSave: 'Podatek, który możesz zaoszczędzić',
		deadlinesAndRules: 'Terminy i przepisy',
		onSite: 'Na budowie'
	},
	stakes: polishStakeWording
};
