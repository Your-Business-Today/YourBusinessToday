import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { everySalesSkillKey } from '$lib/data/salesSkills/salesSkillKeys';
import { salesSkillLimits } from '$lib/data/salesSkills/salesSkillRules';
import { firstSalesSkillWording } from './firstWording/firstSalesSkillWording';

const migration = readFileSync('migrations/0334_sales_skills.sql', 'utf8');

function seededWording(key: string): string | undefined {
	const seed = new RegExp(`select '${key}', \\$wording\\$([\\s\\S]*?)\\$wording\\$`).exec(migration);
	return seed?.[1];
}

describe('the sales skills move into the database without a word changing', () => {
	it.each(everySalesSkillKey)('seeds %s with its wording exactly as it stood in the code', (key) => {
		expect(seededWording(key)).toBe(firstSalesSkillWording[key]);
	});

	it('allows every key the site knows, and the same longest wording', () => {
		everySalesSkillKey.forEach((key) => expect(migration).toContain(`'${key}'`));
		expect(migration).toContain(`between 1 and ${salesSkillLimits.longestWording}`);
	});
});
