<script lang="ts">
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import AdminUserRow from '$lib/components/admin/AdminUserRow.svelte';
	import BuildModelsPanel from '$lib/components/admin/BuildModelsPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Admin — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<div class="flex items-baseline justify-between gap-3">
			<PageTitle>Admin</PageTitle>
			<div class="flex items-baseline gap-4">
				<a
					href="/admin/stripe-payments"
					class="font-display text-xs text-ink-subtle underline transition hover:text-ink"
				>
					Stripe payments to check ({data.stripePaymentsToCheck})
				</a>
				<a
					href="/admin/documents"
					class="font-display text-xs text-ink-subtle underline transition hover:text-ink"
				>
					Client documents
				</a>
				<a
					href="/admin/trust-facts"
					class="font-display text-xs text-ink-subtle underline transition hover:text-ink"
				>
					Trust and security facts
				</a>
			</div>
		</div>
		<p class="text-ink-muted">
			The models that build each task, every account, its credit balance, the controls to adjust
			credits, restrict access, or delete an account, and every purchase made through Stripe.
		</p>
	</div>
	<FormOutcomeNote message={form?.message} />
	<BuildModelsPanel settings={data.buildModels} />
	<ul class="flex flex-col divide-y divide-line rounded-md border border-line">
		{#each data.users as user (user.email)}
			<AdminUserRow {user} />
		{/each}
	</ul>
</div>
