import { madeUpOrganisationId } from './madeUpStaffMember';
import type { MadeUpData } from '../standIn/madeUpData';

export const madeUpTradingName = 'Harbour Lane Builders';

/** The made-up organisation's published business profile: a builder in Bristol who travels 25 miles. */
export const madeUpBusinessProfile: MadeUpData['tables'] = {
	business_profiles: [
		{
			organisation_id: madeUpOrganisationId,
			trading_name: madeUpTradingName,
			description: 'Extensions, loft conversions and garden walls across Bristol and Bath.',
			skills: ['builder', 'loft conversions', 'bricklaying'],
			area_served: 'Bristol',
			latitude: 51.4545,
			longitude: -2.5879,
			travels_miles: 25,
			contact_email: 'hello@harbourlane.example',
			contact_phone: '0117 496 0000',
			website: 'https://harbourlane.example',
			is_published: true,
			updated_at: '2026-12-17T09:00:00Z'
		}
	]
};
