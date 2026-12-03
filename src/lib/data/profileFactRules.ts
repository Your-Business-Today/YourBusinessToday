/** What kind of place a position is held at, kept once on the network's organisations. */
export type NetworkOrganisationKind = 'company' | 'school' | 'trade_body' | 'charity' | 'public_body' | 'other';
export const networkOrganisationKinds: NetworkOrganisationKind[] = ['company', 'school', 'trade_body', 'charity', 'public_body', 'other'];

export type PositionKind = 'job' | 'board_seat' | 'education' | 'membership' | 'volunteering';
export const positionKinds: PositionKind[] = ['job', 'board_seat', 'education', 'membership', 'volunteering'];

export type CredentialKind = 'qualification' | 'skill' | 'language' | 'award' | 'talk';
export const credentialKinds: CredentialKind[] = ['qualification', 'skill', 'language', 'award', 'talk'];

export const positionKindLabels: Record<PositionKind, string> = {
	job: 'Job',
	board_seat: 'Board seat',
	education: 'Education',
	membership: 'Member',
	volunteering: 'Volunteer'
};

export const credentialKindLabels: Record<CredentialKind, string> = {
	qualification: 'Qualification',
	skill: 'Skill',
	language: 'Language',
	award: 'Award',
	talk: 'Talk'
};

/** The limits migration 0309 puts on the profile facts' columns, stated once for the action and the page. */
export const profileFactLimits = {
	longestHeadline: 220,
	longestLocation: 100,
	longestAbout: 2600,
	longestOrganisationName: 200,
	longestTitle: 200,
	longestLabel: 200,
	longestDetail: 500,
	mostPositions: 60,
	mostCredentials: 100
} as const;

/** A month as YYYY-MM or a year as YYYY, as a profile gives it. */
export const profileDatePattern = /^[0-9]{4}(-(0[1-9]|1[0-2]))?$/;

/** A Companies House company number, as the register keeps it. */
export const companyNumberPattern = /^[A-Z0-9]{8}$/;
