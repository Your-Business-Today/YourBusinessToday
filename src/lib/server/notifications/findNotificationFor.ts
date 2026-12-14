import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { columnsByMigration } from './getNotificationList';
import { parseNotificationRow, type NotificationListItem } from './notificationListItem';

function readNotification(supabase: SupabaseClient, recipientId: string, notificationId: string, columns: string) {
	return supabase
		.from('notifications')
		.select(columns)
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
	for (const columns of columnsByMigration) {
		const { data, error } = await readNotification(supabase, recipientId, notificationId, columns);
		if (error === null) return data === null ? null : parseNotificationRow(data);
		if (!isSchemaNotYetMigrated(error)) throw error;
	}
	return null;
}
