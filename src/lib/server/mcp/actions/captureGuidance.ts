import { capturePageKindLabels, capturePageKinds } from '$lib/data/captureRules';

const pageKindList = capturePageKinds.map((kind) => `${kind} (${capturePageKindLabels[kind]})`).join(', ');

/** How a staff member's Claude takes a screenshot about a prospect and keeps it on their record. */
export const recordCaptureGuidance =
	'For a screenshot the staff member hands you about a person or a company: a LinkedIn profile, ' +
	'a LinkedIn company page, a web page. LinkedIn comes in only this way, as a screenshot they ' +
	'supply: never fetch, read or scrape LinkedIn or anything behind a login yourself. Ask them to ' +
	'drop the screenshots in the upload box for the whole chat (show_chat_upload_box), then list ' +
	'them with list_held_uploads and look at each with read_held_upload. Find who it is about with ' +
	'find_person or list_people, and list_clients or read_client for a company, and give personId, ' +
	'clientId or both. ' +
	`pageKind is one of ${pageKindList}. Give pageAddress when the screenshot shows the page's ` +
	'address. whatItShows is one line, such as "Profile: headline, current role and career to 2015". ' +
	'Show the staff member what you will file before you file it. The screenshot is kept where it ' +
	'lies, under the person who added it, and shows on the person or lead page with who supplied it ' +
	'and when.';

export const listCapturesGuidance =
	'Every screenshot kept on a person or a lead, newest first, with the kind of page, its address ' +
	'where known, what it shows, who supplied it and when. Give personId or clientId.';
