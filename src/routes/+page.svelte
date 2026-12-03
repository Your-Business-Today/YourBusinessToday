<script lang="ts">
	import BuiltForSection from '$lib/components/home/BuiltForSection.svelte';
	import DiscoveryCallSection from '$lib/components/home/DiscoveryCallSection.svelte';
	import HeroSection from '$lib/components/home/HeroSection.svelte';
	import HomePointsSection from '$lib/components/home/HomePointsSection.svelte';
	import PageMeta from '$lib/components/site/PageMeta.svelte';
	import TeamSection from '$lib/components/home/TeamSection.svelte';
	import WhatWeDoSection from '$lib/components/home/WhatWeDoSection.svelte';
	import { companyDetails } from '$lib/data/companyDetails';
	import { benefits, benefitsLabel } from '$lib/data/home/benefitsCopy';
	import { differenceLabel, differences } from '$lib/data/home/differenceCopy';
	import { heroHeadline } from '$lib/data/home/heroCopy';

	const pageTitle = `Your Business Today | ${heroHeadline}`;
	const pageDescription =
		'Work that moves by itself, lower overheads, stronger sales and marketing: we map how your business runs and automate the way information moves through it.';
	const shareImageUrl = `${companyDetails.websiteUrl}/favicon.svg`;
</script>

<PageMeta title={pageTitle} description={pageDescription} path="" imageUrl={shareImageUrl} />

<HeroSection />
<HomePointsSection label={benefitsLabel} points={benefits} isBanded />
<HomePointsSection label={differenceLabel} points={differences} />
<WhatWeDoSection />
<BuiltForSection />
<TeamSection />
<DiscoveryCallSection />
