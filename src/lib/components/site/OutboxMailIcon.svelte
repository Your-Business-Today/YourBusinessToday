<script lang="ts">
	import LineIcon from './LineIcon.svelte';

	let { sentCount }: { sentCount: number } = $props();
</script>

<a href="/clients/pipeline?stage=sent" aria-label={`Sent, ${sentCount} approach emails sent`} title="Sent approaches" class="inline-flex items-center gap-1 relative opacity-80 transition hover:opacity-100">
	<LineIcon kind="mail" class="h-5 w-5" />
</a>
