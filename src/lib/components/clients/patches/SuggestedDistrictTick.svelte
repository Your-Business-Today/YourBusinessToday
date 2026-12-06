<script lang="ts">
	import type { SuggestedDistrict } from '$lib/server/patches/suggestDistricts';

	let { district }: { district: SuggestedDistrict } = $props();

	const isFree = $derived(district.heldBy === null);
	const holder = $derived(isFree ? '' : ` (in ${district.heldBy})`);
</script>

<label class="flex items-center gap-2 text-sm">
	<input type="checkbox" name="district" value={district.outcode} checked={isFree} disabled={!isFree} />
	<span class={isFree ? '' : 'text-ink-subtle'}>{district.outcode}{holder}</span>
</label>
