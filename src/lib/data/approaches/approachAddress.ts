import { emailAddressLimits } from '../emailAddressList';
import { validateEmailAddress } from '../emailShape';

const addressFieldName = 'address';
const nothingChanged = ' Nothing was changed.';

/** An address typed for an approach, read: the address to keep, or why it cannot be kept. */
export type ReadAddress = { address: string; refusal: null } | { address: null; refusal: string };

/** The address typed for an approach, trimmed and in lower case; or the refusal naming the field and its limit. */
export function readApproachAddress(typed: string): ReadAddress {
	const address = typed.trim().toLowerCase();
	const isTooLong = address.length > emailAddressLimits.longestAddress;
	if (isTooLong) return { address: null, refusal: `The ${addressFieldName} holds at most ${emailAddressLimits.longestAddress} characters.${nothingChanged}` };
	const shapeRefusal = validateEmailAddress(addressFieldName, address);
	if (shapeRefusal !== null) return { address: null, refusal: `${shapeRefusal}${nothingChanged}` };
	return { address, refusal: null };
}
