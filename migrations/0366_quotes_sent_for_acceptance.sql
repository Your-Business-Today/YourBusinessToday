-- 0366: a version of a quote is sent to the customer by link, and they accept it by signing or decline it.
--
-- James, 12 Dec 2026: a simple electronic signature is enough. A quote sent is kept as a PDF on the selling
-- organisation's documents and sent through the document signing already built (0354, 0358), so the link, its
-- evidence and the signed copy are the ones every other signed document has.
--
--   lead_quote_sendings   one row for each version sent: the document its PDF was kept as and the request it was
--                         sent to be signed by, who sent it and when. Where the quote stands (sent, accepted,
--                         declined, expired or withdrawn) is read from that request, never stored twice.
--
-- Members who quote for a company read its sendings (can_quote_for_client, 0363); only the site's server writes them.
--
-- Additive and safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.lead_quote_sendings (
	lead_quote_id uuid primary key references public.lead_quotes (id) on delete cascade,
	document_id uuid not null references public.project_documents (id) on delete cascade,
	signing_request_id uuid not null unique references public.document_signing_requests (id) on delete cascade,
	sent_by uuid references auth.users (id) on delete set null,
	sent_at timestamptz not null default now()
);

alter table public.lead_quote_sendings enable row level security;

drop policy if exists "members read the sendings of their register's quotes" on public.lead_quote_sendings;
create policy "members read the sendings of their register's quotes" on public.lead_quote_sendings
	for select using (
		exists (
			select 1 from public.lead_quotes quote
			where quote.id = lead_quote_sendings.lead_quote_id
				and public.can_quote_for_client(quote.client_id)
		)
	);

commit;

notify pgrst, 'reload schema';
