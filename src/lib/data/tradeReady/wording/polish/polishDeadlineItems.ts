import type { ItemWording, ItemWordingContext } from '../itemWordingType';
import { payBrackets } from '../../checklistAnswers';

function makingTaxDigitalTitle({ answers, figures }: ItemWordingContext): string {
	const [fromFirstStage, fromSecondStage, fromThirdStage] = figures.makingTaxDigitalStarts;
	const titles = {
		over50: `Making Tax Digital: obowiązuje Cię od ${fromFirstStage}`,
		from30To50: `Making Tax Digital: obowiązuje Cię od ${fromSecondStage}`,
		from20To30: `Making Tax Digital: prawdopodobnie od ${fromThirdStage}`,
		under20: 'Making Tax Digital: jeszcze nie'
	};
	return titles[answers.payBracket ?? payBrackets.under20];
}

function makingTaxDigitalReason({ answers, figures }: ItemWordingContext): string {
	if (answers.payBracket === payBrackets.under20) {
		return `Poniżej ${figures.makingTaxDigitalLowestThreshold} jeszcze Cię to nie dotyczy. Porządna dokumentacja już teraz ułatwi przejście później.`;
	}
	const [fromFirstStage, fromSecondStage, fromThirdStage] = figures.makingTaxDigitalStarts;
	const startsOn = { over50: fromFirstStage, from30To50: fromSecondStage, from20To30: fromThirdStage, under20: fromThirdStage };
	const start = startsOn[answers.payBracket ?? payBrackets.under20];
	return `HMRC patrzy na całą kwotę wypłaconą Ci przed CIS i przed kosztami, a nie na zysk. Przy Twoich zarobkach musisz prowadzić dokumentację cyfrowo od ${start}.`;
}

export const polishDeadlineItems: Record<'makingTaxDigital' | 'taxReturn' | 'paymentsOnAccount' | 'vatThreshold' | 'reverseCharge', ItemWording> = {
	makingTaxDigital: {
		title: makingTaxDigitalTitle,
		why: makingTaxDigitalReason,
		how: () =>
			'Wybierz program z listy uznanej przez HMRC, zapisuj dochody i koszty na bieżąco i co trzy miesiące wysyłaj krótki raport. Zeznanie roczne nadal składasz do 31 stycznia.',
		toolLink: 'Sprawdź, kiedy zaczynasz, i przygotuj się'
	},
	taxReturn: {
		title: () => 'Składasz zeznanie do 31 stycznia',
		why: ({ figures }) =>
			`Spóźnione zeznanie kosztuje od razu ${figures.lateFilingPenalty}, a im dłuższe spóźnienie, tym więcej. To też droga do zwrotu CIS.`,
		how: () => 'Rok podatkowy kończy się 5 kwietnia. Złóż zeznanie jak najszybciej po tej dacie: im wcześniej, tym szybciej przyjdzie zwrot.'
	},
	paymentsOnAccount: {
		title: () => 'Wiesz, czym są zaliczki (payments on account)',
		why: ({ figures }) =>
			`Jeśli Twój podatek przekracza ${figures.paymentsOnAccountSmallestBill}, a u źródła potrącono mniej niż ${figures.paymentsOnAccountShareCollected}, HMRC żąda połowy przyszłorocznego podatku z góry, 31 stycznia i 31 lipca.`,
		how: () => 'Sprawdź w wyliczeniu podatku, czy są zaliczki, i zaplanuj obie daty. Jeśli Twój dochód spadł, możesz wnioskować o ich obniżenie.'
	},
	vatThreshold: {
		title: () => 'Pilnujesz progu VAT',
		why: ({ figures }) =>
			`Jeśli Twoja sprzedaż w dowolnych kolejnych 12 miesiącach przekroczy ${figures.vatThreshold}, musisz zarejestrować się do VAT w ciągu ${figures.vatDaysToRegister} dni od końca tego miesiąca.`,
		how: () => 'Na koniec każdego miesiąca zsumuj sprzedaż z ostatnich 12 miesięcy. Jeśli zbliżasz się do progu, zasięgnij porady, zanim go przekroczysz.'
	},
	reverseCharge: {
		title: () => 'Twoje faktury stosują odwrotne obciążenie (domestic reverse charge)',
		why: () =>
			'Gdy fakturujesz zleceniodawcę zarejestrowanego do VAT za prace w CIS, zwykle nie doliczasz mu VAT. To on go rozlicza. Jeśli zrobisz to źle, HMRC może żądać VAT od Ciebie.',
		how: ({ figures }) =>
			`Na fakturze powinno być: „${figures.reverseChargeWording}” oraz kwota VAT, którą rozlicza zleceniodawca. Nie dotyczy to pracy bezpośrednio dla właściciela domu.`,
		toolLink: 'Przygotuj fakturę'
	}
};
