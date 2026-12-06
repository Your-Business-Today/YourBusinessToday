import type { ClientStage } from '$lib/data/clientLifecycle';

export const stageToneClasses: Record<ClientStage, string> = {
	lead: 'border-line text-ink-subtle',
	prospect: 'border-caution text-caution',
	client: 'border-positive text-positive',
	dormant: 'border-line text-ink-faint',
	lost: 'border-negative text-negative'
};

export const stageDotClasses: Record<ClientStage, string> = {
	lead: 'bg-raised',
	prospect: 'bg-caution',
	client: 'bg-positive',
	dormant: 'bg-raised',
	lost: 'bg-negative-ground'
};
