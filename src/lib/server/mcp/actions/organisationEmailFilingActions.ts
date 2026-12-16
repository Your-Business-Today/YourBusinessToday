import { validateRecordId } from '$lib/data/isUuid';
import { trimmedText } from '$lib/data/trimmedText';
import { organisationMailboxRefusals } from '$lib/data/organisationMailboxRules';
import { organisationRecordKinds } from '$lib/data/organisationEmailRecords';
import { validateEmailDetails } from '$lib/server/filedEmails/validateFiledEmail';
import {
	fileEmailToOrganisationRecord,
	isOrganisationRecordKind,
	type OrganisationFiling
} from '$lib/server/organisationMailboxes/fileEmailToOrganisationRecord';
import { mailboxKeeperFor } from '$lib/server/organisationMailboxes/mailboxOrganisation';
import { noSuchOrganisation, reachableOrganisation } from '../organisationAccess';
import { emailContentFields, emailMessageFields } from './filedEmailFields';
import { organisationIdField } from './organisationDetailsFields';
import { objectSchema, readText, textField, type McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

const recordKinds = Object.values(organisationRecordKinds);

export const organisationFilingRefusals = {
	recordKind: `The recordKind is one of ${recordKinds.join(', ')}.`,
	noSuchRecord: 'The organisation holds no such record. find_organisation_records_for_email gives the recordKind and recordId to file under.'
} as const;

export const organisationEmailFilingActions: McpAction[] = [
	{
		name: 'file_email_to_organisation_record',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: "file an email from one of an organisation's named mailboxes under that organisation's own customer, supplier or lead — who, when, subject and a short summary, never the body",
		guidance:
			'Take the recordKind and recordId find_organisation_records_for_email gave. Keep a short summary of what the email says and asks for: never copy its body ' +
			'and never keep anything personal. Then put the label YBT/<record name> on the thread in Gmail. Filing it again under the same record keeps the one already filed.',
		inputSchema: objectSchema(
			{
				organisationId: organisationIdField,
				recordKind: textField(`One of ${recordKinds.join(', ')}`),
				recordId: textField('The record, as find_organisation_records_for_email gives its id'),
				...emailMessageFields,
				direction: textField('One of received, sent'),
				...emailContentFields
			},
			['organisationId', 'recordKind', 'recordId', 'mailbox', 'messageId', 'threadId', 'direction', 'from', 'sentAt', 'summary']
		),
		run: async (caller, input) => fileTheEmail(caller, input)
	}
];

async function fileTheEmail(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await reachableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null) return noSuchOrganisation;
	const filing = readFiling(organisation, input);
	if (typeof filing === 'string') return filing;
	const mailboxRefusal = await refusalForMailbox(caller, organisation, filing.email.mailbox);
	if (mailboxRefusal !== null) return mailboxRefusal;
	const filed = await fileEmailToOrganisationRecord(caller.supabase, filing, caller.accountId);
	if (filed === null) return organisationFilingRefusals.noSuchRecord;
	const line = `"${filing.email.subject}" from ${filing.email.from} — filed email ${filed.outcome.id}`;
	if (filed.outcome.isAlreadyFiled) return `Already filed under ${filed.recordName}, so nothing changed: ${line}`;
	return `Filed under ${filing.kind} ${filed.recordName}: ${line}. Now label the thread YBT/${filed.recordName} in Gmail.`;
}

function readFiling(organisation: Organisation, input: Record<string, unknown>): OrganisationFiling | string {
	const kind = trimmedText(input.recordKind);
	if (!isOrganisationRecordKind(kind)) return organisationFilingRefusals.recordKind;
	const recordId = trimmedText(input.recordId);
	const idRefusal = validateRecordId('recordId', recordId);
	if (idRefusal !== null) return idRefusal;
	const email = validateEmailDetails({ ...input, mailbox: trimmedText(input.mailbox).toLowerCase() });
	if (typeof email === 'string') return email;
	return { organisationId: organisation.id, kind, recordId, email };
}

async function refusalForMailbox(caller: McpCaller, organisation: Organisation, mailbox: string): Promise<string | null> {
	const keeper = await mailboxKeeperFor(caller, mailbox);
	if (typeof keeper === 'string') return keeper;
	const isNamedByThisOrganisation = keeper.organisation?.id === organisation.id;
	return isNamedByThisOrganisation ? null : organisationMailboxRefusals.notNamed;
}
