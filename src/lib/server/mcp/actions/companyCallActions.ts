import { isCallLogMoment, notOnTheCompany, readsCompanyCalls } from '$lib/data/phoneLines/callLogAccess';
import { readAllCallGaps, readCallForCompany, readCallsForCompany } from '$lib/server/phoneLines/archive/readCallArchive';
import { noSuchOrganisation, reachableOrganisation } from '../organisationAccess';
import { objectSchema, readOptionalText, readText, textField, type McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import { describeCallLog, describeFullCall } from './describeCompanyCalls';
import { organisationIdField } from './organisationDetailsFields';

const callGuidance =
	"Every call the voice agent took on the company's phone lines is fetched each morning and kept for a year; any stretch that could not be fetched is named as a gap. " +
	"A transcript is the caller's personal data: only people on the company read its calls, and what is read is never copied anywhere else.";

async function companyReadBy(caller: McpCaller, organisationId: string) {
	const organisation = await reachableOrganisation(caller, organisationId);
	if (organisation === null) return noSuchOrganisation;
	if (!readsCompanyCalls(caller, organisation.id)) return notOnTheCompany;
	return organisation;
}

async function answerCallLog(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const startedBefore = readOptionalText(input, 'startedBefore');
	if (startedBefore !== null && !isCallLogMoment(startedBefore)) return 'startedBefore must be a moment, such as 2026-12-17T09:00:00Z.';
	const [calls, gaps] = await Promise.all([readCallsForCompany(caller.supabase, organisation.id, startedBefore), readAllCallGaps(caller.supabase)]);
	return describeCallLog(organisation.name, calls, gaps);
}

async function readOneCall(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const call = await readCallForCompany(caller.supabase, organisation.id, readText(input, 'callId'));
	if (call === null) return 'No such call is kept for this company. read_company_calls lists them with their callId.';
	return describeFullCall(call);
}

export const companyCallActions: McpAction[] = [
	{
		name: 'read_company_calls',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "the calls kept for a company's phone lines, newest first, each with its line, caller, how it ended and the agent's summary, and any gaps",
		guidance: callGuidance,
		inputSchema: objectSchema(
			{ organisationId: organisationIdField, startedBefore: textField('For an older page: the time of the last call the page before gave') },
			['organisationId']
		),
		run: answerCallLog
	},
	{
		name: 'read_company_call',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: 'one kept call in full: its line, caller, length, how it ended, summary, call details and transcript',
		guidance: callGuidance,
		inputSchema: objectSchema(
			{ organisationId: organisationIdField, callId: textField('The callId read_company_calls gives') },
			['organisationId', 'callId']
		),
		run: readOneCall
	}
];
