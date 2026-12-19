<script lang="ts">
	import { companyEmailAttachmentHref } from '$lib/components/organisations/organisationPages';
	import { fileSizeShown, type CompanyEmailAttachment } from '$lib/data/companyMail/companyInbox';
	import { panelEmptyClasses, panelListClasses } from '$lib/components/workspace/workspaceStyles';

	let { organisationId, attachments }: { organisationId: string; attachments: CompanyEmailAttachment[] } = $props();
</script>

{#if attachments.length === 0}
	<p class={panelEmptyClasses}>This email carried no files.</p>
{:else}
	<ul class={panelListClasses}>
		{#each attachments as attachment (attachment.id)}
			<li class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm">
				<a href={companyEmailAttachmentHref(organisationId, attachment.id)} class="min-w-0 font-medium wrap-anywhere text-action hover:underline">
					{attachment.filename}
				</a>
				<span class="text-ink-subtle">{fileSizeShown(attachment.byteCount)}</span>
			</li>
		{/each}
	</ul>
{/if}
