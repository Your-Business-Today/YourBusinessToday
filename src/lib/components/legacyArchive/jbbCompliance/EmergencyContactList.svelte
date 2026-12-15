<script lang="ts">
	import EmergencyContactCard from './EmergencyContactCard.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import type { EmergencyContact } from '$lib/legacyArchives/jbb/compliance/emergencyContacts';

	let { contacts }: { contacts: EmergencyContact[] } = $props();
</script>

{#if contacts.length === 0}
	<EmptyState title="No emergency contacts yet" message="They arrive with each new starter's Emergency Contact Form." />
{/if}
{#if contacts.length > 0}
	<ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
		{#each contacts as contact (contact.key)}
			<EmergencyContactCard {contact} />
		{/each}
	</ul>
{/if}
