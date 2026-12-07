import { contractPackSigningLimits as limits, type PackSignatureGiven } from '$lib/data/contractPackSigningRules';
import { validateRecordId } from '$lib/data/isUuid';
import { readSignerGiven, signerRefusals } from './signatureFieldRefusals';

/** The signature as given, each value within its column's limit and the authority confirmed, or why not, naming the field. */
export function validatePackSignature(input: Record<string, unknown>): PackSignatureGiven | string {
	const documentId = String(input.documentId ?? '').trim();
	const idRefusal = validateRecordId('documentId', documentId);
	if (idRefusal !== null) return idRefusal;
	const versionNumber = Number(input.versionNumber);
	const isVersion = Number.isInteger(versionNumber) && versionNumber >= 1 && versionNumber <= limits.highestVersion;
	if (!isVersion) return 'The version is the whole number of the version you read.';
	const signer = readSignerGiven(input);
	const refusals = [...signerRefusals(signer), authorityRefusal(input.isAuthorisedToSign)];
	const refusal = refusals.find((reason) => reason !== null);
	if (refusal !== undefined && refusal !== null) return refusal;
	return { documentId, versionNumber, ...signer };
}

function authorityRefusal(isAuthorisedToSign: unknown): string | null {
	const isConfirmed = isAuthorisedToSign === true || isAuthorisedToSign === 'on' || isAuthorisedToSign === 'true';
	if (isConfirmed) return null;
	return 'Confirm that you are authorised to sign for your organisation.';
}
