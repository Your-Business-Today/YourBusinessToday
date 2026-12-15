import { numberOf } from '../../labour/labourFigures';
import type { KeptRow } from '../../financials/financialsExport';
import type { ContractConclusion } from '../profit/concludedProfit';
import { retentionStillDue } from './cashflowConclusion';
import { completionReleaseOf, finalReleaseOf, type RetentionRelease } from './retentionReleases';

/** The project's retention position from its terms and the valuation's figures. */
export type RetentionSchedule = { outstanding: number; completion: RetentionRelease; final: RetentionRelease };

/** What the valuation stood at: works complete and the revised contract sum. */
export type ValuationReach = { worksComplete: number; revisedSum: number };

const wholePercent = 100;
const nothing = 0;

/** The schedule as the portal worked it: held is the retention percent of works complete, less the releases confirmed. */
export function retentionScheduleOf(terms: KeptRow, reach: ValuationReach, conclusion: ContractConclusion | null): RetentionSchedule {
	const held = (reach.worksComplete * numberOf(terms.RetentionPercent)) / wholePercent;
	const completion = completionReleaseOf(terms, reach.revisedSum);
	const final = finalReleaseOf(terms, reach.revisedSum, completion);
	const released = releasedOf(completion) + releasedOf(final);
	const schedule = { outstanding: held - released, completion, final };
	return concludedScheduleOf(schedule, conclusion);
}

function releasedOf(release: RetentionRelease): number {
	return release.isConfirmed ? release.amount : nothing;
}

/** Once concluded, the releases still to come share what the final account still holds. */
function concludedScheduleOf(schedule: RetentionSchedule, conclusion: ContractConclusion | null): RetentionSchedule {
	const { completion, final } = schedule;
	if (conclusion === null || final.isConfirmed) return schedule;
	const stillHeld = retentionStillDue(conclusion, schedule.outstanding);
	const completionStillToCome = completion.isConfirmed ? nothing : Math.min(completion.amount, stillHeld);
	return {
		outstanding: stillHeld,
		completion: completion.isConfirmed ? completion : { ...completion, amount: completionStillToCome },
		final: { ...final, amount: stillHeld - completionStillToCome }
	};
}
