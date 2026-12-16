/** The limits of phone_lines, phone_line_put_throughs and phone_line_team_mailboxes (0481), stated once for the form, the connector and the migration. */
export const phoneLineLimits = {
	longestLineCode: 20,
	longestName: 120,
	longestMailbox: 254,
	longestGreeting: 1000,
	longestWhenToUse: 1000,
	longestTeam: 40
} as const;

export const phoneLinePatterns = {
	lineCode: /^[A-Za-z0-9-]+$/,
	internationalNumber: /^\+[1-9][0-9]{6,14}$/,
	mailbox: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
	team: /^[a-z]+(_[a-z]+)*$/,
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
	team: 'team'
} as const;

/** The same shapes for a form's pattern attribute, which anchors them itself. */
export const phoneLineInputPatterns = {
	lineCode: '[A-Za-z0-9\\-]+',
	internationalNumber: '\\+[1-9][0-9]{6,14}',
	team: '[a-z]+(_[a-z]+)*'
} as const;
