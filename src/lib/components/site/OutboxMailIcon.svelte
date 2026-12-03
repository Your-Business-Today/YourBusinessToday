<script lang="ts">
	let { sentCount }: { sentCount: number } = $props();
</script>

<a href="/clients/pipeline?stage=sent" aria-label={`Sent, ${sentCount} approach emails sent`} title="Sent approaches" class="relative text-chalk/80 transition hover:text-chalk">
	<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
		<rect x="3" y="5" width="18" height="14" rx="2" />
		<path d="m3 7 9 6 9-6" />
	</svg>
</a>
