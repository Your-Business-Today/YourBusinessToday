<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { companyNumberLength } from '$lib/data/prospectRules';
	import { heldReasonLabels, type HeldReply } from '$lib/data/receivedReplies/heldReply';
	import { formatUkDateTime } from '$lib/data/britishDate';

	let { reply }: { reply: HeldReply } = $props();

	const tracker = new FormTracker();
</script>

<li class="flex flex-col gap-2 py-3">
	<p class="text-sm text-ink">
		<span class="font-semibold">{reply.fromEmail}</span>
		<span class="text-ink-subtle">· {formatUkDateTime(reply.receivedAt)} · {reply.subject}</span>
	</p>
	<p class="text-sm text-ink-muted">{reply.firstLine}</p>
	<p class="text-xs text-ink-subtle">Held because {heldReasonLabels[reply.heldBecause]}.</p>
	<form method="POST" action="?/placeHeldReply" use:enhance={tracker.submit()} class="flex flex-wrap items-end gap-3">
		<input type="hidden" name="replyId" value={reply.id} />
		<FormField label="The firm it answers, by company number">
			<input type="text" name="companyNumber" maxlength={companyNumberLength} required />
		</FormField>
		<Button type="submit" look="ghost" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Putting on the firm…">Put on the firm</Button>
	</form>
</li>
