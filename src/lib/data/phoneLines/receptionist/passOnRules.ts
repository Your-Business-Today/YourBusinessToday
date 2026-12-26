import { isCallSid } from '../arrivingCallRules';
import { phoneLineLimits } from '../phoneLineLimits';
import { isAgentsId, textIn, type KnockFields } from './knockFields';
import { passOnFields, type PassOnGiven } from './passOn';

/** What the receptionist is told when a pass does not fit, worded so that it can carry on with the caller. */
export const passOnRefusals = {
	callNotKnown: 'Not put through: this call cannot be passed on. Apologise and offer to take a message.',
	personMissing: 'Not put through: send the exact name of one person from your list, or take a message.'
} as const;

/** The pass asked for, checked, or the sentence the receptionist is told instead. */
export function validatePassOn(fields: KnockFields): PassOnGiven | string {
	const callId = textIn(fields, passOnFields.callId);
	const callSid = textIn(fields, passOnFields.phoneCallId);
	const personName = textIn(fields, passOnFields.person);
	const isCallKnown = isAgentsId(callId) && isCallSid(callSid);
	const isPersonGiven = personName !== '' && personName.length <= phoneLineLimits.longestName;
	if (!isCallKnown) return passOnRefusals.callNotKnown;
	return isPersonGiven ? { callId, callSid, personName } : passOnRefusals.personMissing;
}
