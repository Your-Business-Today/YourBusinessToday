import type { AccountWording } from '../accountWordingType';

export const romanianAccountWording: AccountWording = {
	heading: 'Salvează într-un cont gratuit',
	lead: 'Trade Ready merge fără înregistrare. Cu un cont gratuit Your Business Today, lista, declarațiile și răspunsurile tale apar pe orice telefon sau calculator pe care te conectezi și poți primi o amintire cu o zi înainte de un termen.',
	signedOutLead: 'Creează un cont gratuit cu adresa ta de e-mail sau conectează-te dacă ai deja unul. Te întorci direct aici.',
	signInOrCreate: 'Conectează-te sau creează un cont gratuit',
	signedInAs: (email) => `Conectat ca ${email}`,
	saveHeading: 'Lista ta salvată',
	notSavedYet: 'Încă nu este nimic salvat în contul tău. Până nu salvezi, ce scrii rămâne doar pe acest telefon.',
	saveNow: 'Salvează lista în contul meu',
	savedOn: (savedOn) => `Salvat în contul tău, ultima dată pe ${savedOn}.`,
	savesAsYouGo: 'De acum, modificările se salvează în contul tău pe măsură ce lucrezi, pe orice pagină Trade Ready.',
	remindersHeading: 'Amintiri pe e-mail',
	remindersLead: 'Îți trimitem un e-mail cu o zi înainte de termenul declarației CIS din fiecare lună și înainte de fiecare termen fiscal care te privește. Nimic altceva.',
	remindersConsent: 'Trimite-mi un e-mail cu o zi înainte de termenul declarației CIS și de termenele fiscale. Pot opri asta oricând.',
	remindersOn: 'Amintirile sunt pornite.',
	remindersOff: 'Amintirile sunt oprite. Nu îți vom trimite e-mailuri.',
	turnRemindersOn: 'Da, trimite-mi amintiri',
	turnRemindersOff: 'Oprește amintirile',
	remindersNeedSave: 'Salvează mai întâi lista, ca să știm ce termene te privesc.',
	email: {
		subject: (title, dueOn) => `Amintire: ${title}, ${dueOn}`,
		opening: 'Aceasta este amintirea ta Trade Ready. Mâine:',
		line: (title, dueOn) => `${title}: ${dueOn}`,
		guidance: 'Trade Ready oferă îndrumare generală, nu consultanță fiscală, și nu depune nimic la HMRC.',
		stopping: (accountLink) => `Ai cerut aceste amintiri. Ca să le oprești, dezactivează-le aici: ${accountLink}`
	}
};
