<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { exportInsteadLabel, exportInsteadNote, noClaudeYetSteps } from '$lib/portal/connectingClaude';
	import { portalExportPath } from '$lib/portal/portalPaths';
</script>

<DashboardPanel title="No Claude yet?">
	<ol class="flex list-decimal flex-col gap-1 py-4 pr-4 pl-9 text-sm text-ink-muted">
		{#each noClaudeYetSteps as step (step)}
			<li>{step}</li>
		{/each}
	</ol>
	<div class="flex flex-col gap-2 border-t border-line px-4 py-3 text-sm">
		<p class="text-ink-subtle">{exportInsteadNote}</p>
		<p><a href={portalExportPath} class="text-ink underline">{exportInsteadLabel}</a></p>
	</div>
</DashboardPanel>
