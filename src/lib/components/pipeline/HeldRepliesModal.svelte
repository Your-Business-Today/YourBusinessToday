<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import HeldReplyRow from './HeldReplyRow.svelte';
	import { isWrittenByAPerson, type HeldReply } from '$lib/data/receivedReplies/heldReply';

	let { replies }: { replies: HeldReply[] } = $props();

	let isOpen = $state(false);
	const fromPeople = $derived(replies.filter(isWrittenByAPerson));
	const automatic = $derived(replies.filter((reply) => !isWrittenByAPerson(reply)));
</script>

<Button look="ghost" onclick={() => (isOpen = true)}>Held replies ({fromPeople.length})</Button>

<Modal title="Held replies" bind:isOpen maxWidthClass="max-w-2xl">
	<p class="text-sm text-ink-muted">Replies the site received that moved no firm. Each went to consulting too. Put one on the firm it answers and the firm moves to Replied.</p>
	{#if fromPeople.length === 0}
		<EmptyState message="No reply from a person is held: every one is on its firm." />
	{/if}
	<ul class="flex flex-col divide-y divide-line">
		{#each fromPeople as reply (reply.id)}
			<HeldReplyRow {reply} />
		{/each}
	</ul>
	{#if automatic.length > 0}
		<details class="text-sm">
			<summary class="cursor-pointer text-ink-subtle">Automatic replies ({automatic.length})</summary>
			<ul class="flex flex-col divide-y divide-line">
				{#each automatic as reply (reply.id)}
					<HeldReplyRow {reply} />
				{/each}
			</ul>
		</details>
	{/if}
</Modal>
