import type { SupabaseClient } from '@supabase/supabase-js';
import { issueColumns, newsletterTables, parseIssueRow } from './newsletterIssueRecord';
import { newsletterIssueStates } from '$lib/data/newsletter/newsletterIssueRules';
import type { NewsletterIssue, NewsletterIssueWording } from '$lib/data/newsletter/newsletterIssue';

const issuesListed = 20;

function wordingColumns(wording: NewsletterIssueWording) {
	return { subject: wording.subject, preview_text: wording.previewText, body: wording.body };
}

export async function readNewsletterIssue(supabase: SupabaseClient, issueId: string): Promise<NewsletterIssue | null> {
	const { data, error } = await supabase.from(newsletterTables.issues).select(issueColumns).eq('id', issueId).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return parseIssueRow(data);
}

/** The latest issues, newest first. */
export async function listNewsletterIssues(supabase: SupabaseClient): Promise<NewsletterIssue[]> {
	const query = supabase.from(newsletterTables.issues).select(issueColumns).order('written_at', { ascending: false });
	const { data, error } = await query.limit(issuesListed);
	if (error) throw error;
	return data.map(parseIssueRow);
}

export async function writeNewDraft(supabase: SupabaseClient, wording: NewsletterIssueWording, writtenBy: string): Promise<NewsletterIssue> {
	const draft = { ...wordingColumns(wording), written_by: writtenBy };
	const { data, error } = await supabase.from(newsletterTables.issues).insert(draft).select(issueColumns).single();
	if (error) throw error;
	return parseIssueRow(data);
}

/** Rewrites an issue that has not started sending; an approved one goes back to draft, so its new words are approved again. */
export async function reviseIssue(supabase: SupabaseClient, issueId: string, wording: NewsletterIssueWording): Promise<NewsletterIssue | null> {
	const revision = { ...wordingColumns(wording), state: newsletterIssueStates.draft, approved_at: null, approved_by: null };
	const query = supabase.from(newsletterTables.issues).update(revision).eq('id', issueId).is('sending_started_at', null);
	const { data, error } = await query.select(issueColumns).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return parseIssueRow(data);
}

/** Approves a draft as it stands; null when the issue is not a draft. */
export async function approveIssue(supabase: SupabaseClient, issueId: string, approvedBy: string): Promise<NewsletterIssue | null> {
	const approval = { state: newsletterIssueStates.approved, approved_at: new Date().toISOString(), approved_by: approvedBy };
	const query = supabase.from(newsletterTables.issues).update(approval).eq('id', issueId).eq('state', newsletterIssueStates.draft);
	const { data, error } = await query.select(issueColumns).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return parseIssueRow(data);
}

/** Notes when the first run of an issue's send began, so its words can no longer change. */
export async function markSendingStarted(supabase: SupabaseClient, issue: NewsletterIssue): Promise<void> {
	if (issue.sendingStartedAt !== null) return;
	const started = { sending_started_at: new Date().toISOString() };
	const { error } = await supabase.from(newsletterTables.issues).update(started).eq('id', issue.id);
	if (error) throw error;
}

export async function markIssueSent(supabase: SupabaseClient, issueId: string): Promise<void> {
	const sent = { state: newsletterIssueStates.sent, sent_at: new Date().toISOString() };
	const { error } = await supabase.from(newsletterTables.issues).update(sent).eq('id', issueId);
	if (error) throw error;
}
