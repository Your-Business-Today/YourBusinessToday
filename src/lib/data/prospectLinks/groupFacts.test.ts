import { describe, expect, it } from 'vitest';
import { groupsOf } from './linkGroups';
import { nothingYet, stageOf, type PipelineFacts } from '../pipeline/pipelineFacts';
import { shareGroupFacts } from './groupFacts';

const craggy = '01111111';
const whiteSpider = '02222222';
const alone = '03333333';

function researched(companyNumber: string): PipelineFacts {
	return { companyNumber, pickedAt: '2026-12-01T08:00:00Z', hasEmail: true, ...nothingYet, findingCount: 5 };
}

function drafted(companyNumber: string, coveredCompanyNumbers: string[], draftedAt: string): PipelineFacts {
	const email = { approachState: 'drafted' as const, isWrittenFromResearch: true, subject: `To ${companyNumber}`, draftedAt };
	return { ...researched(companyNumber), ...email, emailedCompanyNumber: companyNumber, coveredCompanyNumbers };
}

const linked = groupsOf([
	{ companyNumber: craggy, groupKey: craggy },
	{ companyNumber: whiteSpider, groupKey: craggy }
]);

function stagesOf(firms: PipelineFacts[]): string[] {
	return shareGroupFacts(firms, linked).map(stageOf);
}

describe('linked firms moving through the Pipeline as one', () => {
	it('gives every firm of a group the others as its group', () => {
		expect(linked.get(craggy)).toEqual([whiteSpider]);
		expect(linked.get(whiteSpider)).toEqual([craggy]);
		expect(linked.get(alone)).toBeUndefined();
	});

	it('puts a firm at ready to send with the email written to its linked firm regarding both', () => {
		const [emailed, covered] = shareGroupFacts([drafted(craggy, [whiteSpider], '2026-12-05T10:00:00Z'), { ...researched(whiteSpider), findingCount: 2 }], linked);
		expect(stageOf(emailed)).toBe('ready_to_send');
		expect(stageOf(covered)).toBe('ready_to_send');
		expect(covered).toMatchObject({ emailedCompanyNumber: craggy, subject: `To ${craggy}` });
	});

	it('sends two emails written one for each back to researching, to be written again as one', () => {
		const each = [drafted(craggy, [], '2026-12-04T10:00:00Z'), drafted(whiteSpider, [], '2026-12-05T10:00:00Z')];
		expect(stagesOf(each)).toEqual(['researching', 'researching']);
		expect(shareGroupFacts(each, linked).map((firm) => firm.emailedCompanyNumber)).toEqual([whiteSpider, whiteSpider]);
	});

	it('follows the email that has gone, whatever was drafted after it', () => {
		const gone = { ...drafted(craggy, [], '2026-12-01T10:00:00Z'), approachState: 'sent' as const, sentAt: '2026-12-02T09:00:00Z' };
		expect(stagesOf([gone, drafted(whiteSpider, [], '2026-12-05T10:00:00Z')])).toEqual(['sent', 'sent']);
	});

	it('shares a reply from any of them', () => {
		const gone = { ...drafted(craggy, [whiteSpider], '2026-12-01T10:00:00Z'), approachState: 'sent' as const, hasReplied: true, replySummary: 'Tell me more.' };
		expect(stagesOf([gone, researched(whiteSpider)])).toEqual(['replied', 'replied']);
	});

	it('asks for an email regarding a skipped firm to be written again without it', () => {
		const skipped = { ...researched(whiteSpider), isSuppressed: true };
		expect(stagesOf([drafted(craggy, [whiteSpider], '2026-12-05T10:00:00Z'), skipped])).toEqual(['researching', 'skipped']);
		expect(stagesOf([drafted(craggy, [], '2026-12-05T10:00:00Z'), skipped])).toEqual(['ready_to_send', 'skipped']);
	});

	it('leaves a firm linked with none as it was, and sends back an email regarding a firm since unlinked', () => {
		const [ready, stale] = shareGroupFacts([drafted(alone, [], '2026-12-05T10:00:00Z'), drafted('04444444', [alone], '2026-12-05T10:00:00Z')], linked);
		expect(stageOf(ready)).toBe('ready_to_send');
		expect(stageOf(stale)).toBe('researching');
	});
});
