<script lang="ts">
	import { slotChoiceWords } from '$lib/brand/files/brandFileWords';
	import type { BrandFileSlot } from '$lib/brand/files/brandFileSlots';

	let { platform, slots }: { platform: string; slots: BrandFileSlot[] } = $props();
</script>

<optgroup label={platform}>
	{#each slots as slot (slot.key)}
		<option value={slot.key}>{slotChoiceWords(slot)}</option>
	{/each}
</optgroup>
