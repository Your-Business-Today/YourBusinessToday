<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';

	let { name = '', contact = '', email = '', address = '' }: { name?: string; contact?: string; email?: string; address?: string } = $props();

	const nameHint = 'Who invoices are made out to, such as Jewel Bespoke Build Ltd. One customer for each business.';
</script>

<FormField label="Name" hint={nameHint}>
	<input type="text" name="name" required value={name} />
</FormField>
<FormField label="Contact" hint="The person at the customer an invoice is for.">
	<input type="text" name="contactName" value={contact} />
</FormField>
<FormField label="Email" hint="Where invoices are sent.">
	<input type="email" name="email" value={email} />
</FormField>
<FormField label="Address" hint="As it prints on an invoice, one line to a line.">
	<textarea name="address" rows="3" value={address}></textarea>
</FormField>
