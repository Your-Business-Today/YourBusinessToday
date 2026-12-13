<script lang="ts">
	import { fieldClasses } from '$lib/components/site/formStyles';
	import SmallCapsField from '$lib/components/site/SmallCapsField.svelte';
	import {
		fewestDeploysBetweenRefactors,
		mostDeploysBetweenRefactors
	} from '$lib/data/projectDetailsRules';
	import type { Project } from '$lib/server/projects/projectRecord';

	let { project }: { project: Project } = $props();

	const minuteStep = 60;
</script>

<div class="flex flex-wrap gap-4">
	<SmallCapsField label="Default branch" class="max-w-48">
		<input name="defaultBranch" value={project.defaultBranch} class={fieldClasses} />
	</SmallCapsField>
	<SmallCapsField label="Refactor every … deploys" class="max-w-48">
		<input
			name="refactorEveryDeploys"
			type="number"
			min={fewestDeploysBetweenRefactors}
			max={mostDeploysBetweenRefactors}
			step="1"
			value={project.refactorEveryDeploys}
			class={fieldClasses}
		/>
	</SmallCapsField>
	<SmallCapsField label="Deploy staging to main at" class="max-w-48">
		<input name="deployStagingAt" type="time" step={minuteStep} value={project.deployStagingAt ?? ''} class={fieldClasses} />
	</SmallCapsField>
	<label class="flex items-center gap-2 self-end pb-2 text-sm text-ink">
		<input name="deploysOnMerge" type="checkbox" checked={project.deploysOnMerge} class="size-4 accent-action" />
		Deploy on merge
	</label>
</div>
<p class="text-sm text-ink-subtle">
	Every push to the default branch counts as a deploy. At the number above a refactor round is raised on this project as the reminder to run it; 0 turns that off.
	Where the repository has a staging branch, work merges there and deploys nothing; at the time above, UK time, staging is promoted to the default branch as one pull request that merges itself at green. Blank means no window.
	Tick Deploy on merge to have each merge into staging promoted the same way by itself once its checks pass; merges that land while that pull request is still open go out with it. Left unticked, staging waits for the time above or Deploy now.
</p>
