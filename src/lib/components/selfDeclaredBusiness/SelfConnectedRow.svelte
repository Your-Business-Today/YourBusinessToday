<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { confirmButtonClasses, selectClasses } from '$lib/components/site/formStyles';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { businessBrainAddresses } from '$lib/data/businessBrainAddresses';
	import type { SelfConnectedBusiness } from '$lib/server/selfDeclaredBusiness/selfConnectedBusinesses';
	import type { LeadChoice } from './leadChoice';

	let { business, leads }: { business: SelfConnectedBusiness; leads: LeadChoice[] } = $props();

	const brainPath = $derived(businessBrainAddresses(business.organisationId).home);
	const acceptedOn = $derived(formatUkDateTime(business.acceptedAt));
</script>

<li class="flex min-w-0 flex-col gap-3 px-4 py-3">
	<div class="flex min-w-0 flex-col gap-1">
		<p class="font-display text-sm leading-snug">
			<a href={brainPath} class="transition hover:text-action">{business.companyName}</a>
			<span class="text-ink-muted">, company {business.companyNumber}</span>
		</p>
		<p class="text-xs text-ink-subtle">Terms accepted by {business.acceptedName}, {business.acceptedRole}, on {acceptedOn}</p>
	</div>
	<div class="flex flex-wrap items-center gap-3">
		<form method="POST" action="?/linkSelfConnected" class="flex min-w-0 flex-wrap items-center gap-2">
			<input type="hidden" name="organisationId" value={business.organisationId} />
			<select name="clientId" required aria-label={`Lead to link ${business.companyName} to`} class={selectClasses}>
				<option value="">Link to a lead…</option>
				{#each leads as lead (lead.id)}
					<option value={lead.id}>{lead.name}</option>
				{/each}
			</select>
			<SubmitButton class={confirmButtonClasses} savingLabel="Linking…">Link</SubmitButton>
		</form>
		<form method="POST" action="?/addSelfConnectedAsLead">
			<input type="hidden" name="organisationId" value={business.organisationId} />
			<SubmitButton class={confirmButtonClasses} savingLabel="Adding…">Add as a new lead</SubmitButton>
		</form>
	</div>
</li>
