import { fail, redirect } from '@sveltejs/kit';
import { addEmailedSecondStep, removeSecondStep } from '$lib/server/auth/secondStep/removeSecondStep';
import { authenticatorOf, beginAuthenticatorApp, proveAuthenticatorCode } from '$lib/server/auth/secondStep/authenticatorApp';
import { destinationAfterSignIn } from '$lib/server/auth/destinationAfterSignIn';
import { emailSecondStepCode } from '$lib/server/auth/secondStep/emailSecondStepCode';
import { problemWithSecondStepCode, secondStepMethods } from '$lib/data/secondStep/secondStepRules';
import { proveEmailedCode } from '$lib/server/auth/secondStep/proveEmailedCode';
import { askForWayBackIn } from '$lib/server/secondStepRecoveries/askForWayBackIn';
import { requireUser } from '$lib/server/auth/requireUser';
import { isUuid } from '$lib/data/isUuid';
import type { Actions } from './$types';
import type { SecondStepStanding } from '$lib/server/auth/secondStep/secondStepStanding';

const badRequest = 400;
const seeOther = 303;
const alreadySetUp = 'You already have a second step. Remove it from your account page first.';
const startAgain = 'Start setting up the app again.';
const wayBackInAsked =
	'An administrator has been asked to confirm it is you. Once they have, sign in with your password and add a new second step.';

function field(formData: FormData, name: string): string {
	return String(formData.get(name) ?? '').trim();
}

function proveCodeFor(locals: App.Locals, standing: SecondStepStanding, factorId: string | null, code: string): Promise<string | null> {
	if (factorId === null) return proveEmailedCode(standing, code);
	return proveAuthenticatorCode(locals.supabase, factorId, code);
}

async function finish(locals: App.Locals, formData: FormData): Promise<never> {
	redirect(seeOther, await destinationAfterSignIn(locals, field(formData, 'next')));
}

export const secondStepActions: Actions = {
	beginAuthenticator: async ({ locals }) => {
		const user = await requireUser(locals);
		const standing = await locals.readSecondStep();
		if (standing.method !== null) return fail(badRequest, { message: alreadySetUp });
		const setUp = await beginAuthenticatorApp(locals.supabase, user.id);
		if (typeof setUp === 'string') return fail(badRequest, { message: setUp });
		return { setUp };
	},
	confirmAuthenticator: async ({ locals, request }) => {
		await requireUser(locals);
		const formData = await request.formData();
		const factorId = field(formData, 'factorId');
		if (!isUuid(factorId)) return fail(badRequest, { message: startAgain });
		const setUp = { factorId, qrCode: field(formData, 'qrCode'), secret: field(formData, 'secret') };
		const code = field(formData, 'code');
		const refusal = problemWithSecondStepCode(code) ?? (await proveAuthenticatorCode(locals.supabase, factorId, code));
		if (refusal !== null) return fail(badRequest, { message: refusal, setUp });
		return finish(locals, formData);
	},
	emailCode: async ({ locals }) => {
		await requireUser(locals);
		const standing = await locals.readSecondStep();
		if (standing.method === secondStepMethods.authenticatorApp) return fail(badRequest, { message: alreadySetUp });
		const sending = await emailSecondStepCode(standing);
		if (!sending.isSent) return fail(badRequest, { message: sending.message, isEmailing: true });
		return { notice: sending.message, isEmailing: true };
	},
	proveCode: async ({ locals, request }) => {
		const user = await requireUser(locals);
		const formData = await request.formData();
		const code = field(formData, 'code');
		const factorId = authenticatorOf(user);
		const isEmailing = factorId === null;
		const standing = await locals.readSecondStep();
		const refusal = problemWithSecondStepCode(code) ?? (await proveCodeFor(locals, standing, factorId, code));
		if (refusal !== null) return fail(badRequest, { message: refusal, isEmailing });
		if (standing.method === null) await addEmailedSecondStep(user.id);
		return finish(locals, formData);
	},
	askForWayBackIn: async ({ locals }) => {
		const user = await requireUser(locals);
		await askForWayBackIn(user.id, user.email ?? '');
		return { notice: wayBackInAsked };
	},
	removeSecondStep: async ({ locals }) => {
		const user = await requireUser(locals);
		await removeSecondStep(user.id);
		redirect(seeOther, '/account');
	},
	signOut: async ({ locals }) => {
		const { auth } = locals.supabase;
		await auth.signOut();
		redirect(seeOther, '/');
	}
};
