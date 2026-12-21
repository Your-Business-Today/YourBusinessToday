import { madeUpProjectId, projectHolding } from '../madeUp/madeUpProject';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const address = '/projects/autocomplete';
const openTask = { project_id: madeUpProjectId, status: 'todo', kind: 'work', department: 'development', created_at: '2026-12-01T09:00:00Z' };

const goals = [
	{ id: '99999999-9999-4999-8999-000000000001', project_id: madeUpProjectId, title: 'Surveyors price jobs on the portal', status: 'open', is_autocomplete: true, priority: 1 },
	{ id: '99999999-9999-4999-8999-000000000002', project_id: madeUpProjectId, title: 'Invoices go out from the portal', status: 'open', is_autocomplete: false, priority: 2 }
];

const tasks = [
	{ ...openTask, id: '88888888-8888-4888-8888-000000000901', goal_id: goals[1].id, title: 'A surveyor sees the weekly cashflow grid', is_autocomplete: true, priority: 1 }
];

function registerHolding(): MadeUpData {
	return madeUpTogether(projectHolding(tasks), { tables: { goals } });
}

function emptyRegister(): MadeUpData {
	return projectHolding([]);
}

const rowsAreOnlyRead = 'Each row names a goal or task and opens its own page, where staff change its autocomplete.';

export const autocompleteRegisterAgreement: PageAgreement = {
	route: '/projects/autocomplete',
	agreed:
		'For Your Business Today staff alone, since it is how they schedule builds: every open goal and task with its own setting on their projects, project by project, marked on or off, filtered to those on, those off or all.',
	visits: [
		{
			name: 'a project with a goal on and a task on under a goal that is off',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: registerHolding,
			mustShow: ['Autocomplete register', 'Harbour Lane Portal', 'Surveyors price jobs on the portal', 'A surveyor sees the weekly cashflow grid'],
			mustOffer: ['Autocomplete off', 'Surveyors price jobs on the portal'],
			rowsAreOnlyRead
		},
		{
			name: 'a project with no open goal or task',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: emptyRegister,
			mustShow: ['Autocomplete register'],
			mustOffer: ['All']
		}
	]
};
