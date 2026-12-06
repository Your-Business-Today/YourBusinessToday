import type { BadgeTone } from '$lib/components/site/badgeTones';
import type { TeamWorkArea } from '$lib/data/teamWorkArea';

/** The dot beside each area's name on the Tasks page, so a glance down the column tells a job from a question or a document. */
export const teamWorkAreaDotClasses: Record<TeamWorkArea, string> = {
	administration: 'bg-daylight',
	sales: 'bg-positive',
	marketing: 'bg-caution',
	development: 'bg-sky',
	infrastructure: 'bg-teal',
	documents: 'bg-lilac'
};

export const inputAskedStatusTone: BadgeTone = 'warning';
