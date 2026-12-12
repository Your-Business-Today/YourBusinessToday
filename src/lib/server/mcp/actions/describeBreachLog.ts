import { formatUkDayAndTime } from '$lib/data/britishDate';
import { breachDecisionLabels } from '$lib/data/dataBreaches/dataBreachRules';
import { icoBreachGuidanceUrl, breachReportingRule } from '$lib/data/dataBreaches/breachReportingLaw';
import { reportDueAt } from '$lib/data/dataBreaches/reportingDeadline';
import { breachLogKeepingRule, breachStandingWords, noBreachesMessage, ruleCitationWords } from '$lib/components/deadlines/breachLogWords';
import type { BreachRecord } from '$lib/data/dataBreaches/dataBreach';

const citation = `${ruleCitationWords()} Source: ${breachReportingRule.url}. The ICO's guidance: ${icoBreachGuidanceUrl}.`;

/** The breach log as the connector answers it: latest found first, each with its id and where telling the ICO stands. */
export function describeBreachLog(organisationName: string, records: BreachRecord[], now: Date): string {
	const lines = records.length === 0 ? [noBreachesMessage] : records.map((record) => `- Found ${formatUkDayAndTime(record.foundAt)}: ${record.whatHappened} (${breachStandingWords(record, now)}). breachId ${record.id}.`);
	return [`${organisationName}'s breach log, latest found first.`, ...lines, citation, breachLogKeepingRule].join('\n');
}

/** One breach in full: as recorded, every correction and decision in order, and where telling the ICO stands. */
export function describeBreachRecord(record: BreachRecord, now: Date): string {
	const corrections = record.corrections.map((added) => `- Correction ${formatUkDayAndTime(added.addedAt)} by ${added.addedByName}: ${added.correction}`);
	const decisions = record.decisions.map((decided) => `- ${breachDecisionLabels[decided.decision]}, decided ${formatUkDayAndTime(decided.decidedAt)} by ${decided.decidedByName}: ${decided.reason}`);
	return [
		`Breach ${record.id}, found ${formatUkDayAndTime(record.foundAt)}; the 72 hours run out ${formatUkDayAndTime(reportDueAt(record.foundAt))}.`,
		`Telling the ICO: ${breachStandingWords(record, now)}.`,
		`What happened: ${record.whatHappened}`,
		`Who is affected: ${record.whoIsAffected}`,
		`Recorded ${formatUkDayAndTime(record.recordedAt)} by ${record.recordedByName}.`,
		...corrections,
		...decisions,
		citation
	].join('\n');
}
