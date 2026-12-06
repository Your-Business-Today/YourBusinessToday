<script lang="ts">
	import PersonFacts from '$lib/components/people/PersonFacts.svelte';
	import PersonLinkList from '$lib/components/people/PersonLinkList.svelte';
	import PersonNoteTimeline from '$lib/components/people/PersonNoteTimeline.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { confirmButtonClasses, panelClasses, quietButtonClasses } from '$lib/components/site/formStyles';
	import type { ClientPerson } from '$lib/server/clients/getPeopleForClient';

	let {
		person,
		onEdit,
		onDraftApproach
	}: {
		person: ClientPerson;
		onEdit: (person: ClientPerson) => void;
		onDraftApproach: (person: ClientPerson) => void;
	} = $props();

	const contactLine = $derived(
		[person.role || person.officerRole, person.email, person.phone].filter(Boolean).join(' · ')
	);
	const canInvite = $derived(person.email !== '' && person.invitedAt === null);
	const otherCompanies = $derived(
		person.otherCompanyCount === 0
			? ''
			: `also at ${person.otherCompanyCount} other compan${person.otherCompanyCount === 1 ? 'y' : 'ies'}`
	);
</script>

<article class={panelClasses}>
	<div class="flex flex-wrap items-start justify-between gap-3">
		<div class="min-w-0">
			<p class="font-display">
				<a href={`/people/${person.id}`} class="hover:text-negative">{person.name}</a>
				{#if person.isPrimary}
					<span class="ml-2 rounded bg-raised px-2 py-0.5 text-xs text-ink-subtle">primary</span>
				{/if}
				{#if otherCompanies !== ''}
					<a href={`/people/${person.id}`} class="ml-2 text-xs text-ink-subtle hover:text-negative">{otherCompanies}</a>
				{/if}
			</p>
			<p class="text-xs text-ink-subtle">{contactLine === '' ? 'No details yet' : contactLine}</p>
			{#if person.sourceUrl !== ''}
				<p class="text-xs text-ink-faint">
					Found on <a href={person.sourceUrl} class="hover:text-negative">{person.sourceUrl}</a>
				</p>
			{/if}
		</div>
		<div class="flex flex-wrap gap-2">
			<button type="button" class={quietButtonClasses} onclick={() => onEdit(person)}>Edit</button>
			<button type="button" class={confirmButtonClasses} onclick={() => onDraftApproach(person)}>Ask your Claude to draft the approach</button>
			{#if canInvite}
				<form method="POST" action="?/inviteContact">
					<input type="hidden" name="contactId" value={person.contactId} />
					<SubmitButton class={quietButtonClasses} savingLabel="Inviting…">Invite</SubmitButton>
				</form>
			{/if}
			{#if person.invitedAt !== null}
				<p class="self-center text-xs text-ink-faint">Invited {formatBritishDate(person.invitedAt)}</p>
			{/if}
		</div>
	</div>
	<PersonFacts {person} />
	<PersonLinkList personId={person.id} links={person.links} />
	<PersonNoteTimeline personId={person.id} notes={person.notes} />
</article>
