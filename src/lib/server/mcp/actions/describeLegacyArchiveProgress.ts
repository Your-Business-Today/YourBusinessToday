import { legacyArchiveActionNames, describeArchive, describeCounts, scriptCommand } from './describeLegacyArchive';
import { legacyUploadLinkLifetimeHours } from '$lib/legacyArchives/legacyArchiveLimits';
import { finishings, type ArchiveFinishing } from '$lib/server/legacyArchives/finishLegacyArchive';
import type { ArrivalsReport } from '$lib/server/legacyArchives/recordLegacyArchiveArrivals';
import type { LegacyArchive } from '$lib/server/legacyArchives/legacyArchiveRecord';
import type { UploadsGranted } from '$lib/server/legacyArchives/grantLegacyArchiveUploads';

const { grant, record, finish, load } = legacyArchiveActionNames;

/** The one link to the list of upload links, the command that sends to them, and what to call next. */
export function describeGrant(archive: LegacyArchive, granted: UploadsGranted): string {
	if ('refusal' in granted) return granted.refusal;
	const counts = describeCounts(granted.counts);
	if (granted.sendingListUrl === null) return `Every piece has arrived. ${counts} Call ${finish} with archiveId ${archive.id}.`;
	return [
		`${granted.granted} upload links granted for ${describeArchive(archive)}, each used once within ${legacyUploadLinkLifetimeHours} hours. ${counts}`,
		'Send them with the script, which skips any piece that has already arrived:',
		scriptCommand('send', granted.sendingListUrl),
		`Then call ${record} with archiveId ${archive.id}, and ${grant} again while pieces are waiting.`
	].join('\n');
}

/** What recording the arrivals found, in a sentence for the Claude that sent them. */
export function describeArrivals(archive: LegacyArchive, report: ArrivalsReport): string {
	if ('refusal' in report) return report.refusal;
	const { recorded, mismatched, counts } = report;
	const notKept = mismatched.length === 0 ? '' : ` Arrived at a size the export does not declare, so not kept: ${mismatched.join(', ')}.`;
	const isAllArrived = counts.waiting === 0;
	const next = isAllArrived ? `Call ${finish} with archiveId ${archive.id}.` : `Call ${grant} for links to the pieces still waiting.`;
	return `${recorded} pieces recorded now.${notKept} ${describeCounts(counts)} ${next}`;
}

/** Whether the archive is finished, or which pieces it still waits for. */
export function describeFinishing(archive: LegacyArchive, finishing: ArchiveFinishing): string {
	if (finishing.status === finishings.notLaidOut) return `Nothing is laid out yet: call ${grant} with archiveId ${archive.id} once the manifest is sent.`;
	const counts = describeCounts(finishing.counts);
	if (finishing.status === finishings.alreadyFinished) return `${describeArchive(archive)} was finished already and reads complete. ${counts} ${loadNext(archive)}`;
	if (finishing.status === finishings.finished) return `Finished ${describeArchive(archive)}: it reads complete, and nothing adds to it from now. ${counts} ${loadNext(archive)}`;
	const { missing } = finishing;
	const { waiting } = finishing.counts;
	const more = waiting - missing.length;
	const andMore = more > 0 ? ` and ${more} more` : '';
	return `Not finished: still missing ${missing.join(', ')}${andMore}. ${counts} Send them with ${grant}, then ${record}.`;
}

function loadNext(archive: LegacyArchive): string {
	return `Call ${load} with archiveId ${archive.id} to load its tables' rows for reading on the project.`;
}
