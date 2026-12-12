import { moduleAction } from '../organisationModuleGate';
import { objectSchema } from '../actionTypes';
import { deadlinesOrganisationField } from './companyDeadlineSchemas';
import { recordKindsField } from './privacyNoticeSchemas';
import { keepNoticeVersionRun, privacyNoticeRun, setRecordKindsRun } from './privacyNoticeRuns';
import type { McpAction } from '../actionTypes';

const organisationOnly = objectSchema({ organisationId: deadlinesOrganisationField }, ['organisationId']);
const recordKindsInput = objectSchema({ organisationId: deadlinesOrganisationField, recordKinds: recordKindsField }, ['organisationId', 'recordKinds']);

export const privacyNoticeActions: McpAction[] = [
	moduleAction('deadlines', {
		name: 'read_privacy_notice',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: false,
		summary: "read an organisation's privacy notice as filled today from its details and the kinds of record it keeps, with every detail missing from it and the version kept",
		guidance: 'The notice is filled from what is held; no model writes it. Never fill a missing detail yourself: ask the person, and set it on the organisation’s details or with set_privacy_record_kinds.',
		inputSchema: organisationOnly,
		run: privacyNoticeRun
	}),
	moduleAction('deadlines', {
		name: 'set_privacy_record_kinds',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: true,
		summary: "set which kinds of personal data record an organisation keeps, how long it keeps them and whom it shares them with, so its privacy notice is filled from them",
		guidance: 'Ask the person rather than guess any period or recipient.',
		inputSchema: recordKindsInput,
		run: setRecordKindsRun
	}),
	moduleAction('deadlines', {
		name: 'keep_privacy_notice_version',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: true,
		summary: "keep an organisation's privacy notice as filled today as the next version of its privacy notice document; an unchanged notice is not kept twice",
		inputSchema: organisationOnly,
		run: keepNoticeVersionRun
	})
];
