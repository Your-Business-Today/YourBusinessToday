<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { staffLimits as limits } from '$lib/data/staff/staffRules';
	import type { StaffDetails } from '$lib/data/staff/staffDetails';

	let { details = null }: { details?: StaffDetails | null } = $props();
</script>

<div class="grid gap-4 md:grid-cols-3">
	<FormField label="Emergency contact">
		<input name="emergencyContactName" value={details?.emergencyContactName ?? ''} maxlength={limits.emergencyContactName} />
	</FormField>
	<FormField label="Relationship">
		<input name="emergencyContactRelationship" value={details?.emergencyContactRelationship ?? ''} maxlength={limits.emergencyContactRelationship} />
	</FormField>
	<FormField label="Their phone">
		<input type="tel" name="emergencyContactPhone" value={details?.emergencyContactPhone ?? ''} maxlength={limits.emergencyContactPhone} />
	</FormField>
	<FormField label="Right to work checked">
		<input type="date" name="rightToWorkCheckedOn" value={details?.rightToWorkCheckedOn ?? ''} />
	</FormField>
	<FormField label="Right to work runs out" hint="Leave blank when it does not">
		<input type="date" name="rightToWorkExpiresOn" value={details?.rightToWorkExpiresOn ?? ''} />
	</FormField>
</div>
