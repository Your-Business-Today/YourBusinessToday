import { describe, expect, it } from 'vitest';
import { withAgentSkillsPage } from './agentSkillsPage';
import { currentProjectPage, projectPageLinks } from './projectPages';

const harbour = 'harbour-site';
const links = projectPageLinks(harbour);
const staff = { isStaff: true, isAdmin: false };
const administrator = { isStaff: false, isAdmin: true };
const client = { isStaff: false, isAdmin: false };

describe('the Agent skills tab', () => {
	it('comes last on a product for staff and administrators', () => {
		[staff, administrator].forEach((viewer) => {
			const shown = withAgentSkillsPage(links, harbour, viewer, false);
			expect(shown.at(-1)).toEqual({ key: 'agent-skills', label: 'Agent skills', href: '/projects/harbour-site/agent-skills' });
		});
	});

	it('is never on an internal project, nor shown to anyone outside the team', () => {
		expect(withAgentSkillsPage(links, harbour, staff, true)).toEqual(links);
		expect(withAgentSkillsPage(links, harbour, client, false)).toEqual(links);
	});

	it('is the page a project is on at its address', () => {
		expect(currentProjectPage(harbour, new URL('https://portal.example/projects/harbour-site/agent-skills'))).toBe('agent-skills');
	});
});
