import { everyFit, rowsOfFit, type FitShown } from '$lib/data/pipeline/fitFilter';
import { rowsInBand, type CashBand } from '$lib/data/pipeline/cashBands';
import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

/** What the Pipeline's list is narrowed to: one fit, one band of cash, both or neither. */
export class PipelineFilter {
	fitShown = $state<FitShown>(everyFit);
	bandShown = $state.raw<CashBand | null>(null);

	get isNarrowed(): boolean {
		return this.fitShown !== everyFit || this.bandShown !== null;
	}

	/** Picks a fit, or every fit again when the one picked is picked a second time. */
	pickFit(fit: FitShown): void {
		this.fitShown = fit === this.fitShown ? everyFit : fit;
	}

	pickBand(band: CashBand | null): void {
		this.bandShown = band === this.bandShown ? null : band;
	}

	rowsShown(rows: PipelineRow[]): PipelineRow[] {
		return rowsInBand(rowsOfFit(rows, this.fitShown), this.bandShown);
	}

	clear(): void {
		this.fitShown = everyFit;
		this.bandShown = null;
	}
}
