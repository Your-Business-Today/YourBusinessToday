import type { SupabaseClient } from '@supabase/supabase-js';
import { phoneLineRefusals } from '$lib/data/phoneLines/phoneLineRefusals';
import { validateTeamMailbox, type TeamMailboxGiven } from '$lib/data/phoneLines/putThroughRules';
import { findPhoneLineId } from './findPhoneLineId';

async function writeTeamMailbox(supabase: SupabaseClient, phoneLineId: string, teamMailbox: TeamMailboxGiven): Promise<void> {
	const held = supabase.from('phone_line_team_mailboxes');
	if (teamMailbox.mailbox === null) {
		const { error } = await held.delete().eq('phone_line_id', phoneLineId).eq('team', teamMailbox.team);
		if (error) throw error;
		return;
	}
	const row = { phone_line_id: phoneLineId, team: teamMailbox.team, mailbox: teamMailbox.mailbox };
	const { error } = await held.upsert(row, { onConflict: 'phone_line_id,team' });
	if (error) throw error;
}

/** Gives a team its own mailbox on a line, or takes it off when none is given; a sentence when it cannot. */
export async function setTeamMailbox(
	supabase: SupabaseClient,
	given: Record<string, string>
): Promise<TeamMailboxGiven | string> {
	const teamMailbox = validateTeamMailbox(given);
	if (typeof teamMailbox === 'string') return teamMailbox;
	const phoneLineId = await findPhoneLineId(supabase, teamMailbox.lineCode);
	if (phoneLineId === null) return phoneLineRefusals.lineNotHeld;
	await writeTeamMailbox(supabase, phoneLineId, teamMailbox);
	return teamMailbox;
}
