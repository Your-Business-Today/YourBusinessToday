<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import DiscussionEntry from './DiscussionEntry.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { discussionLimits } from '$lib/data/approachDiscussion/discussionRules';
	import { isWaitingOnClaude, type DiscussionMessage } from '$lib/data/approachDiscussion/discussionMessage';

	let { companyNumber, discussion, canPost }: { companyNumber: string; discussion: DiscussionMessage[]; canPost: boolean } = $props();

	const tracker = new FormTracker();
	const isAwaitingAnswer = $derived(canPost && isWaitingOnClaude(discussion));
	const messageRows = 3;
</script>

<div class="flex min-w-0 flex-col gap-3 p-6">
	<h3 class="font-display text-xs font-semibold tracking-widest text-chalk-subtle uppercase">Discussion on this email</h3>
	{#if discussion.length === 0}
		<p class="text-sm text-chalk/50">Nothing said yet. This is where you and the Claudes working on the email talk it over. Say what you would change and Copy prompt hands it to your Claude, which answers here and rewrites the email.</p>
	{/if}
	<ol class="flex flex-col gap-3">
		{#each discussion as message (message.id)}
			<DiscussionEntry {message} />
		{/each}
	</ol>
	{#if isAwaitingAnswer}
		<p class="text-xs text-caution">Waiting for a Claude to answer: Copy prompt hands it this discussion.</p>
	{/if}
	{#if canPost}
		<form method="POST" action="?/discuss" use:enhance={tracker.submit()} class="flex flex-col gap-3">
			<input type="hidden" name="companyNumber" value={companyNumber} />
			<FormField label="Say something" hint="What to change, what to keep, or a question for whoever works on it next.">
				<textarea name="message" rows={messageRows} maxlength={discussionLimits.longestBody} required placeholder="Open with the award instead; the second paragraph runs long…"></textarea>
			</FormField>
			<div><Button type="submit" look="primary" isSaving={tracker.isSaving} savingLabel="Posting…">Post</Button></div>
			<FormErrorNote message={tracker.errorMessage} />
		</form>
	{/if}
</div>
