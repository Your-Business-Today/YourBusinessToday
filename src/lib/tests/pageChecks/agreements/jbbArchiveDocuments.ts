import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveDocumentsHolding, jbbArchiveNoDocumentsHolding, madeUpDocumentId } from '../madeUp/madeUpJbbArchiveDocuments';
import type { PageAgreement } from './pageAgreement';

const documentsAddress = `/archive/jbb/projects/${alderRowId}/documents`;
const keptAsItWas = 'Each document and revision is kept as it was, to be read and opened, never uploaded, approved or deleted.';

export const jbbArchiveDocumentsAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/documents',
	agreed:
		"A project's document register as the portal kept it: every folder and sub-folder with its documents, each with its code, title, latest file, " +
		'latest approved revision, how many revisions wait or were archived, whether the latest was extracted and analysed, and when it was added.',
	visits: [
		{
			name: 'the register in its folders',
			address: documentsAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveDocumentsHolding,
			mustShow: ['Document register', '2 documents', 'Made-up Architectural', 'Made-up Plans', 'MU-A-100', 'Made-up ground floor plan', 'Rev A', '1 pending', 'Ungrouped', 'made-up-drainage-report.pdf'],
			mustOffer: ['MU-A-100', 'All documents'],
			rowsAreOnlyRead: keptAsItWas
		},
		{
			name: 'a project with no documents',
			address: documentsAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: jbbArchiveNoDocumentsHolding,
			mustShow: ['Document register', 'No documents uploaded yet.'],
			mustOffer: ['All documents'],
			rowsAreOnlyRead: keptAsItWas
		}
	]
};

export const jbbArchiveDocumentAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/documents/[documentId]',
	agreed: 'One document with its revisions newest first, each file opening from the archive, and the data the portal read off its latest sheet.',
	visits: [
		{
			name: 'one document with two revisions',
			address: `${documentsAddress}/${madeUpDocumentId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveDocumentsHolding,
			mustShow: ['Made-up ground floor plan', 'Rev B', 'Unapproved', 'Rev A', 'Approved · latest', 'from architect@made-up.example', 'Revision history', 'Extracted data'],
			mustOffer: ['← Back to register', 'made-up-ground-floor-plan-rev-b.pdf'],
			rowsAreOnlyRead: keptAsItWas
		}
	]
};
