import { describe, expect, it } from 'vitest';
import { phoneLineRefusals } from './phoneLineRefusals';
import { validatePhoneLineRinging } from './ringingRules';

const wellFormedRinging = {
	lineCode: '2041',
	ringSeconds: '20',
	opensAt: '08:00',
	closesAt: '16:00',
	missedCallGreeting: 'Sorry the team could not get to the phone. How can I help?',
	voiceAgentNumberId: 'number-2041',
	voiceAgentAssistantId: 'assistant-2041'
};

describe("how a line rings the team, checked against its columns", () => {
	it('takes a ring time in whole seconds and the office hours', () => {
		expect(validatePhoneLineRinging(wellFormedRinging)).toEqual({ ...wellFormedRinging, ringSeconds: 20, isCallOutLine: false, clientConfirmation: 'off', reviewLink: null });
	});

	it('keeps the agent answering straight away when no ring time is given', () => {
		const given = { ...wellFormedRinging, ringSeconds: '', voiceAgentNumberId: '', voiceAgentAssistantId: '' };
		expect(validatePhoneLineRinging(given)).toEqual({
			...wellFormedRinging,
			ringSeconds: null,
			voiceAgentNumberId: null,
			voiceAgentAssistantId: null,
			isCallOutLine: false,
			clientConfirmation: 'off',
			reviewLink: null
		});
	});

	it.each([
		['on', true],
		['true', true],
		['false', false]
	])('takes whether it is a call-out line from %s', (answer, isCallOutLine) => {
		const given = { ...wellFormedRinging, isCallOutLine: answer };
		expect(validatePhoneLineRinging(given)).toEqual({ ...wellFormedRinging, ringSeconds: 20, isCallOutLine, clientConfirmation: 'off', reviewLink: null });
	});

	it('takes a confirmation by text to the caller of a call-out', () => {
		const given = { ...wellFormedRinging, clientConfirmation: 'text' };
		expect(validatePhoneLineRinging(given)).toEqual({ ...wellFormedRinging, ringSeconds: 20, isCallOutLine: false, clientConfirmation: 'text', reviewLink: null });
	});

	it('takes the link a review is asked for on', () => {
		const given = { ...wellFormedRinging, reviewLink: 'https://g.page/r/made-up/review' };
		expect(validatePhoneLineRinging(given)).toMatchObject({ reviewLink: 'https://g.page/r/made-up/review' });
	});

	it.each([
		['a ring time too short', { ringSeconds: '4' }, phoneLineRefusals.ringSecondsOutOfRange],
		['a ring time too long', { ringSeconds: '61' }, phoneLineRefusals.ringSecondsOutOfRange],
		['a ring time in part seconds', { ringSeconds: '12.5' }, phoneLineRefusals.ringSecondsOutOfRange],
		['an opening time that is not a time', { opensAt: '8am' }, phoneLineRefusals.timeNotATime],
		['a closing time before the opening', { opensAt: '16:00', closesAt: '08:00' }, phoneLineRefusals.closesBeforeOpening],
		['no missed-call greeting', { missedCallGreeting: ' ' }, phoneLineRefusals.missedCallGreetingMissing],
		['a missed-call greeting too long', { missedCallGreeting: 'g'.repeat(1001) }, phoneLineRefusals.missedCallGreetingTooLong],
		['an agent id with a space', { voiceAgentNumberId: 'number 2041' }, phoneLineRefusals.voiceAgentIdNotAnId],
		['ringing with no agent to hand a missed call to', { voiceAgentAssistantId: '' }, phoneLineRefusals.ringingNeedsTheAgent],
		['a call-out answer that is not yes or no', { isCallOutLine: 'sometimes' }, phoneLineRefusals.isCallOutLineNotYesOrNo],
		['a confirmation by WhatsApp, not built yet', { clientConfirmation: 'whatsapp' }, phoneLineRefusals.clientConfirmationNotOffered],
		['a confirmation channel nobody offers', { clientConfirmation: 'pigeon' }, phoneLineRefusals.clientConfirmationNotOffered],
		['a review link that is not https', { reviewLink: 'http://example.com' }, phoneLineRefusals.reviewLinkNotALink],
		['a review link too long', { reviewLink: `https://${'a'.repeat(300)}` }, phoneLineRefusals.reviewLinkNotALink]
	])('refuses %s, naming it', (_, change, refusal) => {
		expect(validatePhoneLineRinging({ ...wellFormedRinging, ...change })).toBe(refusal);
	});

	it('lets a line with a receptionist ring its team first with no agent on Vapi', () => {
		const given = { ...wellFormedRinging, voiceAgentNumberId: '', voiceAgentAssistantId: '' };
		expect(validatePhoneLineRinging(given, { isAnswering: true })).toMatchObject({ ringSeconds: 20, voiceAgentNumberId: null });
	});

	it('refuses to give a line to Ellie while its receptionist answers it, and lets it once stopped', () => {
		expect(validatePhoneLineRinging(wellFormedRinging, { isAnswering: true })).toBe(phoneLineRefusals.receptionistAnswersTheLine);
		expect(validatePhoneLineRinging(wellFormedRinging, { isAnswering: false })).toMatchObject({ voiceAgentNumberId: wellFormedRinging.voiceAgentNumberId });
	});
});
