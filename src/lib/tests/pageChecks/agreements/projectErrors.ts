import { madeUpProjectId } from '../madeUp/madeUpProject';
import { madeUpErrorRows, projectWithErrors } from '../madeUp/madeUpProjectErrors';
import type { PageAgreement } from './pageAgreement';

const address = `/projects/${madeUpProjectId}/errors`;

export const projectErrorsAgreement: PageAgreement = {
	route: '/projects/[projectId]/errors',
	agreed:
		"The errors the project's own system reported, open first: what failed and where, how many times, when first and last seen, the release, the signed-in role and whether it is open or resolved; then the reporting key the system sends them with.",
	visits: [
		{
			name: 'with an open and a resolved error',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => projectWithErrors(madeUpErrorRows, true),
			mustShow: ['Errors', 'Timed out reading the valuation sheet', '/jobs/{id}/valuation', '14 times', 'Surveyor', 'Open', 'Resolved', 'Reporting key'],
			mustOffer: ['Make a new key'],
			rowsAreOnlyRead: 'An error log is read: marking an error resolved is the next chunk of the story, Notices and resolving.'
		},
		{
			name: 'with nothing reported yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => projectWithErrors([], false),
			mustShow: ['Errors', 'Nothing has been reported.', 'No key yet'],
			mustOffer: ['Make a key']
		}
	]
};
