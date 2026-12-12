import type { Idea } from '$lib/data/ideas/idea';

export const ideaDialogKinds = { add: 'add', change: 'change', promote: 'promote', delete: 'delete', move: 'move' } as const;

export type IdeaDialogKind = (typeof ideaDialogKinds)[keyof typeof ideaDialogKinds];

/** Which dialog of the Ideas page is open, and the idea it is about: one at a time. */
export class IdeaDialogs {
	openKind = $state<IdeaDialogKind | null>(null);
	idea = $state<Idea | null>(null);

	show(kind: IdeaDialogKind, idea: Idea | null = null): void {
		this.idea = idea;
		this.openKind = kind;
	}

	close = (): void => {
		this.openKind = null;
	};

	isShowing(kind: IdeaDialogKind): boolean {
		return this.openKind === kind;
	}

	/** What a dialog's own close button sends: closed is the only thing it can ask for. */
	keepOpen(isOpen: boolean): void {
		if (!isOpen) this.close();
	}
}
