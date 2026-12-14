export type StatementEntry = { contractor: string; taxMonth: number; gross: string; materials: string; cis: string };

export type NoWorkMonths = Record<string, true>;

export function noWorkKey(contractor: string, taxMonth: number): string {
	return `${contractor}|${taxMonth}`;
}
