<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import RequestRegisterTable from './RequestRegisterTable.svelte';
	import RequestSearchBox from './RequestSearchBox.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import type { RequestRegisterPage } from '$lib/server/legacyArchives/jbb/requests/requestRegisterPage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { register }: { register: RequestRegisterPage } = $props();

	const { project, words } = $derived(register);
</script>

<svelte:head>
	<title>{words.tab}: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: requests</PageTitle>
	<p class="text-sm text-ink-subtle">{register.summary}</p>
	<TabStrip tabs={register.registerTabs} selectedKey={register.register} />
	<DashboardPanel>
		<div class="px-6 pt-2">
			<TabStrip tabs={register.statusTabs} selectedKey={register.view} />
		</div>
		<RequestSearchBox
			action={register.registerHref}
			view={register.view}
			search={register.search}
			placeholder={words.placeholder}
			note={register.searchNote}
		/>
		<RequestRegisterTable requests={register.requests} emptyMessage={words.empty} />
	</DashboardPanel>
</div>
