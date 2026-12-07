<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/pickMore" use:enhance={tracker.submit()}>
	<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Reading accounts and picking, about half a minute…">Pick more now</Button>
</form>
