<script lang="ts">
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { formSectionTabsOf, type FormSection } from '$lib/legacyArchives/jbb/forms/formSections';

	let { section }: { section: FormSection } = $props();
</script>

<TabStrip tabs={formSectionTabsOf()} selectedKey={section} />
