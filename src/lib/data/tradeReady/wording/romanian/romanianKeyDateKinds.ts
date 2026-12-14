import type { KeyDateKind } from '../../keyDates/keyDates';
import type { KeyDateWording } from '../keyDatesWordingType';
import { romanianDayAndMonth } from './romanianMonths';

export const romanianKeyDateKinds: Record<KeyDateKind, KeyDateWording> = {
	register: {
		title: 'Înregistrarea la Self Assessment',
		detail: ({ taxYear }) => `Dacă ai început să lucrezi pe cont propriu în anul fiscal ${taxYear} și nu te-ai înregistrat, fă-o până azi.`
	},
	paperReturn: {
		title: 'Termenul declarației pe hârtie',
		detail: ({ taxYear }) => `Doar dacă trimiți declarația pentru ${taxYear} pe hârtie. Majoritatea depun online, ceea ce dă mai mult timp.`
	},
	payThroughTaxCode: {
		title: 'Plata prin codul fiscal',
		detail: ({ taxYear }) => `Doar dacă ai și un loc de muncă cu PAYE și vrei ca impozitul pentru ${taxYear} să fie luat din salariu. Depune online până azi.`
	},
	onlineReturn: {
		title: 'Termenul declarației fiscale',
		detail: ({ taxYear }) => `Declarația online pentru ${taxYear}, plus impozitul datorat și prima plată în avans.`
	},
	secondPaymentOnAccount: {
		title: 'A doua plată în avans',
		detail: () => 'Doar dacă HMRC ți-a cerut plăți în avans.'
	},
	quarterlyUpdate: {
		title: 'Raportul trimestrial MTD',
		detail: ({ periodEndsOn, dueOn }) => `Pentru trimestrul până pe ${romanianDayAndMonth(periodEndsOn ?? dueOn)}.`
	},
	taxYearEnds: {
		title: 'Se încheie anul fiscal',
		detail: ({ taxYear }) => `Tot ce e până azi intră în anul fiscal ${taxYear}.`
	},
	taxYearStarts: {
		title: 'Începe noul an fiscal',
		detail: () => 'Intră în vigoare noile sume neimpozabile și cote. Depune devreme declarația de anul trecut ca să primești mai repede rambursarea.'
	}
};
