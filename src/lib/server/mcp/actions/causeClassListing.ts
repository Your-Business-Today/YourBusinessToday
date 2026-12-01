import { getCauseClasses } from '$lib/server/causeClasses/getCauseClasses';
import { getBugCauseRows } from '$lib/server/causeClasses/bugCauseRows';
import { countBugsByCause } from '$lib/server/causeClasses/bugCauseCounts';
import {
	bugCausePeriodDays,
	bugCausePeriodLabels,
	bugCausePeriodOrder,
	defaultBugCausePeriod,
	type BugCauseCount,
	type BugCausePeriod
} from '$lib/data/bugCausePeriod';
import type { CauseClass } from '$lib/data/causeClass';
import type { Project } from '$lib/server/projects/projectRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

const periodRefusal = `period is one of ${bugCausePeriodOrder.join(', ')}.`;

/** A project's cause classes with what each covers, and the bugs raised in the period counted by class. */
export async function causeClassListing(supabase: SupabaseClient, project: Project, periodName: string): Promise<string> {
	const period = chosenPeriod(periodName);
	if (period === null) return periodRefusal;
	const [classes, bugs] = await Promise.all([getCauseClasses(supabase, project.id), getBugCauseRows(supabase, project.id)]);
	const counts = countBugsByCause(bugs, classes, bugCausePeriodDays[period], new Date());
	const heading = `Cause classes on ${project.name}, with the bugs raised (${bugCausePeriodLabels[period].toLowerCase()}):`;
	return [heading, ...counts.map((count) => countLine(count, classes))].join('\n');
}

function chosenPeriod(periodName: string): BugCausePeriod | null {
	if (periodName === '') return defaultBugCausePeriod;
	return bugCausePeriodOrder.find((period) => period === periodName) ?? null;
}

function countLine(count: BugCauseCount, classes: CauseClass[]): string {
	const causeClass = classes.find((candidate) => candidate.name === count.name);
	const covers = causeClass === undefined || causeClass.description === '' ? '' : ` — ${causeClass.description}`;
	return `- ${count.name}: ${count.count}${covers}`;
}
