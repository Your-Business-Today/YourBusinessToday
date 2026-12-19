import type { SupabaseClient } from '@supabase/supabase-js';
import {
	parseNotificationRow,
	type NotificationListItem
} from '$lib/server/notifications/notificationListItem';

export const notificationPageSize = 50;
const whatEachNotificationNames =
	'tasks(title, project_id), goals(title, project_id), task_comments(body, author_id), conversation_messages(body, author_account_id), project_events(kind, actor_account_id)';
const chatItNames = 'chat_rooms(name, organisation_id), chat_messages(body, author_account_id, chat_message_files(content_type))';

/** The columns the bell reads for each notification. */
export const notificationColumns = `*, ${whatEachNotificationNames}, ${chatItNames}, project_errors(what_failed, project_id)`;

function readLatestNotifications(supabase: SupabaseClient, recipientId: string, pageSize: number) {
	return supabase
		.from('notifications')
		.select(notificationColumns)
		.eq('recipient_id', recipientId)
		.order('created_at', { ascending: false })
		.limit(pageSize)
		.returns<Record<string, unknown>[]>();
}

export async function getNotificationList(
	supabase: SupabaseClient,
	recipientId: string,
	pageSize = notificationPageSize
): Promise<NotificationListItem[]> {
	const { data, error } = await readLatestNotifications(supabase, recipientId, pageSize);
	if (error) throw error;
	return data.map(parseNotificationRow);
}
