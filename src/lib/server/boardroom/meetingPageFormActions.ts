import { agendaItemFormActions } from './agendaItemFormActions';
import { boardActionFormActions } from './boardActionFormActions';
import { decisionRuleFormActions } from './decisionRuleFormActions';
import { minutesWritingFormActions } from './minutesWritingFormActions';

/** The forms a meeting's page posts that live beside their commands, so the page answers all of them. */
export const meetingPageFormActions = {
	...agendaItemFormActions,
	...boardActionFormActions,
	...decisionRuleFormActions,
	...minutesWritingFormActions
};
