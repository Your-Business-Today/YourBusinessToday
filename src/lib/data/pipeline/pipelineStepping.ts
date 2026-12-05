import type { PipelineRow } from './pipelineView';

/**
 * Where the open firm sits in the stage's list, and the firms either side of it that the arrows step to. A firm sent
 * or skipped while open has left the list, so it has no position, and keeps the neighbours it had to step on from.
 */
export type FirmStepping = { companyNumber: string; position: number | null; total: number; previous: PipelineRow | null; next: PipelineRow | null };

/** The open firm's place in the list, or where it was before it left; null for a firm the list never held. */
export function steppingAt(rows: PipelineRow[], openCompanyNumber: string, before: FirmStepping | null): FirmStepping | null {
	const index = rows.findIndex((row) => row.companyNumber === openCompanyNumber);
	const total = rows.length;
	if (index >= 0) return { companyNumber: openCompanyNumber, position: index + 1, total, previous: rows[index - 1] ?? null, next: rows[index + 1] ?? null };
	const hasJustLeft = before !== null && before.companyNumber === openCompanyNumber;
	return hasJustLeft ? { ...before, position: null, total } : null;
}
