import { agendaItemFormActions } from './agendaItemFormActions';
import { boardActionFormActions } from './boardActionFormActions';
import { decisionRuleFormActions } from './decisionRuleFormActions';

/** The forms a meeting's page posts that live beside their commands, so the page answers all of them. */
export const meetingPageFormActions = {
	...agendaItemFormActions,
	...boardActionFormActions,
	...decisionRuleFormActions
};
