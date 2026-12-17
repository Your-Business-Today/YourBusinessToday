import { ddbVideoIdPattern } from '$lib/data/ddb/ddbTranscript';
import { firstCharacter, isPastTheEnd, mostCharactersPerPart, partOf, partRefusals, readCharacterCount } from '$lib/data/ddb/transcriptPart';
import { findDdbTranscript, listDdbTranscripts } from '$lib/server/ddb/ddbTranscripts';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';

type TranscriptRequest = { videoId: string; offset: number; length: number };

const leastLength = 1;
const characterCountField = (description: string, minimum: number) => ({ type: 'integer', minimum, description });
const videoIdRefusal = 'videoId is the eleven-character YouTube video id list_ddb_transcripts gives, such as EBQS13cR9q4. Nothing was read.';

/** The stream and the part of its transcript asked for, or the refusal naming the input that does not fit. */
function validateTranscriptRequest(input: Record<string, unknown>): TranscriptRequest | string {
	const videoId = readText(input, 'videoId');
	if (!ddbVideoIdPattern.test(videoId)) return videoIdRefusal;
	const offset = readCharacterCount(input.offset, firstCharacter, firstCharacter);
	if (offset === null) return partRefusals.offset;
	const length = readCharacterCount(input.length, leastLength, mostCharactersPerPart);
	if (length === null || length > mostCharactersPerPart) return partRefusals.length;
	return { videoId, offset, length };
}

function readTranscriptPart({ videoId, offset, length }: TranscriptRequest) {
	const transcript = findDdbTranscript(videoId);
	if (transcript === null) return `DDB holds no transcript of video ${videoId}. list_ddb_transcripts names every one it holds.`;
	const { text, ...summary } = transcript;
	if (isPastTheEnd(text, offset)) return `The transcript of ${videoId} is ${text.length} characters long; offset ${offset} is past its end.`;
	return { data: { ...summary, ...partOf(text, offset, length) } };
}

export const ddbTranscriptActions: McpAction[] = [
	{
		name: 'list_ddb_transcripts',
		area: 'support',
		audience: 'admin',
		isWrite: false,
		summary: 'every Juno live stream DDB holds a transcript of: its videoId, title, when it streamed, its YouTube address and how many words were said',
		inputSchema: objectSchema({}),
		run: async () => ({ data: { transcripts: listDdbTranscripts() } })
	},
	{
		name: 'get_ddb_transcript',
		area: 'support',
		audience: 'admin',
		isWrite: false,
		summary:
			`what was said in one Juno live stream, a timestamped line at a time, a part of up to ${mostCharactersPerPart} characters at a time: ` +
			'the answer gives totalLength and nextOffset, the offset that reads the next part, null at the end',
		inputSchema: objectSchema(
			{
				videoId: textField('The YouTube video id of the stream, from list_ddb_transcripts, such as EBQS13cR9q4'),
				offset: characterCountField('Where the part starts, in characters from 0; leave out to start at the beginning', firstCharacter),
				length: characterCountField(`How many characters the part holds, 1 to ${mostCharactersPerPart}; leave out for ${mostCharactersPerPart}`, leastLength)
			},
			['videoId']
		),
		run: async (_caller, input) => {
			const request = validateTranscriptRequest(input);
			if (typeof request === 'string') return request;
			return readTranscriptPart(request);
		}
	}
];
