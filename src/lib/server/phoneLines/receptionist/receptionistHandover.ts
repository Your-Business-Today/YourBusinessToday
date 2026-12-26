import type { SupabaseClient } from '@supabase/supabase-js';
import { AgentOpenings } from '$lib/data/phoneLines/agentOpening';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import type { CallToTake } from '$lib/data/phoneLines/phoneLineCall';
import { notReachedGreeting } from '$lib/data/phoneLines/receptionist/passOn';
import { nobodyNamed, nobodyTakingCalls, receptionistVariables } from '$lib/data/phoneLines/receptionist/receptionistInstructions';
import { receptionistSecrets } from '../calls/telephonySecrets';
import { askElevenLabs, HttpMethods } from './elevenLabs';
import { readPeopleTakingCalls } from './passOns/readPeopleTakingCalls';
import { findReceptionistOnLine } from './receptionistRecord';
import { callKeyFor } from './callKey';

const registerCallPath = '/twilio/register-call';
const deadlineMilliseconds = 8000;
const jsonText = '"';

function greetingFor(line: PhoneLine, { opening, personNotReached }: CallToTake): string {
	const { ringing } = line;
	if (personNotReached !== null) return notReachedGreeting(personNotReached);
	return opening === AgentOpenings.missedCall ? ringing.missedCallGreeting : line.greeting;
}

function peopleNamedOn(line: PhoneLine): string {
	const names = line.putThroughPeople.map(({ name }) => name);
	return names.length === 0 ? nobodyNamed : names.join(', ');
}

async function peopleToPassTo(service: SupabaseClient, line: PhoneLine, { personNotReached }: CallToTake, moment: Date): Promise<string> {
	const hasBeenPassedOn = personNotReached !== null;
	const people = hasBeenPassedOn ? [] : await readPeopleTakingCalls(service, line, moment);
	const listed = people.map(({ name, whenToUse }) => `${name} (${whenToUse})`);
	return listed.length === 0 ? nobodyTakingCalls : listed.join('; ');
}

async function callVariables(service: SupabaseClient, line: PhoneLine, call: CallToTake, webhookSecret: string): Promise<Record<string, string>> {
	const moment = new Date();
	return {
		[receptionistVariables.companyName]: line.companyName,
		[receptionistVariables.people]: peopleNamedOn(line),
		[receptionistVariables.peopleTakingCalls]: await peopleToPassTo(service, line, call, moment),
		[receptionistVariables.callerNumber]: call.caller,
		[receptionistVariables.phoneCallId]: call.callSid,
		[receptionistVariables.callKey]: callKeyFor(webhookSecret, line.id, moment)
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
export async function receptionistHandoverScript(service: SupabaseClient, line: PhoneLine, call: CallToTake): Promise<string | null> {
	const secrets = receptionistSecrets();
	if (secrets === null) return null;
	const receptionist = await findReceptionistOnLine(service, line.id);
	if (receptionist === null || !receptionist.isAnswering) return null;
	const body = {
		agent_id: receptionist.agentId,
		from_number: call.caller,
		to_number: line.number,
		direction: 'inbound',
		conversation_initiation_client_data: {
			conversation_config_override: { agent: { first_message: greetingFor(line, call) } },
			dynamic_variables: await callVariables(service, line, call, secrets.webhookSecret)
		}
	};
	const answer = await askElevenLabs({ method: HttpMethods.post, path: registerCallPath, body, deadlineMilliseconds });
	return 'failure' in answer ? null : callScriptIn(answer.text);
}
