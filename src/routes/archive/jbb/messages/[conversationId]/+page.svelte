<script lang="ts">
	import ConversationView from '$lib/components/legacyArchive/jbbMessages/ConversationView.svelte';

	let { data } = $props();
</script>

<ConversationView page={data} />
