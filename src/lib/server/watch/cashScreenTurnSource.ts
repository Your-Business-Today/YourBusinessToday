import { carryOnCashScreen } from '$lib/server/cashScreens/carryOnCashScreen';
import { describeScreenTurn } from '$lib/data/cashScreenAnswer';
import type { CashScreen } from '$lib/server/cashScreens/cashScreenRecord';
import type { WatchSource } from './watchSource';

export const cashScreenTurnSourcePrefix = 'cash_screen:';

/** Four minutes of one turn: inside the watch door's limit, and as long as Companies House lets a turn read. */
const turnMilliseconds = 240_000;

/** One turn at one cash screen, asked for by a person's Claude and run in the background under the screen's own name. */
export function cashScreenTurnSource(screen: CashScreen): WatchSource {
	return {
		name: `${cashScreenTurnSourcePrefix}${screen.id}`,
		summary: 'screens the next companies of one cash screen for cash at bank',
		run: async (supabase, _start, progress) => {
			let screenedThisTurn = 0;
			const companyScreened = (companyNumber: string) => progress(companyNumber, ++screenedThisTurn);
			const turn = await carryOnCashScreen(supabase, screen, Date.now() + turnMilliseconds, companyScreened);
			return { rowsWritten: turn.screenedThisTurn, resumeMarker: turn.lastDone, note: describeScreenTurn(turn), isFinished: true };
		}
	};
}
