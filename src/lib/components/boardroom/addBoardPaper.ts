import { actionResultTypes } from '$lib/client/actionResultTypes';
import { failureFrom, postAction, uploadOutcomeStatuses, uploadThroughSignedLink } from '$lib/components/projects/uploadThroughSignedLink';
import { boardPaperFields } from '$lib/data/boardPaperForm';

const addPaperAction = '?/addPaper';
const paperUploadActions = { grant: addPaperAction, record: '?/recordPaper', idField: boardPaperFields.paperId };
const noteOrFile = 'Write a note or choose a file, one or the other.';
const couldNotBeKept = 'The paper could not be kept. Try again.';

/** A paper as typed on the page: its item, its title, and the note or the file it holds. */
export type TypedPaper = { itemNumber: number; title: string; note: string; file: File | null };

/** Keeps the note at once, or sends the file through a signed link and records it; answers why not, or null when it is kept. */
export async function addBoardPaper(paper: TypedPaper): Promise<string | null> {
	const { file, note, title } = paper;
	const hasNote = note.trim() !== '';
	const hasFile = file !== null;
	if (hasNote === hasFile) return noteOrFile;
	const fields = { itemNumber: String(paper.itemNumber), title, note };
	if (file !== null) return sendPaperFile(file, fields);
	const result = await postAction(addPaperAction, fields);
	if (result.type === actionResultTypes.success) return null;
	const failure = failureFrom(result, couldNotBeKept);
	return failure.message;
}

async function sendPaperFile(file: File, fields: Record<string, string>): Promise<string | null> {
	const outcome = await uploadThroughSignedLink(file, paperUploadActions, fields);
	return outcome.status === uploadOutcomeStatuses.failed ? outcome.message : null;
}
