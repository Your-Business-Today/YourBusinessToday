-- 0497: an organisation's books are signed in to HMRC for VAT, and keep the VAT obligations HMRC last gave them.
--
-- Story 015f73e3: "as a VAT-registered company keeping its books in YBT, I want to send my VAT return to HMRC from
-- YBT, so that I can file under Making Tax Digital without Xero" (James, 17 Dec 2026: "why cant YBT file VAT and CIS,
-- lets get going on whatever process"). This first chunk signs the company in and reads its obligations; sending the
-- nine boxes follows on its own task.
--
-- A person with the books signs the company in on the VAT page with its own Government Gateway. HMRC's access and
-- refresh tokens are kept together in Supabase Vault, encrypted, and books_hmrc_connections keeps only the Vault
-- secret's id beside them, as books_bank_feeds does for Starling (0317). Three functions, run by the service role
-- alone, keep the tokens, read them and forget them.
--
--   books_hmrc_connections   one row per signed-in organisation: which HMRC (sandbox or production), when the access
--                            token runs out, and who signed it in.
--   books_vat_obligations    the periods HMRC expects a return for, as HMRC last gave them: open or fulfilled, with the
--                            period key a return is sent under. Read by the connector without calling HMRC.
--
-- The limits mirror src/lib/data/books/hmrc/vatObligation.ts. Written by the server only, after the books module
-- check; people with books read the obligations. Adds two tables and three functions. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_hmrc_connections (
	organisation_id uuid primary key references public.organisations (id) on delete restrict,
	token_secret_id uuid not null,
	hmrc_environment text not null check (hmrc_environment in ('sandbox', 'production')),
	access_expires_at timestamptz not null,
	connected_by uuid references auth.users (id) on delete set null,
	connected_at timestamptz not null default now()
);

alter table public.books_hmrc_connections enable row level security;
revoke all on public.books_hmrc_connections from anon, authenticated;

create table if not exists public.books_vat_obligations (
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	period_key text not null check (char_length(period_key) between 1 and 4),
	period_start date not null,
	period_end date not null,
	due_on date not null,
	status text not null check (status in ('open', 'fulfilled')),
	received_on date,
	read_at timestamptz not null default now(),
	primary key (organisation_id, period_key),
	check (period_end >= period_start)
);

create index if not exists books_vat_obligations_by_period on public.books_vat_obligations (organisation_id, period_start);

alter table public.books_vat_obligations enable row level security;
drop policy if exists "people with books read them" on public.books_vat_obligations;
create policy "people with books read them" on public.books_vat_obligations for select
	using (public.can_use_organisation_module(organisation_id, 'books'));

create or replace function public.keep_hmrc_tokens(
	target_organisation uuid,
	tokens text,
	environment text,
	expires_at timestamptz,
	connecting_account uuid
) returns void
language plpgsql security definer set search_path = '' as $$
declare
	kept_secret uuid;
begin
	select token_secret_id into kept_secret from public.books_hmrc_connections where organisation_id = target_organisation;
	if kept_secret is null then
		kept_secret := vault.create_secret(tokens, 'books_hmrc:' || target_organisation::text, 'HMRC tokens of an organisation''s books');
	else
		perform vault.update_secret(kept_secret, tokens);
	end if;
	insert into public.books_hmrc_connections (organisation_id, token_secret_id, hmrc_environment, access_expires_at, connected_by)
	values (target_organisation, kept_secret, environment, expires_at, connecting_account)
	on conflict (organisation_id) do update set
		hmrc_environment = excluded.hmrc_environment,
		access_expires_at = excluded.access_expires_at,
		connected_by = coalesce(excluded.connected_by, public.books_hmrc_connections.connected_by),
		connected_at = case when excluded.connected_by is null then public.books_hmrc_connections.connected_at else now() end;
end;
$$;

create or replace function public.read_hmrc_tokens(target_organisation uuid) returns text
language sql stable security definer set search_path = '' as $$
	select secrets.decrypted_secret
	from public.books_hmrc_connections connections
	join vault.decrypted_secrets secrets on secrets.id = connections.token_secret_id
	where connections.organisation_id = target_organisation
$$;

create or replace function public.forget_hmrc_connection(target_organisation uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare
	kept_secret uuid;
begin
	delete from public.books_hmrc_connections where organisation_id = target_organisation returning token_secret_id into kept_secret;
	if kept_secret is not null then
		delete from vault.secrets where id = kept_secret;
	end if;
end;
$$;

revoke all on function public.keep_hmrc_tokens(uuid, text, text, timestamptz, uuid) from public, anon, authenticated;
revoke all on function public.read_hmrc_tokens(uuid) from public, anon, authenticated;
revoke all on function public.forget_hmrc_connection(uuid) from public, anon, authenticated;
grant execute on function public.keep_hmrc_tokens(uuid, text, text, timestamptz, uuid) to service_role;
grant execute on function public.read_hmrc_tokens(uuid) to service_role;
grant execute on function public.forget_hmrc_connection(uuid) to service_role;

commit;

notify pgrst, 'reload schema';
