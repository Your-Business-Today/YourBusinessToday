<script lang="ts">
	import Modal from '$lib/components/site/Modal.svelte';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { describeDueSchedule, type DueSchedule } from '$lib/data/books/page/billingRunPreview';
	import BooksPressButton from './BooksPressButton.svelte';

	let { dueSchedules, sellerName, isOpen = $bindable() }: { dueSchedules: DueSchedule[]; sellerName: string; isOpen: boolean } = $props();

	const isAnyDue = $derived(dueSchedules.length > 0);
</script>

<Modal title="Raise the schedules due today" bind:isOpen>
	<div class="flex flex-col gap-4">
		{#if isAnyDue}
			<p class="text-sm text-ink">As the morning run does, this raises one invoice for each schedule below. The emails go from {sellerName}'s accounts, the invoice email Send it sends.</p>
			<ul class="flex flex-col gap-2 text-sm text-ink">
				{#each dueSchedules as schedule (schedule.id)}
					<li>{schedule.customer}, {schedule.title}, {formatPoundsAndPence(schedule.amount)}: {describeDueSchedule(schedule)}.</li>
				{/each}
			</ul>
			<BooksPressButton action="?/runBillingSchedules" look="primary" savingLabel="Raising…">Raise them now</BooksPressButton>
		{:else}
			<p class="text-sm text-ink">No running schedule is due today; the morning run raises each on its day.</p>
		{/if}
	</div>
</Modal>
