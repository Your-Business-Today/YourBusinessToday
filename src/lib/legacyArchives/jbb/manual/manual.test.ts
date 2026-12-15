import { describe, expect, it } from 'vitest';
import { madeUpManualTables, madeUpRevisedModuleId } from '$lib/tests/pageChecks/madeUp/madeUpJbbArchiveManual';
import { acknowledgementCountsOf, versionKeyOf } from './manualVersions';
import { archivedManualModuleOf } from './archivedManualModule';
import { familiesOf, modulesInManualOrder } from './manualFamilies';
import { isBeingRevised, workingTextTitleOf } from './manualModuleFacts';
import { manualViewNamed } from './manualViews';
import { modulesReadIn } from './manualViewReading';

const counts = acknowledgementCountsOf(madeUpManualTables.ManualAcknowledgements);
const modules = modulesInManualOrder(
	madeUpManualTables.ManualModules.map((fields) =>
		archivedManualModuleOf(fields, counts.get(versionKeyOf(fields.ManualModuleId, Number(fields.PublishedVersion))) ?? 0)
	)
);

describe('the archived site manual', () => {
	it('orders the modules by family as the master did', () => {
		expect(familiesOf(modules).map(({ name, modules: inFamily }) => [name, inFamily.map(({ code }) => code)])).toEqual([
			['Governance', ['GOV-01']],
			['Routines', ['RUN-01']],
			['Reference', ['REF-01']]
		]);
	});

	it('names the views each module was published to', () => {
		expect(modules.map(({ viewsLine }) => viewsLine)).toEqual(['SM · H&S · Foreman', 'SM', 'SM · H&S · Foreman']);
	});

	it('shows a role only approved modules published to it', () => {
		const siteManager = manualViewNamed('sitemanager');
		const officer = manualViewNamed('HealthAndSafetyOfficer');
		expect(siteManager && modulesReadIn(siteManager, modules).map(({ code }) => code)).toEqual(['GOV-01', 'RUN-01']);
		expect(officer && modulesReadIn(officer, modules).map(({ code }) => code)).toEqual(['GOV-01']);
		expect(manualViewNamed('Nobody')).toBeNull();
	});

	it('tells a module being revised from one standing approved', () => {
		const revised = modules.find(({ moduleId }) => moduleId === madeUpRevisedModuleId);
		const [governance] = modules;
		expect(revised && [isBeingRevised(revised), workingTextTitleOf(revised), revised.acknowledgedCount]).toEqual([
			true,
			'Working text — v2',
			1
		]);
		expect([isBeingRevised(governance), workingTextTitleOf(governance)]).toEqual([false, 'Approved text — v1']);
	});
});
