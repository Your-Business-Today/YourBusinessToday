import { emergencyFormId, jbbArchiveFormsHolding, toolboxTalkFormId } from '../madeUp/madeUpJbbArchiveForms';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const formsAreOnlyRead = 'The forms are as the portal kept them; nothing is handled, sent or chased from here.';
const receivedAddress = '/archive/jbb/forms';

const awaitingVisit = (address: string) => ({
	name: 'before the export has arrived',
	address,
	isSignedIn: true,
	isEmpty: true,
	madeUp: jbbArchiveAwaitingHolding,
	mustShow: ["The portal's export has not arrived yet"],
	mustOffer: ["Back to the archive's home"]
});

const formsVisit = (name: string, address: string, mustShow: string[]) => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveFormsHolding,
	mustShow,
	mustOffer: [],
	rowsAreOnlyRead: formsAreOnlyRead
});

export const jbbArchiveFormsAgreement: PageAgreement = {
	route: receivedAddress,
	agreed:
		'The forms the portal received, newest first, on its To handle, Handled and Everything chips, each with who sent it, where it was filed and how it came.',
	visits: [
		formsVisit('the forms still to handle', receivedAddress, ['Toolbox Talk Register', 'Emergency Contact Form', 'Made-up Sam Field']),
		formsVisit('every form', `${receivedAddress}?show=everything`, ['Toolbox Talk Register', 'Made-up Sam Field']),
		awaitingVisit(receivedAddress)
	]
};

export const jbbArchiveFormsSentAgreement: PageAgreement = {
	route: '/archive/jbb/forms/sent',
	agreed: 'The new starter packs and one-time links the portal sent, to whom, by whom, and where each got to.',
	visits: [
		formsVisit('the packs and links', '/archive/jbb/forms/sent', ['Made-up Alex Brook', 'Made-up Sam Field', 'Came back']),
		awaitingVisit('/archive/jbb/forms/sent')
	]
};

export const jbbArchiveFormFoldersAgreement: PageAgreement = {
	route: '/archive/jbb/forms/folders',
	agreed: 'The people, companies and sites the portal filed forms under, A–Z.',
	visits: [
		formsVisit('the folders', '/archive/jbb/forms/folders', ['Made-up Alder Row', 'Made-up Sam Field', 'Site', 'Person']),
		awaitingVisit('/archive/jbb/forms/folders')
	]
};

export const jbbArchiveFormSubmissionAgreement: PageAgreement = {
	route: '/archive/jbb/forms/received/[submissionId]',
	agreed:
		'One form as the office read it: its facts, every answer, registers as tables, the files that came with it where the archive may open them, ' +
		'and the answers the portal withheld still withheld.',
	visits: [
		formsVisit('a toolbox talk register', `${receivedAddress}/received/${toolboxTalkFormId}`, [
			'Toolbox Talk Register',
			'Made-up Pat Ash',
			'Made-up working at height',
			'made-up-register.jpg',
			'kept, but not opened here'
		]),
		formsVisit('an emergency contact form', `${receivedAddress}/received/${emergencyFormId}`, [
			'Made-up Robin Field',
			'Withheld, as the portal withheld it'
		])
	]
};

/** Every forms page, as the archive's list of agreements takes them. */
export const jbbArchiveFormsAgreements: PageAgreement[] = [
	jbbArchiveFormsAgreement,
	jbbArchiveFormsSentAgreement,
	jbbArchiveFormFoldersAgreement,
	jbbArchiveFormSubmissionAgreement
];
