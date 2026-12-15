<script lang="ts">
	import BrochuresPanel from './BrochuresPanel.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import MailshotPanel from './MailshotPanel.svelte';
	import TaggedContentTable from './TaggedContentTable.svelte';
	import type { MarketingPage } from '$lib/server/legacyArchives/jbb/sales/marketingReader';

	let { page }: { page: MarketingPage } = $props();
</script>

<p class="text-sm text-ink-subtle">
	Everything staff tagged as usable for marketing, by project: progress updates, progress photos and programme milestones. A mailshot or a
	brochure used only what was listed here.
</p>
<MailshotPanel mailshots={page.mailshots} />
<BrochuresPanel brochures={page.brochures} />
{#each page.taggedProjects as project (project.projectName)}
	<DashboardPanel title={project.projectName}>
		<TaggedContentTable projectName={project.projectName} tags={project.tags} />
	</DashboardPanel>
{:else}
	<DashboardPanel><EmptyState message="Nothing was tagged for marketing." /></DashboardPanel>
{/each}
