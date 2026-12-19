import type { SupabaseClient } from '@supabase/supabase-js';
import { notificationColumns } from './getNotificationList';
import { parseNotificationRow, type NotificationListItem } from './notificationListItem';

function readNotification(supabase: SupabaseClient, recipientId: string, notificationId: string) {
	return supabase
		.from('notifications')
		.select(notificationColumns)
		.eq('recipient_id', recipientId)
		.eq('id', notificationId)
		.returns<Record<string, unknown>[]>()
		.maybeSingle();
}

/** One of the recipient's notifications, or null when no notification of theirs has that id. */
export async function findNotificationFor(
	supabase: SupabaseClient,
	recipientId: string,
	notificationId: string
): Promise<NotificationListItem | null> {
	const { data, error } = await readNotification(supabase, recipientId, notificationId);
	if (error) throw error;
	return data === null ? null : parseNotificationRow(data);
}
