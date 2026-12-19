import { mailHandleLimits } from '$lib/data/mailHandles/mailHandleRules';
import { readMailHandle } from '$lib/server/mailHandles/mailHandleRecord';
import { changeMailHandle, chooseMailHandle } from '$lib/server/mailHandles/chooseMailHandle';
import { findCompanyMailReceived } from '$lib/server/companyMail/findCompanyMailReceived';
import { manageableOrganisation, noSuchOrganisation, notAnOrganisationManager, reachableOrganisation } from '../organisationAccess';
import { describeCompanyMailReceived, describeMailHandle, describeSendingToday, noHandleYet } from './describeMailHandles';
import { findCompanySendingToday } from '$lib/server/companyMail/sending/companySendingToday';
import { organisationIdField } from './organisationDetailsFields';
import { objectSchema, readText, type McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const handleField = {
	type: 'string',
	minLength: mailHandleLimits.shortestHandle,
	maxLength: mailHandleLimits.longestHandle,
	pattern: `^${mailHandleLimits.pattern}$`,
	description: 'The handle: lower-case letters, digits or hyphens, such as harbour-lane, which makes harbour-lane@mail.yourbusiness.today'
};
const handleInput = objectSchema({ organisationId: organisationIdField, handle: handleField }, ['organisationId', 'handle']);

export const mailHandleActions: McpAction[] = [
	{
		name: 'read_mail_handle',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "an organisation's handle and the email address made from it, <handle>@mail.yourbusiness.today, how many emails left from it today against its daily limit, or that it has none yet; its Mailboxes page shows the same",
		inputSchema: objectSchema({ organisationId: organisationIdField }, ['organisationId']),
		run: async (caller, input) => {
			const organisation = await reachableOrganisation(caller, readText(input, 'organisationId'));
			if (organisation === null) return noSuchOrganisation;
			const handle = await readMailHandle(caller.supabase, organisation.id);
			if (handle === null) return noHandleYet(organisation.name);
			const today = await findCompanySendingToday(caller.supabase, organisation.id);
			return `${describeMailHandle(organisation.name, handle)} ${describeSendingToday(organisation.name, today)}`;
		}
	},
	{
		name: 'choose_mail_handle',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: "choose an organisation's handle, which makes its email address <handle>@mail.yourbusiness.today; the same as the form on its Mailboxes page",
		guidance: 'Only a manager of the organisation chooses it, once. It is fixed once chosen: only staff change it, with change_mail_handle.',
		inputSchema: handleInput,
		run: async (caller, input) => runHandleCommand(caller, input, chooseMailHandle)
	},
	{
		name: 'change_mail_handle',
		area: 'organisations',
		audience: 'staff',
		isWrite: true,
		summary: "change an organisation's handle once chosen, staff only; the same as the staff form on its Mailboxes page",
		guidance: 'Mail already received stays where it was kept; mail to the old address is held for staff from now on.',
		inputSchema: handleInput,
		run: async (caller, input) => runHandleCommand(caller, input, (supabase, actor, given) => changeMailHandle(supabase, { ...actor, isStaff: caller.isStaff }, given))
	},
	{
		name: 'list_company_mail_received',
		area: 'organisations',
		audience: 'admin',
		isWrite: false,
		summary: 'the latest mail received at company addresses on mail.yourbusiness.today: mail to a handle nobody holds in full, a company\'s own by address and day; the Company mail page shows the same',
		inputSchema: objectSchema({}),
		run: async (caller) => describeCompanyMailReceived(await findCompanyMailReceived(caller.supabase))
	}
];

type HandleCommand = typeof chooseMailHandle;

async function runHandleCommand(caller: McpCaller, input: Record<string, unknown>, command: HandleCommand): Promise<string> {
	const organisation = await manageableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null) return notAnOrganisationManager;
	const done = await command(caller.supabase, { organisationId: organisation.id, accountId: caller.accountId }, input.handle);
	if ('refusal' in done) return done.refusal;
	return `Saved.\n${describeMailHandle(organisation.name, done)}`;
}
