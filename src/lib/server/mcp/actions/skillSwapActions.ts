import { skillSwapRefusals } from '$lib/data/skillSwaps/skillSwap';
import { acceptedOfferOf, offersSeenBy } from '$lib/data/skillSwaps/skillSwapSides';
import { acceptSkillSwapOffer } from '$lib/server/skillSwaps/acceptSkillSwapOffer';
import { offerOnSkillSwapAd } from '$lib/server/skillSwaps/offerOnSkillSwapAd';
import { postSkillSwapAd } from '$lib/server/skillSwaps/postSkillSwapAd';
import { readOpenSkillSwapAds, readSkillSwapAd, readSkillSwapOffers } from '$lib/server/skillSwaps/readSkillSwaps';
import { objectSchema, readText, type McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import { describeOpenSkillSwapAds, describeSkillSwapAd, describeSwapWithOffers, describeSkillSwapOffer } from './describeSkillSwaps';
import { skillSwapAcceptFields, skillSwapAdFields, skillSwapOfferFields, skillSwapReadFields } from './skillSwapFields';

const sameAsTheBoard = 'Only a manager of an organisation with a published business profile swaps for it.';

export const skillSwapActions: McpAction[] = [
	{
		name: 'find_skill_swap_ads',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: 'the open ads on the skill swap board: what each business will do, where, and its ad id; the same as the Skill swap page',
		inputSchema: objectSchema({}, []),
		run: async (caller) => describeOpenSkillSwapAds(await readOpenSkillSwapAds(caller.supabase))
	},
	{
		name: 'read_skill_swap_ad',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "one skill swap ad with the offers you can see (every offer on your own business's ad, otherwise your own) and who it swapped with",
		inputSchema: objectSchema(skillSwapReadFields, ['adId']),
		run: async (caller, input) => readTheAd(caller, readText(input, 'adId'))
	},
	{
		name: 'post_skill_swap_ad',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: 'put up an ad on the skill swap board for your business: what it will do and where; the same as the form on the Skill swap page',
		guidance: `Write what the person says the business will do, in their words. ${sameAsTheBoard}`,
		inputSchema: objectSchema(skillSwapAdFields, ['organisationId', 'offering', 'area']),
		run: async (caller, input) => {
			const posted = await postSkillSwapAd(caller.supabase, caller, readText(input, 'organisationId'), input);
			if ('refusal' in posted) return posted.refusal;
			return `Posted:\n${describeSkillSwapAd(posted)}`;
		}
	},
	{
		name: 'offer_on_skill_swap_ad',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: "offer what your business will do in return for another business's open skill swap ad; the same as the form on the ad's page",
		guidance: `One offer per business on an ad, never on its own. ${sameAsTheBoard}`,
		inputSchema: objectSchema(skillSwapOfferFields, ['adId', 'organisationId', 'offering']),
		run: async (caller, input) => {
			const offered = await offerOnSkillSwapAd(caller.supabase, caller, readText(input, 'adId'), readText(input, 'organisationId'), input);
			if ('refusal' in offered) return offered.refusal;
			return `Offered:\n${describeSkillSwapOffer(offered)}`;
		}
	},
	{
		name: 'accept_skill_swap_offer',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: "accept one offer on your business's skill swap ad, which closes the ad; the same as the Accept press on the ad's page",
		guidance: 'Accept only the offer the person names. An ad swaps once and takes no more offers after it.',
		inputSchema: objectSchema(skillSwapAcceptFields, ['adId', 'offerId']),
		run: async (caller, input) => {
			const adId = readText(input, 'adId');
			const accepted = await acceptSkillSwapOffer(caller.supabase, caller, adId, readText(input, 'offerId'));
			if ('refusal' in accepted) return accepted.refusal;
			return readTheAd(caller, adId);
		}
	}
];

async function readTheAd(caller: McpCaller, adId: string): Promise<string> {
	const ad = await readSkillSwapAd(caller.supabase, adId);
	if (ad === null) return skillSwapRefusals.noSuchAd;
	const offers = offersSeenBy(caller, ad, await readSkillSwapOffers(caller.supabase, adId));
	return describeSwapWithOffers(ad, offers, acceptedOfferOf(ad, offers));
}
