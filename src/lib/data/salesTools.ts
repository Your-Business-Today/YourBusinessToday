import type { NavigationLink } from '$lib/components/site/siteNavigation';
import { scoreboardPath } from '$lib/data/salesScoreboard/scoreboardWeekWords';

/** A sales page that helps along the journey without being a step of it, and what it is for. */
export type SalesTool = NavigationLink & { purpose: string };

export const territoriesPath = '/clients/patches';

export const salesSkillsPath = '/clients/skills';

/** The sales pages listed below the journey, so they never read as steps; their records stay where they are. */
export const salesTools: SalesTool[] = [
	{ href: territoriesPath, label: 'Territories', purpose: 'The ground being worked, by postcode district, and how much of each has been covered.' },
	{ href: scoreboardPath, label: 'Scoreboard', purpose: 'Last week down the sales journey, as the directors are emailed it each Monday, and who has brought in what.' },
	{ href: salesSkillsPath, label: 'Skills', purpose: 'The writing instructions every approach email is drafted to, which directors change here or through their Claude.' }
];
