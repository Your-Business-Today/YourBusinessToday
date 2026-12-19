import { madeUpProjectId, projectHoldingWith, taskRow } from '../madeUp/madeUpProject';
import { dateDaysAgo } from '../madeUp/madeUpFollowUps';
import { madeUpTogether, type MadeUpRow } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const address = `/projects/${madeUpProjectId}/goals`;
const mergedYesterday = `${dateDaysAgo(1)}T15:20:00+00:00`;
const lastMonth = `${dateDaysAgo(40)}T09:00:00+00:00`;
const goalId = '66666666-6666-4666-8666-000000000041';

const launchGoal = {
	id: goalId, project_id: madeUpProjectId, title: 'Surveyors run the week from the portal', measure: 'Every survey booked in the portal',
	status: 'open', horizon: 'current', department: 'development', priority: 1, created_at: lastMonth
};
const mergedTask = { ...taskRow({ title: 'A surveyor sees the weekly cashflow grid', liveAt: null, createdAt: lastMonth }), staged_at: mergedYesterday, goal_id: goalId, story_points: 2, completion_percent: 100 };
const raisedTask = { ...taskRow({ title: 'A surveyor books a visit', liveAt: null, createdAt: mergedYesterday }), status: 'backlog', goal_id: goalId, story_points: 2, completion_percent: 0 };
const quietTask = { ...taskRow({ title: 'A surveyor books a visit', liveAt: null, createdAt: lastMonth }), status: 'backlog' };

const goalsPageHolding = (tasks: MadeUpRow[], goals: MadeUpRow[]) =>
	madeUpTogether(projectHoldingWith({}, tasks), { tables: { goals }, functions: { conversation_turns_on_tasks: [] } });

export const projectGoalsAgreement: PageAgreement = {
	route: '/projects/[projectId]/goals',
	agreed:
		'How the project stands (Bugs open, Waiting on people, Stalled or On track, with its week and next step), where a week with nothing merged or finished reads as Stalled however much was raised; then its current and long term development goals, each with a way to add one.',
	visits: [
		{
			name: 'a project that merged work this week',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => goalsPageHolding([mergedTask, raisedTask], [launchGoal]),
			mustShow: ['On track', 'Surveyors run the week from the portal', 'Current goals', 'Long term goals'],
			mustOffer: ['＋ Goal', 'All']
		},
		{
			name: 'a project with nothing merged for weeks and no goals',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => goalsPageHolding([quietTask], []),
			mustShow: ['Stalled', 'No current goals yet', 'No long term goals yet'],
			mustOffer: ['＋ Goal']
		}
	]
};
