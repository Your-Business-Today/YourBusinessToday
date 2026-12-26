/** The limits of phone_lines, its put-throughs and team mailboxes (0481), ringing (0498) and closures (0503), stated once for the form, the connector and the migration. */
export const phoneLineLimits = {
	longestLineCode: 20,
	longestName: 120,
	longestMailbox: 254,
	longestGreeting: 1000,
	longestWhenToUse: 1000,
	longestTeam: 40,
	shortestRingSeconds: 5,
	longestRingSeconds: 60,
	longestMissedCallGreeting: 1000,
	longestVoiceAgentId: 64,
	longestClosureReason: 120,
	longestReviewLink: 300
} as const;

export const phoneLinePatterns = {
	lineCode: /^[A-Za-z0-9-]+$/,
	internationalNumber: /^\+[1-9][0-9]{6,14}$/,
	mailbox: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
	team: /^[a-z]+(_[a-z]+)*$/,
	timeOfDay: /^([01][0-9]|2[0-3]):[0-5][0-9]$/,
	voiceAgentId: /^[A-Za-z0-9_-]+$/,
	day: /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/,
	reviewLink: /^https:\/\/\S+$/,
	uuid: /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
} as const;

export const phoneLineFields = {
	lineCode: 'lineCode',
	number: 'number',
	name: 'name',
	organisationId: 'organisationId',
	mailbox: 'mailbox',
	greeting: 'greeting',
	putThroughId: 'putThroughId',
	whenToUse: 'whenToUse',
	team: 'team',
	isRungFirst: 'isRungFirst',
	ringSeconds: 'ringSeconds',
	opensAt: 'opensAt',
	closesAt: 'closesAt',
	missedCallGreeting: 'missedCallGreeting',
	voiceAgentNumberId: 'voiceAgentNumberId',
	voiceAgentAssistantId: 'voiceAgentAssistantId',
	isCallOutLine: 'isCallOutLine',
	clientConfirmation: 'clientConfirmation',
	reviewLink: 'reviewLink',
	closureId: 'closureId',
	firstDay: 'firstDay',
	lastDay: 'lastDay',
	reason: 'reason',
	chatbotId: 'chatbotId',
	accountEmail: 'accountEmail',
	requestsProjectId: 'requestsProjectId',
	passedOnFrom: 'passedOnFrom',
	passedOnUntil: 'passedOnUntil',
	isPassedOnEveryDay: 'isPassedOnEveryDay'
} as const;

/** The same shapes for a form's pattern attribute, which anchors them itself. */
export const phoneLineInputPatterns = {
	lineCode: '[A-Za-z0-9\\-]+',
	internationalNumber: '\\+[1-9][0-9]{6,14}',
	team: '[a-z]+(_[a-z]+)*',
	voiceAgentId: '[A-Za-z0-9_\\-]+',
	reviewLink: 'https://\\S+'
} as const;
