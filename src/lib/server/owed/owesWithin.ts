import { isAskOnScopeProjects, isOnScopeProjects, isTodoInScope, type CompanyScope } from './companyScope';
import type { WhatPersonOwes } from './whatPersonOwes';

type OwedTaskLists = Pick<WhatPersonOwes, 'assigned' | 'followUps' | 'named'>;
type OwedLists = OwedTaskLists & Pick<WhatPersonOwes, 'questions' | 'todos'>;

/** The tasks owed that sit on the scope's projects. */
export function owedTasksWithin<Owed extends OwedTaskLists>(owed: Owed, scope: CompanyScope): Owed {
	const isHere = (record: { projectId: string | null }) => isOnScopeProjects(record, scope);
	return { ...owed, assigned: owed.assigned.filter(isHere), followUps: owed.followUps.filter(isHere), named: owed.named.filter(isHere) };
}

/** What is owed narrowed to a scope by the same rules the reading of it follows. */
export function owesWithin<Owed extends OwedLists>(owes: Owed, scope: CompanyScope): Owed {
	const questions = owes.questions.filter((question) => isAskOnScopeProjects(question, scope));
	const todos = owes.todos.filter((todo) => isTodoInScope(todo, scope));
	return { ...owedTasksWithin(owes, scope), questions, todos };
}

/** How many tasks are owed, of every kind. */
export function countOwedTasks(owed: OwedTaskLists): number {
	const { assigned, followUps, named } = owed;
	return assigned.length + followUps.length + named.length;
}
