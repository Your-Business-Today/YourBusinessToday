import { numberOf } from '../labour/labourFigures';
import { keptDateOf } from '../variations/variationReadings';

/** The kind of content tagged for marketing, by the number the export keeps. */
export const MarketingContentKinds = { progressUpdate: '0', progressPhoto: '1', programmeTask: '2' } as const;

/** What a tagged piece of content was called and the line under it, as the Marketing page described it. */
export type ContentDescription = { title: string; detail: string };

/** The kept rows a tagged piece of content is described from. */
export type ContentSources = {
	updates: Record<string, string>[];
	photos: Record<string, string>[];
	tasks: Record<string, string>[];
};

const kindNames: Record<string, string> = { '0': 'Progress update', '1': 'Progress photo', '2': 'Programme milestone' };
const noLongerKept = 'No longer in the portal';
const complete = 100;

/** Each tagged piece of content's description, by its content id, read from the kept updates, photos and programme tasks. */
export function contentDescriptionsOf({ updates, photos, tasks }: ContentSources): Map<string, ContentDescription> {
	const descriptions = new Map<string, ContentDescription>();
	const updateTitles = new Map(updates.map((update) => [update.ProgressUpdateId ?? '', update.Title ?? '']));
	for (const update of updates) descriptions.set(update.ProgressUpdateId ?? '', { title: update.Title ?? '', detail: `Progress update, ${keptDateOf(workDayOf(update))}` });
	for (const photo of photos) {
		const updateTitle = updateTitles.get(photo.ProgressUpdateId ?? '') ?? '';
		descriptions.set(photo.ProgressPhotoId ?? '', { title: photo.FileName ?? '', detail: `Photo on ${updateTitle}` });
	}
	for (const task of tasks) descriptions.set(task.ProgrammeTaskId ?? '', { title: task.Title ?? '', detail: milestoneDetailOf(task) });
	return descriptions;
}

/** The description of content the portal no longer held when it was tagged and read. */
export function missingContentOf(kind: string): ContentDescription {
	return { title: kindNames[kind] ?? kind, detail: noLongerKept };
}

function workDayOf(update: Record<string, string>): string {
	const workDate = update.WorkDate ?? '';
	return workDate === '' ? (update.CreatedAt ?? '') : workDate;
}

function milestoneDetailOf(task: Record<string, string>): string {
	const plannedEnd = keptDateOf(task.PlannedEnd ?? '');
	const percent = numberOf(task.ProgressPercent);
	if (percent >= complete) return `Programme milestone, completed (planned ${plannedEnd})`;
	return `Programme milestone, ${Math.round(percent)}% complete, due ${plannedEnd}`;
}

