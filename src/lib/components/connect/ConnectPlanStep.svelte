<script lang="ts">
	import ConnectSection from './ConnectSection.svelte';
	import { connectSectionHeadings, publicClaudePlanSteps } from '$lib/data/connectYourClaude';
	import { desktopNote } from '$lib/portal/connectingClaude';
</script>

<ConnectSection stepNumber={2} heading={connectSectionHeadings.plans}>
	{#each publicClaudePlanSteps as planSteps (planSteps.plans)}
		<div class="flex flex-col gap-2 border-t border-line pt-4">
			<h3 class="font-display text-ink">{planSteps.plans}</h3>
			<ol class="flex list-decimal flex-col gap-1 pl-5 text-sm text-ink-muted">
				{#each planSteps.steps as step (step)}
					<li>{step}</li>
				{/each}
			</ol>
		</div>
	{/each}
	<p class="text-sm text-ink-subtle">{desktopNote}</p>
</ConnectSection>
