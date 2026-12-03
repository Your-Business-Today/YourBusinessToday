<script lang="ts">
	import type { ServiceEndEmail } from '$lib/data/serviceEnding/serviceEndConfirmation';

	let { email, to }: { email: ServiceEndEmail; to: string } = $props();
</script>

<details class="text-sm">
	<summary class="cursor-pointer text-chalk-muted">To {to}: {email.subject}</summary>
	<div class="mt-2 flex flex-col gap-2 whitespace-pre-line text-chalk-subtle">
		{#each email.paragraphs as paragraph, index (index)}<p>{paragraph}</p>{/each}
	</div>
</details>
