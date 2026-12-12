import { ukClockAt } from '$lib/data/ukClock';
import { missingDetailWords, noMissingDetails, noModelWords, recordKindsSaved, versionKeptWords } from '$lib/components/deadlines/privacyNoticeWords';
import { keepPrivacyNoticeVersion, readPrivacyNotice, setPrivacyRecordKinds, type PrivacyNoticeReading } from '$lib/server/privacyNotice/privacyNoticeCommands';
import type { ModuleActionDefinition } from '../organisationModuleGate';

type ModuleRun = ModuleActionDefinition['run'];

function today(): string {
	return ukClockAt(new Date()).date;
}

function describePrivacyNotice(organisationName: string, reading: PrivacyNoticeReading): string {
	const { filled, document } = reading;
	const { missing: missingDetails, markdown } = filled;
	const missing = missingDetails.length === 0 ? [noMissingDetails] : ['Missing from the notice:', ...missingDetails.map((detail) => `- ${missingDetailWords(detail)}`)];
	const kept = document === null ? 'No version kept yet.' : `Version ${document.versionNumber} is kept as organisation document ${document.id}.`;
	return [`${organisationName}'s privacy notice as filled today. ${noModelWords}`, kept, ...missing, '', markdown].join('\n');
}

export const privacyNoticeRun: ModuleRun = async (caller, _input, organisation) => {
	return describePrivacyNotice(organisation.name, await readPrivacyNotice(caller.supabase, organisation, today()));
};

export const setRecordKindsRun: ModuleRun = async (caller, input, organisation) => {
	const saved = await setPrivacyRecordKinds(caller.supabase, organisation.id, caller.accountId, input.recordKinds);
	if (typeof saved === 'string') return saved;
	return `${recordKindsSaved}\n${describePrivacyNotice(organisation.name, await readPrivacyNotice(caller.supabase, organisation, today()))}`;
};

export const keepNoticeVersionRun: ModuleRun = async (caller, _input, organisation) => {
	const kept = await keepPrivacyNoticeVersion(caller.supabase, organisation, caller.accountId, today());
	if (typeof kept === 'string') return kept;
	return `${versionKeptWords(kept.versionNumber)} Document ${kept.documentId}.`;
};
