import type { QuestionsWording } from '../checklistWordingType';

const plain = (label: string) => ({ label, detail: '' });

export const englishQuestionsWording: QuestionsWording = {
	questionCount: (number, total) => `Question ${number} of ${total}`,
	back: 'Back',
	trade: {
		question: 'What is your trade?',
		choices: {
			groundworker: plain('Groundworker or labourer'),
			electrician: plain('Electrician'),
			plumber: plain('Plumber or heating'),
			plasterer: plain('Plasterer or dryliner'),
			carpenter: plain('Carpenter or joiner'),
			bricklayer: plain('Bricklayer'),
			decorator: plain('Decorator'),
			roofer: plain('Roofer'),
			other: plain('Something else')
		}
	},
	workingArrangement: {
		question: 'How do you work?',
		choices: {
			soleTrader: { label: 'Self-employed (sole trader)', detail: 'You fill in a tax return yourself' },
			limitedCompany: { label: 'Through my own limited company', detail: 'You have a company with Companies House' },
			startingOut: { label: 'I am just starting out', detail: 'Not registered with HMRC yet' },
			unsure: plain('Not sure')
		}
	},
	payBracket: {
		question: 'Roughly how much do you get paid in a year?',
		hint: 'Count the full amount before CIS is taken off. This is the number HMRC uses.',
		choices: {
			under20: plain('Under £20,000'),
			from20To30: plain('£20,000 to £30,000'),
			from30To50: plain('£30,000 to £50,000'),
			over50: plain('Over £50,000')
		}
	},
	deduction: {
		question: 'How much CIS gets taken off your pay?',
		choices: {
			registered: { label: '20%', detail: 'You are registered for CIS' },
			unregistered: { label: '30%', detail: 'You might not be registered' },
			gross: { label: 'Nothing', detail: 'You have gross payment status' },
			unsure: plain('Not sure')
		}
	},
	vat: {
		question: 'Are you VAT registered?',
		choices: { yes: plain('Yes'), no: plain('No'), unsure: plain('Not sure') }
	}
};
