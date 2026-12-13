import type { QuestionsWording } from '../checklistWordingType';

const plain = (label: string) => ({ label, detail: '' });

export const polishQuestionsWording: QuestionsWording = {
	questionCount: (number, total) => `Pytanie ${number} z ${total}`,
	back: 'Wstecz',
	trade: {
		question: 'Jaki jest Twój zawód?',
		choices: {
			groundworker: plain('Roboty ziemne lub pomocnik'),
			electrician: plain('Elektryk'),
			plumber: plain('Hydraulik lub ogrzewanie'),
			plasterer: plain('Tynkarz lub suche zabudowy'),
			carpenter: plain('Cieśla lub stolarz'),
			bricklayer: plain('Murarz'),
			decorator: plain('Malarz'),
			roofer: plain('Dekarz'),
			other: plain('Coś innego')
		}
	},
	workingArrangement: {
		question: 'Jak pracujesz?',
		choices: {
			soleTrader: { label: 'Samozatrudniony (sole trader)', detail: 'Sam składasz zeznanie podatkowe' },
			limitedCompany: { label: 'Przez własną spółkę limited', detail: 'Masz spółkę w Companies House' },
			startingOut: { label: 'Dopiero zaczynam', detail: 'Jeszcze nie jestem zarejestrowany w HMRC' },
			unsure: plain('Nie wiem')
		}
	},
	payBracket: {
		question: 'Ile mniej więcej zarabiasz w roku?',
		hint: 'Licz całą kwotę przed potrąceniem CIS. Tej liczby używa HMRC.',
		choices: {
			under20: plain('Poniżej £20,000'),
			from20To30: plain('Od £20,000 do £30,000'),
			from30To50: plain('Od £30,000 do £50,000'),
			over50: plain('Powyżej £50,000')
		}
	},
	deduction: {
		question: 'Ile CIS jest potrącane z Twojej zapłaty?',
		choices: {
			registered: { label: '20%', detail: 'Jesteś zarejestrowany w CIS' },
			unregistered: { label: '30%', detail: 'Możesz nie być zarejestrowany' },
			gross: { label: 'Nic', detail: 'Masz status gross payment' },
			unsure: plain('Nie wiem')
		}
	},
	vat: {
		question: 'Czy jesteś zarejestrowany jako płatnik VAT?',
		choices: { yes: plain('Tak'), no: plain('Nie'), unsure: plain('Nie wiem') }
	}
};
