<script lang="ts">
	const specialInstructions = [
		'Every site requires full PPE, boots and Hi-Vis, please ensure these are worn at all times, with all RAMS adhered to.',
		'We expect all of your work areas to be clean and tidy and left safe at the end of each working day.',
		'Ensure you are representing Jewel Bespoke Build by being polite and courteous to all clients and neighbours at all times.'
	];
	const projectsMailbox = 'projects@jewelbb.co.uk';
	const termsHref = 'https://www.jewelbb.co.uk/copy-of-privacy-policy';
</script>

<p class="italic">“This Works Order is issued subject to the terms and conditions which are appended hereto”</p>
<p><a href={termsHref} class="text-action hover:underline" rel="noopener noreferrer" target="_blank">Find terms of work order here</a></p>
<h4 class="font-semibold text-ink">Special Instructions</h4>
<ul class="list-disc pl-5">
	{#each specialInstructions as instruction (instruction)}<li>{instruction}</li>{/each}
</ul>
<h4 class="font-semibold text-ink">Insurances &amp; RAMS</h4>
<p>Contractors to send all insurance documents and RAMS prior to starting works on site — {projectsMailbox}</p>
