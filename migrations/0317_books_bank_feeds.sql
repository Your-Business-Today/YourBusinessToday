-- 0317: an organisation's books bring its bank statement in by themselves, from Starling, every night.
--
-- James, 5 Dec 2026, after a client asked over WhatsApp how to send their Starling token: "as a saas i should
-- add this api key in YBT and it auto setup". Story 7d3d466d: Starling's lines come into the books each night
-- and are matched by the bank rules, so nobody uploads a statement by hand.
--
-- A person who manages the organisation pastes its read-only Starling personal access token on the Bank page.
-- The token is kept in Supabase Vault, encrypted, and this table keeps only the Vault secret's id beside it:
-- no column here holds the token, and nothing shows it again. Three functions, run by the service role alone,
-- keep it, read it for the nightly run, and forget it.
--
-- books_bank_feeds says where each organisation's feed stands: the Starling account it reads, who connected it,
-- the first day it brings in (the day after the last line the books already held, so a statement uploaded by
-- hand is not brought in twice), the last day brought in, and whether the last run failed and why.
--
-- The limits mirror src/lib/data/books/bankFeedRules.ts, which the door checks first. Read and written by the
-- server only, after the books module check, so row level security is on with no policy.
-- Adds a table and three functions. No row of any other table is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_bank_feeds (
	organisation_id uuid primary key references public.organisations (id) on delete restrict,
	bank text not null default 'starling' check (bank in ('starling')),
	token_secret_id uuid not null,
	bank_account_name text not null check (char_length(bank_account_name) between 1 and 200),
	connected_by uuid references auth.users (id) on delete set null,
	connected_at timestamptz not null default now(),
	starts_on date not null,
	brought_in_to date,
	last_run_at timestamptz,
	is_failing boolean not null default false,
	last_run_note text not null default '' check (char_length(last_run_note) <= 2000),
	failure_told_at timestamptz
);

alter table public.books_bank_feeds enable row level security;

create or replace function public.keep_bank_feed_token(
	target_organisation uuid,
	token text,
	account_name text,
	connecting_account uuid,
	first_day date
) returns void
language plpgsql security definer set search_path = '' as $$
declare
	kept_secret uuid;
begin
	select token_secret_id into kept_secret from public.books_bank_feeds where organisation_id = target_organisation;
	if kept_secret is null then
		kept_secret := vault.create_secret(token, 'books_bank_feed:' || target_organisation::text, 'Starling token of an organisation''s books');
	else
		perform vault.update_secret(kept_secret, token);
	end if;
	insert into public.books_bank_feeds (organisation_id, token_secret_id, bank_account_name, connected_by, starts_on)
	values (target_organisation, kept_secret, account_name, connecting_account, first_day)
	on conflict (organisation_id) do update set
		bank_account_name = excluded.bank_account_name,
		connected_by = excluded.connected_by,
		connected_at = now(),
		is_failing = false,
		last_run_note = '',
		failure_told_at = null;
end;
$$;

create or replace function public.read_bank_feed_token(target_organisation uuid) returns text
language sql stable security definer set search_path = '' as $$
	select secrets.decrypted_secret
	from public.books_bank_feeds feeds
	join vault.decrypted_secrets secrets on secrets.id = feeds.token_secret_id
	where feeds.organisation_id = target_organisation
$$;

create or replace function public.forget_bank_feed(target_organisation uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare
	kept_secret uuid;
begin
	delete from public.books_bank_feeds where organisation_id = target_organisation returning token_secret_id into kept_secret;
	if kept_secret is not null then
		delete from vault.secrets where id = kept_secret;
	end if;
end;
$$;

revoke all on function public.keep_bank_feed_token(uuid, text, text, uuid, date) from public, anon, authenticated;
revoke all on function public.read_bank_feed_token(uuid) from public, anon, authenticated;
revoke all on function public.forget_bank_feed(uuid) from public, anon, authenticated;
grant execute on function public.keep_bank_feed_token(uuid, text, text, uuid, date) to service_role;
grant execute on function public.read_bank_feed_token(uuid) to service_role;
grant execute on function public.forget_bank_feed(uuid) to service_role;

revoke all on public.books_bank_feeds from anon, authenticated;

commit;
