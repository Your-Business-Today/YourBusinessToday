<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { dangerButtonClasses, primaryButtonClasses } from '$lib/components/site/formStyles';
	import { agentPushFields } from '$lib/data/phoneLines/agentPush';

	let { pushId }: { pushId: string } = $props();
</script>

<div class="flex flex-wrap gap-3">
	<form method="POST" action="?/approveAgentPush">
		<input type="hidden" name={agentPushFields.pushId} value={pushId} />
		<SubmitButton class={primaryButtonClasses} savingLabel="Pushing…">Approve and push</SubmitButton>
	</form>
	<form method="POST" action="?/declineAgentPush">
		<input type="hidden" name={agentPushFields.pushId} value={pushId} />
		<SubmitButton class={dangerButtonClasses} savingLabel="Declining…">Decline</SubmitButton>
	</form>
</div>
