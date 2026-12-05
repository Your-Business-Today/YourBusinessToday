<script lang="ts">
	import PersonEventLedger from './PersonEventLedger.svelte';
	import type { ComponentProps } from 'svelte';

	let { events }: { events: ComponentProps<typeof PersonEventLedger>['events'] } = $props();
</script>

<section class="flex flex-col gap-4">
	<h2 class="font-display text-xl">History</h2>
	<PersonEventLedger {events} />
</section>
