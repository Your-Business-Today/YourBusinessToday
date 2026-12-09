import type { SalesSkillKey } from './salesSkillKeys';

/** One saved wording of a sales skill; the latest saved is the one the connector hands out. */
export type SalesSkillVersion = {
	id: string;
	key: SalesSkillKey;
	wording: string;
	savedByName: string | null;
	savedAt: string;
};

/** A skill as it stands now, with every wording it has had, latest first. */
export type SalesSkill = {
	key: SalesSkillKey;
	title: string;
	purpose: string;
	wording: string;
	history: SalesSkillVersion[];
};
