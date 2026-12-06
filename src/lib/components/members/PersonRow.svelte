<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import PersonInitials from '$lib/components/workspace/PersonInitials.svelte';
	import { isOnThroughOrganisation } from '$lib/data/projectMemberStanding';
	import type { ProjectPerson } from '$lib/server/members/projectPersonRecord';

	let {
		person,
		canRemove,
		onRemove
	}: { person: ProjectPerson; canRemove: boolean; onRemove: (person: ProjectPerson) => void } =
		$props();

	const isNamedApartFromEmail = $derived(person.name !== person.email);
</script>

<li class="flex items-center gap-3 px-4 py-2">
	<PersonInitials name={person.name} />
	<span class="flex min-w-0 flex-1 flex-col">
		<span class="flex min-w-0 items-center gap-2">
			<span class="truncate font-display text-sm">{person.name}</span>
			{#if person.isOwner}
				<span class="shrink-0 rounded bg-positive-ground px-2 py-0.5 text-xs text-positive">Owner</span>
			{/if}
			{#if isOnThroughOrganisation(person)}
				<span
					title={`On this project through ${person.viaOrganisation}`}
					class="shrink-0 truncate rounded border border-line px-2 py-0.5 text-xs text-ink-subtle"
				>
					{person.viaOrganisation}
				</span>
			{/if}
		</span>
		{#if isNamedApartFromEmail}
			<span class="truncate text-xs text-ink-subtle">{person.email}</span>
		{/if}
	</span>
	{#if canRemove}
		<button
			type="button"
			onclick={() => onRemove(person)}
			aria-label={`Remove ${person.name}`}
			class="inline-flex items-center gap-1 shrink-0 rounded-md px-2 py-1 text-ink-faint transition hover:text-negative"
		>
			<LineIcon kind="close" class="h-4 w-4 shrink-0" />
		</button>
	{/if}
</li>
