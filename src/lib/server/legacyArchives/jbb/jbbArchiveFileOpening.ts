import { error, redirect } from '@sveltejs/kit';
import { LegacyArchiveFileLimits } from '$lib/legacyArchives/legacyArchiveLimits';
import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
import { isUuid } from '$lib/data/isUuid';
import { pieceOpenings, signPieceLink } from '../legacyArchivePieceLinks';
import { readArchivedFile } from '../supabaseArchiveFiles';
import { readArchiveById } from '../supabaseArchiveRows';
import { requireJbbArchiveReader } from './jbbArchiveReader';

type FileEvent = { locals: App.Locals; params: { pieceId: string }; url: URL };

const httpStatus = { seeOther: 303, notFound: 404 } as const;

/** Opens a file the Jewel BB archive kept, such as a progress photograph, through a link that expires within a minute. */
export async function openJbbArchiveFile(event: FileEvent): Promise<never> {
	const { locals, params, url } = event;
	await requireJbbArchiveReader(locals, url);
	const file = isUuid(params.pieceId) ? await readArchivedFile(locals.supabase, params.pieceId) : null;
	const archive = file === null ? null : await readArchiveById(locals.supabase, file.archiveId);
	if (file === null || archive === null || archive.projectId !== jbbArchiveSite.projectId) error(httpStatus.notFound, 'File not found');
	redirect(httpStatus.seeOther, await signPieceLink(locals.supabase, archive, file, pieceOpenings.open, LegacyArchiveFileLimits.clickThroughLinkSeconds));
}
