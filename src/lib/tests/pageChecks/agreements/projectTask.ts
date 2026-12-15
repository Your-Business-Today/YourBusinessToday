import { madeUpProjectId, projectHolding, taskRow } from '../madeUp/madeUpProject';
import { madeUpTogether } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const quoteTask = {
	...taskRow({ title: 'Quotes carry the customer reference', liveAt: null, createdAt: '2026-12-10T09:00:00Z' }),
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
			address: `/projects/${madeUpProjectId}/tasks/${quoteTask.id}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpTogether(projectHolding([quoteTask]), { functions: { account_directory: [] } }),
			mustShow: ['Quotes carry the customer reference', 'A quote shows the reference the customer gave'],
			mustOffer: ['Post']
		}
	]
};
