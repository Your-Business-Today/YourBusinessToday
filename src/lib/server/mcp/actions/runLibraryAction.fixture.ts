import { brandLibraryActions } from './brandLibraryActions';
import type { McpCaller } from '../resolveMcpCaller';

/** Runs one of the brand library's actions on Jewel as the caller given, and gives its answer as text. */
export function runLibraryActionAs(caller: McpCaller, name: string, input: Record<string, unknown> = {}): Promise<string> {
	const action = brandLibraryActions.find((candidate) => candidate.name === name)!;
	return action.run(caller, { organisationId: 'jewel', ...input }).then(String);
}
