import { validateRecordId } from '$lib/data/isUuid';
import { readSignerGiven, signerRefusals } from './signatureFieldRefusals';
import type { PackCountersignatureGiven } from '$lib/data/contractPackCountersigningRules';

/** The countersignature as given, each value within its column's limit, or why not, naming the field. */
export function validateCountersignature(input: Record<string, unknown>): PackCountersignatureGiven | string {
	const packId = String(input.packId ?? '').trim();
	const idRefusal = validateRecordId('packId', packId);
	if (idRefusal !== null) return idRefusal;
	const signer = readSignerGiven(input);
	const refusal = signerRefusals(signer).find((reason) => reason !== null);
	if (refusal !== undefined && refusal !== null) return refusal;
	return { packId, ...signer };
}
