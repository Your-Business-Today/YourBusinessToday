import type { RefundWording } from '../refundWordingType';

export const polishRefundWording: RefundWording = {
	heading: 'Czy należy Ci się zwrot CIS?',
	lead: 'Trzy szybkie odpowiedzi. Bez rejestracji. Nic nie opuszcza Twojego telefonu.',
	plainCis: 'CIS to Construction Industry Scheme. Zleceniodawcy potrącają podatek z Twojej zapłaty, zanim ją dostaniesz.',
	paidLabel: 'Łączna kwota wypłacona Ci przed potrąceniem CIS',
	paidHint: 'Dotychczas w tym roku podatkowym albo za cały zeszły rok. Wystarczy przybliżona kwota.',
	rateLabel: 'Ile jest potrącane?',
	rateChoices: {
		registered: { label: '20%', detail: 'Zarejestrowany w CIS' },
		unregistered: { label: '30%', detail: 'Jeszcze niezarejestrowany' },
		unsure: { label: 'Nie wiem', detail: 'Przyjmiemy 20%' }
	},
	exactToggle: 'Znam dokładną potrąconą kwotę',
	exactLabel: 'Potrącony CIS (z Twoich zaświadczeń)',
	costsLabel: 'Twoje koszty pracy',
	costsHint: 'Narzędzia, van, paliwo, telefon, odzież ochronna, materiały. Nie wiesz? Wpisz 0. Większość podwykonawców wydaje więcej, niż myśli.',
	typeToSee: 'Wpisz, ile Ci zapłacono, aby zobaczyć szacunek.',
	owed: 'Może Ci się należeć około',
	owe: 'Możesz być winien około',
	nothingEitherWay: 'Nikt nikomu nic nie jest winien',
	tiedUp: 'Zamrożone przez stawkę 30%',
	tiedUpDetail: 'Potrącone, choć nienależne. Zarejestruj się w CIS, a przestanie być potrącane.',
	lostIfNothingDone: 'Stracone, jeśli nic nie zrobisz',
	lostDetail: (lateFiling, daily, years) =>
		`Spóźnione zeznanie kosztuje ${lateFiling} od pierwszego dnia, a po trzech miesiącach ${daily} dziennie. Po ${years} latach zwrot przepada na zawsze.`,
	yourTax: 'Twój podatek i National Insurance',
	yourTaxDetail: (taxYear) => `Policzone od Twojego zysku za ${taxYear}.`,
	deducted: 'Potrącony CIS',
	claimAdvice: 'Odzyskasz to w zeznaniu Self Assessment. Złóż wcześnie, a pieniądze dostaniesz wcześniej.',
	oweAdvice: 'Odłóż tę kwotę na 31 stycznia. Najpierw sprawdź, czy wpisałeś wszystkie koszty.',
	guidance:
		'Wskazówka, nie porada. Przybliżony szacunek. Pomija inne dochody, spłatę kredytu studenckiego i zaliczki (payments on account). Prawdziwą kwotę wyliczy Twoje zeznanie.',
	example: (refund) => `Przykład: wypłacono £30,000, potrącono 20%, koszty £3,000. Zwrot około ${refund}.`,
	startChecklist: 'Pokaż moją pełną listę',
	openChecklist: 'Otwórz moją listę',
	checklistPromise: '2 minuty. Ułożone według kwot.',
	workingsHeading: 'Zobacz, jak to policzono',
	workingRows: {
		profit: 'Zysk (wypłaty minus koszty)',
		personalAllowance: 'Kwota wolna od podatku (Personal Allowance)',
		taxableProfit: 'Zysk do opodatkowania',
		incomeTax: 'Podatek dochodowy',
		class4: 'National Insurance klasy 4',
		due: 'Razem podatek i NI do zapłaty',
		deducted: 'Już potrącony CIS',
		difference: 'Różnica'
	},
	class2Note: (smallProfitsThreshold, weeklyRate) =>
		`Zysk jest poniżej ${smallProfitsThreshold}, więc możesz dobrowolnie płacić klasę 2 w wysokości ${weeklyRate} tygodniowo, aby chronić emeryturę państwową. Nie uwzględniono powyżej.`
};
