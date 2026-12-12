import { madeUpProjectId, projectHolding, taskRow } from '../madeUp/madeUpProject';
import { dateDaysAgo } from '../madeUp/madeUpFollowUps';
import type { PageAgreement } from './pageAgreement';

const address = `/projects/${madeUpProjectId}/deploys`;
const lastDeploy = `${dateDaysAgo(1)}T00:00:12+00:00`;
const deployBefore = `${dateDaysAgo(4)}T00:00:09+00:00`;

const liveTasks = [
	taskRow({ title: 'A surveyor sees the weekly cashflow grid', liveAt: lastDeploy, createdAt: deployBefore }),
	taskRow({ title: 'FIX: invoice total is rounded up', liveAt: lastDeploy, createdAt: `${dateDaysAgo(3)}T10:00:00+00:00` }),
	taskRow({ title: 'A client contact downloads their statement', liveAt: deployBefore, createdAt: `${dateDaysAgo(9)}T10:00:00+00:00` })
];

export const projectDeploysAgreement: PageAgreement = {
	route: '/projects/[projectId]/deploys',
	agreed:
		'Every deploy of the project, newest first: when it went live, how many tasks it carried, how many fixes were raised afterwards, and each task it carried as a link to it.',
	visits: [
		{
			name: 'with two deploys',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => projectHolding(liveTasks),
			mustShow: [
				'Deployments',
				'2 tasks · no fixes raised afterwards',
				'1 task · 1 fix raised afterwards',
				'A surveyor sees the weekly cashflow grid'
			],
			mustOffer: ['A surveyor sees the weekly cashflow grid', 'FIX: invoice total is rounded up']
		},
		{
			name: 'with nothing live yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => projectHolding([]),
			mustShow: ['Deployments', 'No deploy has carried a task live yet.'],
			mustOffer: ['Staged']
		}
	]
};
