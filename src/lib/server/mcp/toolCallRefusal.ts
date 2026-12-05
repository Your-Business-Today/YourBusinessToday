import { toolResultOf } from './mcpContent';
import { jsonRpcVersion } from './mcpErrors';
import type { McpRequest } from './readMcpRequest';

export const toolCallMethod = 'tools/call';

/** A tool call answered with a refusal the caller's Claude can read and pass on, rather than run. */
export function refusedToolCall(request: McpRequest, sentence: string): Record<string, unknown> {
	const refusal = toolResultOf(sentence);
	return { jsonrpc: jsonRpcVersion, id: request.id, result: { resultType: 'complete', ...refusal, isError: true } };
}
