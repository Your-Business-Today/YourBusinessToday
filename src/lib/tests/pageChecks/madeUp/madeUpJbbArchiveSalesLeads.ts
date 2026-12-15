const keptDate = (day: string) => `${day}T09:00:00.0000000+00:00`;

/** The made-up leads the sales pages open. */
export const MadeUpLeadIds = { fernhill: 'mu-lead-fernhill', brook: 'mu-lead-brook', holt: 'mu-lead-holt', ivy: 'mu-lead-ivy' } as const;

/** The made-up strategy that found the first lead. */
export const madeUpStrategyId = 'mu-strategy-houses';

const madeUpLead = (leadId: string, number: string, stage: string, more: Record<string, string>) => ({
	LeadId: leadId,
	Number: number,
	Reference: '',
	ContactName: '',
	ContactEmail: '',
	ContactPhone: '',
	CompanyName: '',
	ProspectKind: '0',
	SiteAddress: '',
	Postcode: '',
	Summary: '',
	Notes: '',
	Source: '5',
	StrategyId: '',
	Stage: stage,
	StageChangedAt: keptDate('2026-08-01'),
	EstimatedValue: '',
	OwnerEmail: 'sales@made-up.example',
	CapturedAt: keptDate('2026-08-01'),
	ProjectId: '',
	LostReason: '',
	...more
});

/** Four made-up leads: one engaged with an overdue next action, one new, one won and one lost. */
export const madeUpLeads = [
	madeUpLead(MadeUpLeadIds.fernhill, '1', '2', {
		ContactName: 'Made-up Ada Fernhill',
		ContactEmail: 'ada@made-up.example',
		SiteAddress: '4 Made-up Lane',
		Postcode: 'MU2 2BB',
		Summary: 'Made-up rear extension and loft',
		Notes: 'Made-up: prefers calls after six.',
		Source: '0',
		StrategyId: madeUpStrategyId,
		StageChangedAt: keptDate('2026-11-25'),
		EstimatedValue: '250000.0000',
		CapturedAt: keptDate('2026-11-20')
	}),
	madeUpLead(MadeUpLeadIds.brook, '2', '0', {
		CompanyName: 'Made-up Brook Developments',
		ProspectKind: '2',
		Source: '1',
		Summary: 'Made-up new build on the plot',
		EstimatedValue: '80000.0000'
	}),
	madeUpLead(MadeUpLeadIds.holt, '3', '5', { ContactName: 'Made-up Cara Holt', StageChangedAt: keptDate('2026-11-01'), EstimatedValue: '120000.0000' }),
	madeUpLead(MadeUpLeadIds.ivy, '4', '6', {
		ContactName: 'Made-up Ivy Dale',
		StageChangedAt: keptDate('2026-10-01'),
		LostReason: 'Made-up went with another builder'
	})
];

/** The made-up strategies the leads were found by. */
export const madeUpStrategies = [{ StrategyId: madeUpStrategyId, Name: 'Made-up house-price strategy' }];

const madeUpActivity = (activityId: string, leadId: string, kind: string, summary: string, day: string) => ({
	LeadActivityId: activityId,
	LeadId: leadId,
	Kind: kind,
	Summary: summary,
	OccurredAt: keptDate(day),
	RecordedByEmail: 'sales@made-up.example'
});

/** The made-up timelines: a call and an overdue next action on the first lead, a next action still to come on the second. */
export const madeUpActivities = [
	madeUpActivity('mu-activity-1', MadeUpLeadIds.fernhill, '1', 'Made-up first call about the loft', '2026-11-25'),
	madeUpActivity('mu-activity-2', MadeUpLeadIds.fernhill, '14', 'Made-up call back with drawings', '2026-12-05'),
	madeUpActivity('mu-activity-3', MadeUpLeadIds.brook, '14', 'Made-up site walk', '2026-12-15')
];
