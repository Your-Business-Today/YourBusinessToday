import type { WhoToCallWording } from '../whoToCallWordingType';

export const polishWhoToCallWording: WhoToCallWording = {
	heading: 'Gdzie dzwonić',
	lead: (opensAtHour, closesAtHour) =>
		`Numery samego HMRC, od poniedziałku do piątku, ${opensAtHour}:00–${closesAtHour}:00. Linie są najmniej zajęte wcześnie rano, a najbardziej w styczniu. Rozmowy są po angielsku.`,
	helplinesLabel: 'Infolinie HMRC',
	selfAssessmentHeading: 'Infolinia Self Assessment',
	selfAssessmentCovers: 'Rejestracja, UTR, zeznania, zaliczki, kary.',
	cisHeading: 'Infolinia CIS',
	cisCovers: 'Rejestracja w CIS, status gross payment, brakujące potrącenia.',
	callNumber: (number) => `Zadzwoń: ${number}`,
	haveReadyHeading: 'Zanim zadzwonisz, przygotuj',
	haveReadyItems: ['Numer National Insurance', 'UTR, jeśli go masz', 'Adres i datę urodzenia', 'List z HMRC, w sprawie którego dzwonisz'],
	noReadOut: 'HMRC nie poda Ci UTR przez telefon. Wyśle go pocztą.',
	ratherNotPhoneHeading: 'Wolisz nie dzwonić?',
	ratherNotPhone: 'Użyj czatu HMRC na GOV.UK albo darmowej aplikacji HMRC, aby zobaczyć UTR, kod podatkowy i należny podatek.',
	fakeCallHeading: 'Jak rozpoznać fałszywy telefon z HMRC',
	fakeCall:
		'HMRC nigdy nie grozi aresztowaniem, nie każe płacić kartami podarunkowymi ani kryptowalutą i nie wysyła SMS-ów z linkiem do zwrotu. Rozłącz się i sam zadzwoń pod numer podany wyżej. Ufaj tylko numerom z GOV.UK.',
	freeHelpHeading: 'Darmowa, niezależna pomoc',
	freeHelp: {
		cisGuide: { label: 'Przewodnik GOV.UK po CIS', purpose: 'czym jest ten system i jak działa (po angielsku)' },
		moneyHelper: { label: 'MoneyHelper', purpose: 'porady finansowe' },
		taxAid: { label: 'TaxAid', purpose: 'darmowa pomoc podatkowa przy niskich dochodach' }
	},
	freeHelpAfter: 'W skomplikowanych sprawach porozmawiaj z księgowym.'
};
