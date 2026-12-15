import { describe, expect, it } from 'vitest';
import { archivedHsAuditOf, auditsInRegisterOrder, scorePillOf } from './hsAudits';
import { archivedHsAuditItemOf, sectionsOf } from './hsAuditItems';
import { actionsOf, archivedHsRecordOf, registerOf, threadsOf } from './hsRecords';
import { hsPaneAskedFor, hsPaneTabsOf } from './hsPanes';

const audit = (fields: Record<string, string>) => archivedHsAuditOf({ HsAuditId: 'a', ProjectId: 'p', Number: '1', Status: '1', Type: '1', ...fields });

describe('the H&S archive', () => {
	it('reads an audit as the portal showed it', () => {
		const read = audit({ Score: '0.84', PreviousScore: '' });
		expect(read.reference).toBe('HSA-0001');
		expect(read.statusName).toBe('Issued');
		expect(read.typeName).toBe('Routine');
		expect(scorePillOf(read)).toBe('84% · Fair');
		expect(read.previousScoreText).toBe('—');
		expect(scorePillOf(audit({ Score: '' }))).toBe('Not yet scored');
	});

	it('lists audits highest number first', () => {
		const ordered = auditsInRegisterOrder([audit({ Number: '1' }), audit({ Number: '3' }), audit({ Number: '2' })]);
		expect(ordered.map(({ reference }) => reference)).toEqual(['HSA-0003', 'HSA-0002', 'HSA-0001']);
	});

	it('reads an item and its points off, and groups items by section', () => {
		const item = archivedHsAuditItemOf({ Code: '1.02', Section: '1', DisplayOrder: '2', Class: '2', Comment: '4', TimeScale: '4', HsRecordId: 'r' });
		expect(item.classLetter).toBe('C');
		expect(item.commentCode).toBe('R');
		expect(item.timeScaleCode).toBe('1M');
		expect(item.pointsOff).toBeCloseTo(1);
		expect(item.isAction).toBe(true);
		const first = archivedHsAuditItemOf({ Code: '1.01', Section: '1', DisplayOrder: '1' });
		const other = archivedHsAuditItemOf({ Code: '10.01', Section: '10', DisplayOrder: '1' });
		const sections = sectionsOf([other, item, first]);
		expect(sections.map(({ title }) => title)).toEqual(['1. Documentation', '10. Fire & Emergency']);
		expect(sections[0].items.map(({ code }) => code)).toEqual(['1.01', '1.02']);
	});

	it('splits the register into actions and the rest, with each thread and what was overdue', () => {
		const threads = threadsOf([{ HsRecordId: 'x' }, { HsRecordId: 'x' }], [{ HsRecordId: 'x' }]);
		const built = '2026-12-14T14:51:17Z';
		const records = [
			archivedHsRecordOf({ HsRecordId: 'x', Kind: '3', Status: '0', DueAt: '2026-12-01', AssignedToEmail: 'made.up@example.com' }, threads.get('x'), built),
			archivedHsRecordOf({ HsRecordId: 'y', Kind: '3', Status: '2', DueAt: '2026-11-01' }, undefined, built),
			archivedHsRecordOf({ HsRecordId: 'z', Kind: '3', Status: '0', DueAt: '' }, undefined, built),
			archivedHsRecordOf({ HsRecordId: 'o', Kind: '0', RaisedAt: '2026-10-01' }, undefined, built),
			archivedHsRecordOf({ HsRecordId: 'n', Kind: '1', RaisedAt: '2026-11-01' }, undefined, built)
		];
		const actions = actionsOf(records);
		expect(actions.map(({ recordId }) => recordId)).toEqual(['x', 'z', 'y']);
		const [first] = actions;
		expect(first.isOverdue).toBe(true);
		expect(first.threadText).toBe('2 comments');
		expect(first.hasPhoto).toBe(true);
		expect(first.owner).toBe('made.up@example.com');
		expect(registerOf(records).map(({ recordId }) => recordId)).toEqual(['n', 'o']);
	});

	it('names the pane the address asks for', () => {
		expect(hsPaneAskedFor(new URL('https://x.test/hs?view=actions'))).toBe('actions');
		expect(hsPaneAskedFor(new URL('https://x.test/hs?view=nonsense'))).toBe('audits');
		const tabs = hsPaneTabsOf('p', { audits: 2, actions: 1, register: 0 });
		expect(tabs.map(({ count }) => count)).toEqual([2, 1, 0]);
		expect(tabs[1].href.endsWith('/projects/p/hs?view=actions')).toBe(true);
	});
});
