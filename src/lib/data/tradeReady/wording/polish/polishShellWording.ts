import type { ShellWording } from '../shellWordingType';

export const polishShellWording: ShellWording = {
	sectionsLabel: 'Sekcje Trade Ready',
	tools: {
		refundCheck: 'Zwrot podatku',
		checklist: 'Moja lista',
		expenses: 'Koszty',
		grossStatus: 'Status gross',
		makingTaxDigital: 'MTD',
		invoice: 'Faktura',
		statements: 'Zaświadczenia',
		setUp: 'Pierwsze kroki',
		keyDates: 'Ważne terminy',
		whoToCall: 'Gdzie dzwonić',
		account: 'Moje konto'
	},
	pageTitle: 'Trade Ready: darmowa lista CIS i narzędzia dla podwykonawców | Your Business Today',
	pageDescription:
		'Darmowe, proste narzędzia dla podwykonawców budowlanych w Wielkiej Brytanii: sprawdź zwrot CIS i dostań listę zadań ułożoną według kwot. Bez rejestracji, nic nie opuszcza Twojego telefonu.',
	sourceLine: (checkedOn) => `Źródło: GOV.UK, sprawdzone ${checkedOn}`,
	sourcesLine: (checkedOn, taxYear) => `Źródło: GOV.UK, sprawdzone ${checkedOn}. Rok podatkowy ${taxYear}.`,
	stillToVerify: '(do potwierdzenia)',
	guidanceOnly: (region, checkedOn) =>
		`Trade Ready podaje ogólne wskazówki, a nie poradę podatkową. Niczego nie składa w HMRC i nie jest oprogramowaniem HMRC. Kwoty dotyczą regionu: ${region}. Każda kwota jest sprawdzana z GOV.UK; ostatnio ${checkedOn}.`,
	region: 'Anglia, Walia i Irlandia Północna',
	languageLabel: 'Język',
	translationNote: 'Tłumaczenie polskie czeka na sprawdzenie przez native speakera. Kwoty i daty są takie same jak w wersji angielskiej.'
};
