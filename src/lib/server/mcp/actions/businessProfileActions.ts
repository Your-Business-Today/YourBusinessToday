import { readBusinessProfile } from '$lib/server/businessProfiles/readBusinessProfiles';
import { saveBusinessProfile } from '$lib/server/businessProfiles/saveBusinessProfile';
import { setBusinessProfilePublished } from '$lib/server/businessProfiles/publishBusinessProfile';
import { findBusinessProfiles } from '$lib/server/businessProfiles/findBusinessProfiles';
import { manageableOrganisation, notAnOrganisationManager, reachableOrganisation } from '../organisationAccess';
import { readProfileReviews } from '$lib/server/businessProfiles/readProfileReviews';
import { describeProfileWithReviews } from './describeProfileReviews';
import { businessProfileReviewActions } from './businessProfileReviewActions';
import { objectSchema, readText, type McpAction } from '../actionTypes';
import { describeBusinessesFound, describeBusinessProfile } from './describeBusinessProfiles';
import { businessProfileInputFields, businessSearchFields, isPublishedField } from './businessProfileFields';
import { organisationIdField } from './organisationDetailsFields';
import type { McpCaller } from '../resolveMcpCaller';

const noProfileToRead = 'That organisation has no business profile you can read: it has none, or it is not published.';
const profileRequired = ['organisationId', 'tradingName', 'skills', 'areaServed', 'travelsMiles'];

export const businessProfileActions: McpAction[] = [
	{
		name: 'find_business_profiles',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: 'recommend businesses for a job: the published business profiles offering a skill that travel to a town or postcode, nearest first, each with its contact details',
		guidance: 'Use it when someone asks for a trade in a place, such as "I need a builder in London". Give the skill and the place in their words.',
		inputSchema: objectSchema(businessSearchFields, ['skill', 'place']),
		run: async (caller, input) => {
			const search = { skill: readText(input, 'skill'), place: readText(input, 'place') };
			const found = await findBusinessProfiles(caller.supabase, search);
			if ('refusal' in found) return found.refusal;
			return describeBusinessesFound(search.skill, found);
		}
	},
	{
		name: 'read_business_profile',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary:
			"one organisation's business profile: its trading name, skills, where it works and how far it travels, its contact details " +
			"and its reviews; your own organisation's or any published one",
		inputSchema: objectSchema({ organisationId: organisationIdField }, ['organisationId']),
		run: async (caller, input) => readTheProfile(caller, readText(input, 'organisationId'))
	},
	...businessProfileReviewActions,
	{
		name: 'save_business_profile',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: "save an organisation's business profile, the one people's Claudes find it by: trading name, skills, the town or postcode it works from, how far it travels and its contact details; the same as the form on its Profile page",
		guidance: 'Only a manager of the organisation saves it. Every field is given each time; saving keeps it published or not as it was.',
		inputSchema: objectSchema(businessProfileInputFields, profileRequired),
		run: async (caller, input) => saveTheProfile(caller, input)
	},
	{
		name: 'set_business_profile_published',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: "publish an organisation's business profile so anyone signed in can find it, or withdraw it; the same as the press on its Profile page",
		inputSchema: objectSchema({ organisationId: organisationIdField, isPublished: isPublishedField }, ['organisationId', 'isPublished']),
		run: async (caller, input) => {
			const organisation = await manageableOrganisation(caller, readText(input, 'organisationId'));
			if (organisation === null) return notAnOrganisationManager;
			const published = await setBusinessProfilePublished(caller.supabase, organisation.id, input.isPublished);
			if ('refusal' in published) return published.refusal;
			return describeBusinessProfile(published);
		}
	}
];

async function readTheProfile(caller: McpCaller, organisationId: string): Promise<string> {
	const profile = await readBusinessProfile(caller.supabase, organisationId);
	if (profile === null) return noProfileToRead;
	const isOwnOrganisation = (await reachableOrganisation(caller, organisationId)) !== null;
	if (!profile.isPublished && !isOwnOrganisation) return noProfileToRead;
	return describeProfileWithReviews(profile, await readProfileReviews(caller.supabase, organisationId));
}

async function saveTheProfile(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await manageableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null) return notAnOrganisationManager;
	const saved = await saveBusinessProfile(caller.supabase, { organisationId: organisation.id, accountId: caller.accountId }, input);
	if ('refusal' in saved) return saved.refusal;
	return `Saved.\n${describeBusinessProfile(saved)}`;
}
