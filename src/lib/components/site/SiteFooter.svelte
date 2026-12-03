<script lang="ts">
	import BrandWordmark from './BrandWordmark.svelte';
	import NewsletterFooterSignUp from '$lib/components/newsletter/NewsletterFooterSignUp.svelte';
	import { caseStudyPath } from '$lib/data/caseStudies';
	import { companyDetails } from '$lib/data/companyDetails';
	import { whatWeDoLabel, whatWeDoPath } from '$lib/data/consultancyOffer';
	import { heroHeadline } from '$lib/data/home/heroCopy';
	import { discoveryCallPath, discoveryCallShortLabel } from '$lib/data/discoveryCall';
	import { newsletterName, newsletterPath } from '$lib/data/newsletterSignUp';
	import { taxCalculatorLabel, taxCalculatorPath } from '$lib/data/taxCalculator/taxCalculatorPath';
</script>

<footer class="border-t border-hairline bg-night print:hidden">
	<div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
		<NewsletterFooterSignUp />
		<div class="flex flex-col gap-1">
			<div class="flex items-center gap-3">
				<BrandWordmark fontSize={18} />
				<p class="text-sm text-chalk/60">
					{companyDetails.tradingName}. {heroHeadline}.
				</p>
			</div>
			<a
				href={`mailto:${companyDetails.consultingEmail}`}
				class="text-sm text-chalk/60 transition hover:text-chalk"
			>
				{companyDetails.consultingEmail}
			</a>
		</div>
		<div class="flex flex-wrap items-center gap-6">
			<a href="/about" class="text-sm text-chalk/60 transition hover:text-chalk">About us</a>
			<a href={whatWeDoPath} class="text-sm text-chalk/60 transition hover:text-chalk">
				{whatWeDoLabel}
			</a>
			<a href={caseStudyPath} class="text-sm text-chalk/60 transition hover:text-chalk">
				Case study
			</a>
			<a href={taxCalculatorPath} class="text-sm text-chalk/60 transition hover:text-chalk">
				{taxCalculatorLabel}
			</a>
			<a href={discoveryCallPath} class="text-sm text-chalk/60 transition hover:text-chalk">
				{discoveryCallShortLabel}
			</a>
			<a href={newsletterPath} class="text-sm text-chalk/60 transition hover:text-chalk">
				{newsletterName}
			</a>
			<a href="/terms" class="text-sm text-chalk/60 transition hover:text-chalk">
				Terms of service
			</a>
			<a href="/privacy" class="text-sm text-chalk/60 transition hover:text-chalk">
				Privacy statement
			</a>
			<a href="/company" class="text-sm text-chalk/60 transition hover:text-chalk">
				Company information
			</a>
		</div>
		<p class="w-full text-xs text-chalk/40">
			{companyDetails.legalName} · Registered in {companyDetails.registeredIn}, company number
			{companyDetails.registrationNumber} · Registered office: {companyDetails.registeredAddress}
		</p>
	</div>
</footer>
