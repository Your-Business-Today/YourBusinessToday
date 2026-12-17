<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import ReadVatObligationsForm from './ReadVatObligationsForm.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { HmrcConnection } from '$lib/data/books/hmrc/hmrcConnection';

	let { organisationId, notSetUp, connection }: { organisationId: string; notSetUp: string | null; connection: HmrcConnection | null } = $props();

	const signInPath = $derived(`/organisations/${organisationId}/books/vat/hmrc-sign-in`);
	const environmentWords = { sandbox: "HMRC's sandbox", production: 'HMRC' } as const;
</script>

{#if notSetUp !== null}
	<p class="p-6 text-sm text-ink-subtle">{notSetUp}</p>
{:else if connection === null}
	<div class="flex flex-col gap-3 p-6">
		<p class="text-sm text-ink-subtle">Sign the company in to HMRC with its own Government Gateway, so YBT can read its VAT obligations and send its returns.</p>
		<div><Button href={signInPath}>Sign in to HMRC</Button></div>
	</div>
{:else}
	<p class="px-6 pt-6 text-sm text-ink-subtle">Signed in to {environmentWords[connection.environment]} on {formatBritishDate(connection.connectedOn)}.</p>
	<ReadVatObligationsForm />
{/if}
