<script lang="ts">
	import { enhance } from '$app/forms';
	import Badge from '$lib/components/site/Badge.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import StarlingTokenForm from './StarlingTokenForm.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { BankFeedStanding } from '$lib/data/books/page/bankFeedStanding';

	let { standing, canManage, feedMessage }: { standing: BankFeedStanding; canManage: boolean; feedMessage: string | undefined } = $props();

	const disconnecting = new FormTracker();
</script>

<div class="flex flex-col gap-4 p-6">
	<div class="flex flex-wrap items-center gap-2">
		<Badge label={standing.badgeLabel} tone={standing.badgeTone} hasDot />
		<p class={['text-sm', standing.isFailing ? 'text-negative' : 'text-ink-subtle']}>{standing.sentence}</p>
	</div>
	<FlashMessage message={feedMessage} />
	{#if canManage}
		<StarlingTokenForm isConnected={standing.isConnected} />
		{#if standing.isConnected}
			<form method="POST" action="?/disconnectStarling" use:enhance={disconnecting.submit()}>
				<Button type="submit" look="ghost" isDestructive isSaving={disconnecting.isSaving} isSaved={disconnecting.isSaved} savingLabel="Disconnecting…">
					Disconnect Starling and delete the token
				</Button>
			</form>
		{/if}
	{:else}
		<p class="text-sm text-ink-faint">Someone who manages the organisation connects its bank.</p>
	{/if}
</div>
