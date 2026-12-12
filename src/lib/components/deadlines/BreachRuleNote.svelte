<script lang="ts">
	import { breachReportingRule, icoBreachGuidanceUrl } from '$lib/data/dataBreaches/breachReportingLaw';
	import { ruleCitationWords } from './breachLogWords';
</script>

<p class="text-xs text-ink-subtle">
	<a href={breachReportingRule.url} class="hover:underline">{ruleCitationWords()}</a>
	The ICO's guidance, and where a breach is reported: <a href={icoBreachGuidanceUrl} class="hover:underline">{icoBreachGuidanceUrl}</a>.
</p>
