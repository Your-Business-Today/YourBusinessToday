import type { QuestionsWording } from '../checklistWordingType';

const plain = (label: string) => ({ label, detail: '' });

export const romanianQuestionsWording: QuestionsWording = {
	questionCount: (number, total) => `Întrebarea ${number} din ${total}`,
	back: 'Înapoi',
	trade: {
		question: 'Ce meserie ai?',
		choices: {
			groundworker: plain('Terasamente sau muncitor necalificat'),
			electrician: plain('Electrician'),
			plumber: plain('Instalator sau încălzire'),
			plasterer: plain('Tencuitor sau rigips'),
			carpenter: plain('Dulgher sau tâmplar'),
			bricklayer: plain('Zidar'),
			decorator: plain('Zugrav'),
			roofer: plain('Acoperișuri'),
			other: plain('Altceva')
		}
	},
	workingArrangement: {
		question: 'Cum lucrezi?',
		choices: {
			soleTrader: { label: 'Liber profesionist (sole trader)', detail: 'Îți completezi singur declarația fiscală' },
			limitedCompany: { label: 'Prin propria firmă limited', detail: 'Ai o firmă la Companies House' },
			startingOut: { label: 'Abia încep', detail: 'Încă nu sunt înregistrat la HMRC' },
			unsure: plain('Nu știu')
		}
	},
	payBracket: {
		question: 'Cât câștigi aproximativ pe an?',
		hint: 'Numără toată suma înainte de reținerea CIS. Pe aceasta o folosește HMRC.',
		choices: {
			under20: plain('Sub £20,000'),
			from20To30: plain('Între £20,000 și £30,000'),
			from30To50: plain('Între £30,000 și £50,000'),
			over50: plain('Peste £50,000')
		}
	},
	deduction: {
		question: 'Cât CIS ți se reține din plată?',
		choices: {
			registered: { label: '20%', detail: 'Ești înregistrat la CIS' },
			unregistered: { label: '30%', detail: 'S-ar putea să nu fii înregistrat' },
			gross: { label: 'Nimic', detail: 'Ai statutul gross payment' },
			unsure: plain('Nu știu')
		}
	},
	vat: {
		question: 'Ești înregistrat în scopuri de TVA (VAT)?',
		choices: { yes: plain('Da'), no: plain('Nu'), unsure: plain('Nu știu') }
	}
};
