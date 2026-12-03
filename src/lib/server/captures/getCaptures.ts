import type { SupabaseClient } from '@supabase/supabase-js';
import { capturesTable, parseCaptureRecord, type Capture, type ShownCapture } from './captureRecord';
import { getStaffDirectory } from '$lib/server/projects/getStaffDirectory';

/** Whose captures to list: a person's or a lead's. */
export type CaptureSubject = { column: 'person_id' | 'client_id'; id: string };

const unknownSupplier = 'Someone';

/** Every screenshot kept on the person or lead, newest first, each naming who supplied it. */
export async function getCaptures(supabase: SupabaseClient, subject: CaptureSubject): Promise<ShownCapture[]> {
	const { data, error } = await supabase
		.from(capturesTable)
		.select('*')
		.eq(subject.column, subject.id)
		.order('supplied_at', { ascending: false });
	if (error) throw error;
	const captures = data.map(parseCaptureRecord);
	if (captures.length === 0) return [];
	return nameSuppliers(captures, await getStaffDirectory(supabase));
}

export async function findCapture(supabase: SupabaseClient, captureId: string): Promise<Capture | null> {
	const { data, error } = await supabase.from(capturesTable).select('*').eq('id', captureId).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return parseCaptureRecord(data);
}

function nameSuppliers(captures: Capture[], staff: { id: string; name: string }[]): ShownCapture[] {
	const names = new Map(staff.map((member) => [member.id, member.name]));
	return captures.map((capture) => ({ ...capture, suppliedByName: supplierName(capture, names) }));
}

function supplierName(capture: Capture, names: Map<string, string>): string {
	if (capture.suppliedBy === null) return unknownSupplier;
	return names.get(capture.suppliedBy) ?? unknownSupplier;
}
