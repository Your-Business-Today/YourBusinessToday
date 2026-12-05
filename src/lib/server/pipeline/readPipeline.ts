import type { SupabaseClient } from '@supabase/supabase-js';
import { countMeetingsThisWeek, countStages } from '$lib/data/pipeline/pipelineCounts';
import { emailOrderOf, emailedFirmOf, inRankedOrder, placesOf } from '$lib/data/approachRanking/readyOrder';
import { mostRowsShown, type PipelineRow, type PipelineView } from '$lib/data/pipeline/pipelineView';
import { emailedElsewhere, pipelineLineOf, sharedLine } from '$lib/data/pipeline/pipelineLine';
import { pipelineStages, type PipelineStage } from '$lib/data/pipeline/pipelineStages';
import { readPipelineFacts } from './readPipelineFacts';
import { readRankedOn } from '$lib/server/approachRanking/readRankedOn';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import { stageOf, type PipelineFacts } from '$lib/data/pipeline/pipelineFacts';

/** The Pipeline at the stage asked for: every firm counted by stage, and the firms at that stage named. */
export async function readPipeline(supabase: SupabaseClient, stage: PipelineStage): Promise<PipelineView> {
	const placed = (await readPipelineFacts(supabase)).map((facts) => ({ facts, stage: stageOf(facts) }));
	const meetingTimes = placed.flatMap(({ facts }) => meetingTimeOf(facts));
	const counts = { byStage: countStages(placed.map((each) => each.stage)), meetingsThisWeek: countMeetingsThisWeek(meetingTimes, new Date()) };
	const atStage = inStageOrder(placed.filter((each) => each.stage === stage).map(({ facts }) => facts), stage);
	const rows = await namedRows(supabase, atStage.slice(0, mostRowsShown), stage);
	return { stage, counts, rows: await withRanking(supabase, rows, atStage, stage), countAtStage: atStage.length };
}

function inStageOrder(firms: PipelineFacts[], stage: PipelineStage): PipelineFacts[] {
	return stage === pipelineStages.readyToSend ? inRankedOrder(firms) : firms;
}

async function withRanking(supabase: SupabaseClient, rows: PipelineRow[], atStage: PipelineFacts[], stage: PipelineStage): Promise<PipelineRow[]> {
	if (stage !== pipelineStages.readyToSend) return rows;
	const places = placesOf(atStage);
	const outOf = emailOrderOf(atStage).length;
	const emailedFirms = new Map(atStage.map((facts) => [facts.companyNumber, emailedFirmOf(facts)]));
	const placed = rows.map(({ companyNumber }) => ({ companyNumber, emailedFirm: emailedFirms.get(companyNumber) ?? companyNumber, place: places.get(companyNumber) ?? outOf, outOf }));
	const rankings = await readRankedOn(supabase, placed);
	return rows.map((row) => ({ ...row, ranking: rankings.get(row.companyNumber) ?? null }));
}

async function namedRows(supabase: SupabaseClient, firms: PipelineFacts[], stage: PipelineStage): Promise<PipelineRow[]> {
	const emailedElsewhereNumbers = firms.flatMap((facts) => emailedElsewhere(facts) ?? []);
	const companies = await readRegisterCompaniesByNumber(supabase, [...firms.map((facts) => facts.companyNumber), ...emailedElsewhereNumbers]);
	const nameOf = (companyNumber: string) => companies.get(companyNumber)?.name ?? companyNumber;
	return firms.map((facts) => {
		const emailed = emailedElsewhere(facts);
		const ownLine = pipelineLineOf(facts, stage);
		const line = emailed === null ? ownLine : sharedLine(nameOf(emailed), ownLine);
		return { companyNumber: facts.companyNumber, name: nameOf(facts.companyNumber), stage, line, ranking: null };
	});
}

function meetingTimeOf({ meetingAt }: PipelineFacts): string[] {
	return meetingAt === null ? [] : [meetingAt];
}
