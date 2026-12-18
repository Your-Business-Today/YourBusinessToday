/** A business that connected by itself, once staff have put it on the register. */
export type LinkedBusinessNames = { companyName: string; leadName: string };

/** What staff are told once a business that connected by itself is on the register. */
export function describeLinkedBusiness({ companyName, leadName }: LinkedBusinessNames): string {
	return `${companyName} is linked to the lead ${leadName}: its brain is now the lead's, and its login is no longer held to it or limited.`;
}
