<script lang="ts">
	import { buildTimeline, whatWeDoPath } from '$lib/data/consultancyOffer';
</script>

<section class="border-y border-line bg-surface">
	<div class="mx-auto max-w-4xl px-6 py-20 md:py-24">
		<p class="font-display text-sm text-action">How each one was built</p>
		<h2 class="mt-5 font-display text-3xl leading-tight font-medium md:text-4xl">
			The same way every time.
		</h2>
		<p class="mt-8 max-w-3xl text-lg text-ink-muted">
			A week with the people who do the work, mapping what arrives and what goes out. A proof of
			the idea in code before anything is committed to. Then live, and grown a piece at a time,
			each piece in use before the next is started. Their own AI assistant is connected to the
			same roles as the screens, so the team work from the assistant they already use.
		</p>
		<p class="mt-6 max-w-3xl text-ink-muted">
			Today we do it in {buildTimeline}. The seven steps are under What we do.
		</p>
		<a
			href={whatWeDoPath}
			class="mt-10 inline-block rounded border border-line px-6 py-2.5 font-display text-sm
				text-ink-muted transition hover:border-line-strong hover:text-ink"
		>
			How an engagement works
		</a>
	</div>
</section>
