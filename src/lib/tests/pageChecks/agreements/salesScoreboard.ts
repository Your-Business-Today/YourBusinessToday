import { madeUpFirmReadyToSend } from '../madeUp/madeUpPipeline';
import type { PageAgreement } from './pageAgreement';

export const salesScoreboardAgreement: PageAgreement = {
	route: '/clients/scoreboard',
	agreed: 'Last week down the sales journey: how many firms passed each step in the week and to date, who owns the step and which have stalled, the money invoiced outside Jewel, and who brought in what.',
	visits: [
		{
			name: 'one firm picked and nothing sent yet',
			address: '/clients/scoreboard',
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpFirmReadyToSend,
			mustShow: ['Scoreboard', 'Firms picked', 'Approaches sent', 'Stalled'],
			mustOffer: [],
			rowsAreOnlyRead: 'The scoreboard is a report of last week: each step is worked on the Pipeline.'
		}
	]
};
