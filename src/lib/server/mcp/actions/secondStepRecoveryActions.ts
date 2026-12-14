import { confirmWayBackIn } from '$lib/server/secondStepRecoveries/confirmWayBackIn';
import { objectSchema, readText, textField } from '../actionTypes';
import { validateRecordId } from '$lib/data/isUuid';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

export const secondStepRecoveryActions: McpAction[] = [
	{
		name: 'confirm_second_step_recovery',
		area: 'account',
		audience: 'admin',
		isWrite: true,
		summary:
			'give someone who lost their second step a way back in, as the admin page does: removes their authenticator app or emailed codes and keeps who confirmed it and when. Only once a person has made sure it is them; list_accounts gives the recovery ids waiting',
		inputSchema: objectSchema({ recoveryId: textField('The recovery id, as list_accounts gives it') }, ['recoveryId']),
		run: async (caller, input) => confirmRecovery(caller, readText(input, 'recoveryId'))
	}
];

async function confirmRecovery(caller: McpCaller, recoveryId: string): Promise<string> {
	const refusal = validateRecordId('recoveryId', recoveryId);
	if (refusal !== null) return refusal;
	return confirmWayBackIn({ accountId: caller.accountId, email: caller.email }, recoveryId);
}
