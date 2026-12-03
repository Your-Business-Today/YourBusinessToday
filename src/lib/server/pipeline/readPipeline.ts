import type { SupabaseClient } from '@supabase/supabase-js';
import { countMeetingsThisWeek, countStages } from '$lib/data/pipeline/pipelineCounts';
import { mostRowsShown, type PipelineRow, type PipelineView } from '$lib/data/pipeline/pipelineView';
import { pipelineLineOf } from '$lib/data/pipeline/pipelineLine';
import { readPipelineFacts } from './readPipelineFacts';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import { stageOf, type PipelineFacts } from '$lib/data/pipeline/pipelineFacts';
import type { PipelineStage } from '$lib/data/pipeline/pipelineStages';

/** The Pipeline at the stage asked for: every firm counted by stage, and the firms at that stage named. */
export async function readPipeline(supabase: SupabaseClient, stage: PipelineStage): Promise<PipelineView> {
	const placed = (await readPipelineFacts(supabase)).map((facts) => ({ facts, stage: stageOf(facts) }));
	const meetingTimes = placed.flatMap(({ facts }) => meetingTimeOf(facts));
	const counts = { byStage: countStages(placed.map((each) => each.stage)), meetingsThisWeek: countMeetingsThisWeek(meetingTimes, new Date()) };
	const atStage = placed.filter((each) => each.stage === stage);
	const rows = await namedRows(supabase, atStage.slice(0, mostRowsShown).map(({ facts }) => facts), stage);
	return { stage, counts, rows, countAtStage: atStage.length };
}

async function namedRows(supabase: SupabaseClient, firms: PipelineFacts[], stage: PipelineStage): Promise<PipelineRow[]> {
	const companies = await readRegisterCompaniesByNumber(supabase, firms.map((facts) => facts.companyNumber));
	return firms.map((facts) => {
		const name = companies.get(facts.companyNumber)?.name ?? facts.companyNumber;
		return { companyNumber: facts.companyNumber, name, stage, line: pipelineLineOf(facts, stage) };
	});
}

function meetingTimeOf({ meetingAt }: PipelineFacts): string[] {
	return meetingAt === null ? [] : [meetingAt];
}
