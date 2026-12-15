<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import { archiveHref } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
</script>

<DashboardPanel>
	<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, the forms people sent in are listed here.">
		{#snippet action()}
			<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
		{/snippet}
	</EmptyState>
</DashboardPanel>
