import type { StatementsWording } from '../statementsWordingType';
import { polishDayMonthAndYear } from './polishMonths';

const taxMonthEndsOnDay = 5;

export const polishStatementsWording: StatementsWording = {
	heading: 'Twoje zaświadczenia CIS',
	lead: 'Zapisuj każde miesięczne zaświadczenie, gdy przyjdzie. Zobacz, czego brakuje, sprawdź, czy potrącenie się zgadza, i przenieś sumy z roku do sprawdzenia zwrotu. Zapisane tylko na tym telefonie.',
	nextDue: (dueOn, endsOn) => `Następne zaświadczenia do ${dueOn}, za miesiąc podatkowy do ${polishDayMonthAndYear(taxMonthEndsOnDay, endsOn)}.`,
	addHeading: 'Zapisz zaświadczenie',
	contractor: 'Zleceniodawca',
	taxMonth: 'Miesiąc podatkowy',
	gross: 'Wypłacona kwota brutto',
	grossHint: 'Przed potrąceniem CIS, z materiałami.',
	materials: 'W tym materiały',
	materialsHint: 'Materiały po kosztach. Od nich CIS nie jest potrącany. Zostaw puste, jeśli nie ma.',
	cis: 'Potrącony CIS',
	save: 'Zapisz zaświadczenie',
	needed: 'Wpisz zleceniodawcę, kwotę brutto i potrącony CIS.',
	monthTo: (endsOn) => `Miesiąc do ${polishDayMonthAndYear(taxMonthEndsOnDay, endsOn)}`,
	dueBy: (dueOn) => `Termin minął ${dueOn}`,
	checksOut: (rate) => `Potrącenie zgadza się ze stawką ${rate}`,
	unregisteredRate: (rate) => `Potrącono ${rate}: możesz nie być zweryfikowany jako zarejestrowany. Poproś zleceniodawcę o ponowną weryfikację.`,
	offTheRate: (expected, rate) => `Oczekiwano około ${expected} przy ${rate}. Poproś zleceniodawcę o sprawdzenie.`,
	gap: 'Brak zapisanego zaświadczenia',
	gapDetail: (contractor) => `Masz zaświadczenia od ${contractor} przed tym miesiącem i po nim. Poproś o nie albo zaznacz, że nie było pracy.`,
	noWork: 'W tym miesiącu nie było pracy',
	remove: 'Usuń',
	empty: 'Nie zapisano jeszcze żadnych zaświadczeń.',
	totals: (taxYear) => `Sumy za ${taxYear}`,
	count: (statements, contractors) => `Zaświadczenia: ${statements}, zleceniodawcy: ${contractors}`,
	grossPaid: 'Wypłacone brutto',
	materialsTotal: 'Materiały',
	cisTaken: 'Potrącony CIS',
	useInRefundCheck: 'Użyj tych sum w sprawdzeniu zwrotu',
	downloadCsv: 'Pobierz dla księgowego (CSV, po angielsku)',
	csvHeadings: ['Contractor', 'Tax month', 'Gross paid', 'Materials', 'CIS taken off']
};
