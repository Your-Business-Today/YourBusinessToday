import { approachPictureLimits, isPictureType, pictureRefusals, pictureTypes, readPictureWording, widestDrawn } from '$lib/data/approaches/approachPicture';
import { grantPictureUpload } from '$lib/server/approaches/pictures/pictureFiles';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { objectSchema, readText, textField } from '../actionTypes';
import { placePicture, takeOutPicture } from '$lib/server/approaches/pictures/placePicture';
import { postedViaChannels } from '$lib/data/conversationTurn';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const { largestBytes, narrowest, widest, longestWords, longestLink } = approachPictureLimits;
const largestKilobytes = largestBytes / 1024;
const companyNumberField = textField('The firm’s company number, as read_pipeline gives it');

/** The one picture an approach email can carry, put on and taken off as the Pipeline card's Picture form does it. */
export const approachPictureActions: McpAction[] = [
	{
		name: 'grant_approach_picture_upload',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'open the link one picture for an approach email is sent to: a still or a short GIF of something we built; it changes no email',
		guidance:
			`The picture is a PNG, JPEG or GIF of at most ${largestKilobytes} KB, ${narrowest} to ${widest} pixels wide, about ${widestDrawn} at best. Show no client’s name and no real figures. ` +
			'Send its bytes to the link with one HTTP PUT whose content-type is the mimeType given, then call place_approach_picture for each email that carries it: one upload serves any number of them.',
		inputSchema: objectSchema({ mimeType: { type: 'string', enum: pictureTypes, description: 'What kind of picture the file is' } }, ['mimeType']),
		run: async (caller, input) => grantUpload(caller, readText(input, 'mimeType'))
	},
	{
		name: 'place_approach_picture',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'put one picture, opening one page on yourbusiness.today, on the email waiting to go to a firm, above its sign-off, in place of any it had; it sends nothing',
		guidance:
			'Only when a person asks for it. An email with a picture goes as a page beside its plain text, and is likelier to be filed as a promotion or junk than plain text alone, ' +
			'so try it as its own test round against plain text. A lined up email stands down and is lined up again by a person. Show the person the email with read_pipeline for the firm.',
		inputSchema: objectSchema(
			{
				companyNumber: companyNumberField,
				picture: textField('The picture, as grant_approach_picture_upload or read_pipeline for a firm names it'),
				words: textField(`What the picture shows, at most ${longestWords} characters: read where pictures are blocked, and the words of the link beneath it`),
				link: textField(`The page on https://yourbusiness.today it opens, at most ${longestLink} characters`)
			},
			['companyNumber', 'picture', 'words', 'link']
		),
		run: async (caller, input) => place(caller, input)
	},
	{
		name: 'take_out_approach_picture',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'take the picture and its link off the email waiting to go to a firm, so it goes as plain text alone; it sends nothing',
		guidance: 'A lined up email stands down and is lined up again by a person.',
		inputSchema: objectSchema({ companyNumber: companyNumberField }, ['companyNumber']),
		run: async (caller, input) => takeOut(caller, input)
	}
];

async function grantUpload(caller: McpCaller, mimeType: string): Promise<string> {
	if (!isPictureType(mimeType)) return pictureRefusals.type;
	const { file, uploadUrl } = await grantPictureUpload(caller.supabase, mimeType);
	return `PUT the picture’s bytes to ${uploadUrl} with content-type ${mimeType}, then call place_approach_picture with picture ${file}.`;
}

async function place(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const companyNumber = normaliseCompanyNumber(readText(input, 'companyNumber'));
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const wording = readPictureWording(readText(input, 'words'), readText(input, 'link'));
	if (typeof wording === 'string') return wording;
	const speaker = { accountId: caller.accountId, postedVia: postedViaChannels.claude };
	const placed = await placePicture(caller.supabase, companyNumber, { ...wording, file: readText(input, 'picture') }, speaker);
	return typeof placed === 'string' ? placed : placed.said;
}

async function takeOut(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const companyNumber = normaliseCompanyNumber(readText(input, 'companyNumber'));
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const speaker = { accountId: caller.accountId, postedVia: postedViaChannels.claude };
	const takenOut = await takeOutPicture(caller.supabase, companyNumber, speaker);
	return typeof takenOut === 'string' ? takenOut : takenOut.said;
}
