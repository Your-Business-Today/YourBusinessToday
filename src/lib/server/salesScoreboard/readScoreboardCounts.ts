import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { scoreboardSteps, type ScoreboardStepName } from '$lib/data/salesScoreboard/scoreboardSteps';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { invitationsTable } from '$lib/server/preOnboarding/preOnboardingRecord';
import { countOf } from '$lib/server/prospecting/readProspectingCounts';
import type { ScoreboardCounts, WeekAndToDate } from '$lib/data/salesScoreboard/salesScoreboard';
import type { ScoreboardWeek } from '$lib/data/salesScoreboard/scoreboardWeek';

function countedRows(supabase: SupabaseClient, table: string) {
	return supabase.from(table).select('*', { count: 'exact', head: true });
}

type CountedRows = ReturnType<typeof countedRows>;

/** Where a step's firms are kept, the moment each passed through it, and which rows count. */
type CountedStep = { table: string; momentColumn: string; narrow: (rows: CountedRows) => CountedRows };

const everyRow = (rows: CountedRows) => rows;

const countedSteps: Record<ScoreboardStepName, CountedStep> = {
	picked: { table: 'picked_prospects', momentColumn: 'picked_at', narrow: everyRow },
	sent: { table: approachTables.approaches, momentColumn: 'sent_at', narrow: (rows) => rows.eq('state', approachStates.sent) },
	replied: { table: invitationsTable, momentColumn: 'replied_at', narrow: everyRow },
	answered: { table: invitationsTable, momentColumn: 'answered_at', narrow: everyRow },
	booked: { table: invitationsTable, momentColumn: 'answered_at', narrow: (rows) => rows.not('meeting_at', 'is', null) },
	held: { table: invitationsTable, momentColumn: 'meeting_at', narrow: everyRow }
};

async function countStep(supabase: SupabaseClient, step: CountedStep, week: ScoreboardWeek): Promise<WeekAndToDate> {
	const upToTheWeekEnd = () => step.narrow(countedRows(supabase, step.table)).lt(step.momentColumn, week.endsAt);
	const [weekCount, toDateCount] = await Promise.all([countOf(upToTheWeekEnd().gte(step.momentColumn, week.startsAt)), countOf(upToTheWeekEnd())]);
	return { week: weekCount, toDate: toDateCount };
}

/** How many firms passed through each step of the journey in the week, and up to the end of it, read from the records. */
export async function readScoreboardCounts(supabase: SupabaseClient, week: ScoreboardWeek): Promise<ScoreboardCounts> {
	const names = scoreboardSteps.map((step) => step.name);
	const counted = await Promise.all(names.map((name) => countStep(supabase, countedSteps[name], week)));
	return Object.fromEntries(names.map((name, index) => [name, counted[index]])) as ScoreboardCounts;
}
