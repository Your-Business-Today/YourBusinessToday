import { redirect } from '@sveltejs/kit';
import { breachRecorded } from '$lib/components/deadlines/breachLogWords';
import { recordDataBreach } from '$lib/server/dataBreaches/breachLogCommands';
import { breachLogPress } from '$lib/server/dataBreaches/breachLogPress';
import type { Actions } from './$types';

const seeOther = 303;
const recordPress = breachLogPress(recordDataBreach, breachRecorded);

export const actions = {
	record: async (event) => {
		const answer = await recordPress(event);
		if (!('breachId' in answer)) return answer;
		const { organisationId } = event.params;
		redirect(seeOther, `/organisations/${organisationId}/deadlines/breaches/${answer.breachId}`);
	}
} satisfies Actions;
