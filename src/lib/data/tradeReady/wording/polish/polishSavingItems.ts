import type { ItemWording } from '../itemWordingType';

export const polishSavingItems: Record<'refund' | 'workCosts' | 'workAccount' | 'setAside', ItemWording> = {
	refund: {
		title: () => 'Sprawdź, czy należy Ci się zwrot CIS',
		why: ({ figures }) =>
			`${figures.registeredRate} to często więcej niż Twój prawdziwy podatek po uwzględnieniu kwoty wolnej i kosztów. Różnica wraca do Ciebie.`,
		how: () => 'Użyj sprawdzenia zwrotu. Zwrot odzyskuje się w zeznaniu Self Assessment, więc im wcześniej je złożysz, tym wcześniej dostaniesz pieniądze.',
		toolLink: 'Otwórz sprawdzenie zwrotu'
	},
	workCosts: {
		title: () => 'Zapisujesz koszty pracy',
		why: ({ figures }) =>
			`Każde £100 wpisanych kosztów oszczędza Ci co najmniej ${figures.savingOnEveryHundredPounds} podatku i National Insurance. Niewpisane koszty przepadają na zawsze.`,
		how: ({ figures }) =>
			`Zachowuj paragony za narzędzia, odzież ochronną, odzież roboczą, koszty vana, paliwo, telefon i szkolenia. Własnym autem lub vanem możesz zamiast paliwa wpisać ${figures.firstMilesRate} za milę za pierwsze ${figures.firstMiles} mil. Wystarczy zdjęcie telefonem.`,
		toolLink: 'Zobacz, co możesz wpisać w swoim zawodzie'
	},
	workAccount: {
		title: () => 'Masz osobne konto na pieniądze z pracy',
		why: () => 'Upraszcza to dokumentację i potwierdza dochód, jeśli HMRC zapyta. Status gross i tak wymaga płatności przez konto bankowe.',
		how: () => 'Załóż drugie konto osobiste tylko do pracy. Niech wszyscy zleceniodawcy na nie płacą, a koszty pracy płać z niego.'
	},
	setAside: {
		title: () => 'Odkładasz pieniądze na podatek',
		why: () => 'Wysoki rachunek w styczniu zaskakuje podwykonawców częściej niż cokolwiek innego.',
		how: () => 'Przelewaj stały procent każdej wpłaty na osobne konto oszczędnościowe w dniu, w którym przychodzi. Ostatnie wyliczenie podatku pokaże, jaki procent jest właściwy.'
	}
};
