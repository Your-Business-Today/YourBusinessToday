<script lang="ts">
	import { firstTermsSections } from '$lib/data/leadFirstTerms/firstTermsSections';
</script>

<ol class="flex flex-col gap-5">
	{#each firstTermsSections as section, index (section.heading)}
		<li class="flex flex-col gap-2">
			<h2 class="font-display text-lg text-chalk">{index + 1}. {section.heading}</h2>
			{#each section.paragraphs as paragraph (paragraph)}
				<p class="text-chalk/70">{paragraph}</p>
			{/each}
		</li>
	{/each}
</ol>
