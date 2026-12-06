<script lang="ts">
	import { enhance } from '$app/forms';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/markAllRead" use:enhance={tracker.submit()}>
	<SubmitButton
		isSaving={tracker.isSaving} isSaved={tracker.isSaved}
		savingLabel="Marking…"
		class="rounded border border-line px-4 py-1.5 font-display text-xs
			text-ink-muted transition hover:border-action hover:text-action"
	>
		Mark all read
	</SubmitButton>
</form>
