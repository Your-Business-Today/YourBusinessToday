import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cashOf } from '$lib/data/cashScreenEvidence.fixture';
import { parseRegisterCompanyRecord, type RegisterCompany } from '$lib/server/register/registerCompanyRecord';
import { personIsTheProductTrades } from '$lib/data/pickedProspects/tradesNotApproached';
import type { AccountsReading } from '$lib/data/accountsReadingRules';
import type { SupabaseClient } from '@supabase/supabase-js';

const fake = vi.hoisted(() => ({
	readings: [] as AccountsReading[],
	register: new Map<string, RegisterCompany>(),
	suppressed: new Set<string>(),
	inserted: [] as Record<string, unknown>[],
	readAfter: [] as string[],
	readingsPerPass: 500
}));

vi.mock('./prospectCandidates', async (original) => ({
	...(await original<typeof import('./prospectCandidates')>()),
	get readingsPerPass() {
		return fake.readingsPerPass;
	},
	readReadingsInTheBand: async (_supabase: unknown, readAfter: string) => {
		fake.readAfter.push(readAfter);
		return fake.readings.filter((reading) => reading.readAt > readAfter);
	}
}));
vi.mock('$lib/server/register/readRegisterCompaniesByNumber', () => ({ readRegisterCompaniesByNumber: async () => fake.register }));
vi.mock('$lib/server/register/registerWriter', () => ({ readSuppressedCompanies: async () => fake.suppressed }));
vi.mock('./pickedProspectWriter', () => ({ insertPickedProspects: async (_supabase: unknown, rows: Record<string, unknown>[]) => fake.inserted.push(...rows) }));

const { pickProspects, pickProspectsWithin } = await import('./pickProspects');

const supabase = {} as SupabaseClient;
const progress = async () => {};
const activeLimited = '01234567';
const anLlp = 'OC123456';
const struckOff = '07654321';
const notOnRegister = '09999999';

function companyOf(companyNumber: string, companyStatus: string): RegisterCompany {
	return parseRegisterCompanyRecord({ company_number: companyNumber, name: `FIRM ${companyNumber} LTD`, company_status: companyStatus, account_category: 'SMALL', first_seen_month: '2026-11', last_seen_month: '2026-11' });
}

function inBand(companyNumber: string, readAt: string): AccountsReading {
	return { ...cashOf(companyNumber, 250_000), averageEmployees: 22, readAt };
}

beforeEach(() => {
	fake.readings = [inBand(activeLimited, '2026-11-14T12:00:00Z'), inBand(anLlp, '2026-11-14T12:01:00Z'), inBand(struckOff, '2026-11-14T12:02:00Z'), inBand(notOnRegister, '2026-11-14T12:03:00Z')];
	fake.register = new Map([activeLimited, anLlp].map((number) => [number, companyOf(number, 'Active')]));
	fake.register.set(struckOff, companyOf(struckOff, 'Active - Proposal to Strike off'));
	fake.suppressed = new Set();
	fake.inserted = [];
	fake.readAfter = [];
	fake.readingsPerPass = 500;
});

describe('YBT picking prospects by itself', () => {
	it('picks only active limited companies the register holds, with the figures they were picked on', async () => {
		const outcome = await pickProspects(supabase, { resumeMarker: '', wasLastRunFinished: true }, progress);
		expect(fake.inserted).toEqual([{ company_number: activeLimited, cash: 250_000, average_employees: 22, accounts_made_up_to: '2026-03-31' }]);
		expect(outcome).toMatchObject({ rowsWritten: 1, resumeMarker: '2026-11-14T12:03:00Z', isFinished: true });
	});

	it('never picks a company that asked to be left alone', async () => {
		fake.suppressed = new Set([activeLimited]);
		await pickProspects(supabase, { resumeMarker: '', wasLastRunFinished: true }, progress);
		expect(fake.inserted).toEqual([]);
	});

	it('never picks a care home, a hospital or a GP surgery', async () => {
		const careHome = companyOf(activeLimited, 'Active');
		fake.register.set(activeLimited, { ...careHome, sicCodes: [personIsTheProductTrades.residentialCareForTheElderlyAndDisabled] });
		await pickProspects(supabase, { resumeMarker: '', wasLastRunFinished: true }, progress);
		expect(fake.inserted).toEqual([]);
	});

	it('carries on from the last reading it took, so a firm is looked at once', async () => {
		await pickProspects(supabase, { resumeMarker: '2026-11-14T12:00:00Z', wasLastRunFinished: true }, progress);
		expect(fake.readAfter).toEqual(['2026-11-14T12:00:00Z']);
		expect(fake.inserted).toEqual([]);
	});

	it('stops when its time is up and says it is not finished, so the next run carries on from its marker', async () => {
		fake.readingsPerPass = 1;
		const timeAlreadySpent = -1;
		const outcome = await pickProspectsWithin(timeAlreadySpent)(supabase, { resumeMarker: '', wasLastRunFinished: true }, progress);
		expect(fake.readAfter).toHaveLength(1);
		expect(outcome).toMatchObject({ resumeMarker: '2026-11-14T12:03:00Z', isFinished: false });
	});
});
