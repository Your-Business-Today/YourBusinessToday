import { booksInvoicesPathOf } from '$lib/data/books/page/booksPaths';
import type { MoneyInChoices } from '$lib/data/books/presses/moneyInChoices';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { readMoneyInChoices } from './moneyInChoices';

type BooksPage = { parent: () => Promise<{ booksOrganisation: { id: string; name: string } }> };
type MoneyInForm = { choices: MoneyInChoices; invoicesHref: string };

/** The layout has already let the person into the organisation's books, so the service client may read what a draft invoice or a billing schedule can be made of. */
export async function loadMoneyInForm({ parent }: BooksPage): Promise<MoneyInForm> {
	const { booksOrganisation } = await parent();
	const choices = await readMoneyInChoices(supabaseServiceClient(), booksOrganisation);
	return { choices, invoicesHref: booksInvoicesPathOf(booksOrganisation.id) };
}
