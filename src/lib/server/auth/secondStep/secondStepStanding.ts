import { hasEmailedSecondStep, hasSessionPassedByEmail } from './emailedSecondStepReads';
import { readSessionClaims } from './sessionClaims';
import { secondStepMethods, type SecondStepMethod } from '$lib/data/secondStep/secondStepRules';
import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import type { User } from '@supabase/supabase-js';

/** The second step a signed-in person has, if any, whether this session has given it, and whether they must add one first. */
export type SecondStepStanding = {
	accountId: string | null;
	emailAddress: string;
	method: SecondStepMethod | null;
	isPassed: boolean;
	mustSetUp: boolean;
	sessionId: string | null;
};

const assuredBySecondFactor = 'aal2';
const verified = 'verified';

const signedOut: SecondStepStanding = { accountId: null, emailAddress: '', method: null, isPassed: true, mustSetUp: false, sessionId: null };

export async function readSecondStepStanding(locals: App.Locals): Promise<SecondStepStanding> {
	const { session, user } = await locals.safeGetSession();
	if (user === null) return signedOut;
	const { assuranceLevel, sessionId } = readSessionClaims(session?.access_token);
	const person = { accountId: user.id, emailAddress: user.email ?? '', sessionId, mustSetUp: false };
	if (hasAuthenticatorApp(user)) {
		return { ...person, method: secondStepMethods.authenticatorApp, isPassed: assuranceLevel === assuredBySecondFactor };
	}
	const isEmailed = await hasEmailedSecondStep(locals.supabase, user.id);
	if (!isEmailed) return { ...person, method: null, isPassed: true, mustSetUp: await isStaffOrAdministrator(locals) };
	const isPassed = await hasSessionPassedByEmail(locals.supabase, sessionId);
	return { ...person, method: secondStepMethods.emailedCode, isPassed };
}

/** YBT's staff and administrators add a second step before they reach anything else. */
async function isStaffOrAdministrator(locals: App.Locals): Promise<boolean> {
	const { isStaff, isAdmin } = await getProfileFlags(locals.supabase);
	return isStaff || isAdmin;
}

export function hasAuthenticatorApp(user: User): boolean {
	const factors = user.factors ?? [];
	return factors.some((factor) => factor.status === verified);
}
