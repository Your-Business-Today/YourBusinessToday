import type { SupabaseClient } from '@supabase/supabase-js';
import { changedByNameLimit } from '$lib/data/books/invoiceRedateRules';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { BooksRefusal } from './booksRefusal';

/** The name kept of the person changing an invoice's date: the name their account goes by, or else its email. */
export async function findChangerName(supabase: SupabaseClient, accountId: string): Promise<string> {
	const [account] = await getAccountsById(supabase, [accountId]);
	const name = account?.name ?? '';
	if (name === '') throw new BooksRefusal('Your account has no name or email to keep against the change; set your name first.');
	if (name.length > changedByNameLimit) throw new BooksRefusal(`Your name is kept with the change and is at most ${changedByNameLimit} characters; set a shorter one.`);
	return name;
}
