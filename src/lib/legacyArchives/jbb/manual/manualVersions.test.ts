import { describe, expect, it } from 'vitest';
import { madeUpManualTables, madeUpRevisedModuleId } from '$lib/tests/pageChecks/madeUp/madeUpJbbArchiveManual';
import { acknowledgementCountsOf, acknowledgementsOfModule, supersededTextOf, versionsOfModule } from './manualVersions';

const counts = acknowledgementCountsOf(madeUpManualTables.ManualAcknowledgements);

describe("an archived manual module's history", () => {
	it("keeps a module's versions and who acknowledged them", () => {
		const versions = versionsOfModule(madeUpRevisedModuleId, madeUpManualTables.ManualModuleVersions, counts);
		expect(versions.map((version) => [version.version, supersededTextOf(version), version.acknowledgedCount])).toEqual([[1, 'Current', 1]]);
		const acknowledgements = acknowledgementsOfModule(madeUpRevisedModuleId, madeUpManualTables.ManualAcknowledgements);
		expect(acknowledgements.map(({ typedName }) => typedName)).toEqual(['Made-up Sam Field']);
	});
});
