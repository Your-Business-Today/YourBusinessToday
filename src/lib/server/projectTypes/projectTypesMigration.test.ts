import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { projectTypeKeys } from '$lib/data/projectTypes/projectType';
import { projectTypesTable } from './getAllProjectTypes';

const migration = readFileSync('migrations/0400_project_types.sql', 'utf8');
const jewelPfpPortal = 'fc333447-4e74-4dd9-aa6b-a9db68e0a537';
const jewelPropertyServePortal = '86e5634f-bf01-4d01-9358-c8b98b128299';
const conservAquaPortal = '5035dc26-f165-4c9b-b308-4eb7aaaa2769';
const jewelBespokeBuildPortal = '29c7b712-da53-4729-9f93-0bdf2da04c2d';

describe('migration 0400, project types', () => {
	it('adds the types table and the type on a project, keeping both when a project goes', () => {
		expect(migration).toContain(`create table if not exists public.${projectTypesTable}`);
		expect(migration).toContain('reference_project_id uuid references public.projects (id) on delete set null');
		expect(migration).toContain('add column if not exists project_type text references public.project_types (key) on delete set null');
	});

	it('starts with customer portal, its reference Jewel PFP Portal', () => {
		expect(migration).toContain(`values ('${projectTypeKeys.customerPortal}', 'Customer portal')`);
		expect(migration).toContain(`set reference_project_id = '${jewelPfpPortal}'`);
	});

	it('makes the three live portals customer portals and leaves the archived one without a type', () => {
		[jewelPfpPortal, jewelPropertyServePortal, conservAquaPortal].forEach((projectId) => expect(migration).toContain(`'${projectId}'`));
		expect(migration).not.toContain(jewelBespokeBuildPortal);
	});

	it('fills only what is empty, so a re-run changes nothing', () => {
		expect(migration).toContain('on conflict (key) do nothing');
		expect(migration).toContain('and project_type is null');
		expect(migration).toContain('and reference_project_id is null');
	});

	it('lets the signed in read the types and staff alone choose a reference', () => {
		expect(migration).toContain('for select using (auth.uid() is not null)');
		expect(migration).toContain('for update using (public.is_project_manager()) with check (public.is_project_manager())');
		expect(migration).not.toMatch(/for (insert|delete|all)\b/);
	});

	it('drops nothing and gives up on a lock in seconds', () => {
		expect(migration).not.toMatch(/\bdrop (table|column)\b|\bdelete from\b/);
		expect(migration).toContain("set local lock_timeout = '5s';");
	});
});
