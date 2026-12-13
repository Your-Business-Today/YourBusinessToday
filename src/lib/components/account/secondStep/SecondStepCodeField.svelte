<script lang="ts">
	import SmallCapsField from '$lib/components/site/SmallCapsField.svelte';
	import { fieldClasses } from '$lib/components/site/formStyles';
	import { secondStepCodePattern, secondStepCodeRules } from '$lib/data/secondStep/secondStepRules';
</script>

<SmallCapsField label="Code">
	<input
		name="code"
		inputmode="numeric"
		autocomplete="one-time-code"
		pattern={secondStepCodePattern}
		maxlength={secondStepCodeRules.digits}
		required
		class="{fieldClasses} font-mono tracking-widest"
	/>
</SmallCapsField>
