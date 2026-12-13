import { madeUpProjectId, projectHoldingWith, taskRow } from '../madeUp/madeUpProject';
import { dateDaysAgo } from '../madeUp/madeUpFollowUps';
import type { PageAgreement } from './pageAgreement';

const address = `/projects/${madeUpProjectId}/staged`;
const repositoryUrl = 'https://github.com/example/harbour-lane-portal';
const mergedYesterday = `${dateDaysAgo(1)}T15:20:00+00:00`;

const stagedTask = { ...taskRow({ title: 'A surveyor sees the weekly cashflow grid', liveAt: null, createdAt: mergedYesterday }), staged_at: mergedYesterday };

const onTheMidnightWindow = { repository_url: repositoryUrl, deploy_staging_at: '00:00:00', deploys_on_merge: false };
const deployingOnMerge = { ...onTheMidnightWindow, deploys_on_merge: true };

const factsAreOnlyRead =
	'The delivery facts say how and when the project deploys; what a person does about them is Deploy now, beside them, or Edit for the deploy settings.';

export const projectStagedAgreement: PageAgreement = {
	route: '/projects/[projectId]/staged',
	agreed:
		'What the next deploy carries: each task merged into staging and not yet live, how the project deploys (its window, and after each merge where it is set to), what the last promotion did, and a way to deploy now.',
	visits: [
		{
			name: 'a project set to deploy on merge, with a task staged',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => projectHoldingWith(deployingOnMerge, [stagedTask]),
			mustShow: ['Staged, not live', 'staging deploys after each merge', 'A surveyor sees the weekly cashflow grid'],
			mustOffer: ['Deploy now', 'A surveyor sees the weekly cashflow grid'],
			rowsAreOnlyRead: factsAreOnlyRead
		},
		{
			name: 'a project on its midnight window, with nothing staged',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => projectHoldingWith(onTheMidnightWindow, []),
			mustShow: ['Staged, not live', 'Nothing is waiting for a deploy', 'at 00:00'],
			mustOffer: ['Deploy now'],
			rowsAreOnlyRead: factsAreOnlyRead
		}
	]
};
