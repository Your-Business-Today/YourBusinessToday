import { madeUpProjectId, projectHolding, taskRow } from '../madeUp/madeUpProject';
import { madeUpTogether } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const quoteTaskId = '88888888-8888-4888-8888-000000000950';

const quoteTask = {
	...taskRow({ title: 'Quotes carry the customer reference', liveAt: null, createdAt: '2026-12-10T09:00:00Z' }),
	id: quoteTaskId,
	details: 'A quote shows the reference the customer gave, under its number.',
	benefit: 'The customer finds the quote in their own records.',
	completion_percent: 100
};

export const projectTaskAgreement: PageAgreement = {
	route: '/projects/[projectId]/tasks/[taskId]',
	agreed: 'One task of a project: what it asks for, where it stands, its work log and its conversation, with the box to post a message named for anyone who cannot see it.',
	visits: [
		{
			name: 'a finished development task',
			address: `/projects/${madeUpProjectId}/tasks/${quoteTaskId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpTogether(projectHolding([quoteTask]), { functions: { account_directory: [] } }),
			mustShow: ['Quotes carry the customer reference', 'A quote shows the reference the customer gave'],
			mustOffer: ['Post']
		}
	]
};
