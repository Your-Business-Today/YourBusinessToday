import { companyFieldName } from '../companyScopeAccess';
import { textField } from '../actionTypes';

/** The company a list or a turn is narrowed to, as every one of them takes it. */
export const companyScopeFields = {
	[companyFieldName]: textField(
		'Only this company’s work: its organisation id, as list_organisations gives it. Give it whenever ' +
			'the person’s Claude Project or the conversation is about one company, so nothing from another ' +
			'company is shown; leave out for every company they work for'
	)
};
