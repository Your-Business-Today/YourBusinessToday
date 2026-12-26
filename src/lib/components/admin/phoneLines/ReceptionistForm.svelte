<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { primaryButtonClasses } from '$lib/components/site/formStyles';
	import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
	import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';
	import type { ReceptionistChatbot, ReceptionistProject } from '$lib/data/phoneLines/receptionist/lineReceptionist';

	let { line, chatbots, projects }: { line: PhoneLine; chatbots: ReceptionistChatbot[]; projects: ReceptionistProject[] } = $props();
	const receptionist = $derived(line.receptionist);
	const chosenChatbotId = $derived(receptionist?.chatbotId ?? '');
	const requestsProject = $derived(receptionist?.requestsProject);
	const chosenProjectId = $derived(requestsProject?.id ?? '');
</script>

<form method="POST" action="?/setUpReceptionist" class="flex flex-col gap-3">
	<input type="hidden" name={phoneLineFields.lineCode} value={line.lineCode} />
	<FormField label="Answer from the pages of" hint="Anyone who rings can hear what this chatbot may read.">
		<select name={phoneLineFields.chatbotId} required value={chosenChatbotId} class="w-full min-w-0">
			<option value="" disabled>Choose a chatbot</option>
			{#each chatbots as chatbot (chatbot.chatbotId)}
				<option value={chatbot.chatbotId}>{chatbot.name}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Raise callers’ requests on" hint="The project a request becomes a support task on, for someone who can open it.">
		<select name={phoneLineFields.requestsProjectId} value={chosenProjectId} class="w-full min-w-0">
			<option value="">No project: requests are to-dos</option>
			{#each projects as project (project.id)}
				<option value={project.id}>{project.name}</option>
			{/each}
		</select>
	</FormField>
	<div>
		<SubmitButton class={primaryButtonClasses} savingLabel="Setting up…">Have the receptionist answer</SubmitButton>
	</div>
</form>
