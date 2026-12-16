export type LegalSectionSize = 'article' | 'compact';

export type LegalSectionClasses = {
	heading: string;
	paragraph: string;
	list: string;
	name: string;
	link: string;
};

export const legalSectionClasses: Record<LegalSectionSize, LegalSectionClasses> = {
	article: {
		heading: 'font-display text-2xl font-medium',
		paragraph: 'text-ink-muted',
		list: 'flex list-disc flex-col gap-2 pl-6 text-ink-muted',
		name: 'font-mono text-ink',
		link: 'text-ink underline underline-offset-4 hover:text-negative'
	},
	compact: {
		heading: 'mt-2 font-display text-sm font-medium text-ink first:mt-0',
		paragraph: 'text-sm leading-relaxed text-ink-muted',
		list: 'flex list-disc flex-col gap-1 pl-5 text-sm text-ink-muted',
		name: 'font-mono text-ink',
		link: 'text-sm text-ink underline underline-offset-4 hover:text-negative'
	}
};
