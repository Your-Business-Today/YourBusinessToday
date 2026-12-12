import { payFigureNames } from '$lib/data/staff/pay/payRules';

const fieldSeparator = '.';

/** The form field one person's figure is typed into. */
export const payFieldName = (staffMemberId: string, figure: string) => `${staffMemberId}${fieldSeparator}${figure}`;

function isLeftBlank(figures: Record<string, string>): boolean {
	return payFigureNames.every((name) => (figures[name] ?? '').trim() === '');
}

/** A filing as the site's form gives it: each person's figures as typed, leaving out anyone whose figures are all blank. */
export function payFilingFormInput(formData: FormData): Record<string, unknown> {
	const people = new Map<string, Record<string, string>>();
	for (const [field, value] of formData) {
		const [staffMemberId, figure] = field.split(fieldSeparator);
		if (figure === undefined) continue;
		people.set(staffMemberId, { ...(people.get(staffMemberId) ?? {}), [figure]: String(value) });
	}
	const lines = [...people].filter(([, figures]) => !isLeftBlank(figures)).map(([staffMemberId, figures]) => ({ staffMemberId, ...figures }));
	return { payPeriodId: formData.get('payPeriodId'), note: formData.get('note') ?? '', lines };
}
