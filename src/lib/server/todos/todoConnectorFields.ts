import { textField, proseField } from '$lib/server/mcp/actionTypes';
import { todoLimits, todoStatusOrder } from '$lib/data/todo';
import { companyFieldName } from '$lib/server/mcp/companyScopeAccess';
import { nobodyWaiting } from '$lib/data/batonRule';

export const todoIdField = textField('The to-do, as list_my_todos gives it');

export const todoFields = {
	title: textField(`What has to be done, in a few words (at most ${todoLimits.longestTitle} characters)`),
	notes: proseField(`Anything that helps whoever does it (at most ${todoLimits.longestNotes} characters)`),
	dueDate: textField('When it is due, as YYYY-MM-DD; empty to clear it'),
	status: textField(`One of ${todoStatusOrder.join(', ')}`)
};

export const todoPlaceFields = {
	taskId: textField(
		'The development task it was born out of and serves, if any. It never holds that task up, ' +
			'and the task’s page lists it. Leave it out for a job that serves no task'
	),
	owner: textField(
		'Whose to-do it is: their email or account id, as list_project_people gives it. Without ' +
			'taskId it goes on their own list, for anyone you share a project or an organisation ' +
			`with. Leave it out for the person you are with. Say "${nobodyWaiting}" for one anyone on the ` +
			'task’s project may take; that needs taskId'
	)
};

/** The company a to-do on no project belongs to, as add_todo and update_todo take it. */
export const todoCompanyFields = {
	[companyFieldName]: textField(
		'The company a to-do on no project belongs to: its organisation id, as list_organisations gives ' +
			'it, one its owner is on as one of its people, Boardroom directors or portal contacts. Give it ' +
			'when the job is one company’s, so it shows only in that company’s lists. Never with a task or ' +
			'a to-do on a project: its project’s company is its own. Empty for no company'
	)
};
