import type { CodeSums } from './codeSums';
import type { CostCentreSummary } from './costCentreSummary';

/** The summaries and commitments a line's figures are read from, looked up by code. */
export class CentreFigures {
	private readonly byCode: Map<string, CostCentreSummary>;

	constructor(
		readonly summaries: CostCentreSummary[],
		readonly committed: CodeSums
	) {
		this.byCode = new Map(summaries.map((summary) => [summary.code.toLowerCase(), summary]));
	}

	summaryOf(code: string): CostCentreSummary | undefined {
		return this.byCode.get(code.toLowerCase());
	}

	committedTo(code: string): number {
		return this.committed.amountOf(code);
	}

	/** What is left of a centre's target once its non-order spend and its orders are counted. */
	remainderOf(code: string): number {
		const summary = this.summaryOf(code);
		return (summary?.budgetedCost ?? 0) - (summary?.nonWorkOrderCost ?? 0) - this.committedTo(code);
	}

	/** What is left of a centre's sales once its non-order spend and its orders are counted. */
	salesRemainderOf(code: string): number {
		const summary = this.summaryOf(code);
		return (summary?.sales ?? 0) - (summary?.nonWorkOrderCost ?? 0) - this.committedTo(code);
	}

	isFinalised(code: string): boolean {
		return this.summaryOf(code)?.isFinalised ?? false;
	}

	sumOf(codes: string[], amountOf: (code: string) => number): number {
		return codes.reduce((total, code) => total + amountOf(code), 0);
	}

	drawdownOf(codes: string[]): number {
		return this.sumOf(codes.filter((code) => !this.isFinalised(code)), (code) => Math.max(0, this.remainderOf(code)));
	}

	overspendOf(codes: string[]): number {
		return this.sumOf(codes.filter((code) => !this.isFinalised(code)), (code) => Math.min(0, this.remainderOf(code)));
	}

	profitLossOf(codes: string[]): number {
		return this.sumOf(codes.filter((code) => this.isFinalised(code)), (code) => this.salesRemainderOf(code));
	}
}
