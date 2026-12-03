<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { companyDetails } from '$lib/data/companyDetails';
	import { formatUkDayAndTime } from '$lib/data/britishDate';
	import { outboxStandingBadges } from './outboxStandingBadges';
	import type { OutboxEntry } from '$lib/data/approaches/outboxEntry';

	let { entry }: { entry: OutboxEntry } = $props();

	const badge = $derived(outboxStandingBadges[entry.standing]);
	const leadHref = $derived(entry.clientId === null ? null : `/leads/${entry.clientId}`);
</script>

<article class="flex flex-col gap-5 p-6">
	<header class="flex flex-col gap-3 border-b border-hairline pb-5">
		<div class="flex flex-wrap items-start justify-between gap-3">
			<h2 class="font-display text-xl font-semibold text-chalk">{entry.subject}</h2>
			<Badge label={badge.sentence} tone={badge.tone} />
		</div>
		<dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
			<dt class="text-chalk-subtle">To</dt>
			<dd class="text-chalk">{entry.toEmail}</dd>
			<dt class="text-chalk-subtle">Firm</dt>
			<dd class="text-chalk">
				{#if leadHref === null}{entry.firmName}{:else}<a href={leadHref} class="underline hover:text-daylight">{entry.firmName}</a>{/if}
			</dd>
			<dt class="text-chalk-subtle">Sent</dt>
			<dd class="text-chalk">{entry.sentAt === null ? 'Not sent' : formatUkDayAndTime(entry.sentAt)}</dd>
			<dt class="text-chalk-subtle">Replies to</dt>
			<dd class="text-chalk">{companyDetails.consultingEmail}</dd>
		</dl>
	</header>
	<p class="text-[15px] leading-relaxed whitespace-pre-line text-chalk/90">{entry.body}</p>
</article>
