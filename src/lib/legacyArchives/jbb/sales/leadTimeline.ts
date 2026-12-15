import { formatBritishDate } from '$lib/data/britishDate';
import { ActivityKinds, activityKindClassesOf, activityKindNameOf } from './activityWords';

/** One touch on a lead as its timeline showed it. */
export type LeadActivity = {
	activityId: string;
	leadId: string;
	kind: string;
	kindName: string;
	kindClasses: string;
	summary: string;
	occurredAt: string;
	recordedByEmail: string;
};

/** The lead's next planned action, read off its timeline as the pipeline read it. */
export type NextAction = { summary: string; dueAt: string; isOverdue: boolean };

const kindsThatDoNothing: readonly string[] = [ActivityKinds.nextAction, ActivityKinds.directorsTold];
const isoDayLength = 10;

/** A timeline entry from its kept row. */
export function leadActivityOf(fields: Record<string, string>): LeadActivity {
	const kind = fields.Kind ?? '';
	return {
		activityId: fields.LeadActivityId ?? '',
		leadId: fields.LeadId ?? '',
		kind,
		kindName: activityKindNameOf(kind),
		kindClasses: activityKindClassesOf(kind),
		summary: fields.Summary ?? '',
		occurredAt: fields.OccurredAt ?? '',
		recordedByEmail: fields.RecordedByEmail ?? ''
	};
}

/** A lead's timeline, newest first. */
export function timelineInOrder(activities: LeadActivity[]): LeadActivity[] {
	return [...activities].sort((first, second) => Date.parse(second.occurredAt) - Date.parse(first.occurredAt));
}

/** The earliest planned action nothing has yet been done on, overdue once its day had passed when the export was taken. */
export function nextActionOf(activities: LeadActivity[], exportBuiltAt: string): NextAction | null {
	const waiting = activities
		.filter(({ kind }) => kind === ActivityKinds.nextAction)
		.filter((planned) => !isCarriedOut(planned, activities))
		.sort((first, second) => Date.parse(first.occurredAt) - Date.parse(second.occurredAt));
	const [earliest] = waiting;
	if (earliest === undefined) return null;
	return { summary: earliest.summary, dueAt: earliest.occurredAt, isOverdue: dayOf(earliest.occurredAt) < dayOf(exportBuiltAt) };
}

/** The words a pipeline card gave its next action. */
export function nextActionTextOf(nextAction: NextAction | null): string {
	if (nextAction === null) return 'Nothing planned';
	const day = formatBritishDate(nextAction.dueAt);
	const due = nextAction.isOverdue ? `overdue since ${day}` : `due ${day}`;
	return `${nextAction.summary} · ${due}`;
}

function isCarriedOut(planned: LeadActivity, activities: LeadActivity[]): boolean {
	const plannedDay = dayOf(planned.occurredAt);
	return activities.some((activity) => !kindsThatDoNothing.includes(activity.kind) && dayOf(activity.occurredAt) >= plannedDay);
}

function dayOf(moment: string): string {
	const parsed = Date.parse(moment);
	if (Number.isNaN(parsed)) return '';
	return new Date(parsed).toISOString().slice(0, isoDayLength);
}
