import { describe, expect, it } from 'vitest';
import { nothingYet, stageOf, type PipelineFacts } from './pipelineFacts';
import { pipelineLineOf } from './pipelineLine';
import { countMeetingsThisWeek, countStages, pipelineSummary } from './pipelineCounts';

const picked: PipelineFacts = { companyNumber: '01234567', pickedAt: '2026-12-01T08:00:00Z', hasEmail: true, ...nothingYet };
const researched = { ...picked, findingCount: 5 };
const drafted = { ...researched, approachState: 'drafted' as const, isWrittenFromResearch: true, subject: 'Making Harlow an AI-first joinery' };
const sent = { ...researched, approachState: 'sent' as const, subject: 'x', sentAt: '2026-12-02T09:00:00Z' };
const replied = { ...sent, hasReplied: true, replySummary: 'Happy to hear more.' };

describe('the stage a firm is at', () => {
	it('researches until all five findings are kept, even with a draft', () => {
		expect(stageOf(picked)).toBe('researching');
		expect(stageOf({ ...drafted, findingCount: 4 })).toBe('researching');
		expect(stageOf(researched)).toBe('researching');
	});

	it('is ready to send with a researched draft, or a failed send', () => {
		expect(stageOf(drafted)).toBe('ready_to_send');
		expect(stageOf({ ...drafted, approachState: 'failed' })).toBe('ready_to_send');
	});

	it('keeps an email written before the research at researching, to be written again', () => {
		const writtenBefore = { ...drafted, isWrittenFromResearch: false };
		expect(stageOf(writtenBefore)).toBe('researching');
		expect(pipelineLineOf(writtenBefore, 'researching')).toBe('Drafted before the research: to be written again from it.');
	});

	it('keeps an email not regarding the firms linked now at researching, to be written again', () => {
		const writtenForOne = { ...drafted, isWrittenForLinkedFirms: false };
		expect(stageOf(writtenForOne)).toBe('researching');
		expect(pipelineLineOf(writtenForOne, 'researching')).toBe('Its linked companies changed after the email was written: to be written again regarding them all.');
	});

	it('moves on to sent, replied and meeting booked', () => {
		expect(stageOf(sent)).toBe('sent');
		expect(stageOf(replied)).toBe('replied');
		expect(stageOf({ ...replied, meetingAt: '2026-12-08T10:00:00Z' })).toBe('meeting_booked');
	});

	it('is skipped when the firm asked to be left alone', () => {
		expect(stageOf({ ...drafted, isSuppressed: true })).toBe('skipped');
	});
});

describe('the line beside a firm', () => {
	it('says how far its research has got', () => {
		expect(pipelineLineOf({ ...picked, findingCount: 3 }, 'researching')).toBe('3 of 5 found');
		expect(pipelineLineOf(drafted, 'ready_to_send')).toBe('Making Harlow an AI-first joinery');
	});

	it('gives the reply in its own words', () => {
		expect(pipelineLineOf(replied, 'replied')).toBe('Happy to hear more.');
	});
});

describe('the counts', () => {
	it('counts every stage, none left out', () => {
		const byStage = countStages(['researching', 'researching', 'sent']);
		expect(byStage.researching).toBe(2);
		expect(byStage.meeting_booked).toBe(0);
	});

	it('counts only the meetings in the week ahead', () => {
		const now = new Date('2026-12-03T12:00:00Z');
		expect(countMeetingsThisWeek(['2026-12-04T10:00:00Z', '2026-12-20T10:00:00Z', '2026-12-01T10:00:00Z'], now)).toBe(1);
	});

	it('sums the page up in one line', () => {
		const byStage = countStages(['ready_to_send', 'ready_to_send', 'replied']);
		expect(pipelineSummary({ byStage, meetingsThisWeek: 1 })).toBe('2 ready to send · 1 waiting after a reply · 1 meeting(s) in the week ahead');
	});
});
