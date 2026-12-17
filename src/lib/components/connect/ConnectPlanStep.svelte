<script lang="ts">
	import PortalClaudePlanRow from '$lib/components/portal/PortalClaudePlanRow.svelte';
	import ConnectSection from './ConnectSection.svelte';
	import { connectSectionHeadings, publicClaudePlanSteps } from '$lib/data/connectYourClaude';
	import { desktopNote } from '$lib/portal/connectingClaude';
</script>

<ConnectSection stepNumber={2} heading={connectSectionHeadings.plans}>
	<ul class="flex flex-col divide-y divide-line">
		{#each publicClaudePlanSteps as planSteps (planSteps.plans)}
			<PortalClaudePlanRow {planSteps} />
		{/each}
	</ul>
	<p class="text-sm text-ink-subtle">{desktopNote}</p>
</ConnectSection>
