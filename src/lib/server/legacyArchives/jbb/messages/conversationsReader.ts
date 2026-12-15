import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { chatMessagesOf } from '$lib/legacyArchives/jbb/messages/archivedChatMessages';
import { conversationsOf } from '$lib/legacyArchives/jbb/messages/archivedConversations';
import { readFieldsOf, readFileIdsOf } from '../progress/progressTables';
import { readStaffNamesIn } from '../activity/staffNamesReader';
import { MessageTables } from './messageTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchConversation = 'The export kept no conversation at this address.';

/** Every conversation the team had, the latest spoken in first. */
export async function readConversationsIn(supabase: SupabaseClient, archive: LegacyArchive) {
	const read = (tableName: string) => readFieldsOf(supabase, archive.id, tableName);
	const [conversations, members, messages, staffNames] = await Promise.all([
		read(MessageTables.conversations),
		read(MessageTables.members),
		read(MessageTables.messages),
		readStaffNamesIn(supabase, archive)
	]);
	return conversationsOf({ conversations, members, messages }, staffNames);
}

/** One conversation with every message in it, each picture opening its kept copy. */
export async function loadConversation(supabase: SupabaseClient, archive: LegacyArchive | null, conversationId: string) {
	if (archive === null) error(notFound, noSuchConversation);
	const read = (tableName: string) => readFieldsOf(supabase, archive.id, tableName);
	const [conversations, messageRows, reactionRows] = await Promise.all([
		readConversationsIn(supabase, archive),
		read(MessageTables.messages),
		read(MessageTables.reactions)
	]);
	const conversation = conversations.find((kept) => kept.conversationId === conversationId);
	if (conversation === undefined) error(notFound, noSuchConversation);
	const rows = messageRows.filter((fields) => fields.ConversationId === conversationId);
	const imageRefs = rows.map(({ ImageBlobRef = '' }) => ImageBlobRef).filter((blobRef) => blobRef !== '');
	const [fileIds, staffNames] = await Promise.all([readFileIdsOf(supabase, archive.id, imageRefs), readStaffNamesIn(supabase, archive)]);
	return { conversation, messages: chatMessagesOf(rows, reactionRows, { staffNames, fileIds }) };
}

/** A conversation's page as it reads it. */
export type ConversationPage = Awaited<ReturnType<typeof loadConversation>>;
