import { describe, expect, it } from 'vitest';
import { archivedEstimateOf } from './archivedEstimate';
import { archivedLeadOf } from './archivedLead';
import { breakdownOf, breakdownTotalOf } from './estimateBreakdown';
import { isInStageView, matchesLeadSearch, registerViewAskedFor } from './leadRegisterViews';
import { leadActivityOf, nextActionOf, nextActionTextOf } from './leadTimeline';
import { liveEstimateTotalsOf, pipelineCardOf } from './pipelineCards';
import { salesPipelineOf } from './salesPipeline';

const builtAt = '2026-12-10T09:00:00Z';
const lead = (fields: Record<string, string>) => archivedLeadOf({ LeadId: 'l', Number: '7', Stage: '0', StageChangedAt: '2026-12-01T09:00:00+00:00', ...fields });
const activity = (kind: string, day: string) => leadActivityOf({ LeadActivityId: `${kind}${day}`, LeadId: 'l', Kind: kind, Summary: 'Ring', OccurredAt: `${day}T10:00:00+00:00` });

describe('the sales archive', () => {
	it('reads a lead as the register showed it', () => {
		const read = lead({ ContactName: '', CompanyName: 'Brook Ltd', Source: '1', OwnerEmail: 'sam@x.example' });
		expect(read.reference).toBe('LD-0007');
		expect(read.name).toBe('Brook Ltd');
		expect(read.foundBy).toBe('Inbound enquiry');
		expect(read.ownerName).toBe('sam');
		expect(read.isOpen).toBe(true);
		expect(archivedLeadOf({ StrategyId: 's' }, new Map([['s', 'Houses']])).foundBy).toBe('Houses');
	});

	it('narrows the register by stage view and search', () => {
		expect(registerViewAskedFor(new URL('https://x.test/l?stage=sitevisit')).view).toBe('sitevisit');
		expect(registerViewAskedFor(new URL('https://x.test/l?stage=nonsense')).view).toBe('open');
		expect(isInStageView(lead({ Stage: '3' }), 'sitevisit')).toBe(true);
		expect(isInStageView(lead({ Stage: '5' }), 'open')).toBe(false);
		expect(matchesLeadSearch(lead({ Postcode: 'MU2 2BB' }), 'mu2')).toBe(true);
	});

	it('finds the next action nothing has been done on, overdue once its day has passed', () => {
		const overdue = nextActionOf([activity('14', '2026-12-05')], builtAt);
		expect(nextActionTextOf(overdue)).toBe('Ring · overdue since 5 Dec 2026');
		expect(nextActionOf([activity('14', '2026-12-05'), activity('1', '2026-12-06')], builtAt)).toBeNull();
		expect(nextActionOf([activity('14', '2026-12-05'), activity('13', '2026-12-06')], builtAt)?.isOverdue).toBe(true);
	});

	it('values a card by its latest live estimate and lays the board out', () => {
		const estimates = [
			archivedEstimateOf({ EstimateId: 'a', LeadId: 'l', Number: '1', Status: '2', Total: '100' }),
			archivedEstimateOf({ EstimateId: 'b', LeadId: 'l', Number: '2', Status: '4', Total: '900' })
		];
		const totals = liveEstimateTotalsOf(estimates);
		expect(totals.get('l')).toBe(100);
		const card = pipelineCardOf(lead({ Stage: '2', EstimatedValue: '50' }), [], totals.get('l') ?? null, builtAt);
		expect(card.value).toBe(100);
		expect(card.daysAtStage).toBe(9);
		expect(card.needsAttention).toBe(true);
		const board = salesPipelineOf([card], builtAt);
		expect(board.columns[2].weightedTotal).toBe(40);
		expect(board.tiles.map(({ value }) => value)).toEqual(['1', '£100', '£40', '1']);
	});

	it('groups an estimate breakdown into its sections in print order', () => {
		const line = (section: string, order: string, total: string) => ({ LineId: section + total, Section: section, SectionOrder: order, SortOrder: '1', Total: total });
		const sections = breakdownOf([line('Steel', '2', '30'), line('Prelims', '1', '10'), line('Prelims', '1', '5')]);
		expect(sections.map(({ name, total }) => `${name} ${total}`)).toEqual(['Prelims 15', 'Steel 30']);
		expect(breakdownTotalOf(sections)).toBe(45);
	});
});
