import type { KeptRow } from '../financials/financialsExport';
import type { StaffNames } from './staffNames';
import { auditEntriesOf, requestEntriesOf, siteInstructionEntriesOf, variationEntriesOf, type ActivityEntry } from './activitySources';
import { claimEntriesOf } from './claimEntries';
import { feedDayOf, feedMomentOf, instantOf } from './ukMoments';

/** One line of a project's activity as the portal's feed wrote it: "04/11 Jeremy: marked On hold". */
export type ActivityLine = { key: string; day: string; moment: string; who: string; what: string };

/** The export's rows a project's activity is read from. */
export type ActivityRecords = {
	project: KeptRow;
	auditEvents: KeptRow[];
	requests: KeptRow[];
	variations: KeptRow[];
	siteInstructions: KeptRow[];
	claims: KeptRow[];
};

/** Everything recorded on a project, newest first, its people named as the portal named them. */
export function projectActivityOf(records: ActivityRecords, staffNames: StaffNames): ActivityLine[] {
	const { project } = records;
	const settingUp: ActivityEntry = { key: 'project-set-up', at: project.CreatedAt ?? '', stamp: '', what: 'set up the project' };
	const entries = [
		settingUp,
		...auditEntriesOf(records.auditEvents),
		...requestEntriesOf(records.requests),
		...variationEntriesOf(records.variations),
		...siteInstructionEntriesOf(records.siteInstructions),
		...claimEntriesOf(records.claims)
	];
	const dated = entries.filter((entry) => instantOf(entry.at) !== null);
	const newestFirst = dated.sort((first, second) => (instantOf(second.at) ?? 0) - (instantOf(first.at) ?? 0));
	return newestFirst.map((entry) => ({ key: entry.key, day: feedDayOf(entry.at), moment: feedMomentOf(entry.at), who: staffNames(entry.stamp), what: entry.what }));
}
