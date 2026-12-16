import { addDays } from '$lib/data/calendarDays';
import { leadNoDays, leadNoRoutes, type LeadNoRoute } from './leadNoRules';
import type { LeadNoFacts } from './leadNoFacts';
import type { LeadDataDeletion } from './leadDataDeletion';

export const leadNoStandingKinds = { wentAhead: 'wentAhead', choosing: 'choosing', due: 'due', deleted: 'deleted' } as const;

const kinds = leadNoStandingKinds;

/** A No, the day it counted from and the day its deletion is due by. */
export type LeadNo = { route: LeadNoRoute; decidedOn: string; deleteBy: string };

/** Where a lead stands on the first terms' "If you do not go ahead", as its page and the connector both say it. */
export type LeadNoStanding =
	| { kind: typeof kinds.wentAhead }
	| { kind: typeof kinds.choosing; countsAsNoOn: string | null }
	| { kind: typeof kinds.due; leadNo: LeadNo; isOverdue: boolean }
	| { kind: typeof kinds.deleted; deletion: LeadDataDeletion };

/** The first No a lead has come to by today, or when it will count as one; nothing deletes by itself. */
export function leadNoStandingOf(facts: LeadNoFacts, today: string): LeadNoStanding {
	if (facts.deletion !== null) return { kind: kinds.deleted, deletion: facts.deletion };
	const hasGoneAhead = facts.hasSigned || facts.hasAcceptedQuote;
	if (hasGoneAhead) return { kind: kinds.wentAhead };
	const firstNo = earliestNoOf(facts);
	const isDecided = firstNo !== null && firstNo.decidedOn <= today;
	if (!isDecided) return { kind: kinds.choosing, countsAsNoOn: firstNo?.decidedOn ?? null };
	return { kind: kinds.due, leadNo: firstNo, isOverdue: firstNo.deleteBy < today };
}

/** The certificate a person reads: the one kept once deleted, else the one drafted while due, else none. */
export function certificateShownOf(standing: LeadNoStanding, drafted: string | null): string | null {
	if (standing.kind !== kinds.deleted) return drafted;
	const { deletion } = standing;
	return deletion.certificate;
}

function earliestNoOf(facts: LeadNoFacts): LeadNo | null {
	const noes = [quoteDeclined(facts), toldUsNo(facts), noChoiceAfterRoadmap(facts), firstTermsNeverAccepted(facts)];
	const known = noes.filter((leadNo) => leadNo !== null);
	const earliestFirst = known.sort((first, second) => first.decidedOn.localeCompare(second.decidedOn));
	return earliestFirst[0] ?? null;
}

function noDecidedOn(route: LeadNoRoute, decidedOn: string): LeadNo {
	return { route, decidedOn, deleteBy: addDays(decidedOn, leadNoDays.toDeleteAfterNo) };
}

function quoteDeclined({ quoteDeclinedOn }: LeadNoFacts): LeadNo | null {
	if (quoteDeclinedOn === null) return null;
	return noDecidedOn(leadNoRoutes.quoteDeclined, quoteDeclinedOn);
}

function toldUsNo({ refusal }: LeadNoFacts): LeadNo | null {
	if (refusal === null) return null;
	return noDecidedOn(leadNoRoutes.toldUsNo, refusal.toldOn);
}

function noChoiceAfterRoadmap({ roadmapFirstSeenOn }: LeadNoFacts): LeadNo | null {
	if (roadmapFirstSeenOn === null) return null;
	return noDecidedOn(leadNoRoutes.noChoiceIn60Days, addDays(roadmapFirstSeenOn, leadNoDays.toChooseAfterRoadmap));
}

function firstTermsNeverAccepted({ organisationOpenedOn, hasAcceptedFirstTerms }: LeadNoFacts): LeadNo | null {
	if (organisationOpenedOn === null || hasAcceptedFirstTerms) return null;
	const clearedOn = addDays(organisationOpenedOn, leadNoDays.toAcceptFirstTerms);
	return { route: leadNoRoutes.firstTermsNeverAccepted, decidedOn: clearedOn, deleteBy: clearedOn };
}
