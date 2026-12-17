import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { getLatestMessageOnTasks } from '$lib/server/conversations/getLatestMessageOnTasks';
import { getUnreadOnTasks, type UnreadOnTask } from '$lib/server/notifications/getUnreadOnTasks';
import type { Account } from '$lib/server/accounts/accountRecord';
import type { ConversationMessage } from '$lib/server/conversations/messageRecord';
import type { GlobalTask } from '$lib/server/projects/getGlobalTaskPage';
import type { McpCaller } from '../resolveMcpCaller';
import type { WhatPersonOwes } from '$lib/server/owed/whatPersonOwes';

/**
 * The open tasks a person owes: those assigned to them, those that came back to them, and those whose title
 * names them, each with the latest message on it and what on it they have not looked at yet.
 */
export type OwedTasks = {
	assigned: GlobalTask[];
	followUps: GlobalTask[];
	named: GlobalTask[];
	name: string | null;
	latestByTask: Map<string, ConversationMessage>;
	unreadByTask: Map<string, UnreadOnTask>;
	accounts: Account[];
};

export async function getOwedTasks(caller: McpCaller, owes: WhatPersonOwes): Promise<OwedTasks> {
	const { assigned, followUps, named, person } = owes;
	const taskIds = [...assigned, ...followUps, ...named].map((task) => task.id);
	const [latestByTask, unreadByTask] = await Promise.all([
		getLatestMessageOnTasks(caller.supabase, taskIds, caller.isStaff),
		getUnreadOnTasks(caller.supabase, person.accountIds, taskIds)
	]);
	const authorIds = [...latestByTask.values()].map((message) => message.authorAccountId);
	const accounts = await getAccountsById(caller.supabase, authorIds);
	return { assigned, followUps, named, name: person.titleName, latestByTask, unreadByTask, accounts };
}
