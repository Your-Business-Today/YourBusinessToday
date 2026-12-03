import { chatWritingActions } from './chatWritingActions';
import { jewel } from './chatConnectorWorld.fixture';
import type { McpCaller } from '../resolveMcpCaller';

export function runChatWriting(caller: McpCaller, name: string, input: Record<string, unknown>) {
	const action = chatWritingActions.find((candidate) => candidate.name === name);
	if (action === undefined) throw new Error(`No action named ${name}`);
	return action.run(caller, { organisationId: jewel.id, ...input });
}
