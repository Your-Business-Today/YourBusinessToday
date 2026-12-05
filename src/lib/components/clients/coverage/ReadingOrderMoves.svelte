<script lang="ts">
	import ArrowIcon from '$lib/components/site/ArrowIcon.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import { firstPlace, type ReadingOrderRow } from '$lib/data/coverage/readingOrder';

	let { row }: { row: ReadingOrderRow } = $props();

	const isFirst = $derived(row.place <= firstPlace);
	const isLast = $derived(row.place >= row.outOf);
</script>

<form method="POST" action="?/moveInReadingOrder" class="flex flex-wrap items-center justify-end gap-2">
	<input type="hidden" name="outcode" value={row.outcode} />
	<Button type="submit" look="secondary" name="place" value={String(firstPlace)} disabled={isFirst}>To the top</Button>
	<Button type="submit" look="secondary" name="place" value={String(row.place - 1)} disabled={isFirst}><ArrowIcon direction="up" /> Up</Button>
	<Button type="submit" look="secondary" name="place" value={String(row.place + 1)} disabled={isLast}><ArrowIcon direction="down" /> Down</Button>
</form>
