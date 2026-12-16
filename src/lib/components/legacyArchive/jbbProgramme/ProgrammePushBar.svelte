<script lang="ts">
	import { barStyleOf, type ProgrammeRuler } from '$lib/legacyArchives/jbb/programme/programmeRuler';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import type { ProgrammePush } from '$lib/legacyArchives/jbb/programme/programmeVariations';

	let { ruler, push }: { ruler: ProgrammeRuler; push: ProgrammePush } = $props();

	const looks = { firm: 'bg-caution/70', possible: 'border border-dashed border-caution bg-caution/15' };
	const look = $derived(push.isFirm ? looks.firm : looks.possible);
	const standing = $derived(push.isFirm ? 'approved' : push.statusName.toLowerCase());
	const title = $derived(
		`${push.displayNumber} pushes ${push.taskTitle} +${push.delayDays} d (${standing}): ${keptDateOf(push.start)} → ${keptDateOf(push.end)}`
	);
</script>

<div class={`absolute top-1.5 h-3.5 rounded-r ${look}`} style={barStyleOf(ruler, push.start, push.end)} {title}></div>
