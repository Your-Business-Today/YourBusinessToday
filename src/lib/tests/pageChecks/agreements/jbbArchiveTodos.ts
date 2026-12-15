import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import { jbbArchiveTodosHolding, madeUpTodoId } from '../madeUp/madeUpJbbArchiveTodos';
import type { PageAgreement } from './pageAgreement';

const keptAsItWas = 'Each to-do is kept as it was, to be read and never ticked off, moved or changed.';

const todosVisit = (name: string, address: string, mustShow: string[], mustOffer: string[] = []) => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveTodosHolding,
	mustShow,
	mustOffer,
	rowsAreOnlyRead: keptAsItWas
});

export const jbbArchiveTodosAgreement: PageAgreement = {
	route: '/archive/jbb/todos',
	agreed: 'Every to-do across the company as the portal listed it, company-wide ones beside every project\'s, on its Open, Done, Not required and All tabs.',
	visits: [
		todosVisit('the open to-dos', '/archive/jbb/todos', ['TODO-0002', 'Made-up book the scaffold strike', 'Alder Row', 'In progress', 'TODO-0001', 'Company-wide'], ['TODO-0002']),
		todosVisit('the done to-dos', '/archive/jbb/todos?status=done', ['Made-up order the skip', 'Done']),
		todosVisit('the to-dos not required', '/archive/jbb/todos?status=notRequired', ['Made-up second site visit', 'Not required']),
		{
			name: 'before the export has arrived',
			address: '/archive/jbb/todos',
			isSignedIn: true,
			isEmpty: true,
			madeUp: jbbArchiveAwaitingHolding,
			mustShow: ["The portal's export has not arrived yet"],
			mustOffer: ["Back to the archive's home"]
		}
	]
};

export const jbbArchiveProjectTodosAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/todos',
	agreed: "A project's to-do tab as the portal listed it: its own to-dos only, on the same status tabs.",
	visits: [todosVisit("Alder Row's open to-dos", `/archive/jbb/projects/${alderRowId}/todos`, ['Alder Row: to-do', 'TODO-0002', 'Made-up book the scaffold strike'], ['TODO-0002'])]
};

export const jbbArchiveTodoAgreement: PageAgreement = {
	route: '/archive/jbb/todos/[todoItemId]',
	agreed: 'One to-do as its page showed it: its facts and detail, its checklist, its timeline and the to-dos linked to it.',
	visits: [
		todosVisit(
			'one to-do in progress',
			`/archive/jbb/todos/${madeUpTodoId}`,
			['Made-up book the scaffold strike', 'In progress', 'Site manager · Pat', 'Made-up ring the scaffolder before Friday.', 'Made-up ask for a date', 'Chased', 'Made-up rang the scaffolder, no answer', 'TODO-0003'],
			['← All to-dos']
		)
	]
};
