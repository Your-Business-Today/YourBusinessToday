import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { expectMigrationOnlyAdds } from '$lib/server/companyDeadlines/deadlinesMigration.fixture';
import { ideaCategories, ideaLimits } from '$lib/data/ideas/ideaRules';
import { ideasTable } from './keptIdeas';

const migration = readFileSync('migrations/0368_ideas.sql', 'utf8');

describe('migration 0368, ideas', () => {
	it('holds each written field as long as the rules allow', () => {
		expect(migration).toContain(`check (char_length(summary) between 1 and ${ideaLimits.longestSummary} and summary !~ '[\\n\\r]')`);
		expect(migration).toContain(`check (char_length(details) <= ${ideaLimits.longestDetails})`);
		expect(migration).toContain(`check (char_length(had_by_name) <= ${ideaLimits.longestName})`);
	});

	it('holds the categories the rules allow', () => {
		expect(migration).toContain(`check (category in (${ideaCategories.map((category) => `'${category}'`).join(', ')}))`);
	});

	it('keeps one idea for a project, and keeps the idea when its project goes', () => {
		expect(migration).toContain(`create table if not exists public.${ideasTable}`);
		expect(migration).toContain('references public.projects (id) on delete set null');
		expect(migration).toContain('create unique index if not exists ideas_one_for_a_project');
	});

	it('lets staff write, and the people on a project read the idea kept for it', () => {
		expect(migration).toContain('for select using (public.is_project_manager() or (project_id is not null and public.can_reach_project(project_id)))');
		expect(migration).toContain('for insert with check (public.is_project_manager())');
	});

	it('only adds: it drops no table or column, updates no row and gives up on a lock in seconds', () => expectMigrationOnlyAdds(migration));
});
