import { describe, expect, it } from 'vitest';
import { readSecondStepStanding } from './secondStepStanding';

const sessionId = 'b0c1d2e3-0000-4000-8000-000000000001';
const verifiedApp = { id: 'f1', status: 'verified', factor_type: 'totp' };

function tokenAt(aal: string): string {
	const encoded = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');
	return [encoded({ alg: 'HS256' }), encoded({ aal, session_id: sessionId }), 'signature'].join('.');
}

type Person = { factors: unknown[]; aal: string; emailedRows: string[]; isStaff?: boolean };

function localsFor({ factors, aal, emailedRows, isStaff = false }: Person): App.Locals {
	const user = { id: 'account-1', email: 'sam@example.test', factors };
	const session = { access_token: tokenAt(aal) };
	const profile = { is_admin: false, is_staff: isStaff, is_restricted: false };
	const from = (table: string) => ({
		select: () => ({
			maybeSingle: async () => ({ data: profile, error: null }),
			eq: () => ({
				maybeSingle: async () => ({ data: emailedRows.includes(table) ? { found: true } : null, error: null })
			})
		})
	});
	return { safeGetSession: async () => ({ user, session }), supabase: { from } } as unknown as App.Locals;
}

describe('whether a sign-in has given its second step', () => {
	it.each([
		['no second step, password alone', { factors: [], aal: 'aal1', emailedRows: [] }, null, true],
		['an authenticator app, password alone', { factors: [verifiedApp], aal: 'aal1', emailedRows: [] }, 'authenticator_app', false],
		['an authenticator app, code given', { factors: [verifiedApp], aal: 'aal2', emailedRows: [] }, 'authenticator_app', true],
		['an app still being added, password alone', { factors: [{ ...verifiedApp, status: 'unverified' }], aal: 'aal1', emailedRows: [] }, null, true],
		['emailed codes, password alone', { factors: [], aal: 'aal1', emailedRows: ['emailed_second_steps'] }, 'emailed_code', false],
		['emailed codes, code given', { factors: [], aal: 'aal1', emailedRows: ['emailed_second_steps', 'emailed_second_step_passes'] }, 'emailed_code', true]
	] as const)('%s', async (_case, person, method, isPassed) => {
		const standing = await readSecondStepStanding(localsFor({ ...person, factors: [...person.factors], emailedRows: [...person.emailedRows] }));
		expect(standing.method).toBe(method);
		expect(standing.isPassed).toBe(isPassed);
	});

	it.each([
		['a member of staff with no second step', { factors: [], aal: 'aal1', emailedRows: [], isStaff: true }, true],
		['a member of staff with emailed codes', { factors: [], aal: 'aal1', emailedRows: ['emailed_second_steps'], isStaff: true }, false],
		['an account holder with no second step', { factors: [], aal: 'aal1', emailedRows: [] }, true],
		['an account holder with emailed codes', { factors: [], aal: 'aal1', emailedRows: ['emailed_second_steps'] }, false]
	])('%s must add one first: %s', async (_case, person, mustSetUp) => {
		expect((await readSecondStepStanding(localsFor(person))).mustSetUp).toBe(mustSetUp);
	});

	it('asks nothing of a visitor who is not signed in', async () => {
		const locals = { safeGetSession: async () => ({ user: null, session: null }) } as unknown as App.Locals;
		expect(await readSecondStepStanding(locals)).toMatchObject({ method: null, isPassed: true });
	});
});
