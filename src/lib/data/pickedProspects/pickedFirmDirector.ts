/** What we hold on a director of a picked firm who is on the People register: their headline and how many connections. */
export type HeldDirector = { personId: string; headline: string | null; connectionCount: number };

/** A current director of a picked firm, as Companies House names them, and their record with us when we hold one. */
export type PickedFirmDirector = { officerId: string; name: string; held: HeldDirector | null };

/** The directors of a picked firm, or why they could not be read from Companies House just now. */
export type PickedFirmDirectors = { directors: PickedFirmDirector[]; unreadReason: string | null };

export const directorsUnread = {
	notConfigured: 'Companies House cannot be read from this site just now, so the directors are not listed.',
	failed: 'Companies House did not answer just now. Reload the page to try again.'
} as const;
