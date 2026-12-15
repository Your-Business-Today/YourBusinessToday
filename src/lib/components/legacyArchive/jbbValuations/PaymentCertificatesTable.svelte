<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { photoHrefOf } from '$lib/legacyArchives/jbb/progress/archivedProgressPhoto';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { ArchivedPaymentCertificate } from '$lib/legacyArchives/jbb/valuations/paymentCertificates';

	let { label, certificates, fileIds }: { label: string; certificates: ArchivedPaymentCertificate[]; fileIds: Record<string, string> } = $props();

	const notStated = '—';
	const columns: RecordsColumn<ArchivedPaymentCertificate>[] = [
		{ key: 'certificate', label: 'Certificate' },
		{ key: 'issued', label: 'Issued', isWideOnly: true },
		{ key: 'certified', label: 'Certified amount', isFigure: true },
		{ key: 'claim', label: 'Valuation claim', isWideOnly: true },
		{ key: 'file', label: 'File' }
	];
	const fileHrefOf = ({ blobRef }: ArchivedPaymentCertificate) => photoHrefOf(fileIds[blobRef] ?? null);
</script>

<RecordsTable {label} {columns} rows={certificates} keyOf={(certificate) => certificate.certificateId} emptyMessage="No payment certificates.">
	{#snippet cells(certificate)}
		<RecordsCell label="Certificate">
			<span class="block font-semibold">{certificate.number}</span>
			<span class="block text-xs text-ink-subtle">{certificate.fileName}</span>
		</RecordsCell>
		<RecordsCell label="Issued" isWideOnly>{keptDateOf(certificate.issuedOn)}</RecordsCell>
		<RecordsCell kind="figure" label="Certified amount">
			{certificate.certifiedAmount === null ? notStated : poundsOf(certificate.certifiedAmount)}
			{#if certificate.isOverpaymentRecovered}<Badge label="Overpayment recovered" tone="warning" />{/if}
		</RecordsCell>
		<RecordsCell label="Valuation claim" isWideOnly>{certificate.claimName}</RecordsCell>
		<RecordsCell label="File">
			{@const href = fileHrefOf(certificate)}
			{#if href !== null}<a {href} class="underline">Open</a>{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
