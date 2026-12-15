import { describe, expect, it } from 'vitest';
import { archivedStrategyOf, strategiesInPortalOrder, strategyLineOf, strategySummaryOf } from './salesStrategy';
import { leadReferenceOf } from './strategyLead';
import { strategyFunnelOf } from './strategyFunnel';
import { keptMailshotsOf } from './marketingRecords';
import { contentDescriptionsOf, missingContentOf } from './marketingContent';

const strategy = (fields: Record<string, string>) => archivedStrategyOf({ StrategyId: 's', Name: 'S', Audience: '0', Channel: '1', Status: '0', ...fields });
const lead = (Stage: string, EstimatedValue = '') => ({ Stage, EstimatedValue });

describe('the sales archive', () => {
	it('reads a strategy in the words its card used', () => {
		const read = strategy({ TargetArea: 'Bromley', Brief: 'An idea', ResearchStatus: '3', ResearchCompletedAt: '2026-09-08T09:00:00Z' });
		expect(strategyLineOf(read)).toBe('Homeowners · Email · Bromley');
		expect(strategySummaryOf(read)).toBe('An idea');
		expect(read.researchLine).toBe('Researched 8 Sept 2026');
		expect(strategySummaryOf(strategy({}))).toBe('No brief written yet.');
		expect(strategy({ ResearchStatus: '4', ResearchError: 'Timed out' }).researchError).toBe('Timed out');
	});

	it('lists Active strategies first, then Draft, Paused and Retired, newest first within each', () => {
		const ordered = strategiesInPortalOrder([
			strategy({ StrategyId: 'retired', Status: '3' }),
			strategy({ StrategyId: 'old draft', Status: '0', CreatedAt: '2026-01-01' }),
			strategy({ StrategyId: 'active', Status: '1' }),
			strategy({ StrategyId: 'new draft', Status: '0', CreatedAt: '2026-02-01' })
		]);
		expect(ordered.map(({ strategyId }) => strategyId)).toEqual(['active', 'new draft', 'old draft', 'retired']);
	});

	it('counts a lead at every open stage it climbed past, and values only the open ones', () => {
		const funnel = strategyFunnelOf([lead('0', '10'), lead('4', '100'), lead('5', '50'), lead('6', '70'), lead('7')]);
		expect(funnel).toEqual({ leads: 5, contacted: 2, engaged: 2, proposals: 2, won: 1, lost: 1, nurture: 1, pipelineValue: 110, wonValue: 50 });
	});

	it("names a lead's reference as the portal did", () => {
		expect(leadReferenceOf({ Number: '7' })).toBe('LD-0007');
		expect(leadReferenceOf({ Number: '0', Reference: 'OLD-1' })).toBe('OLD-1');
		expect(leadReferenceOf({ Number: '0', LeadId: 'abc' })).toBe('LD-ABC00000');
	});

	it('keeps the waiting draft apart from the mailshots sent, newest first, with the content each came from', () => {
		const mailshots = [
			{ MailshotId: 'a', Status: '1', SentAt: '2026-01-01' },
			{ MailshotId: 'b', Status: '0', SentAt: '' },
			{ MailshotId: 'c', Status: '1', SentAt: '2026-02-01' }
		];
		const kept = keptMailshotsOf(mailshots, [{ MailshotId: 'a' }, { MailshotId: 'a' }]);
		const { draft } = kept;
		expect(draft?.mailshotId).toBe('b');
		expect(kept.sent.map(({ mailshotId, contentCount }) => [mailshotId, contentCount])).toEqual([['c', 0], ['a', 2]]);
	});

	it('describes tagged content from the update, photo or milestone it names', () => {
		const descriptions = contentDescriptionsOf({
			updates: [{ ProgressUpdateId: 'u', Title: 'Roof on', WorkDate: '', CreatedAt: '2026-10-09T09:00:00Z' }],
			photos: [{ ProgressPhotoId: 'p', ProgressUpdateId: 'u', FileName: 'roof.jpg' }],
			tasks: [{ ProgrammeTaskId: 't', Title: 'First fix', ProgressPercent: '40', PlannedEnd: '2026-10-20T09:00:00Z' }]
		});
		expect(descriptions.get('u')).toEqual({ title: 'Roof on', detail: 'Progress update, 9 Oct 2026' });
		expect(descriptions.get('p')).toEqual({ title: 'roof.jpg', detail: 'Photo on Roof on' });
		expect(descriptions.get('t')?.detail).toBe('Programme milestone, 40% complete, due 20 Oct 2026');
		expect(missingContentOf('1')).toEqual({ title: 'Progress photo', detail: 'No longer in the portal' });
	});
});
