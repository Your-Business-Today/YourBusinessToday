import type { SetUpWording } from '../setUpWordingType';
import { polishDayAndMonth } from './polishMonths';

export const polishSetUpWording: SetUpWording = {
	heading: 'Jak zacząć jako podwykonawca',
	lead: ({ registeredRate, unregisteredRate }) =>
		`Od zera do potrąceń ${registeredRate} zamiast ${unregisteredRate}. Większość osób załatwia to w jeden wieczór, a potem czeka na jeden list.`,
	stepsLabel: 'Kroki na start',
	getReadyHeading: 'Przygotuj',
	getReadyItems: [
		'Numer National Insurance (na odcinku wypłaty, P60 lub w aplikacji HMRC)',
		'Adres domowy i datę urodzenia',
		'Datę, od której pracujesz lub zaczniesz pracować na swoim',
		'Swój zawód',
		'Numer telefonu i adres e-mail'
	],
	registerHeading: 'Zarejestruj się w Self Assessment',
	register:
		'Na GOV.UK wyszukaj „register for Self Assessment” i wybierz opcję dla samozatrudnionych. Zalogujesz się do konta HMRC online albo je założysz. Zajmuje to około 15 minut.',
	registerWhy: (registerBy) =>
		`Zrób to, gdy tylko zaczniesz. Najpóźniej do ${polishDayAndMonth(registerBy)} po roku podatkowym, w którym zacząłeś, inaczej grozi kara.`,
	waitHeading: 'Poczekaj na list z UTR',
	wait: (workingDays) =>
		`HMRC wysyła pocztą Twój Unique Taxpayer Reference, zwykle w ciągu ${workingDays} dni roboczych, dłużej, jeśli jesteś za granicą. Po nadaniu pojawia się też w darmowej aplikacji HMRC. Tak mniej więcej wygląda ten list:`,
	letterLabel: 'Przykładowy list z 10-cyfrowym UTR w prawym górnym rogu',
	letterOffice: 'List z urzędu skarbowego',
	letterReference: 'Unique Taxpayer Reference',
	letterWelcome: 'Witamy w Self Assessment',
	exampleOnly: 'Tylko przykład',
	waitWhy: 'UTR ma zawsze 10 cyfr. To nie to samo co numer National Insurance, który zawiera litery. Zachowaj ten list.',
	cisHeading: 'Zarejestruj się w CIS jako podwykonawca',
	cisBeforeNumber: 'Z numerem UTR zarejestruj się online na GOV.UK albo zadzwoń na infolinię CIS:',
	tellHeading: 'Powiadom każdego zleceniodawcę',
	tell: ({ registeredRate, unregisteredRate }) =>
		`Podaj imię i nazwisko, UTR i numer National Insurance. Zleceniodawca weryfikuje Cię w HMRC i potrąca ${registeredRate} zamiast ${unregisteredRate}. Jeśli już potrącił ${unregisteredRate}, nadwyżkę odzyskasz w zeznaniu.`,
	paperworkHeading: 'Uporządkuj dokumenty',
	paperwork: (returnDueOn, makingTaxDigitalThreshold) =>
		`Osobne konto bankowe do pracy, folder na miesięczne zaświadczenia CIS i paragony oraz przypomnienie na ${polishDayAndMonth(returnDueOn)}. Jeśli zarabiasz ponad ${makingTaxDigitalThreshold} rocznie, wybierz też program do Making Tax Digital.`,
	seeKeyDates: 'Zobacz ważne terminy',
	companyHeading: 'Pracujesz przez własną spółkę limited?',
	company:
		'Spółka dostaje własny UTR pocztą po założeniu w Companies House. Rejestruje się jako pracodawca i jako podwykonawca CIS, a CIS odzyskuje co miesiąc przez listę płac. Warto to zrobić z księgowym.'
};
