import { skillSwapLimits } from '$lib/data/skillSwaps/skillSwap';
import { organisationIdField } from './organisationDetailsFields';

const adIdField = { type: 'string', format: 'uuid', description: 'The ad, as find_skill_swap_ads gives it' };
const offeringField = { type: 'string', minLength: 1, maxLength: skillSwapLimits.longestOffering, description: 'What the business will do, in the person\'s words, such as "I will paint your roof"' };
const areaField = { type: 'string', minLength: 1, maxLength: skillSwapLimits.longestArea, description: 'Where the work is: a town, a borough or a postcode' };
const offerIdField = { type: 'string', format: 'uuid', description: 'The offer to accept, as read_skill_swap_ad gives it' };
const tradingOrganisationField = { ...organisationIdField, description: 'The organisation, with a published business profile, the person swaps for' };

export const skillSwapAdFields = { organisationId: tradingOrganisationField, offering: offeringField, area: areaField };
export const skillSwapOfferFields = { adId: adIdField, organisationId: tradingOrganisationField, offering: offeringField };
export const skillSwapAcceptFields = { adId: adIdField, offerId: offerIdField };
export const skillSwapReadFields = { adId: adIdField };
