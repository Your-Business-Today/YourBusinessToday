import { filedEmailLimits } from '$lib/data/filedEmailRules';

/** The limits on a mailbox an organisation names for triage, stated once and mirrored by migration 0495. */
export const organisationMailboxLimits = {
	shortestAddress: 3,
	longestAddress: filedEmailLimits.longestAddress
} as const;

/** A mailbox an organisation has named, so its Claude triages it and files its emails under the organisation's records. */
export type OrganisationMailbox = { id: string; organisationId: string; mailbox: string; namedAt: string };

export const organisationMailboxRefusals = {
	mailbox: `The mailbox is one email address alone, such as office@example.com, at most ${organisationMailboxLimits.longestAddress} characters.`,
	takenElsewhere: 'That mailbox is already named by another organisation. A mailbox is triaged for one organisation.',
	notNamed:
		'That mailbox is not named for triage by any organisation you are on. An organisation manager names it with name_organisation_mailbox, or on the organisation\'s Mailboxes page.'
} as const;
