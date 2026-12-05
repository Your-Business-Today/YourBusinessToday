import { describe, expect, it } from 'vitest';
import { districtsAsked, pipelineHref, pipelineStages } from './pipelineStages';
import { pickedFromLine } from './pipelineLine';

const pipelineAt = (query: string) => new URL(`https://portal.example/clients/pipeline${query}`);

describe('the Pipeline narrowed to the firms picked from some districts', () => {
	it('reads the districts the address names', () => {
		expect(districtsAsked(pipelineAt('?stage=researching&from=KT1,TW10'))).toEqual(['KT1', 'TW10']);
		expect(districtsAsked(pipelineAt('?stage=researching'))).toEqual([]);
	});

	it('narrows to nothing when the address names anything that is not a district', () => {
		expect(districtsAsked(pipelineAt('?from=KT1,kingston'))).toEqual([]);
	});

	it('keeps the districts on a link to a stage or a firm, and leaves them off when there are none', () => {
		expect(pipelineHref(pipelineStages.sent, '01234567', ['KT1'])).toBe('/clients/pipeline?stage=sent&firm=01234567&from=KT1');
		expect(pipelineHref(pipelineStages.sent)).toBe('/clients/pipeline?stage=sent');
	});

	it('says the district a firm was picked from and the day, or the day alone where the register does not place it', () => {
		expect(pickedFromLine('KT1', '2026-12-03T11:00:00Z')).toBe('KT1 · picked 3 Dec 2026');
		expect(pickedFromLine('', '2026-12-03T11:00:00Z')).toBe('Picked 3 Dec 2026');
	});
});
