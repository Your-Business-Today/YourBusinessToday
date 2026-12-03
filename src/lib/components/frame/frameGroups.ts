import type { LineIconKind } from '$lib/components/site/lineIcons';
import type { NavigationLink } from '$lib/components/site/siteNavigation';

/** The folders of the side bar, in the order it shows them. The unnamed ones are plain links: the top and the rest. */
export const frameGroupOrder = ['top', 'work', 'sales', 'accounts', 'knowledge', 'more'] as const;

export type FrameGroupKey = (typeof frameGroupOrder)[number];

/** A numbered step of a journey as the side bar marks it: its number, its count, and whether to start there. */
export type FrameStepMark = { number: number; count: number | null; isStartHere: boolean };

/**
 * A side bar link, the icon it is drawn with, and the folder it sits in; a link that names none sits at the top.
 * A step of a journey carries its mark, and a tool is listed under its folder's Tools heading, after the steps.
 */
export type FrameLink = NavigationLink & { icon: LineIconKind; group?: FrameGroupKey; step?: FrameStepMark; isTool?: boolean };

/** A side bar link as its folder lists it: the folder is already said by where it sits. */
export type FrameSectionLink = NavigationLink & { icon: LineIconKind; step?: FrameStepMark };

/** A named folder of the side bar: what it is called and the icon it is drawn with. */
export type FrameFolder = { label: string; icon: LineIconKind };

/** One stretch of the side bar: a named folder that opens and closes, or plain links when it has none, and its tools. */
export type FrameSection = { key: FrameGroupKey; folder: FrameFolder | null; links: FrameSectionLink[]; tools: FrameSectionLink[] };

const frameFolders: Record<FrameGroupKey, FrameFolder | null> = {
	top: null,
	work: { label: 'Work', icon: 'briefcase' },
	sales: { label: 'Sales', icon: 'handshake' },
	accounts: { label: 'Accounts', icon: 'poundSterling' },
	knowledge: { label: 'Knowledge', icon: 'bookOpen' },
	more: null
};

const defaultGroup: FrameGroupKey = 'top';

/** The side bar's links gathered into their folders, in the folders' order; an empty folder is left out. */
export function frameSectionsOf(links: FrameLink[]): FrameSection[] {
	return frameGroupOrder
		.map((key) => sectionOf(key, links.filter((link) => (link.group ?? defaultGroup) === key)))
		.filter(({ links: sectionLinks, tools }) => sectionLinks.length + tools.length > 0);
}

function sectionOf(key: FrameGroupKey, groupLinks: FrameLink[]): FrameSection {
	const links = groupLinks.filter((link) => link.isTool !== true).map(asSectionLink);
	const tools = groupLinks.filter((link) => link.isTool === true).map(asSectionLink);
	return { key, folder: frameFolders[key], links, tools };
}

function asSectionLink({ href, label, icon, step }: FrameLink): FrameSectionLink {
	if (step === undefined) return { href, label, icon };
	return { href, label, icon, step };
}
