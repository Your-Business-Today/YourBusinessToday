/** How a staff member's Claude reads and changes the sales skills, stated once for each of their actions. */
export const salesSkillGuidance =
	'The sales skills are the writing instructions draft_prospect_approach and save_person_approach hand to the ' +
	'Claude that writes to a prospect, read afresh each time, so a saved change applies to the next email drafted. ' +
	'They are also on the site at /clients/skills. To change one, read_approach_skill first, change only the words the ' +
	'person asked to change, show them the before and after, and save_approach_skill with the whole new wording only on ' +
	'their yes. Every save is kept, so restore_approach_skill_version puts an earlier wording back. The style check ' +
	'that refuses a draft (no congratulation, no sourcing, no guesses, no meeting asks, short sentences) stays in ' +
	'the code whatever a skill says. Drafts already waiting at Ready to send keep their words until redrafted.';
