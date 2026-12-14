import { describe, expect, it } from 'vitest';
import { createPortalSkill } from './skills/createPortalSkill';
import { portalDriftSkill } from './skills/portalDriftSkill';
import { portalStampLists } from './skills/portalStampLists';
import { agentSkillsOnProject } from './agentSkillsOnProject';
import { parseProjectRecord } from '$lib/server/projects/projectRecord';

const customerPortal = parseProjectRecord({ id: 'pfp', name: 'Jewel PFP Portal', status: 'building', project_type: 'customer_portal' });
const website = parseProjectRecord({ id: 'site', name: 'Jewel PFP Website', status: 'maintenance', environment_url: 'https://example.test' });
const noHistory = { cadenceChanges: [], runs: [] };
const now = new Date('2026-12-13T12:00:00Z');

describe('the two portal skills', () => {
	it('are expected on customer portals alone, the drift check monthly and never run', () => {
		const onPortal = agentSkillsOnProject(customerPortal, noHistory, now);
		const drift = onPortal.find((skill) => skill.key === portalDriftSkill.key);
		expect(drift?.cadence).toBe('monthly');
		expect(drift?.lastRun).toBeNull();
		expect(onPortal.map((skill) => skill.key)).toContain(createPortalSkill.key);
		expect(portalDriftSkill.isExpectedOn(website)).toBe(false);
		expect(createPortalSkill.isExpectedOn(website)).toBe(false);
	});

	it('carry the stamp’s exclusion lists, so no client’s domain, brand or roles cross over', () => {
		[createPortalSkill, portalDriftSkill].forEach((skill) => {
			portalStampLists.excluded.forEach((path) => expect(skill.prompt).toContain(path));
			portalStampLists.portalOwned.forEach((path) => expect(skill.prompt).toContain(path));
		});
	});

	it('start a new portal with an empty skills list and set its type', () => {
		expect(createPortalSkill.prompt).toContain('never copy a skill');
		expect(createPortalSkill.prompt).toContain('update_project_details with its projectId and projectType customer_portal');
	});

	it('only read the drift, and keep each run with its report', () => {
		expect(portalDriftSkill.needsReportLink).toBe(true);
		expect(portalDriftSkill.prompt).toContain('It changes no repository, sends nothing and raises no tasks.');
	});
});
