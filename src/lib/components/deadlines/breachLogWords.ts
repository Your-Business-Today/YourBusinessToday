import { breachDecisionLabels } from '$lib/data/dataBreaches/dataBreachRules';
import { decisionInForce, type BreachRecord } from '$lib/data/dataBreaches/dataBreach';
import { breachReportingRule } from '$lib/data/dataBreaches/breachReportingLaw';
import { hoursToTell, timeLeftToReport } from '$lib/data/dataBreaches/reportingDeadline';
import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
import type { BadgeTone } from '$lib/components/site/badgeTones';
import type { Crumb } from '$lib/components/workspace/projectCrumbs';

export const breachLogTitle = 'Breach log';
export const recordBreachTitle = 'Record a breach';
export const breachRecorded = 'Recorded on the breach log. The 72 hours for telling the ICO run from when it was found.';
export const correctionAdded = 'Correction added. The record as first written is kept beside it.';
export const decisionKept = 'Decision kept, with its reason.';
export const noBreachesMessage = 'No breach recorded. When personal data is lost, stolen, sent to the wrong person or reached by someone it should not be, record it here at once.';
export const breachLogKeepingRule = 'A breach record is never changed or deleted: a correction is added to it. Your Business Today tells the ICO nothing; the decision and the report are yours.';

export function breachLogIntroduction(organisationName: string): string {
	return `Every personal data breach at ${organisationName}, with the 72 hours for telling the ICO counted from when it was found. ${breachLogKeepingRule}`;
}

export function ruleCitationWords(): string {
	return `${breachReportingRule.rule}. Checked ${dayInWords(breachReportingRule.checkedOn)}.`;
}

function hoursAndMinutes(hours: number, minutes: number): string {
	return `${hours}h ${minutes}m`;
}

/** Where a breach stands: its decision when one is in force, else the time left to tell the ICO, or how long past. */
export function breachStandingWords(record: BreachRecord, now: Date): string {
	const decision = decisionInForce(record);
	if (decision?.toldIcoAt) return `${breachDecisionLabels.reported} ${hoursToTell(record.foundAt, decision.toldIcoAt)} hours after it was found`;
	if (decision !== null) return breachDecisionLabels[decision.decision];
	const left = timeLeftToReport(record.foundAt, now);
	const time = hoursAndMinutes(left.hours, left.minutes);
	return left.isOverdue ? `72 hours passed ${time} ago: decide now` : `${time} left to decide on telling the ICO`;
}

export function breachStandingTone(record: BreachRecord, now: Date): BadgeTone {
	if (decisionInForce(record) !== null) return 'neutral';
	return timeLeftToReport(record.foundAt, now).isOverdue ? 'negative' : 'warning';
}

/** The trail to a page under the breach log: the organisation, then the log. */
export function breachLogCrumbsFor(organisation: { id: string; name: string }): Crumb[] {
	return [...organisationCrumbsFor(organisation), { label: breachLogTitle, href: `/organisations/${organisation.id}/deadlines/breaches` }];
}
