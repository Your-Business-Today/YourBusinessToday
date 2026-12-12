<script lang="ts">
	import AddPersonForm from '$lib/components/people/AddPersonForm.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import BroughtInBySelect from './BroughtInBySelect.svelte';
	import { inputClasses, panelClasses } from '$lib/components/site/formStyles';
	import type { StaffMember } from '$lib/server/projects/getStaffDirectory';

	let { staffMembers, viewerId }: { staffMembers: StaffMember[]; viewerId: string } = $props();

	type LeadKind = 'company' | 'person';

	const leadKinds = { company: 'company', person: 'person' } as const;

	const toggleClasses = 'rounded px-3 py-1 font-display text-xs transition';
	const chosenToggleClasses = `${toggleClasses} bg-raised text-ink`;
	const availableToggleClasses = `${toggleClasses} text-ink-subtle hover:text-ink`;

	let leadKind = $state<LeadKind>('company');
</script>

<div class={panelClasses}>
	<div class="flex flex-wrap items-center justify-between gap-3">
		<h2 class="font-display text-lg">Add a lead</h2>
		<div class="flex gap-1 rounded-full border border-line p-1" role="group" aria-label="Kind of lead">
			<button
				type="button"
				class={leadKind === 'company' ? chosenToggleClasses : availableToggleClasses}
				onclick={() => (leadKind = 'company')}
			>
				Company
			</button>
			<button
				type="button"
				class={leadKind === 'person' ? chosenToggleClasses : availableToggleClasses}
				onclick={() => (leadKind = 'person')}
			>
				Person
			</button>
		</div>
	</div>
	{#if leadKind === leadKinds.person}
		<AddPersonForm action="/people?/addPerson" />
	{:else}
		<form method="POST" action="?/addLead" class="flex flex-col gap-4">
			<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				<input name="name" required placeholder="Company" aria-label="Company" class={inputClasses} />
				<input name="website" placeholder="https://" aria-label="Website" class={inputClasses} />
				<input name="contactName" placeholder="First contact" aria-label="First contact name" class={inputClasses} />
				<input
					name="contactEmail"
					type="email"
					placeholder="Their email"
					aria-label="First contact email"
					class={inputClasses}
				/>
				<BroughtInBySelect chosenId={viewerId} {staffMembers} optionPrefix="Brought in by " />
			</div>
			<div class="flex flex-wrap items-center justify-between gap-3">
				<p class="text-xs text-ink-subtle">
					Or let your own Claude do the reading:
					<a href="/clients/research" class="text-ink-muted hover:text-negative">research a company with your Claude</a>
					· <a href="/clients/prospect" class="text-ink-muted hover:text-negative">search Companies House</a>
				</p>
				<SubmitButton>Add as a lead</SubmitButton>
			</div>
		</form>
	{/if}
</div>
