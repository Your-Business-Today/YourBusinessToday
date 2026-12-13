<script lang="ts">
	import MarkAllReadForm from '$lib/components/projects/MarkAllReadForm.svelte';
	import NotificationRow from '$lib/components/projects/NotificationRow.svelte';
	import { accountNameLookup } from '$lib/data/accountNames';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import Button from '$lib/components/site/Button.svelte';

	let { data } = $props();

	const { notificationGroups } = $derived(data);
	const hasUnread = $derived(notificationGroups.some((group) => group.unreadCount > 0));

	const authorName = $derived(accountNameLookup(data.authors));

	function nameOrNobody(accountId: string | null): string | null {
		if (accountId === null) return null;
		return authorName(accountId);
	}
</script>

<svelte:head>
	<title>Notifications — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-8 px-6 py-16">
	<div class="flex items-baseline justify-between gap-4">
		<PageTitle>Notifications</PageTitle>
		{#if hasUnread}
			<MarkAllReadForm />
		{/if}
	</div>
	{#if notificationGroups.length === 0}
		<div class="flex flex-col items-center gap-4 rounded-md border border-dashed border-line p-8 text-center text-ink-subtle">
			<p>
				Nothing yet — you'll be told when someone posts on a task or goal whose conversation you are in or in a
				chat room of your organisation, when a task you asked for is done, and when a project you are on reports an error.
			</p>
			<Button href="/projects">Open your projects</Button>
		</div>
	{:else}
		<ul class="flex flex-col divide-y divide-line rounded-md border border-line">
			{#each notificationGroups as group (group.id)}
				<NotificationRow {group} authorName={nameOrNobody(group.messageAuthorId)} />
			{/each}
		</ul>
	{/if}
</div>
