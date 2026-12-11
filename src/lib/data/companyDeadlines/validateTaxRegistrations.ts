import { payePaymentChoices, vatPeriodChoices, type PayePayments, type TaxRegistrations, type VatPeriods } from './taxRegistrations';

const ticked = ['true', 'on'];
const unticked = ['false', 'off', ''];

function isChoiceOf<Choice extends string>(choices: readonly Choice[], value: string): value is Choice {
	return (choices as readonly string[]).includes(value);
}

/** The registrations as given, or a refusal naming the field and what it accepts: nothing is guessed or coerced. */
export function validateTaxRegistrations(input: Record<string, unknown>): TaxRegistrations | string {
	const vatPeriods = String(input.vatPeriods ?? '').trim();
	const payePayments = String(input.payePayments ?? '').trim();
	const cisContractor = String(input.isCisContractor ?? '').trim();
	if (!isChoiceOf<VatPeriods>(vatPeriodChoices, vatPeriods)) return `vatPeriods must be one of ${vatPeriodChoices.join(', ')}.`;
	if (!isChoiceOf<PayePayments>(payePaymentChoices, payePayments)) return `payePayments must be one of ${payePaymentChoices.join(', ')}.`;
	const isTicked = ticked.includes(cisContractor);
	if (!isTicked && !unticked.includes(cisContractor)) return 'isCisContractor must be true or false.';
	return { vatPeriods, payePayments, isCisContractor: isTicked };
}
