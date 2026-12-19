import { ideasLabel, ideasPath } from '$lib/data/ideas/ideasPage';
import { myBoardLabel, myBoardPath } from '$lib/data/boardStanding';
import { projectsLink } from '$lib/components/site/siteNavigation';
import { waitingOnYouLabel, waitingOnYouPath } from '$lib/data/waitingOnYou';
import type { FrameLink } from './frameGroups';

const workProjectsLink: FrameLink = { ...projectsLink, icon: 'folderKanban', group: 'work' };

const waitingOnYouLink: FrameLink = { href: waitingOnYouPath, label: waitingOnYouLabel, icon: 'listChecks', group: 'work' };

const myBoardLink: FrameLink = { href: myBoardPath, label: myBoardLabel, icon: 'layoutDashboard', group: 'work' };

const ideasLink: FrameLink = { href: ideasPath, label: ideasLabel, icon: 'lightbulb', group: 'work' };

export const workLinks: FrameLink[] = [workProjectsLink, myBoardLink, waitingOnYouLink];

/** Ideas, the stage before a project, are kept by Your Business Today's staff, so only they are offered the page. */
export const staffWorkLinks: FrameLink[] = [workProjectsLink, myBoardLink, ideasLink, waitingOnYouLink];
