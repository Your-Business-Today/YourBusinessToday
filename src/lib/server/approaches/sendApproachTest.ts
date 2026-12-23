import type { SupabaseClient } from '@supabase/supabase-js';
import { approachEmailOf } from './approachEmail';
import { approachReplyAddress } from '$lib/server/receivedReplies/inboundEmailSettings';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { findFirmsEmail } from './findFirmsEmail';
import { isApproachedAddress } from './approachWriter';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { readApproachAddress } from '$lib/data/approaches/approachAddress';
import { readApproachPicture } from './pictures/pictureWriter';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import type { ApproachPicture } from '$lib/data/approaches/approachPicture';
import type { ProspectApproach } from '$lib/data/approaches/approach';

export const testRefusals = {
	noEmail: 'This firm has no email yet, so there is nothing to test. Nothing was sent.',
	firmsAddress: 'That address is one an approach email is written to. A test goes to an address of our own. Nothing was sent.',
	notConfigured: 'Email is not configured on this site, so nothing could go.',
	failed: 'The test could not be sent. Try again in a minute.'
} as const;

/** What sending a test did, with where to look for it. */
export function describeTestSent(address: string): string {
	return `Test sent to ${address}, worded as the firm would get it. Look in its inbox and its junk folder. The firm was sent nothing.`;
}

/**
 * Sends one copy of the firm's email, sent or not, to an address of ours, from the same sender, in the same words
 * and with the same picture, so where it lands says where the firm's lands. Its stop link names no approach, so opening it stops nobody, and
 * nothing is marked or logged as sent. Answers what it did, or the refusal.
 */
export async function sendApproachTest(supabase: SupabaseClient, companyNumberAsked: string, typedAddress: string): Promise<string | { said: string }> {
	const companyNumber = normaliseCompanyNumber(companyNumberAsked);
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const { address, refusal } = readApproachAddress(typedAddress);
	if (refusal !== null) return refusal;
	const [email, isAFirms] = await Promise.all([findFirmsEmail(supabase, companyNumber), isApproachedAddress(supabase, address)]);
	if (email === null) return testRefusals.noEmail;
	if (isAFirms) return testRefusals.firmsAddress;
	const [copy, picture] = await Promise.all([testCopyOf(supabase, email, address), readApproachPicture(supabase, email.id)]);
	return deliverTest(copy, picture);
}

async function testCopyOf(supabase: SupabaseClient, email: ProspectApproach, address: string): Promise<ProspectApproach> {
	const companies = await readRegisterCompaniesByNumber(supabase, [email.companyNumber]);
	const firm = companies.get(email.companyNumber);
	return { ...email, firmName: firm?.name ?? email.firmName, toEmail: address, optOutToken: crypto.randomUUID() };
}

async function deliverTest(copy: ProspectApproach, picture: ApproachPicture | null): Promise<string | { said: string }> {
	const delivery = await sendTransactionalEmail(approachEmailOf(copy, approachReplyAddress(), picture));
	if (delivery === emailDeliveries.skipped) return testRefusals.notConfigured;
	if (delivery === emailDeliveries.failed) return testRefusals.failed;
	return { said: describeTestSent(copy.toEmail) };
}
