import { isOnOrganisation, type OrganisationVisitor } from '$lib/data/organisationAccess';

/** A company's mail is its own correspondence: only the people on the company read it, not YBT staff as such. */
export function readsCompanyMail(visitor: OrganisationVisitor, organisationId: string): boolean {
	return isOnOrganisation(visitor.organisationMemberships, visitor.accountId, organisationId);
}

export const notOnTheCompanyMail = "Only the people on a company read its mail, because the mail is the company's own correspondence.";
export const noSuchCompanyEmail = 'No such email is kept for this company. list_company_inbox lists them with their emailId.';
export const noSuchCompanyEmailAttachment = 'No such file is kept on this company’s mail. read_company_email lists each file with its attachmentId.';
