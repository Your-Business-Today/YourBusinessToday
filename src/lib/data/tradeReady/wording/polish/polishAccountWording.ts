import type { AccountWording } from '../accountWordingType';

export const polishAccountWording: AccountWording = {
	heading: 'Zapisz na darmowym koncie',
	lead: 'Trade Ready działa bez rejestracji. Z darmowym kontem Your Business Today Twoja lista, zaświadczenia i odpowiedzi wracają na każdym telefonie lub komputerze, na którym się zalogujesz, a dzień przed terminem możesz dostać przypomnienie.',
	signedOutLead: 'Załóż darmowe konto na swój e-mail albo zaloguj się, jeśli już je masz. Wrócisz prosto tutaj.',
	signInOrCreate: 'Zaloguj się lub załóż darmowe konto',
	signedInAs: (email) => `Zalogowano jako ${email}`,
	saveHeading: 'Twoja zapisana lista',
	notSavedYet: 'Na Twoim koncie nic jeszcze nie jest zapisane. Dopóki nie zapiszesz, to, co wpisujesz, zostaje tylko na tym telefonie.',
	saveNow: 'Zapisz moją listę na koncie',
	savedOn: (savedOn) => `Zapisane na Twoim koncie, ostatnio ${savedOn}.`,
	savesAsYouGo: 'Od teraz zmiany zapisują się na Twoim koncie na bieżąco, na każdej stronie Trade Ready.',
	remindersHeading: 'Przypomnienia e-mailem',
	remindersLead: 'Wyślemy Ci e-mail dzień przed terminem miesięcznego zaświadczenia CIS i przed każdym terminem podatkowym, który Cię dotyczy. Nic więcej.',
	remindersConsent: 'Wysyłaj mi e-mail z przypomnieniem dzień przed terminem zaświadczenia CIS i terminami podatkowymi. Mogę to wyłączyć w każdej chwili.',
	remindersOn: 'Przypomnienia są włączone.',
	remindersOff: 'Przypomnienia są wyłączone. Nie wyślemy Ci e-maila.',
	turnRemindersOn: 'Tak, wysyłaj mi przypomnienia',
	turnRemindersOff: 'Wyłącz przypomnienia',
	remindersNeedSave: 'Najpierw zapisz listę, żebyśmy wiedzieli, które terminy Cię dotyczą.',
	email: {
		subject: (title, dueOn) => `Przypomnienie: ${title}, ${dueOn}`,
		opening: 'To Twoje przypomnienie z Trade Ready. Jutro:',
		line: (title, dueOn) => `${title}: ${dueOn}`,
		guidance: 'Trade Ready daje ogólne wskazówki, a nie poradę podatkową, i niczego nie składa w HMRC.',
		stopping: (accountLink) => `Te przypomnienia zostały włączone na Twoją prośbę. Wyłączysz je tutaj: ${accountLink}`
	}
};
