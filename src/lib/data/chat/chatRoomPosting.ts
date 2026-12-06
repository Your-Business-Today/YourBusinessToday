import { chatMessageRefusals } from './chatMessageRules';
import type { ChatRoom } from './chatRoomRules';

/** Why nothing can be done in the room, saying so with the archived room's own sentence; null when it is open. */
export function closedRoomRefusal(room: ChatRoom | undefined, archivedRefusal: string): string | null {
	if (room === undefined) return chatMessageRefusals.noSuchRoom;
	if (room.isArchived) return archivedRefusal;
	return null;
}

/** Why nothing can be said in the room, or null when it is open to be talked in. */
export function postingRefusal(room: ChatRoom | undefined): string | null {
	return closedRoomRefusal(room, chatMessageRefusals.archivedRoom);
}
