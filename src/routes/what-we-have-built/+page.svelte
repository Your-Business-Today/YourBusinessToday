<script lang="ts">
	import WhatWeHaveBuiltSection from '$lib/components/built/WhatWeHaveBuiltSection.svelte';
	import DiscoveryCallSection from '$lib/components/home/DiscoveryCallSection.svelte';
	import PageMeta from '$lib/components/site/PageMeta.svelte';
	import { whatWeHaveBuiltLabel, whatWeHaveBuiltPath } from '$lib/data/builtProducts';

	const pageTitle = `${whatWeHaveBuiltLabel} | Your Business Today`;
	const pageDescription = 'The products Your Business Today has built and runs under its own name, beside the portals we build for businesses.';
</script>

<PageMeta title={pageTitle} description={pageDescription} path={whatWeHaveBuiltPath} />

<WhatWeHaveBuiltSection />
<DiscoveryCallSection />
