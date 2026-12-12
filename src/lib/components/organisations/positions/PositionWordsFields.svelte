<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { contractPositionLimits as limits } from '$lib/data/contractPositionRules';
	import type { PositionGiven } from '$lib/projectDocuments/positions/contractPosition';

	let { words }: { words: PositionGiven | null } = $props();
</script>

<FormField label="Topic" hint="Such as Limitation of liability">
	<input type="text" name="topic" required maxlength={limits.longestTopic} value={words?.topic ?? ''} />
</FormField>
<FormField label="Our stance" hint="What the company wants on it">
	<textarea name="stance" rows="3" required maxlength={limits.longestStance}>{words?.stance ?? ''}</textarea>
</FormField>
<FormField label="At a push" hint="What it would accept if pressed; leave empty when nothing">
	<textarea name="fallback" rows="2" maxlength={limits.longestFallback}>{words?.fallback ?? ''}</textarea>
</FormField>
