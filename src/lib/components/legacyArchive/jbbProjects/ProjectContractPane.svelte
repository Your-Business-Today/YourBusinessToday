<script lang="ts">
	import ArchivedAmendmentsTable from './ArchivedAmendmentsTable.svelte';
	import ArchivedFieldsPane from './ArchivedFieldsPane.svelte';

	let { contract, amendments }: { contract: Record<string, string> | null; amendments: Record<string, string>[] } = $props();
</script>

<ArchivedFieldsPane fields={contract} emptyTitle="No contract terms were kept" />
<div class="border-t border-line">
	<ArchivedAmendmentsTable {amendments} />
</div>
