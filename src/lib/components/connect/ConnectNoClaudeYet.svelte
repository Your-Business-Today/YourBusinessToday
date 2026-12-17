<script lang="ts">
	import { connectSectionHeadings, talkFirstNote } from '$lib/data/connectYourClaude';
	import { discoveryCallLabel, discoveryCallPath } from '$lib/data/discoveryCall';
	import { noClaudeYetSteps } from '$lib/portal/connectingClaude';
</script>

<section class="flex flex-col gap-3 px-6">
	<h2 class="font-display text-lg font-medium">{connectSectionHeadings.noClaudeYet}</h2>
	<ol class="flex list-decimal flex-col gap-1 pl-5 text-sm text-ink-muted">
		{#each noClaudeYetSteps as step (step)}
			<li>{step}</li>
		{/each}
	</ol>
	<p class="text-sm text-ink-muted">
		{talkFirstNote}
		<a href={discoveryCallPath} class="text-ink underline underline-offset-4 transition hover:text-action">{discoveryCallLabel}</a>
	</p>
</section>
