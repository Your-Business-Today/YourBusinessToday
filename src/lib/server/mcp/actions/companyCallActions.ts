import { isCallLogMoment, notOnTheCompany, readsCompanyCalls } from '$lib/data/phoneLines/callLogAccess';
import { readAllCallGaps, readCallForCompany, readCallsForCompany } from '$lib/server/phoneLines/archive/readCallArchive';
import { noSuchOrganisation, reachableOrganisation } from '../organisationAccess';
import { objectSchema, readOptionalText, readText, textField, type McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import { describeCallLog, describeFullCall, describePassOn } from './describeCompanyCalls';
import { readMessagesOfKeptCall } from '$lib/server/phoneLines/receptionist/messages/readMessagesOfCompany';
import { findKeptCallPassOn } from '$lib/server/phoneLines/receptionist/passOns/passOnRecord';
import { describeMessagesOfCall } from './describeCompanyMessages';
import { describeWeeklyCallReview } from './describeWeeklyCallReview';
import { readWeeklyCallReview } from '$lib/server/phoneLines/archive/readWeeklyCallReview';
import { organisationIdField } from './organisationDetailsFields';

export const callGuidance =
	"Every call the voice agent took on the company's phone lines is kept for a year, a receptionist's as it ends and Ellie's fetched each morning; any stretch that could not be fetched is named as a gap. " +
	"A transcript is the caller's personal data: only people on the company read its calls, and what is read is never copied anywhere else.";

/** The company named, when the caller is on it and so reads its calls; else the sentence saying why not. */
export async function companyReadBy(caller: McpCaller, organisationId: string) {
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
	const [messages, passOn] = await Promise.all([
		readMessagesOfKeptCall(caller.supabase, organisation.id, call.id),
		findKeptCallPassOn(caller.supabase, call.id)
	]);
	return [describeFullCall(call), ...describePassOn(passOn), ...describeMessagesOfCall(messages)].join('\n\n');
}

async function readWeekReview(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const review = await readWeeklyCallReview(caller.supabase, organisation.id, readOptionalText(input, 'week'));
	if (typeof review === 'string') return review;
	return describeWeeklyCallReview(organisation.name, review);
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
		summary: 'one kept call in full: its line, caller, length, how it ended, summary, call details, transcript, who the receptionist put it through to and the messages taken on it',
		guidance: callGuidance,
		inputSchema: objectSchema(
			{ organisationId: organisationIdField, callId: textField('The callId read_company_calls gives') },
			['organisationId', 'callId']
		),
		run: readOneCall
	},
	{
		name: 'read_company_weekly_call_review',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "a company's calls over one week, Monday to Sunday UK time: how many, urgent calls, calls needing a call back, sales and noise, and who callers asked for",
		guidance: `${callGuidance} The review never names a caller's number. Leave the week out for the last full week, read each Monday.`,
		inputSchema: objectSchema(
			{ organisationId: organisationIdField, week: textField('Any date in the week to review, such as 2026-11-30; left out, the last full week') },
			['organisationId']
		),
		run: readWeekReview
	}
];
