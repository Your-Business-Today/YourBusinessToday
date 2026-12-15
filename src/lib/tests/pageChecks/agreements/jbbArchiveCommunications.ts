import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import { jbbArchiveCommunicationsHolding } from '../madeUp/madeUpJbbArchiveCommunications';
import type { PageAgreement } from './pageAgreement';

const keptAsItWas = 'Each record is kept as it was, to be read and never changed; nothing is sent, filed or edited from here.';
const communicationsAddress = `/archive/jbb/projects/${alderRowId}/communications`;

const awaitingVisit = (address: string) => ({
	name: 'before the export has arrived',
	address,
	isSignedIn: true,
	isEmpty: true,
	madeUp: jbbArchiveAwaitingHolding,
	mustShow: ["The portal's export has not arrived yet"],
	mustOffer: ["Back to the archive's home"]
});

const keptVisit = (name: string, address: string, mustShow: string[], mustOffer: string[] = []) => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveCommunicationsHolding,
	mustShow,
	mustOffer,
	rowsAreOnlyRead: keptAsItWas
});

export const jbbArchiveProjectCommunicationsAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/communications',
	agreed: "A project's Communications tab as the export kept it: every email filed to one of its records, newest first, by pathway, with the records it fed.",
	visits: [
		keptVisit('every pathway', communicationsAddress, ['Alder Row: Communications', 'RFI-001', 'Record linked', 'Made-up reply sent to the architect.'], ['RFI-001']),
		keptVisit('the client pathway', `${communicationsAddress}?pathway=Client`, ['RFI-001', 'Client'])
	]
};

export const jbbArchiveFamilyCommunicationsAgreement: PageAgreement = {
	route: '/archive/jbb/subcontractors/communications/[[category]]',
	agreed: 'The Subcontractor folder\'s Communications page: every email filed as subcontractor correspondence, narrowed by category.',
	visits: [
		keptVisit('every category', '/archive/jbb/subcontractors/communications', ['Communications', 'SubComms-Chase', 'Chaser', 'Info request']),
		keptVisit('the chasers', '/archive/jbb/subcontractors/communications/chaser', ['SubComms-Chase', 'Made-up email linked to SubComms-Chase.']),
		awaitingVisit('/archive/jbb/subcontractors/communications')
	]
};

export const jbbArchiveSupplierCommunicationsAgreement: PageAgreement = {
	route: '/archive/jbb/suppliers/communications/[[category]]',
	agreed: "The Supplier folder's Communications page: every email filed as supplier correspondence, Materials and Finishes.",
	visits: [keptVisit('every category', '/archive/jbb/suppliers/communications', ['Supplier', 'SupComms-Fin', 'Materials', 'Finishes'])]
};

export const jbbArchiveInternalCommunicationsAgreement: PageAgreement = {
	route: '/archive/jbb/internal/communications/[[category]]',
	agreed: "The Internal folder's Communications page: every email filed as staff-to-staff correspondence.",
	visits: [
		{ ...keptVisit('nothing filed', '/archive/jbb/internal/communications', ['No internal communications were filed.']), isEmpty: true, mustOffer: ['All'] }
	]
};

export const jbbArchiveRegistersAgreement: PageAgreement = {
	route: '/archive/jbb/registers',
	agreed: 'The company registers as the portal listed them: each active insurance, subscription, van and trade account, with its dates flagged when lapsed or due inside 30 days of the export.',
	visits: [
		keptVisit('the insurances', '/archive/jbb/registers', ['Made-up public liability', 'Made-up Insurer', '£1,480', 'lapsed', '10 d']),
		keptVisit('the vans', '/archive/jbb/registers?kind=vans', ['Made-up Transit', 'MU21 VAN', '1 Jun 2027']),
		awaitingVisit('/archive/jbb/registers')
	]
};

export const jbbArchiveAuditTrailAgreement: PageAgreement = {
	route: '/archive/jbb/audit',
	agreed: 'The system audit trail as the portal recorded it: every event newest first, with who, what, the pathway, the record and the detail, narrowed by pathway, event and project.',
	visits: [
		keptVisit('every event', '/archive/jbb/audit', ['Audit trail', 'Cost centre recoded', 'Made-up line moved from MU-A to MU-B.', 'RFI-001'], ['RFI-001', 'Filter']),
		keptVisit('the subcontractor pathway', '/archive/jbb/audit?pathway=Subcontractor', ['SubComms-Chase']),
		awaitingVisit('/archive/jbb/audit')
	]
};

/** The communications, registers and audit trail pages, in the order the archive's menu lists them. */
export const jbbArchiveCommunicationsAgreements: PageAgreement[] = [
	jbbArchiveProjectCommunicationsAgreement,
	jbbArchiveFamilyCommunicationsAgreement,
	jbbArchiveSupplierCommunicationsAgreement,
	jbbArchiveInternalCommunicationsAgreement,
	jbbArchiveRegistersAgreement,
	jbbArchiveAuditTrailAgreement
];
