import type { ChatRoom } from './chatRoomRules';

/** A chat room for a test: top level, not general and not archived unless the extra says so. */
export const room = (id: string, name: string, extra: Partial<ChatRoom> = {}): ChatRoom => ({
	id,
	name,
	purpose: '',
	parentRoomId: null,
	isGeneral: false,
	isArchived: false,
	...extra
});
