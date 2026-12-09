/** The sales skills kept in sales_skill_versions (0334), each read by the connector actions that write to prospects. */
export const salesSkillKeys = {
	approachVoice: 'approach_voice',
	approachShape: 'approach_shape'
} as const;

export type SalesSkillKey = (typeof salesSkillKeys)[keyof typeof salesSkillKeys];

export const everySalesSkillKey: SalesSkillKey[] = Object.values(salesSkillKeys);

/** What each skill is called on the Skills page, and what it decides. */
export const salesSkillTitles: Record<SalesSkillKey, string> = {
	approach_voice: 'How we sound and what we sell',
	approach_shape: 'The shape of an approach email'
};

/** Which writing each skill steers, as the Skills page and the connector say it. */
export const salesSkillPurposes: Record<SalesSkillKey, string> = {
	approach_voice:
		'The voice every approach is written in and the AI-first message with its case. Read by draft_prospect_approach and save_person_approach.',
	approach_shape:
		'The order an approach email runs in, from the greeting to the sign-off, and the pattern every email takes its shape from. Read by draft_prospect_approach.'
};

export function isSalesSkillKey(value: string): value is SalesSkillKey {
	return (everySalesSkillKey as string[]).includes(value);
}
