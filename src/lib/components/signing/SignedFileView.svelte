<script lang="ts">
	import { fileViewingOf, fileViewings } from '$lib/projectDocuments/documentViewing';

	let { title, viewUrl, mimeType }: { title: string; viewUrl: string; mimeType: string } = $props();

	const viewing = $derived(fileViewingOf(mimeType));
</script>

{#if viewing === fileViewings.pdf}
	<iframe src={viewUrl} {title} class="h-[80vh] w-full border border-line bg-white"></iframe>
{:else if viewing === fileViewings.picture}
	<img src={viewUrl} alt={title} class="w-full border border-line" />
{:else}
	<a href={viewUrl} class="text-action underline">Open the document</a>
{/if}
