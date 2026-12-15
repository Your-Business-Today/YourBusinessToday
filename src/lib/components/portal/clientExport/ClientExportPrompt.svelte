<script lang="ts">
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { clientExportWords as words, exportPrompt } from '$lib/data/clientExport/clientExportWords';
</script>

<DashboardPanel title={words.promptTitle}>
	<div class="flex flex-col gap-3 px-4 py-4">
		<p class="text-sm text-ink-muted">{words.promptNote}</p>
		<p class="whitespace-pre-wrap font-mono text-sm text-ink">{exportPrompt}</p>
		<CopyTextButton text={exportPrompt} label="Copy" />
	</div>
</DashboardPanel>
