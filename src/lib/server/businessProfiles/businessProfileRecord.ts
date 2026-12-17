import type { BusinessProfile, BusinessProfileGiven } from '$lib/data/businessProfiles/businessProfile';
import type { NamedPlace } from '$lib/server/postcodes/lookupPlace';

export const businessProfilesTable = 'business_profiles';

export const businessProfileColumns =
	'organisation_id, trading_name, description, skills, area_served, latitude, longitude, travels_miles, ' +
	'contact_email, contact_phone, website, is_published, updated_at';

export type BusinessProfileRow = {
	organisation_id: string;
	trading_name: string;
	description: string;
	skills: string[];
	area_served: string;
	latitude: number;
	longitude: number;
	travels_miles: number;
	contact_email: string;
	contact_phone: string;
	website: string;
	is_published: boolean;
	updated_at: string;
};

export function toBusinessProfile(row: BusinessProfileRow): BusinessProfile {
	return {
		organisationId: row.organisation_id,
		tradingName: row.trading_name,
		description: row.description,
		skills: row.skills,
		areaServed: row.area_served,
		latitude: row.latitude,
		longitude: row.longitude,
		travelsMiles: row.travels_miles,
		contactEmail: row.contact_email,
		contactPhone: row.contact_phone,
		website: row.website,
		isPublished: row.is_published,
		updatedAt: row.updated_at
	};
}

/** The row a checked profile is kept as, placed where its area was found, by the person saving it. */
export function businessProfileRowOf(organisationId: string, profile: BusinessProfileGiven, place: NamedPlace, savedBy: string) {
	return {
		organisation_id: organisationId,
		trading_name: profile.tradingName,
		description: profile.description,
		skills: profile.skills,
		area_served: profile.areaServed,
		latitude: place.latitude,
		longitude: place.longitude,
		travels_miles: profile.travelsMiles,
		contact_email: profile.contactEmail,
		contact_phone: profile.contactPhone,
		website: profile.website,
		updated_by: savedBy,
		updated_at: new Date().toISOString()
	};
}
