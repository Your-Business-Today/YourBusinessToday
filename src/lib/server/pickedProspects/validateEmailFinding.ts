import { pickedProspectLimits } from '$lib/data/pickedProspects/pickedProspectRules';
import { researchSourceRefusal } from '$lib/server/clients/researchSourceRefusal';
import { validateOneAddress } from '$lib/data/emailAddressList';
import type { EmailFindingSeed } from './pickedProspectWriter';

const sourceUrlField = 'sourceUrl';

/** The finding as sent, the address in lower case; or the refusal naming the field and what it takes. Nothing is repaired. */
export function readEmailFinding(email: string, sourceUrl: string): EmailFindingSeed | string {
	const sourceRefusal = researchSourceRefusal(sourceUrlField, sourceUrl, pickedProspectLimits.emailSourceUrl);
	if (sourceRefusal !== null) return sourceRefusal;
	const isNoneFound = email === '';
	if (isNoneFound) return { email, emailSourceUrl: sourceUrl };
	const address = email.toLowerCase();
	const addressRefusal = validateOneAddress(address);
	if (addressRefusal !== null) return `email: ${addressRefusal}`;
	return { email: address, emailSourceUrl: sourceUrl };
}
