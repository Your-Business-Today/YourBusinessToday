<script lang="ts">
	import PersonLinkList from './PersonLinkList.svelte';
	import type { PersonLink } from '$lib/server/people/getLinksForPeople';

	let { personId, links }: { personId: string; links: PersonLink[] } = $props();
</script>

<section class="flex flex-col gap-4">
	<h2 class="font-display text-xl">Links</h2>
	<PersonLinkList {personId} {links} />
</section>
