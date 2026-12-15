/** A made-up moment as the portal's export wrote one. */
export const keptMoment = (day: string) => `${day}T09:00:00.0000000+00:00`;

/** A made-up right to work check: a cleared pass for a joiner unless more says otherwise. */
export const madeUpCheck = (id: string, name: string, more: Record<string, string>) => ({
	RightToWorkCheckId: id,
	PersonName: name,
	Email: `${id}@made-up.example`,
	JobRole: 'Made-up Joiner',
	EngagedAs: '0',
	EngagedSince: '',
	Route: '0',
	Reference: '',
	IdspProvider: '',
	SeenVia: '0',
	DocumentReference: 'MADE-UP-DOC-0001',
	CheckedByName: 'Made-up Jo Ash',
	CheckedOn: '2026-06-01',
	IsDocumentGenuine: 'true',
	IsLikenessConfirmed: 'true',
	IsPermittedToDoTheWork: 'true',
	IsEvidenceFiled: 'true',
	IsTimeLimited: 'false',
	PermissionExpiresOn: '',
	FollowUpOn: '',
	Outcome: '0',
	Notes: '',
	EvidenceUploadId: '',
	RecordedByEmail: 'office@made-up.example',
	RecordedAt: keptMoment('2026-06-01'),
	EngagementEndedOn: '',
	ConfirmedOn: '',
	...more
});

/** A made-up certificate on the training register. */
export const madeUpCertificate = (id: string, name: string, course: string, expiresOn: string, more: Record<string, string> = {}) => ({
	TrainingRecordId: id,
	PersonName: name,
	Email: 'made-up@made-up.example',
	Course: course,
	Provider: 'Made-up Training Ltd',
	CertificateNumber: `MU-${id}`,
	CompletedOn: '2025-01-10',
	ExpiresOn: expiresOn,
	CertificateUploadId: '',
	LastChasedAt: '',
	ChaseCount: '0',
	EndedOn: '',
	...more
});

/** A made-up workstation action, open unless more says otherwise. */
export const madeUpAction = (id: string, name: string, workstation: string, action: string, more: Record<string, string>) => ({
	WorkstationActionId: id,
	FormSubmissionId: `${id}-assessment`,
	PersonName: name,
	Workstation: workstation,
	QuestionKey: 'made-up-question',
	Action: action,
	State: '0',
	Note: '',
	ResolvedByEmail: '',
	ResolvedAt: '',
	RaisedAt: keptMoment('2026-10-01'),
	...more
});
