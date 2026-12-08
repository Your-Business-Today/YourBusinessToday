/** The facts the trust and security page reads from YBT's records, each kept as one row of trust_facts (0333). */
export const trustFactKeys = {
	cyberEssentials: 'cyber_essentials',
	icoRegistration: 'ico_registration',
	cyberInsurance: 'cyber_insurance',
	lastRestoreTest: 'last_restore_test',
	otherProviders: 'other_providers'
} as const;

export type TrustFactKey = (typeof trustFactKeys)[keyof typeof trustFactKeys];

export const everyTrustFactKey: TrustFactKey[] = Object.values(trustFactKeys);

/** What each fact is, in words a person recording it reads. */
export const trustFactDescriptions: Record<TrustFactKey, string> = {
	cyber_essentials: 'The Cyber Essentials certificate: its number and level, with the register entry as evidence',
	ico_registration: "The ICO registration: its number, with the ICO register's entry as evidence",
	cyber_insurance: 'That we hold cyber insurance, without the limit',
	last_restore_test: 'When a restore from backup was last tested, for the portals and for yourbusiness.today',
	other_providers: 'Any provider beyond Annex C that touches portal data, and what it sees'
};

export function isTrustFactKey(candidate: string): candidate is TrustFactKey {
	return (everyTrustFactKey as string[]).includes(candidate);
}
