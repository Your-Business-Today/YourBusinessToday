<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
	import type { AccountClosureConfirmation } from '$lib/data/accountClosure/accountClosureConfirmation';
	import { accountClosureDeliveryBadges } from './accountClosureDeliveryBadges';

	let { confirmation }: { confirmation: AccountClosureConfirmation } = $props();

	const badge = $derived(accountClosureDeliveryBadges[confirmation.delivery]);
	const { closed, recipient, email } = $derived(confirmation);
</script>

<article class="flex flex-col gap-2 border-t border-carriage-raised pt-4 first:border-t-0 first:pt-0">
	<header class="flex flex-wrap items-center justify-between gap-3">
		<p class="font-display text-sm text-chalk">{closed.name}'s access ended {dayInWords(confirmation.closedOn)}</p>
		<Badge label={badge.label} tone={badge.tone} />
	</header>
	<details class="text-sm">
		<summary class="cursor-pointer text-chalk-muted">To {recipient.name} &lt;{recipient.email}&gt;: {email.subject}</summary>
		<div class="mt-2 flex flex-col gap-2 whitespace-pre-line text-chalk-subtle">
			{#each email.paragraphs as paragraph, index (index)}<p>{paragraph}</p>{/each}
		</div>
	</details>
</article>
