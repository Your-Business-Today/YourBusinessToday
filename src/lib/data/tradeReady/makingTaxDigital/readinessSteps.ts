export type ReadinessStep = 'software' | 'recordAsYouGo' | 'workAccount' | 'statements' | 'signUp' | 'diary' | 'agent';

export type ReadinessTicks = Partial<Record<ReadinessStep, boolean>>;

export const diaryStep = 'diary' satisfies ReadinessStep;

export const readinessSteps: ReadinessStep[] = ['software', 'recordAsYouGo', 'workAccount', 'statements', 'signUp', 'diary', 'agent'];

export function stepsReady(ticks: ReadinessTicks): number {
	return readinessSteps.filter((step) => ticks[step] === true).length;
}
