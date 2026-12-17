<script lang="ts">
	import ProgrammeView from '$lib/components/legacyArchive/jbbProgramme/ProgrammeView.svelte';

	let { data } = $props();
</script>

<ProgrammeView project={data.project} programme={data.programme} view={data.view} />
