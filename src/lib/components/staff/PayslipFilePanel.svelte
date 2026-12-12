<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PayslipFileForm from './PayslipFileForm.svelte';
	import { noPayslipFile, payslipFileTitle } from './payslipWords';
	import type { PayslipFile } from '$lib/data/staff/payslips/payslip';

	let { file, fileHref, canKeep }: { file: PayslipFile | null; fileHref: string; canKeep: boolean } = $props();
</script>

<DashboardPanel title={payslipFileTitle} isPadded>
	<div class="flex flex-col gap-4">
		{#if file === null}
			<p class="text-sm">{noPayslipFile}</p>
		{:else}
			<p class="text-sm"><a class="underline" href={fileHref}>{file.filename}</a></p>
		{/if}
		{#if canKeep}
			<PayslipFileForm />
		{/if}
	</div>
</DashboardPanel>
