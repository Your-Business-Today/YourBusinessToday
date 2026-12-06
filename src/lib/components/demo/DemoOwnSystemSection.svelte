<script lang="ts">
	import { whatWeDoPath } from '$lib/data/consultancyOffer';
</script>

<section class="mx-auto max-w-6xl px-6 py-20 md:py-24">
	<p class="font-display text-sm text-action">Your own system</p>
	<h2 class="mt-5 max-w-3xl font-display text-3xl leading-tight font-medium md:text-4xl">
		The demo runs on ours. The real thing runs on yours.
	</h2>
	<div class="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
		<p class="text-lg text-ink-muted">
			When we build this for you it lives in your own Microsoft 365 tenant and your own Azure
			subscription. The portal builder reads your SharePoint folders and builds the portal from
			what it finds there: your jobs, your documents, your way of working.
		</p>
		<p class="text-lg text-ink-muted">
			Your data never sits on our servers. Your Claude connects to your portal the same way it
			connects to this demo, with a link that is yours, and every question it asks is answered
			from your own records under your own sign-in.
		</p>
	</div>
	<a
		href={whatWeDoPath}
		class="mt-10 inline-block rounded border border-line px-6 py-2.5 font-display text-sm
			text-ink-muted transition hover:border-line-strong hover:text-ink"
	>
		How an engagement works
	</a>
</section>
