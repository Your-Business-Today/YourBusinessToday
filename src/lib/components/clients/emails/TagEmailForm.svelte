<script lang="ts">
	import TagEmailRow from './TagEmailRow.svelte';
	import type { EmailTagTarget, TaggableEmail } from '$lib/data/emailTags/emailTagRules';

	let { target, taggableEmails }: { target: EmailTagTarget; taggableEmails: TaggableEmail[] } = $props();
</script>

{#if taggableEmails.length > 0}
	<details class="flex flex-col gap-3">
		<summary class="cursor-pointer text-sm font-medium text-ink">Tag a filed email here</summary>
		<ul class="mt-3 flex flex-col gap-3">
			{#each taggableEmails as email (email.id)}
				<TagEmailRow {target} {email} />
			{/each}
		</ul>
	</details>
{/if}
