/** Why mail to a company address reached no company: nobody holds its handle. */
export const companyMailHeldReasons = { noHandle: 'no_handle' } as const;

export type CompanyMailHeldReason = (typeof companyMailHeldReasons)[keyof typeof companyMailHeldReasons];

/** An email received at <handle>@mail.yourbusiness.today, as staff see it: held mail in full, a company's by its address alone. */
export type CompanyMailReceived = {
	id: string;
	address: string;
	receivedAt: string;
	organisationName: string | null;
	fromEmail: string | null;
	subject: string | null;
};

/** What the webhook did with one handle an email was sent to, said in a few words for Resend's delivery log. */
export function companyMailReceipt(handle: string, organisationId: string | null): string {
	if (organisationId === null) return `${handle}: held, no company holds the handle`;
	return `${handle}: kept for its company`;
}
