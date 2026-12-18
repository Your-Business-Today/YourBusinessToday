<script lang="ts">
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { dangerButtonClasses, primaryButtonClasses } from '$lib/components/site/formStyles';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { agentPushFields, type AgentPush } from '$lib/data/phoneLines/agentPush';
	import { agentPushChangeWords, agentPushOutcomeWords } from '$lib/data/phoneLines/agentPushWords';

	let { pushes }: { pushes: AgentPush[] } = $props();
</script>

{#if pushes.length === 0}
	<EmptyState message="Nothing has been asked to be pushed to Ellie yet. Change a line's greeting, then ask to push it." />
{:else}
	<ul class="flex flex-col divide-y divide-line">
		{#each pushes as push (push.id)}
			<li class="flex flex-wrap items-start justify-between gap-3 py-3">
				<div class="flex min-w-0 flex-col gap-1">
					<p class="font-semibold text-ink">{push.lineCode}, {push.lineName}: {agentPushOutcomeWords(push.outcome)}</p>
					<p class="text-sm wrap-anywhere text-ink">{agentPushChangeWords(push)}</p>
					<p class="text-sm text-ink-muted">Asked {formatUkDateTime(push.askedAt)}</p>
					{#if push.note !== null}<p class="text-sm text-ink-muted">{push.note}</p>{/if}
				</div>
				{#if push.outcome === null}
					<div class="flex flex-wrap gap-3">
						<form method="POST" action="?/approveAgentPush">
							<input type="hidden" name={agentPushFields.pushId} value={push.id} />
							<SubmitButton class={primaryButtonClasses} savingLabel="Pushing…">Approve and push</SubmitButton>
						</form>
						<form method="POST" action="?/declineAgentPush">
							<input type="hidden" name={agentPushFields.pushId} value={push.id} />
							<SubmitButton class={dangerButtonClasses} savingLabel="Declining…">Decline</SubmitButton>
						</form>
					</div>
				{/if}
			</li>
		{/each}
	</ul>
{/if}
