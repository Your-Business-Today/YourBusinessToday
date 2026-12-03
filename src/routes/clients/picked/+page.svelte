<script lang="ts">
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PickMoreProspectsForm from '$lib/components/clients/PickMoreProspectsForm.svelte';
	import PickedProspectsTable from '$lib/components/clients/PickedProspectsTable.svelte';
	import { pickingBand } from '$lib/data/pickedProspects/pickedProspectAnswer';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Picked by YBT — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href="/leads" class="font-display text-sm text-chalk/50 hover:text-chalk">← Leads</a>
		<PageTitle>Picked by YBT</PageTitle>
		<p class="text-chalk/70">
			Nobody adds these by hand. Each morning YBT picks {pickingBand}, and a Claude finds a business email for each on the firm's own pages.
			Pick more now reads more of a waiting cash screen and picks from it there and then, never a firm picked before.
		</p>
	</div>
	<div class="flex flex-col items-start gap-3">
		<PickMoreProspectsForm />
		<FormErrorNote message={form?.message ?? null} />
	</div>
	<PickedProspectsTable prospects={data.prospects} />
</div>
