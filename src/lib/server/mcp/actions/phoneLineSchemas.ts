import { phoneLineFields, phoneLineLimits } from '$lib/data/phoneLines/phoneLineRules';
import { objectSchema, textField } from '../actionTypes';

const lineCodeField = textField(`The line code, such as 1012: letters, digits or hyphens, at most ${phoneLineLimits.longestLineCode}`);
const internationalNumber = 'in international form, such as +447700900123';

/** What save_phone_line and save_phone_line_put_through take, with the limits the doors check. */
export const phoneLineSchemas = {
	line: objectSchema(
		{
			[phoneLineFields.lineCode]: lineCodeField,
			[phoneLineFields.number]: textField(`The line's number, ${internationalNumber}`),
			[phoneLineFields.name]: textField(`The line's name, at most ${phoneLineLimits.longestName} characters`),
			[phoneLineFields.organisationId]: textField('The company the line answers for, an organisationId from list_organisations'),
			[phoneLineFields.mailbox]: textField('The mailbox its calls go to, an email address'),
			[phoneLineFields.greeting]: textField(`How the line is answered, at most ${phoneLineLimits.longestGreeting} characters`)
		},
		[
			phoneLineFields.lineCode,
			phoneLineFields.number,
			phoneLineFields.name,
			phoneLineFields.organisationId,
			phoneLineFields.mailbox,
			phoneLineFields.greeting
		]
	),
	putThrough: objectSchema(
		{
			[phoneLineFields.lineCode]: lineCodeField,
			[phoneLineFields.putThroughId]: textField('To change someone already on the line, the putThroughId read_phone_lines gives; left out, they are added'),
			[phoneLineFields.name]: textField(`Who they are, such as a name or "Office phone", at most ${phoneLineLimits.longestName} characters`),
			[phoneLineFields.number]: textField(`The number they are rung on, ${internationalNumber}`),
			[phoneLineFields.whenToUse]: textField(`When callers are put through to them, at most ${phoneLineLimits.longestWhenToUse} characters`),
			[phoneLineFields.isRungFirst]: {
				type: 'boolean',
				description: 'Whether their phone rings first, before the voice agent answers, in office hours; left out, it does not'
			},
			[phoneLineFields.accountEmail]: textField(
				"The email they sign in to YBT with, of someone on the line's company, so that messages for them go on their to-do list; left out, none is held and their messages go to the company's first manager"
			),
			[phoneLineFields.passedOnFrom]: textField(
				'From when a receptionist answering the line may ring them and pass a caller on, UK time, such as 09:00; left out with passedOnUntil, it only takes messages for them'
			),
			[phoneLineFields.passedOnUntil]: textField('Until when it may ring them, such as 17:00, later than passedOnFrom'),
			[phoneLineFields.isPassedOnEveryDay]: {
				type: 'boolean',
				description: 'Whether it may ring them at weekends and on bank holidays too; left out, Monday to Friday only. Never on a day the line is closed'
			}
		},
		[phoneLineFields.lineCode, phoneLineFields.name, phoneLineFields.number, phoneLineFields.whenToUse]
	)
} as const;
