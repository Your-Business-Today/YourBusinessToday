import { describeByteCount } from '$lib/data/taskAttachmentRules';
import { legacyUploadLinkLifetimeHours } from '$lib/legacyArchives/legacyArchiveLimits';
import type { ArchiveCounts } from '$lib/server/legacyArchives/legacyArchiveStore';
import type { LegacyArchive } from '$lib/server/legacyArchives/legacyArchiveRecord';

export const legacyArchiveActionNames = {
	start: 'start_legacy_archive',
	grant: 'grant_legacy_archive_uploads',
	record: 'record_legacy_archive_arrivals',
	finish: 'finish_legacy_archive',
	load: 'load_legacy_archive_rows'
} as const;

export const scriptPlace = 'tools/legacy_archive in the Your-Business-Today/YourBusinessToday repository';

export const noReachableArchive = `No legacy archive on a project you are on has that id. Call ${legacyArchiveActionNames.start} for the export to find it.`;

/** The script command that runs on the person's own machine, over the unzipped export. */
export function scriptCommand(subcommand: string, link: string): string {
	return `python3 tools/legacy_archive ${subcommand} <the unzipped export folder> "${link}"`;
}

/** What the archive declares and how much has arrived, in one line. */
export function describeCounts(counts: ArchiveCounts): string {
	const declared = `${counts.tables} tables (${counts.rows} rows), ${counts.files} files and ${counts.sqlFiles} SQL files, ${describeByteCount(counts.bytes)}`;
	return `It declares ${declared}: ${counts.arrived} pieces arrived, ${counts.waiting} waiting.`;
}

/** The archive named by what it keeps, with its id. */
export function describeArchive(archive: LegacyArchive): string {
	return `the archive of ${archive.sourceSystem}'s export ${archive.exportReference} (archive id ${archive.id})`;
}

/** What starting found, and the manifest link while the archive waits for its manifest. */
export function describeStart(archive: LegacyArchive, isNew: boolean, manifestUploadUrl: string | null): string {
	const opening = isNew ? `Began ${describeArchive(archive)}.` : `Found ${describeArchive(archive)}, begun before, so nothing new was added.`;
	if (manifestUploadUrl === null) {
		return `${opening} Its pieces are laid out: call ${legacyArchiveActionNames.grant} with archiveId ${archive.id} for links to send what has not arrived.`;
	}
	return [
		opening,
		`Send what the export declares, from the script in ${scriptPlace}, run on the machine holding the unzipped export ` +
			`(the link is used once within ${legacyUploadLinkLifetimeHours} hours):`,
		scriptCommand('manifest', manifestUploadUrl),
		`Then call ${legacyArchiveActionNames.grant} with archiveId ${archive.id}.`
	].join('\n');
}
