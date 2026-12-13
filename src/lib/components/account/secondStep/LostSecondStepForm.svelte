<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
</script>

<form method="POST" action="?/askForWayBackIn" class="flex flex-col gap-1">
	<p class="text-sm text-ink-subtle">Lost your phone, your app or your mailbox?</p>
	<SubmitButton class="{quietButtonClasses} self-start" savingLabel="Asking…">Ask an administrator for a way back in</SubmitButton>
</form>
