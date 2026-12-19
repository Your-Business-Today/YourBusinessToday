import { accountNameLookup } from '$lib/data/accountNames';
import { askSectionHeadings } from '$lib/server/mcp/actions/describeAskSections';
import { askRow, inputWaitingRow, owedTaskRow, saidToYouRow, tasklessGoalRow, todoRow } from './waitingRows';
import { nothingSaidToYou, saidToYouHeading } from '$lib/data/saidToYou';
import { assignedTasksHeading, followUpTasksHeading, namedTasksHeading } from '$lib/server/mcp/actions/describeOwedTasks';
import { inputWaitingHeading } from '$lib/server/mcp/actions/describeInputWaiting';
import { noTodos } from '$lib/server/mcp/actions/describeTodos';
import { nothingWaiting } from '$lib/server/mcp/actions/describeWaitingQuestions';
import { tasklessGoalsHeading } from '$lib/server/mcp/actions/describeTasklessGoals';
import { yourTodosHeading } from '$lib/server/mcp/actions/describeWaitingSection';
import type { OwedTaskKind, WaitingSection } from '$lib/server/mcp/actions/waitingSections';
import type { GlobalTask } from '$lib/server/projects/getGlobalTaskPage';
import type { OwedTasks } from '$lib/server/mcp/actions/owedTasks';
import type { Todo } from '$lib/server/todos/todoRecord';
import type { WaitingPanel, WaitingRow } from '$lib/data/waitingOnYou';
import type { WaitingQuestions } from '$lib/server/mcp/actions/waitingQuestionsFor';

const askedOfYouHeading = 'Asked of you';
const tasksNamingYouHeading = 'Tasks that name you';
const noTasks = 'None.';
const unnamedAccountMessage = 'Tasks titled with your name were not looked for: your account has no name. Set it on your Account page.';

/** One section of the connector's answer as the page shows it: the same heading, the same items, the same count. */
export function waitingPanelOf(section: WaitingSection): WaitingPanel {
	switch (section.kind) {
		case 'tasklessGoals':
			return panelOf(section.kind, tasklessGoalsHeading, section.goals.map(tasklessGoalRow), noTasks);
		case 'asks':
			return panelOf(`asks-${section.askKind}`, askSectionHeadings[section.askKind], askRows(section.waiting), nothingWaiting);
		case 'nothingAsked':
			return panelOf(section.kind, askedOfYouHeading, [], nothingWaiting);
		case 'saidToYou':
			return { ...panelOf(section.kind, saidToYouHeading, section.said.map(saidToYouRow), nothingSaidToYou), canMarkSeen: true };
		case 'documentInput':
			return panelOf(section.kind, inputWaitingHeading, section.inputs.map(inputWaitingRow), noTasks);
		case 'todos':
			return todosPanel(section.todos);
		case 'assigned':
		case 'followUps':
		case 'named':
			return owedTasksPanel(section.kind, section.owed, section.tasks);
		case 'unnamedAccount':
			return panelOf(section.kind, tasksNamingYouHeading, [], unnamedAccountMessage);
	}
}

export function todosPanel(todos: Todo[]): WaitingPanel {
	return panelOf('todos', yourTodosHeading, todos.map(todoRow), noTodos);
}

function owedTasksPanel(kind: OwedTaskKind, owed: OwedTasks, tasks: GlobalTask[]): WaitingPanel {
	const headings: Record<OwedTaskKind, string> = {
		assigned: assignedTasksHeading,
		followUps: followUpTasksHeading,
		named: namedTasksHeading(owed.name ?? '')
	};
	return panelOf(kind, headings[kind], tasks.map((task) => owedTaskRow(task, owed)), noTasks);
}

function askRows(waiting: WaitingQuestions): WaitingRow[] {
	const nameOf = accountNameLookup(waiting.askers);
	return waiting.questions.map((question) => askRow(question, nameOf(question.authorAccountId)));
}

function panelOf(key: string, heading: string, rows: WaitingRow[], emptyMessage: string): WaitingPanel {
	return { key, heading, count: rows.length, rows, emptyMessage, canMarkSeen: false };
}
