<script lang="ts">
	let { isChosen }: { isChosen: boolean } = $props();

	const chosenLook = $derived(isChosen ? 'border-4 border-action' : 'border-line-strong');
</script>

<span aria-hidden="true" class="h-3.5 w-3.5 shrink-0 rounded-full border {chosenLook}"></span>
