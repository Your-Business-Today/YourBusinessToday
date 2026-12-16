<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import TestResultsTable from './TestResultsTable.svelte';
	import type { TestResult } from '$lib/data/approaches/testResults';

	let { results }: { results: TestResult[] } = $props();

	let isOpen = $state(false);
</script>

<Button look="ghost" onclick={() => (isOpen = true)}>Test rounds</Button>

<Modal title="Test rounds" bind:isOpen maxWidthClass="max-w-2xl">
	<p class="text-sm text-ink-muted">The sent emails that carry a test round or version. Replied counts the replies recorded on the Pipeline.</p>
	<TestResultsTable {results} />
</Modal>
