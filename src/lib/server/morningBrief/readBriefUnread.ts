import type { SupabaseClient } from '@supabase/supabase-js';
import { chatRoomAddress } from '$lib/data/morningBrief/briefAddresses';
import type { BriefUnreadRoom } from '$lib/data/morningBrief/morningBrief';
import { listChatRoomsForReader } from '$lib/server/chat/readChatUnreadCounts';
import { readChatRooms } from '$lib/server/chat/readChatRooms';
import type { ChatRoomKeeper } from '$lib/server/chat/chatRoomRecord';

const nothingNew = 0;

/** The chat rooms with messages the reader has not read, in the order the rooms are listed. Nothing is marked read. */
export async function readBriefUnread(serviceSupabase: SupabaseClient, reader: ChatRoomKeeper): Promise<BriefUnreadRoom[]> {
	const rooms = await readChatRooms(serviceSupabase, reader.organisationId);
	const listed = await listChatRoomsForReader(serviceSupabase, reader, rooms);
	return listed
		.filter((room) => room.unreadCount > nothingNew)
		.map(({ id, name, unreadCount }) => ({ roomId: id, name, unreadCount, href: chatRoomAddress(reader.organisationId, id) }));
}
