import type { EmailDelivery } from '$lib/data/emailDelivery';
import type { ServiceEndEmail } from '$lib/data/serviceEnding/serviceEndConfirmation';

/** Someone named on a confirmation: the person whose account closed, or the manager it went to. */
export type ClosurePerson = { name: string; email: string };

/** One manager's confirmation that a person's account at the organisation closed, as it was sent and how it went. */
export type AccountClosureConfirmation = {
	id: string;
	organisationId: string;
	closed: ClosurePerson;
	closedOn: string;
	recipient: ClosurePerson;
	email: ServiceEndEmail;
	delivery: EmailDelivery;
	recordedAt: string;
};
