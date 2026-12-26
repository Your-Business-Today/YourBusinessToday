import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { nobodyNamed, receptionistVariables } from '$lib/data/phoneLines/receptionist/receptionistInstructions';
import { receptionistSecrets } from '../calls/telephonySecrets';
import { AgentOpenings, type AgentOpening } from '../calls/voiceAgentHandover';
import { askElevenLabs, HttpMethods } from './elevenLabs';
import { findReceptionistOnLine } from './receptionistRecord';
import { callKeyFor } from './callKey';

const registerCallPath = '/twilio/register-call';
const deadlineMilliseconds = 8000;
const jsonText = '"';

function greetingFor(line: PhoneLine, opening: AgentOpening): string {
	const { ringing } = line;
	return opening === AgentOpenings.missedCall ? ringing.missedCallGreeting : line.greeting;
}

function peopleNamedOn(line: PhoneLine): string {
	const names = line.putThroughPeople.map(({ name }) => name);
	return names.length === 0 ? nobodyNamed : names.join(', ');
}

function callVariables(line: PhoneLine, caller: string, webhookSecret: string): Record<string, string> {
	return {
		[receptionistVariables.companyName]: line.companyName,
		[receptionistVariables.people]: peopleNamedOn(line),
		[receptionistVariables.callerNumber]: caller,
		[receptionistVariables.callKey]: callKeyFor(webhookSecret, line.id, new Date())
	};
}

function callScriptIn(text: string): string | null {
	const script = text.startsWith(jsonText) ? String(JSON.parse(text)) : text;
	return script.includes('<Response>') ? script : null;
}

/**
 * Hands a call to the line's receptionist on ElevenLabs and gives back the script that connects the caller to it, or
 * null when the line has none answering, the receptionist is switched off, or ElevenLabs does not take the call in time.
 */
export async function receptionistHandoverScript(service: SupabaseClient, line: PhoneLine, caller: string, opening: AgentOpening): Promise<string | null> {
	const secrets = receptionistSecrets();
	if (secrets === null) return null;
	const receptionist = await findReceptionistOnLine(service, line.id);
	if (receptionist === null || !receptionist.isAnswering) return null;
	const body = {
		agent_id: receptionist.agentId,
		from_number: caller,
		to_number: line.number,
		direction: 'inbound',
		conversation_initiation_client_data: {
			conversation_config_override: { agent: { first_message: greetingFor(line, opening) } },
			dynamic_variables: callVariables(line, caller, secrets.webhookSecret)
		}
	};
	const answer = await askElevenLabs({ method: HttpMethods.post, path: registerCallPath, body, deadlineMilliseconds });
	return 'failure' in answer ? null : callScriptIn(answer.text);
}
