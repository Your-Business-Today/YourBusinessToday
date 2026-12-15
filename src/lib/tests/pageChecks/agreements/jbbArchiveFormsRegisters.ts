import { jbbArchiveFormRegistersHolding } from '../madeUp/madeUpJbbArchiveFormsRegisters';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const registersAreOnlyRead = 'The registers are as the portal kept them; nothing is recorded, accepted, closed or sent from here.';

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
	madeUp: jbbArchiveFormRegistersHolding,
	mustShow,
	mustOffer: [],
	rowsAreOnlyRead: registersAreOnlyRead
});

export const jbbArchiveRightToWorkAgreement: PageAgreement = {
	route: '/archive/jbb/forms/right-to-work',
	agreed:
		'The right to work register as the portal showed it on the day the export was built: each check, its expiry and outcome, ' +
		"what was missing and the register's line on what needed a look, with the evidence named but never opened and share codes never shown.",
	visits: [
		formsVisit('the people still engaged', '/archive/jbb/forms/right-to-work', [
			'Made-up Sam Field',
			'reference kept, not shown',
			'Late check, no statutory excuse for the period before this date',
			'20 Jan 2027 · 41d left',
			'Evidence: made-up-share-code-result.pdf',
			'Not finished',
			'no checker named, evidence not filed',
			'1 check not finished · 1 expiring or expired · 1 late check'
		]),
		formsVisit('the people who had left', '/archive/jbb/forms/right-to-work?show=left', ['Made-up Kit Moss', 'Do not start']),
		awaitingVisit('/archive/jbb/forms/right-to-work')
	]
};

export const jbbArchiveTrainingAgreement: PageAgreement = {
	route: '/archive/jbb/forms/training',
	agreed:
		'The training register as the portal showed it: each certificate by its expiry, where it stood on the day the export was built, ' +
		'how often the renewal was asked for, and the stored certificate opened where the export kept it.',
	visits: [
		formsVisit('the certificates needing renewal', '/archive/jbb/forms/training', ['CSCS card', 'Expired', 'First aid at work', 'Expiring soon', '2× · 25 Nov 2026']),
		formsVisit('every certificate', '/archive/jbb/forms/training?show=all', ['Asbestos awareness', 'Valid', 'PASMA', 'Ended']),
		awaitingVisit('/archive/jbb/forms/training')
	]
};

export const jbbArchiveWorkstationsAgreement: PageAgreement = {
	route: '/archive/jbb/forms/workstations',
	agreed: 'Every NO from the workstation assessments as the portal showed it, open first, with what was done about each one fixed or accepted.',
	visits: [
		formsVisit('the open actions', '/archive/jbb/forms/workstations', ['Made-up Sam Field', 'Office desk', 'Get a footrest', 'Open', 'The assessment']),
		formsVisit('the actions fixed or accepted', '/archive/jbb/forms/workstations?show=closed', ['Raise the screen to eye level', 'Fixed', 'Riser fitted']),
		awaitingVisit('/archive/jbb/forms/workstations')
	]
};
