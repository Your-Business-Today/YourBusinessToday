import { companyFieldName, includeOnHoldFieldName } from '../companyScopeAccess';
import { textField } from '../actionTypes';

/** The company a list or a turn is narrowed to, and whether projects on hold or closed are read too, as every one of them takes it. */
export const companyScopeFields = {
	[companyFieldName]: textField(
		'Only this company’s work: its organisation id, as list_organisations gives it. Give it whenever ' +
			'the person’s Claude Project or the conversation is about one company, so nothing from another ' +
			'company is shown; leave out for every company they work for'
	),
	[includeOnHoldFieldName]: {
		type: 'boolean',
		description:
			'True only when the person asks about projects that are on hold or closed. Left out, their work is ' +
			'left out, as it is on the Tasks page, and only active projects are read, apart from the asks still ' +
			'waiting on someone on a project on hold'
	}
};
