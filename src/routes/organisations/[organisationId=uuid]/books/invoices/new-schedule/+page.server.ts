import { setScheduleAndListIt } from '$lib/server/books/presses/moneyInActions';
import { loadMoneyInForm } from '$lib/server/books/presses/moneyInForm';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = loadMoneyInForm;

export const actions = { setSchedule: setScheduleAndListIt } satisfies Actions;
