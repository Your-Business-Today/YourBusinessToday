<script lang="ts">
	import { describeDirector } from '$lib/data/pipeline/describeFirmPeople';
	import type { PickedFirmDirector } from '$lib/data/pickedProspects/pickedFirmDirector';

	let { people }: { people: PickedFirmDirector[] } = $props();
</script>

<div class="flex min-w-0 flex-col gap-3 p-6">
	<h3 class="font-display text-xs font-semibold tracking-widest text-chalk-subtle uppercase">People</h3>
	{#if people.length === 0}
		<p class="text-sm text-chalk/50">No current directors listed.</p>
	{/if}
	<ul class="flex flex-col gap-2 text-sm">
		{#each people as person (person.officerId)}
			{@const held = person.held}
			<li class="text-chalk/70">
				{#if held === null}
					{describeDirector(person)}
				{:else}
					<a href={`/people/${held.personId}`} class="text-chalk hover:text-signal">{describeDirector(person)}</a>
				{/if}
			</li>
		{/each}
	</ul>
</div>
