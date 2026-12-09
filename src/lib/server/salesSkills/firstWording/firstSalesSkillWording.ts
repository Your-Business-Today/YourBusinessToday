import type { SalesSkillKey } from '$lib/data/salesSkills/salesSkillKeys';
import { aiFirstMessage, senderVoice } from './aiFirstMessage';
import { approvedPattern, shapeOfTheEmail } from './approachShape';

/**
 * Each sales skill's wording as it stood in the code on 9 Dec 2026, when it moved into sales_skill_versions (0334).
 * The migration seeds exactly these words; the connector falls back to them only before 0334 has run.
 */
export const firstSalesSkillWording: Record<SalesSkillKey, string> = {
	approach_voice: [senderVoice, aiFirstMessage].join(' '),
	approach_shape: [shapeOfTheEmail, approvedPattern].join(' ')
};
