<script lang="ts">
	let { questions }: { questions: string[] } = $props();
</script>

<section class="border-y border-line bg-surface">
	<div class="mx-auto max-w-6xl px-6 py-20 md:py-24">
		<p class="font-display text-sm text-action">Things to ask</p>
		<h2 class="mt-5 max-w-3xl font-display text-3xl leading-tight font-medium">
			Ask your Claude, in your own words.
		</h2>
		<ul class="mt-8 grid gap-3 md:grid-cols-2">
			{#each questions as question (question)}
				<li class="rounded-md border border-line px-5 py-4 text-ink-muted">“{question}”</li>
			{/each}
		</ul>
	</div>
</section>
