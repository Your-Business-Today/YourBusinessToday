import { pickedProspectLimits } from '$lib/data/pickedProspects/pickedProspectRules';
import { researchSourceRefusal } from '$lib/server/clients/researchSourceRefusal';
import { validateOneAddress } from '$lib/data/emailAddressList';
import { domainOfEmail } from '$lib/data/emailDomains';
import { isFreeMailDomain } from '$lib/data/freeMailDomains';
import type { EmailFindingSeed } from './pickedProspectWriter';

const sourceUrlField = 'sourceUrl';

/** James, 7 Dec 2026: "if you cant afford a domain you cant afford ybt". */
const freeMailRefusal = 'email: an address at a free mailbox provider is not kept; a firm with no domain of its own is not approached. Record no email instead.';

/** The finding as sent, the address in lower case; or the refusal naming the field and what it takes. Nothing is repaired. */
export function readEmailFinding(email: string, sourceUrl: string): EmailFindingSeed | string {
	const sourceRefusal = researchSourceRefusal(sourceUrlField, sourceUrl, pickedProspectLimits.emailSourceUrl);
	if (sourceRefusal !== null) return sourceRefusal;
	const isNoneFound = email === '';
	if (isNoneFound) return { email, emailSourceUrl: sourceUrl };
	const address = email.toLowerCase();
	const addressRefusal = validateOneAddress(address);
	if (addressRefusal !== null) return `email: ${addressRefusal}`;
	const domain = domainOfEmail(address);
	if (isFreeMailDomain(domain)) return freeMailRefusal;
	return { email: address, emailSourceUrl: sourceUrl };
}
