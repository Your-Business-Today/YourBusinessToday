import { createServerClient } from '@supabase/ssr';
import { text } from '@sveltejs/kit';
import { isForbiddenCrossSiteForm } from '$lib/server/http/crossSiteFormSubmission';
import { PUBLIC_SUPABASE_PUBLISHABLE_KEY, PUBLIC_SUPABASE_URL } from '$env/static/public';
import { reportServerError } from '$lib/server/http/reportServerError';
import { portalPageInsteadOf } from '$lib/portal/mainSiteAddress';
import { archivePageInsteadOf } from '$lib/legacyArchives/jbb/jbbArchiveSite';
import { portalOrganisationCookie } from '$lib/portal/portalVisitor';
import { onceForThisRequest } from '$lib/server/http/onceForThisRequest';
import { readRememberedPicks } from '$lib/server/frame/rememberedPicks';
import { fetchWithDeadline } from '$lib/server/supabase/fetchWithDeadline';
import { sendAwaitingAccountsToOpening } from '$lib/server/admission/sendAwaitingAccountsToOpening';
import { keepHeldAccountsToTheirBusiness } from '$lib/server/selfDeclaredBusiness/keepHeldAccountsToTheirBusiness';
import { readSecondStepStanding } from '$lib/server/auth/secondStep/secondStepStanding';
import { sendUnprovenToSecondStep } from '$lib/server/auth/secondStep/sendUnprovenToSecondStep';
import { sendUnacceptedAccountsToTerms } from '$lib/server/termsAcceptance/sendUnacceptedAccountsToTerms';
import { themeAttributeFor, themeChoiceFrom, themeCookieName, themePlaceholder } from '$lib/theme/themeChoice';
import type { Cookies, Handle } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';

const forbidden = 403;
const permanentRedirect = 308;

export const handleError = reportServerError;

export const handle: Handle = async ({ event, resolve }) => {
	if (isForbiddenCrossSiteForm(event.request, event.url)) {
		return text('Cross-site form submissions are forbidden', { status: forbidden });
	}
	const portalPage = portalPageInsteadOf(event.url);
	if (portalPage !== null) return movedTo(portalPage);
	const archivePage = archivePageInsteadOf(event.url);
	if (archivePage !== null) return movedTo(archivePage);
	const { locals } = event;
	locals.supabase = supabaseClientFor(event.cookies);
	locals.portalOrganisationId = event.cookies.get(portalOrganisationCookie) ?? null;
	locals.rememberedPicks = readRememberedPicks(event.cookies);
	locals.safeGetSession = onceForThisRequest(() => readSession(locals));
	locals.readSecondStep = onceForThisRequest(() => readSecondStepStanding(locals));
	await sendUnprovenToSecondStep(locals, event.url);
	await sendAwaitingAccountsToOpening(locals, event.url);
	await keepHeldAccountsToTheirBusiness(locals, event.url);
	await sendUnacceptedAccountsToTerms(locals, event.url);
	const themeAttribute = themeAttributeFor(themeChoiceFrom(event.cookies.get(themeCookieName)));
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace(themePlaceholder, themeAttribute),
		filterSerializedResponseHeaders: (headerName) =>
			headerName === 'content-range' || headerName === 'x-supabase-api-version'
	});
};

function movedTo(location: string): Response {
	return new Response(null, { status: permanentRedirect, headers: { location } });
}

function supabaseClientFor(cookies: Cookies): SupabaseClient {
	return createServerClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
		global: { fetch: fetchWithDeadline() },
		cookies: {
			getAll: () => cookies.getAll(),
			setAll: (cookiesToSet) => {
				cookiesToSet.forEach(({ name, value, options }) =>
					cookies.set(name, value, { ...options, path: '/' })
				);
			}
		}
	});
}

async function readSession(locals: App.Locals) {
	const { auth } = locals.supabase;
	const { data: userData } = await auth.getUser();
	locals.resolvedUser = userData.user;
	if (userData.user === null) return { session: null, user: null };
	const { data: sessionData } = await auth.getSession();
	return { session: sessionData.session, user: userData.user };
}
