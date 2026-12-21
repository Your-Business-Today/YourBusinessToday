import { shortHangUpSeconds } from '$lib/data/phoneLines/alerts/callFailures';
import { failurePeriodQueryKeys } from '$lib/data/phoneLines/alerts/failurePeriod';
import { readCallFailureSummary, type CallFailureReading } from '$lib/server/phoneLines/alerts/readCallFailureSummary';
import { objectSchema, readOptionalText, readText, textField, type McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import { callGuidance, companyReadBy } from './companyCallActions';
import { organisationIdField } from './organisationDetailsFields';

function describeFailures(companyName: string, reading: CallFailureReading): string {
	const { period, summary, gaps } = reading;
	const { overview } = summary;
	const rate = overview.failurePercent === null ? 'n/a' : `${overview.failurePercent}%`;
	const kinds = summary.kinds.map((kind) => `- ${kind.endedReason}: ${kind.count} on line ${kind.lineCodes.join(', ')}, last ${kind.lastSeenAt}`);
	const gapLines = gaps.map((gap) => `- Not fetched, ${gap.from} to ${gap.to}: ${gap.reason}`);
	return [
		`${companyName}'s calls, ${period.firstDay} to ${period.lastDay} (UK):`,
		`${overview.calls} calls, ${overview.normal} normal, ${overview.failed} failed (${rate}); median ${overview.medianSeconds ?? 'n/a'} s; ${overview.emptyTranscripts} with nothing said; ${overview.shortHangUps} hung up within ${shortHangUpSeconds} s.`,
		summary.kinds.length === 0 ? 'No call failed.' : 'How calls failed:',
		...kinds,
		...gapLines
	].join('\n');
}

async function readFailures(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const firstDay = readOptionalText(input, failurePeriodQueryKeys.firstDay);
	const lastDay = readOptionalText(input, failurePeriodQueryKeys.lastDay);
	const reading = await readCallFailureSummary(caller.supabase, organisation.id, firstDay, lastDay);
	return typeof reading === 'string' ? reading : describeFailures(organisation.name, reading);
}

export const companyCallFailureActions: McpAction[] = [
	{
		name: 'read_company_call_failures',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "a company's calls over some days sorted into normal and failed, with each way they failed, on which lines and when last",
		guidance: `${callGuidance} A call failed when it ended any way but as designed. The line's mailbox is emailed the same day a call fails or a line takes no call all working day.`,
		inputSchema: objectSchema(
			{
				organisationId: organisationIdField,
				[failurePeriodQueryKeys.firstDay]: textField('The first day, such as 2026-11-01; left out, thirty days before the last'),
				[failurePeriodQueryKeys.lastDay]: textField('The last day, such as 2026-11-30; left out, today')
			},
			['organisationId']
		),
		run: readFailures
	}
];
