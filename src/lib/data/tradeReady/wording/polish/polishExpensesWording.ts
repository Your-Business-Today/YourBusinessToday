import type { ExpensesWording } from '../expensesWordingType';
import { polishExpenseItems } from './polishExpenseItems';

export const polishExpensesWording: ExpensesWording = {
	heading: 'Co możesz wpisać w koszty',
	lead: 'Wpisz przybliżone roczne kwoty tego, co wydajesz na pracę, i zobacz, ile oszczędzasz. Nic nie opuszcza Twojego telefonu.',
	tradeLabel: 'Twój zawód',
	forYourTrade: 'Dla Twojego zawodu',
	everyTrade: 'Każdy zawód',
	gettingToSite: 'Dojazd na budowę',
	perYear: '£ rocznie',
	milesLabel: 'Mile służbowe własnym autem lub vanem w tym roku',
	milesHint: ({ firstRate, firstMiles, laterRate }) =>
		`${firstRate} za milę za pierwsze ${firstMiles} mil, potem ${laterRate}. Obejmuje paliwo, ubezpieczenie i zużycie. Dojazd z domu na budowę zwykle się liczy, jeśli każda budowa jest tymczasowa.`,
	milesUnit: 'mil',
	items: polishExpenseItems,
	total: 'Twoje koszty razem',
	typeToSee: 'Wpisz, ile wydajesz, aby zobaczyć, ile oszczędzasz.',
	mileageRow: 'Koszty przejazdów (mileage)',
	mileageDetail: (miles) => `${miles} mil według stawek GOV.UK. Wliczone w sumę.`,
	saved: 'Zaoszczędzony podatek i National Insurance',
	savedDetail: (pay, payFrom) => `W porównaniu z niewpisaniem niczego, przy około ${pay} rocznie wypłacanych Tobie (${payFrom}).`,
	payFromAnswer: 'środek Twojego przedziału zarobków, przybliżony szacunek',
	payFromGuess: 'przybliżony szacunek, dopóki nie odpowiesz na pytania z listy',
	mileageAndVan: 'Wpisano i mile, i koszty vana',
	mileageAndVanDetail: 'Dla każdego pojazdu wpisz albo stawkę za milę, albo rzeczywiste koszty, nie oba. W porządku, jeśli to różne pojazdy.',
	tradingAllowance: 'Zamiast tego trading allowance',
	tradingAllowanceDetail: (allowance, saving) =>
		`Twoje koszty są poniżej ${allowance}, więc zamiast nich możesz odliczyć ryczałt ${allowance}. To oszczędza około ${saving}. Nie można odliczyć obu.`,
	limitedCompany:
		'Pracujesz przez spółkę, więc te koszty odlicza spółka, nie Ty, a pokazana oszczędność jest policzona tak, jakbyś był samozatrudniony. Daj tę listę osobie, która prowadzi księgowość spółki.',
	useInRefundCheck: (total) => `Użyj ${total} w sprawdzeniu zwrotu`,
	privateShare: 'Wpisuj tylko część służbową rzeczy, których używasz też prywatnie, na przykład vana albo telefonu.',
	notAllowedHeading: 'Zwykle niedozwolone',
	notAllowed: [
		'Zwykłe ubrania, nawet jeśli nosisz je tylko do pracy',
		'Mandaty za parkowanie i prędkość',
		'Dojazdy do stałego miejsca pracy, do którego jeździsz codziennie',
		'Jedzenie i picie w zwykły dzień pracy. Posiłki w delegacji z noclegiem zwykle są dozwolone.',
		'Kursy nauki nowego zawodu. Doszkalanie w obecnym zawodzie jest dozwolone.',
		'Prywatna część wszystkiego, czego używasz też prywatnie'
	],
	keepRecords: (years) => `Rób zdjęcie każdego paragonu. HMRC może poprosić o dokumenty przez ${years} lat od terminu 31 stycznia.`,
	govukLink: 'Co według GOV.UK można odliczyć'
};
