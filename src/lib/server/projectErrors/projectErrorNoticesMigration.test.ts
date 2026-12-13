import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const migration = readFileSync('migrations/0391_project_error_notices.sql', 'utf8');

describe('migration 0391, project error notices', () => {
	it('lets a notification be about a project error, one subject still to each', () => {
		expect(migration).toContain('add column if not exists project_error_id uuid references public.project_errors (id) on delete cascade');
		expect(migration).toContain('check (num_nonnulls(goal_id, task_id, chat_room_id, project_error_id) = 1)');
	});

	it('tells the owner and the members once per error while unread, when it is new or comes back after being resolved', () => {
		expect(migration).toContain("if tg_op = 'UPDATE' and not (old.status = 'resolved' and new.status = 'open') then");
		expect(migration).toContain('select owner_id as account_id from public.projects where id = new.project_id');
		expect(migration).toContain('select account_id from public.project_members where project_id = new.project_id');
		expect(migration).toContain('on conflict (recipient_id, project_error_id) where project_error_id is not null and not is_read do nothing');
	});

	it('clears the notice for everyone when the error is resolved', () => {
		expect(migration).toContain('delete from public.notifications where project_error_id = new.id;');
		expect(migration).toContain('after update of status on public.project_errors');
	});

	it('updates no row and gives up on a lock in seconds', () => {
		expect(migration).not.toMatch(/\bdrop (table|column)\b|\bupdate public\./);
		expect(migration).toContain("set local lock_timeout = '5s';");
	});
});
