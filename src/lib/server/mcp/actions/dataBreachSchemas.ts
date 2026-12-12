import { breachDecisions, dataBreachLimits } from '$lib/data/dataBreaches/dataBreachRules';
import { textField } from '../actionTypes';

const momentWords = 'as ISO 8601 with its offset (2026-12-12T09:30:00Z), or YYYY-MM-DDTHH:MM on a UK clock';

export const breachIdField = textField('The breach, as list_data_breaches gives it as breachId');

export const dataBreachFields = {
	foundAt: textField(`When the breach was found, ${momentWords}; not later than now. The 72 hours for telling the ICO run from this moment`),
	whatHappened: textField(`What happened, in the person's words, at most ${dataBreachLimits.longestWhatHappened} characters`),
	whoIsAffected: textField(`Whose personal data, what kind, and roughly how many people, at most ${dataBreachLimits.longestWhoIsAffected} characters`)
};

export const correctionField = textField(`What to add to the breach record, at most ${dataBreachLimits.longestCorrection} characters; the record itself is never rewritten`);

export const breachDecisionFields = {
	decision: { type: 'string', enum: [...breachDecisions], description: 'reported once the ICO has been told, not_reported when it was decided not to tell them' },
	reason: textField(`Why it was or was not reported, at most ${dataBreachLimits.longestReason} characters`),
	toldIcoAt: textField(`When the ICO was told, ${momentWords}; given only when decision is reported`)
};
