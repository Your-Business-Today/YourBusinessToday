<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import type { ProspectApproach } from '$lib/data/approaches/approach';

	let { approach }: { approach: ProspectApproach } = $props();
</script>

<article class="flex flex-col gap-3 border-b border-hairline px-6 py-5 last:border-b-0">
	<div class="flex flex-wrap items-start justify-between gap-3">
		<div class="flex min-w-0 flex-col gap-1">
			<h3 class="font-display text-base font-semibold text-chalk">{approach.firmName}</h3>
			<p class="text-xs text-chalk-subtle">{approach.companyNumber} · to {approach.toEmail}</p>
		</div>
		<form method="POST" action="?/remove">
			<input type="hidden" name="approachId" value={approach.id} />
			<Button type="submit" look="ghost" isDestructive>Take out</Button>
		</form>
	</div>
	<p class="font-display text-sm font-medium text-chalk">{approach.subject}</p>
	<p class="text-sm whitespace-pre-line text-chalk/80">{approach.body}</p>
</article>
