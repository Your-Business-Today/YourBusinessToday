<script lang="ts">
	import ChatMessageItem from './ChatMessageItem.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import type { ConversationPage } from '$lib/server/legacyArchives/jbb/messages/conversationsReader';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: ConversationPage } = $props();

	const { conversation, messages } = $derived(page);
</script>

<svelte:head>
	<title>{conversation.title}: messages — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={archiveHref('/messages')} class="text-sm text-ink-subtle hover:text-ink">← All conversations</a>
	<PageTitle size="compact">{conversation.title}</PageTitle>
	<p class="text-sm text-ink-subtle">{conversation.members} · started by {conversation.startedBy}</p>
	<DashboardPanel>
		{#if messages.length === 0}
			<p class="px-6 py-4 text-sm text-ink-subtle">No messages were kept in this conversation.</p>
		{:else}
			<ol class="divide-y divide-line">
				{#each messages as message (message.messageId)}<ChatMessageItem {message} />{/each}
			</ol>
		{/if}
	</DashboardPanel>
</div>
