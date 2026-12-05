/** Where a dragged row would land beside the row it is over: above it when moving up the list, below when moving down. */
export type DropSide = 'above' | 'below';

type Held = { key: string; place: number };

/**
 * The state of one drag in a ranked list: which row is held, which place it is over, and the move to make when it is
 * let go. A row dropped on its own place moves nothing.
 */
export class DragToPlace {
	held = $state<Held | null>(null);
	overPlace = $state<number | null>(null);

	pickUp(key: string, place: number, event: DragEvent): void {
		this.held = { key, place };
		const transfer = event.dataTransfer;
		if (transfer === null) return;
		transfer.effectAllowed = 'move';
		transfer.setData('text/plain', key);
	}

	hover(place: number, event: DragEvent): void {
		if (this.held === null) return;
		event.preventDefault();
		this.overPlace = place;
	}

	/** The side of the row at this place the held row would land on; null when it is not the row hovered or is the row held. */
	sideAt(place: number): DropSide | null {
		const held = this.held;
		if (held === null || this.overPlace !== place || held.place === place) return null;
		return held.place > place ? 'above' : 'below';
	}

	/** Lets go over a place: answers the row to move there, or null when nothing moves. */
	drop(place: number, event: DragEvent): Held | null {
		event.preventDefault();
		const held = this.held;
		this.letGo();
		if (held === null || held.place === place) return null;
		return { key: held.key, place };
	}

	letGo(): void {
		this.held = null;
		this.overPlace = null;
	}
}
