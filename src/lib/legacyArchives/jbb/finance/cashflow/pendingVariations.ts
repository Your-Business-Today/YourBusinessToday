import { numberOf } from '../../labour/labourFigures';
import type { KeptRow } from '../../financials/financialsExport';

/** A variation not yet decided, as the potential card listed it. */
export type PendingVariation = { label: string; statusName: string; statusHint: string; value: number | null };

type StageWords = { name: string; hint: string };

const stagesBeforeApproval: Record<string, StageWords> = {
	'0': { name: 'Quoting', hint: 'being priced — bid packages out, no commercial effect yet' },
	'1': { name: 'Issued', hint: 'with the client for a decision — no commercial effect yet' },
	'4': { name: 'Awaiting AI', hint: "issued, awaiting a formal Architect's Instruction" }
};
const unnumbered = 0;

/** Whether a variation is still before its decision: quoting, issued or awaiting an Architect's Instruction. */
export function isBeforeApproval(variation: KeptRow): boolean {
	return variation.Status in stagesBeforeApproval;
}

/** The project's undecided variations, in number order, each at its estimate where one was given. */
export function pendingVariationsOf(variations: KeptRow[]): PendingVariation[] {
	return variations
		.filter(isBeforeApproval)
		.sort((first, second) => numberOf(first.Number) - numberOf(second.Number))
		.map(pendingVariationOf);
}

function pendingVariationOf(variation: KeptRow): PendingVariation {
	const { name, hint } = stagesBeforeApproval[variation.Status];
	const estimate = (variation.EstimatedValue ?? '').trim();
	return {
		label: `${numberLabelOf(variation)} · ${variation.Title ?? ''}`,
		statusName: name,
		statusHint: hint,
		value: estimate === '' ? null : numberOf(estimate)
	};
}

function numberLabelOf(variation: KeptRow): string {
	const number = numberOf(variation.Number);
	if (number > unnumbered) return `V${number}`;
	return variation.Reference ?? '';
}

/** The undecided variations' estimates added up: claim that may yet be added. */
export function potentialValueOf(pending: PendingVariation[]): number {
	return pending.reduce((total, variation) => total + (variation.value ?? 0), 0);
}
