import type { KeyDateKind } from '../../keyDates/keyDates';
import type { KeyDateWording } from '../keyDatesWordingType';
import { polishDayAndMonth } from './polishMonths';

export const polishKeyDateKinds: Record<KeyDateKind, KeyDateWording> = {
	register: {
		title: 'Rejestracja w Self Assessment',
		detail: ({ taxYear }) => `Jeśli zacząłeś pracę na swoim w roku podatkowym ${taxYear} i nie zarejestrowałeś się, zrób to do dziś.`
	},
	paperReturn: {
		title: 'Termin zeznania papierowego',
		detail: ({ taxYear }) => `Tylko jeśli składasz zeznanie za ${taxYear} na papierze. Większość osób składa online, co daje więcej czasu.`
	},
	payThroughTaxCode: {
		title: 'Spłata przez kod podatkowy',
		detail: ({ taxYear }) => `Tylko jeśli masz też etat z PAYE i chcesz, aby podatek za ${taxYear} pobrano z pensji. Złóż zeznanie online do dziś.`
	},
	onlineReturn: {
		title: 'Termin zeznania podatkowego',
		detail: ({ taxYear }) => `Zeznanie online za ${taxYear}, wraz z należnym podatkiem i pierwszą zaliczką (payment on account).`
	},
	secondPaymentOnAccount: {
		title: 'Druga zaliczka (payment on account)',
		detail: () => 'Tylko jeśli HMRC poprosił Cię o zaliczki.'
	},
	quarterlyUpdate: {
		title: 'Raport kwartalny MTD',
		detail: ({ periodEndsOn, dueOn }) => `Za kwartał do ${polishDayAndMonth(periodEndsOn ?? dueOn)}.`
	},
	taxYearEnds: {
		title: 'Koniec roku podatkowego',
		detail: ({ taxYear }) => `Wszystko do dziś liczy się do roku podatkowego ${taxYear}.`
	},
	taxYearStarts: {
		title: 'Początek nowego roku podatkowego',
		detail: () => 'Wchodzą nowe kwoty wolne i stawki. Złóż zeszłoroczne zeznanie wcześnie, aby szybciej dostać zwrot.'
	}
};
