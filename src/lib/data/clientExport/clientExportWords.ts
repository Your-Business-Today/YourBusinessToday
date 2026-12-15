import { businessBrainFileLimits } from '$lib/data/businessBrainFileRules';

const megabyte = 1024 * 1024;
const largestMegabytes = businessBrainFileLimits.largestByteCount / megabyte;

/** The first line of the prompt a business runs in its own Claude when it cannot connect ours. */
export const exportPromptOpening = 'Write up how my business works, for Your Business Today.';

/**
 * The prompt a business with no connector runs in its own Claude. It asks for one document Your Business Today can
 * map the business from, and tells every statement to say whether it was read from a system or told by the person.
 */
export const exportPrompt = [
	exportPromptOpening,
	'',
	'Read what you can reach here first: the tools I have connected, the files in this project and our earlier chats.',
	'Read only. Then ask me, a few questions at a time, only for what you could not find.',
	'',
	'Write one document in plain English with these headings:',
	'1. The business: what we sell, who buys it, and how many of us there are.',
	'2. The people: each role, and what that person is responsible for.',
	'3. The work, step by step, from a new enquiry to being paid: for each step, who does it, what they start from,',
	'   what they produce, and the system or tool they do it in.',
	'4. The systems we use, and what each one holds.',
	'5. What goes wrong, takes too long or is done twice.',
	'6. What you could not find out.',
	'',
	'After each statement say where it came from: the system you read it in, or "told by" and my name.',
	'Leave out passwords, bank details and anything personal about a named customer or member of staff.',
	'Give me the document as one file to download.'
].join('\n');

export const clientExportWords = {
	title: 'Send an export',
	introduction:
		'If you cannot connect your Claude to Your Business Today, your own Claude can write up how your business works and you send us the file here. We map your business from it.',
	promptTitle: '1. Run this in your own Claude',
	promptNote: 'Paste it into a new chat in the Claude you already use, with your own tools connected. It reads, asks you what it could not find, and gives you one file.',
	sendTitle: '2. Send us the file',
	sendNote: `One file at a time, up to ${largestMegabytes} MB. It is kept with your business's own records and read only to map your business.`,
	send: 'Send the file',
	sending: 'Sending…',
	sent: 'Sent. We will map your business from it.',
	sentTitle: 'What you have sent',
	nothingSent: 'Nothing has been sent yet.',
	chooseFile: 'Choose the file your Claude gave you.',
	tooLarge: `That file is larger than ${largestMegabytes} MB. Ask your Claude for the write-up as a text or Word document.`,
	connectInstead: 'Connect your Claude instead'
} as const;

export const clientExportRefusals = {
	heldUntilFirstTerms:
		"Your export can be sent once your business has accepted Your Business Today's first terms. Ask us for the link; the person who accepts opens it and says yes. Nothing was sent.",
	notSetUpYet: 'Your business is not set up to receive files yet. Ask us and we will set it up. Nothing was sent.',
	notYourUpload: 'That upload was not started from your login. Nothing was kept.',
	notArrived: 'The file did not arrive. Send it again.'
} as const;
