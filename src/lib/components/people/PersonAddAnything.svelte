<script lang="ts">
	import AddAnythingBox from '$lib/components/addAnything/AddAnythingBox.svelte';
	import { personContextActions } from '$lib/data/prospectContext/personContextActions';

	let { personId }: { personId: string } = $props();
</script>

<AddAnythingBox actions={personContextActions(personId)} />
