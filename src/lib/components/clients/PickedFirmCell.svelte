<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import { pickedFirmPage } from '$lib/data/pickedProspects/pickedFirmPage';
	import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';

	let { prospect, firmName }: { prospect: PickedProspect; firmName: string } = $props();
</script>

<RecordsCell>
	<a href={pickedFirmPage(prospect.companyNumber)} class="font-medium text-chalk hover:text-go hover:underline">{firmName}</a>
	<br /><span class="text-xs text-chalk-subtle">{prospect.companyNumber}</span>
	{#if prospect.clientId !== null}
		<a href={`/clients/${prospect.clientId}`} class="ml-2 text-xs text-go hover:underline">on the register</a>
	{/if}
</RecordsCell>
