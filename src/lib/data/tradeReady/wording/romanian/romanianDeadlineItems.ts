import type { ItemWording, ItemWordingContext } from '../itemWordingType';
import { payBrackets } from '../../checklistAnswers';

function makingTaxDigitalTitle({ answers, figures }: ItemWordingContext): string {
	const [fromFirstStage, fromSecondStage, fromThirdStage] = figures.makingTaxDigitalStarts;
	const titles = {
		over50: `Making Tax Digital: intri de la ${fromFirstStage}`,
		from30To50: `Making Tax Digital: intri de la ${fromSecondStage}`,
		from20To30: `Making Tax Digital: probabil de la ${fromThirdStage}`,
		under20: 'Making Tax Digital: încă nu'
	};
	return titles[answers.payBracket ?? payBrackets.under20];
}

function makingTaxDigitalReason({ answers, figures }: ItemWordingContext): string {
	if (answers.payBracket === payBrackets.under20) {
		return `Sub ${figures.makingTaxDigitalLowestThreshold} încă nu intri. O evidență bună de acum face trecerea ușoară mai târziu.`;
	}
	const [fromFirstStage, fromSecondStage, fromThirdStage] = figures.makingTaxDigitalStarts;
	const startsOn = { over50: fromFirstStage, from30To50: fromSecondStage, from20To30: fromThirdStage, under20: fromThirdStage };
	const start = startsOn[answers.payBracket ?? payBrackets.under20];
	return `HMRC se uită la toată suma plătită ție înainte de CIS și de cheltuieli, nu la profit. La nivelul tău trebuie să ții evidența digital de la ${start}.`;
}

export const romanianDeadlineItems: Record<'makingTaxDigital' | 'taxReturn' | 'paymentsOnAccount' | 'vatThreshold' | 'reverseCharge', ItemWording> = {
	makingTaxDigital: {
		title: makingTaxDigitalTitle,
		why: makingTaxDigitalReason,
		how: () =>
			'Alege un program de pe lista recunoscută de HMRC, notează veniturile și cheltuielile pe loc și trimite un scurt raport la fiecare trei luni. Declarația finală se depune tot până pe 31 ianuarie.',
		toolLink: 'Verifică de când intri și pregătește-te'
	},
	taxReturn: {
		title: () => 'Îți depui declarația până pe 31 ianuarie',
		why: ({ figures }) =>
			`O declarație întârziată costă imediat ${figures.lateFilingPenalty}, și mai mult cu cât întârzie mai mult. Tot prin ea îți primești rambursarea CIS.`,
		how: () => 'Anul fiscal se încheie pe 5 aprilie. Depune cât mai curând după: cu cât depui mai devreme, cu atât vine mai repede rambursarea.'
	},
	paymentsOnAccount: {
		title: () => 'Știi ce sunt plățile în avans (payments on account)',
		why: ({ figures }) =>
			`Dacă impozitul tău depășește ${figures.paymentsOnAccountSmallestBill} și s-a reținut la sursă mai puțin de ${figures.paymentsOnAccountShareCollected}, HMRC cere jumătate din impozitul de anul viitor în avans, pe 31 ianuarie și pe 31 iulie.`,
		how: () => 'Verifică în calculul impozitului dacă ai plăți în avans și planifică ambele date. Dacă venitul ți-a scăzut, poți cere reducerea lor.'
	},
	vatThreshold: {
		title: () => 'Urmărești pragul de TVA',
		why: ({ figures }) =>
			`Dacă vânzările tale depășesc ${figures.vatThreshold} în oricare 12 luni consecutive, trebuie să te înregistrezi pentru TVA în ${figures.vatDaysToRegister} zile de la sfârșitul acelei luni.`,
		how: () => 'La sfârșitul fiecărei luni, adună vânzările din ultimele 12 luni. Dacă te apropii de prag, cere sfatul cuiva înainte să-l depășești.'
	},
	reverseCharge: {
		title: () => 'Facturile tale folosesc taxarea inversă (domestic reverse charge)',
		why: () =>
			'Când facturezi unui contractor înregistrat pentru TVA lucrări CIS, de obicei nu îi adaugi TVA. El îl contabilizează. Dacă greșești, HMRC îți poate cere ție TVA-ul.',
		how: ({ figures }) =>
			`Factura trebuie să conțină: „${figures.reverseChargeWording}” și să arate TVA-ul pe care îl contabilizează contractorul. Nu se aplică atunci când lucrezi direct pentru proprietarul casei.`,
		toolLink: 'Fă o factură'
	}
};
