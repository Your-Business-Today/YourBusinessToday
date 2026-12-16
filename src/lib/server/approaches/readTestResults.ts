import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from './approachRecord';
import { invitationsTable } from '$lib/server/preOnboarding/preOnboardingRecord';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { parseTestLabel, testLabelColumns } from './approachTestLabelWriter';
import { readEveryRow } from '$lib/server/pipeline/readEveryRow';
import { tallyTestResults, type TestedEmail, type TestResult } from '$lib/data/approaches/testResults';

const isLabelledFilter = 'test_round.not.is.null,test_version.not.is.null';

async function readLabelledSentRows(supabase: SupabaseClient): Promise<Record<string, unknown>[]> {
	const columns = `id, ${testLabelColumns}`;
	const sent = () => supabase.from(approachTables.approaches).select(columns).eq('state', approachStates.sent);
	return readEveryRow((first, last) => sent().or(isLabelledFilter).order('sent_at').range(first, last));
}

/** Each replied email's approach id, with whether its reply went on to book a meeting. */
async function readReplies(supabase: SupabaseClient): Promise<Map<string, boolean>> {
	const rows = await readEveryRow((first, last) => supabase.from(invitationsTable).select('approach_id, meeting_at').order('replied_at').range(first, last));
	return new Map(rows.map((row) => [row.approach_id as string, (row.meeting_at ?? null) !== null]));
}

function testedEmailOf(row: Record<string, unknown>, replies: Map<string, boolean>): TestedEmail {
	const hasMeeting = replies.get(row.id as string);
	return { label: parseTestLabel(row), hasReplied: hasMeeting !== undefined, hasMeeting: hasMeeting === true };
}

/** The sent emails that carry a test round or version, counted by each with their replies and meetings; none before 0481 has run. */
export async function readTestResults(supabase: SupabaseClient): Promise<TestResult[]> {
	try {
		const [rows, replies] = await Promise.all([readLabelledSentRows(supabase), readReplies(supabase)]);
		return tallyTestResults(rows.map((row) => testedEmailOf(row, replies)));
	} catch (error) {
		if (isSchemaNotYetMigrated(error)) return [];
		throw error;
	}
}
