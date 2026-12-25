import type { SupabaseClient } from '@supabase/supabase-js';
import { boardroomPapersBucket } from './boardroomPaperStorage';
import { getBoardroomPaper } from './getBoardroomPapers';
import { claimArrivedFile } from '$lib/server/storage/claimArrivedFile';
import { measureStoredFile } from '$lib/server/storage/measureStoredFile';
import { hasExpired } from '$lib/data/expiry';
import { boardPaperRefusals } from '$lib/data/boardroomPaperRules';
import { isFilePaper, type BoardroomFilePaper } from '$lib/data/boardroomPaper';
import { filePaperRecorded, paperAlreadyRecorded, paperLinkLapsed, paperNotArrived } from '$lib/data/describeBoardroomPaper';
import { kept, refused, type SeatAnswer } from './seatAnswer';
import type { MeetingCaller } from './callBoardroomMeeting';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

function nothingArrived(paper: BoardroomFilePaper, now: Date): SeatAnswer {
	const hasLapsed = hasExpired(paper.expiresAt ?? paper.createdAt, now);
	return refused(hasLapsed ? paperLinkLapsed : paperNotArrived);
}

function alreadyRecorded(paper: BoardroomFilePaper): SeatAnswer {
	return kept(paperAlreadyRecorded(paper));
}

async function recordArrival(supabase: SupabaseClient, paper: BoardroomFilePaper, now: Date): Promise<SeatAnswer> {
	const byteCount = await measureStoredFile(supabase, boardroomPapersBucket, paper.storagePath);
	if (byteCount === null) return nothingArrived(paper, now);
	const isClaimed = await claimArrivedFile(supabase, 'boardroom_agenda_papers', paper.id, byteCount, now);
	if (!isClaimed) return alreadyRecorded(paper);
	return kept(filePaperRecorded(paper, byteCount));
}

/**
 * Keep the file that arrived at a link this director was granted, at the size that actually arrived.
 * A file that arrived is always kept, however late it is recorded; nothing here deletes one.
 */
export async function recordBoardroomPaperUpload(
	supabase: SupabaseClient,
	organisation: Organisation,
	paperId: string,
	caller: MeetingCaller
): Promise<SeatAnswer> {
	const paper = await getBoardroomPaper(supabase, organisation.id, paperId);
	const isTheirs = paper !== null && paper.addedBy === caller.accountId;
	if (!isTheirs || !isFilePaper(paper)) return refused(boardPaperRefusals.noSuchUpload);
	if (paper.recordedAt !== null) return alreadyRecorded(paper);
	return recordArrival(supabase, paper, caller.now);
}
