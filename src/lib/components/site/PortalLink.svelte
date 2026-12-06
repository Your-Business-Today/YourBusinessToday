<script lang="ts">
	import LineIcon from './LineIcon.svelte';
	import { portalAddress } from '$lib/portal/portalAddress';

	let { class: extraClasses = '', isOnBand = false }: { class?: string; isOnBand?: boolean } = $props();

	const toneClasses = $derived(isOnBand ? 'text-band-muted hover:text-band-ink' : 'text-ink-muted hover:text-ink');
</script>

<a
	href={portalAddress.origin}
	target="_blank"
	rel="noopener"
	class="inline-flex items-center gap-1.5 font-display text-sm transition {toneClasses} {extraClasses}"
>
	Portal
	<LineIcon kind="externalLink" class="h-4 w-4" />
	<span class="sr-only">(opens in a new tab)</span>
</a>
