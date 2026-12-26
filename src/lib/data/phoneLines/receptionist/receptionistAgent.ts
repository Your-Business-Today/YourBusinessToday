import type { PhoneLine } from '../phoneLine';
import { receptionistInstructions, receptionistVariables, searchToolDescription, searchToolName, searchWordsDescription } from './receptionistInstructions';

/** The header each search carries its call's key in, and the field its words are in. */
export const searchKeyHeader = 'x-receptionist-key';
export const searchWordsField = 'search';

const phoneNetworkAudio = 'ulaw_8000';
const languageModel = 'claude-haiku-5-5';
const britishVoice = { voice_id: 'Xb7hH8MSUJpSbSDYk0k2', model_id: 'eleven_flash_v2' };
const longestCallSeconds = 600;
const searchDeadlineSeconds = 10;

function searchTool(searchAddress: string): Record<string, unknown> {
	return {
		type: 'webhook',
		name: searchToolName,
		description: searchToolDescription,
		response_timeout_secs: searchDeadlineSeconds,
		api_schema: {
			url: searchAddress,
			method: 'POST',
			request_headers: { [searchKeyHeader]: { variable_name: receptionistVariables.searchKey } },
			request_body_schema: {
				type: 'object',
				required: [searchWordsField],
				properties: { [searchWordsField]: { type: 'string', description: searchWordsDescription } }
			}
		}
	};
}

const endCallTool = { type: 'system', name: 'end_call', description: '', params: { system_tool_type: 'end_call' } };

/**
 * The line's agent as YBT keeps it on ElevenLabs. Only a call YBT hands over can reach it, no audio is recorded, and
 * each call may open with its own greeting, so a greeting changed in YBT is said on the next call.
 */
export function receptionistAgentFor(line: PhoneLine, searchAddress: string): Record<string, unknown> {
	const prompt = {
		prompt: receptionistInstructions,
		llm: languageModel,
		timezone: 'Europe/London',
		tools: [searchTool(searchAddress)],
		built_in_tools: { end_call: endCallTool }
	};
	return {
		name: `${line.lineCode} ${line.name}`,
		conversation_config: {
			agent: { first_message: line.greeting, language: 'en', prompt },
			asr: { user_input_audio_format: phoneNetworkAudio },
			tts: { ...britishVoice, agent_output_audio_format: phoneNetworkAudio },
			conversation: { max_duration_seconds: longestCallSeconds }
		},
		platform_settings: {
			auth: { enable_auth: true },
			privacy: { record_voice: false },
			overrides: { conversation_config_override: { agent: { first_message: true } } }
		}
	};
}
