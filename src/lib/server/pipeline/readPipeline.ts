import type { SupabaseClient } from '@supabase/supabase-js';
import { countMeetingsThisWeek, countStages } from '$lib/data/pipeline/pipelineCounts';
import { emailOrderOf, emailedFirmOf, inRankedOrder, placesOf } from '$lib/data/approachRanking/readyOrder';
import { mostRowsShown, type PipelineRow, type PipelineView } from '$lib/data/pipeline/pipelineView';
import { emailedElsewhere, pickedFromLine, pipelineLineOf, sharedLine } from '$lib/data/pipeline/pipelineLine';
import { pipelineStages, type PipelineStage } from '$lib/data/pipeline/pipelineStages';
import { inFitOrder } from '$lib/data/pipeline/researchingOrder';
import { latestSkippedFirst, skippedLine, type FirmSkip } from '$lib/data/pipeline/firmSkip';
import { readFirmSkips } from './readFirmSkips';
import { readPipelineFacts } from './readPipelineFacts';
import { readRankedOn } from '$lib/server/approachRanking/readRankedOn';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import { stageOf, type PipelineFacts } from '$lib/data/pipeline/pipelineFacts';
import type { RegisterCompany } from '$lib/server/register/registerCompanyRecord';

type Register = Map<string, RegisterCompany>;
type Skips = Map<string, FirmSkip>;

/**
 * The Pipeline at the stage asked for: every firm counted by stage, and the firms at that stage named. Given districts,
 * it counts and names only the firms picked from them; the places at Ready to send stay those held among every firm.
 */
export async function readPipeline(supabase: SupabaseClient, stage: PipelineStage, districts: string[] = []): Promise<PipelineView> {
	const everyFirm = await readPipelineFacts(supabase);
	const register = await readRegisterCompaniesByNumber(supabase, everyFirm.flatMap(numbersNamedBy));
	const isNarrowed = districts.length > 0;
	const firms = isNarrowed ? everyFirm.filter((facts) => districts.includes(outcodeOf(register, facts))) : everyFirm;
	const counts = { byStage: countStages(firms.map(stageOf)), meetingsThisWeek: countMeetingsThisWeek(firms.flatMap(meetingTimeOf), new Date()) };
	const skips: Skips = stage === pipelineStages.skipped ? await readFirmSkips(supabase) : new Map();
	const atStage = inStageOrder(firms.filter((facts) => stageOf(facts) === stage), stage, skips);
	const rows = namedRows(atStage.slice(0, mostRowsShown), stage, register, skips);
	const everyFirmAtStage = inStageOrder(everyFirm.filter((facts) => stageOf(facts) === stage), stage, skips);
	const narrowing = isNarrowed ? { districts, pickedCount: firms.length } : null;
	return { stage, counts, rows: await withRanking(supabase, rows, everyFirmAtStage, stage), countAtStage: atStage.length, narrowing };
}

/** The firm and the firm its group's email is addressed to: both are named on its row. */
function numbersNamedBy(facts: PipelineFacts): string[] {
	return [facts.companyNumber, ...(emailedElsewhere(facts) ?? [])];
}

function outcodeOf(register: Register, facts: PipelineFacts): string {
	const company = register.get(facts.companyNumber);
	return company?.outcode ?? '';
}

const stageOrders: Partial<Record<PipelineStage, (firms: PipelineFacts[]) => PipelineFacts[]>> = {
	[pipelineStages.readyToSend]: inRankedOrder,
	[pipelineStages.researching]: inFitOrder
};

function inStageOrder(firms: PipelineFacts[], stage: PipelineStage, skips: Skips): PipelineFacts[] {
	if (stage === pipelineStages.skipped) return latestSkippedFirst(firms, skips);
	const order = stageOrders[stage];
	return order === undefined ? firms : order(firms);
}

function lineAtStage(facts: PipelineFacts, stage: PipelineStage, skips: Skips): string {
	const skip = skips.get(facts.companyNumber);
	return skip === undefined ? pipelineLineOf(facts, stage) : skippedLine(skip);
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

function namedRows(firms: PipelineFacts[], stage: PipelineStage, register: Register, skips: Skips): PipelineRow[] {
	const nameOf = (companyNumber: string) => register.get(companyNumber)?.name ?? companyNumber;
	return firms.map((facts) => {
		const emailed = emailedElsewhere(facts);
		const ownLine = lineAtStage(facts, stage, skips);
		const line = emailed === null ? ownLine : sharedLine(nameOf(emailed), ownLine);
		const pickedFrom = pickedFromLine(outcodeOf(register, facts), facts.pickedAt);
		return { companyNumber: facts.companyNumber, name: nameOf(facts.companyNumber), stage, line, pickedFrom, fit: facts.fit, ranking: null };
	});
}

function meetingTimeOf({ meetingAt }: PipelineFacts): string[] {
	return meetingAt === null ? [] : [meetingAt];
}
