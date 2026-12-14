<script lang="ts">
	import { contactLineOf, type EmergencyContact } from '$lib/legacyArchives/jbb/compliance/emergencyContacts';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';

	let { contact }: { contact: EmergencyContact } = $props();

	const line = $derived(contactLineOf(contact));
</script>

<li class="flex flex-col gap-1 rounded border border-line p-3 text-sm">
	<span class="font-display font-semibold">{contact.personName}</span>
	{#if line !== ''}<span>{line}</span>{/if}
	{#if contact.phone !== ''}<a href={`tel:${contact.phone}`} class="underline">{contact.phone}</a>{/if}
	{#if contact.email !== ''}<a href={`mailto:${contact.email}`} class="underline">{contact.email}</a>{/if}
	{#if contact.address !== ''}<span class="whitespace-pre-line text-ink-subtle">{contact.address}</span>{/if}
	<span class="text-xs text-ink-subtle">
		Given {keptDateOf(contact.givenAt)}{#if !contact.isFromTheirOwnLink}&nbsp;· sent from the open form, not their own link{/if}
	</span>
</li>
