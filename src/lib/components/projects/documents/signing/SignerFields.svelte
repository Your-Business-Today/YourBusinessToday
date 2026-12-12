<script lang="ts">
	import { documentSigningLimits as limits } from '$lib/data/documentSigningRules';
	import { inputClasses, quietButtonClasses } from '$lib/components/site/formStyles';

	let signerKeys = $state([0]);
	let nextKey = 1;

	const canAddSigner = $derived(signerKeys.length < limits.mostSigners);
	const canRemoveSigner = $derived(signerKeys.length > 1);

	function addSigner() {
		signerKeys = [...signerKeys, nextKey];
		nextKey += 1;
	}

	function removeSigner(key: number) {
		signerKeys = signerKeys.filter((signerKey) => signerKey !== key);
	}
</script>

<fieldset class="flex flex-col gap-2">
	<legend class="text-sm font-semibold text-ink-subtle">Signers, in order</legend>
	{#each signerKeys as key, index (key)}
		<div class="flex items-center gap-2">
			<span class="w-5 text-sm text-ink-faint">{index + 1}.</span>
			<input name="signerName" required maxlength={limits.longestSignerName} placeholder="Full name" aria-label="Signer {index + 1} name" class={`flex-1 ${inputClasses}`} />
			<input name="signerEmail" type="email" required maxlength={limits.longestEmail} placeholder="Email" aria-label="Signer {index + 1} email" class={`flex-1 ${inputClasses}`} />
			{#if canRemoveSigner}
				<button type="button" onclick={() => removeSigner(key)} class={quietButtonClasses} aria-label="Remove signer {index + 1}">Remove</button>
			{/if}
		</div>
	{/each}
	{#if canAddSigner}
		<button type="button" onclick={addSigner} class={`self-start ${quietButtonClasses}`}>Add a signer</button>
	{/if}
</fieldset>
