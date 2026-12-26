<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
	import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';
	import type { ReceptionistChatbot, ReceptionistProject } from '$lib/data/phoneLines/receptionist/lineReceptionist';
	import { receptionistWords } from '$lib/data/phoneLines/receptionist/receptionistWords';
	import { isAnsweredOnVapi } from '$lib/data/phoneLines/ringingRules';
	import ReceptionistForm from './ReceptionistForm.svelte';

	let { line, chatbots, projects }: { line: PhoneLine; chatbots: ReceptionistChatbot[]; projects: ReceptionistProject[] } = $props();

	const receptionist = $derived(line.receptionist);
	const isAnswering = $derived(receptionist?.isAnswering ?? false);
	const companyChatbots = $derived(chatbots.filter((chatbot) => chatbot.organisationId === line.organisationId));
	const companyProjects = $derived(projects.filter((project) => project.organisationId === line.organisationId));
	const hasChatbots = $derived(companyChatbots.length > 0);
</script>

{#if !isAnsweredOnVapi(line.ringing)}
	<div class="flex flex-col gap-3">
		<h3 class="font-display text-sm font-semibold text-ink-subtle">Receptionist</h3>
		<p class="text-sm text-ink">{receptionistWords(receptionist)}</p>
		{#if hasChatbots}
			<ReceptionistForm {line} chatbots={companyChatbots} projects={companyProjects} />
		{:else}
			<p class="text-sm text-ink-muted">{line.companyName} has no chatbot on Your Business Brain for a receptionist to answer from.</p>
		{/if}
		{#if isAnswering}
			<form method="POST" action="?/stopReceptionist">
				<input type="hidden" name={phoneLineFields.lineCode} value={line.lineCode} />
				<SubmitButton class={quietButtonClasses} savingLabel="Stopping…">Stop the receptionist</SubmitButton>
			</form>
		{/if}
	</div>
{/if}
