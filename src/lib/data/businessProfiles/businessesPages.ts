/** Where people find a business and open its profile and reviews. */
export const businessesPath = '/businesses';
export const businessesLabel = 'Find a business';

export const businessSearchKeys = { skill: 'skill', place: 'place' } as const;

export function businessHref(organisationId: string): string {
	return `${businessesPath}/${organisationId}`;
}
