import { leaderboardLink, type NavigationLink } from '$lib/components/site/siteNavigation';

/** A sales page that helps along the journey without being a step of it, and what it is for. */
export type SalesTool = NavigationLink & { purpose: string };

/** The sales pages listed below the journey, so they never read as steps; their records stay where they are. */
export const salesTools: SalesTool[] = [
	{ href: '/clients/scoreboard', label: 'Monday scoreboard', purpose: 'Last week down the sales journey, with the owner of each step, as the directors are emailed it each Monday.' },
	{ href: '/clients/patches', label: 'Territories', purpose: 'The ground being worked, territory by territory, across the whole country.' },
	{ href: '/clients/feed', label: 'Territory feed', purpose: 'What has happened on that ground, day by day.' },
	{ href: '/people', label: 'People', purpose: 'The directors and owners being pursued, across every company they hold.' },
	{ ...leaderboardLink, purpose: 'Who has brought in what, salesperson by salesperson.' }
];
