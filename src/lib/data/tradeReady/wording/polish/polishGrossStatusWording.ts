import { businessForms } from '../../grossStatus/grossStatusAnswers';
import type { GrossStatusWording } from '../grossStatusWordingType';

export const polishGrossStatusWording: GrossStatusWording = {
	heading: 'Czy możesz dostawać zapłatę bez potrąceń?',
	lead: 'Ze statusem gross payment zleceniodawcy przestają potrącać CIS z Twojej zapłaty. Podatek płacisz sam, gdy przyjdzie termin. Odpowiedz na kilka pytań, aby sprawdzić, czy przechodzisz trzy testy HMRC.',
	formLabel: 'Jak pracujesz?',
	forms: { soleTrader: 'Samozatrudniony', partnership: 'Spółka osobowa (partnership)', limitedCompany: 'Spółka limited' },
	peopleLabel: { partnership: 'Ilu jest wspólników?', limitedCompany: 'Ilu jest dyrektorów?' },
	turnoverLabel: 'Prace budowlane zapłacone Ci w ostatnich 12 miesiącach',
	turnoverHint: {
		soleTrader: 'Przed potrąceniem CIS. Bez VAT i materiałów.',
		business: 'Przed potrąceniem CIS. Bez VAT i materiałów. Dla spółki osobowej lub limited: suma dla całej firmy.'
	},
	replies: { yes: 'Tak', no: 'Nie', unsure: 'Nie wiem' },
	questions: {
		registered: { question: 'Czy jesteś zarejestrowany w CIS jako podwykonawca?', hint: 'Musisz być zarejestrowany, zanim złożysz wniosek.' },
		bankAccount: {
			question: 'Czy wykonujesz prace budowlane w Wielkiej Brytanii i prowadzisz firmę przez konto bankowe?',
			hint: 'Zleceniodawcy płacą na to konto, a koszty pracy płacisz z niego. To jest test działalności.'
		},
		returnsOnTime: {
			question: 'Czy w ostatnich 12 miesiącach każde zeznanie podatkowe było złożone na czas?',
			hint: 'Self Assessment oraz zeznania CIS, PAYE, VAT czy Corporation Tax, które Ty lub firma musicie składać. To część testu rzetelności.'
		},
		paidOnTime: {
			question: 'Czy w ostatnich 12 miesiącach cały podatek był zapłacony na czas?',
			hint: 'W tym podatek Twój lub firmy z Self Assessment, PAYE, CIS czy VAT. HMRC może przymknąć oko na drobne uchybienia; GOV.UK podaje, na które.'
		}
	},
	tests: { registered: 'Rejestracja w CIS', business: 'Test działalności', turnover: 'Test obrotu', compliance: 'Test rzetelności' },
	verdicts: {
		pass: { headline: 'Wygląda na to, że się kwalifikujesz', detail: 'Przy tych odpowiedziach przechodzisz wszystkie trzy testy. Decyzję podejmuje HMRC.' },
		fail: { headline: 'Jeszcze nie', detail: 'Popraw zaznaczone poniżej punkty i sprawdź ponownie.' },
		check: { headline: 'Najpierw to sprawdź', detail: 'Nic Cię nie wyklucza, ale niektórych odpowiedzi nie jesteś pewien.' }
	},
	typeToSee: 'Odpowiedz na pytania, aby sprawdzić, czy się kwalifikujesz.',
	turnoverNeeded: 'Potrzebny obrót',
	turnoverNeededDetail: ({ perPerson, people, form, wholeBusiness }) => {
		if (form === businessForms.soleTrader) return `${perPerson} rocznie.`;
		const who = form === businessForms.partnership ? 'wspólników' : 'dyrektorów';
		return `${perPerson} na każdego z ${people} ${who} albo ${wholeBusiness} dla całej firmy, w zależności od tego, co niższe.`;
	},
	closeCompany: (controllers, perPerson) =>
		`Jeśli spółkę kontroluje ${controllers} osób lub mniej, HMRC może zamiast tego sprawdzać ${perPerson} na każdą z nich.`,
	shortBy: 'Brakuje',
	kept: 'Zamiast tego zostaje na Twoim koncie',
	keptDetail: (eachMonth, rate) => `Około ${eachMonth} miesięcznie, które nie jest potrącane po ${rate}. Podatek nadal jest należny, więc go odkładaj.`,
	applyHeading: 'Jak złożyć wniosek',
	apply: (helpline) =>
		`Złóż wniosek online przez swoje konto podatkowe firmy w HMRC albo zadzwoń na infolinię CIS: ${helpline}. Przygotuj numer podatnika i szczegóły prac z ostatnich 12 miesięcy.`,
	keepingHeading: 'Jak go utrzymać',
	keeping: (months) =>
		`HMRC co roku sprawdza, czy nadal spełniasz warunki. Spóźnione zeznania lub wpłaty mogą skończyć się odebraniem statusu, a wtedy czekasz ${months} miesięcy, zanim znów złożysz wniosek.`
};
