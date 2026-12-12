import { moduleAction } from '../organisationModuleGate';
import { objectSchema } from '../actionTypes';
import { deadlinesOrganisationField } from './companyDeadlineSchemas';
import { breachDecisionFields, breachIdField, correctionField, dataBreachFields } from './dataBreachSchemas';
import { breachRecordRun, correctBreachRun, decideBreachRun, listBreachesRun, recordBreachRun } from './dataBreachRuns';
import type { McpAction } from '../actionTypes';

const organisationId = deadlinesOrganisationField;
const organisationOnly = objectSchema({ organisationId }, ['organisationId']);
const breachOnly = objectSchema({ organisationId, breachId: breachIdField }, ['organisationId', 'breachId']);
const breachInput = objectSchema({ organisationId, ...dataBreachFields }, ['organisationId', 'foundAt', 'whatHappened', 'whoIsAffected']);
const correctionInput = objectSchema({ organisationId, breachId: breachIdField, correction: correctionField }, ['organisationId', 'breachId', 'correction']);
const decisionInput = objectSchema({ organisationId, breachId: breachIdField, ...breachDecisionFields }, ['organisationId', 'breachId', 'decision', 'reason']);
const writingGuidance = "Write only what the person says, in their words, and never guess a time. YBT tells the ICO nothing: the person reports a breach themselves, on the ICO's own page.";

const breachAction = (definition: Omit<McpAction, 'area' | 'audience' | 'run' | 'module'> & { run: Parameters<typeof moduleAction>[1]['run'] }) =>
	moduleAction('deadlines', { ...definition, area: 'deadlines', audience: 'everyone' });

export const dataBreachActions: McpAction[] = [
	breachAction({ name: 'list_data_breaches', isWrite: false, summary: "list an organisation's breach log: each personal data breach, when it was found, and the time left of the 72 hours for telling the ICO or what was decided", inputSchema: organisationOnly, run: listBreachesRun }),
	breachAction({ name: 'read_data_breach', isWrite: false, summary: 'read one breach in full: as recorded, every correction and decision, and the 72 hours for telling the ICO with the rule behind them', inputSchema: breachOnly, run: breachRecordRun }),
	breachAction({ name: 'record_data_breach', isWrite: true, summary: "record a personal data breach on an organisation's breach log: when it was found, what happened and who is affected", guidance: writingGuidance, inputSchema: breachInput, run: recordBreachRun }),
	breachAction({ name: 'add_data_breach_correction', isWrite: true, summary: 'add a correction to a breach on the log; the record itself is never rewritten or deleted', guidance: writingGuidance, inputSchema: correctionInput, run: correctBreachRun }),
	breachAction({ name: 'decide_data_breach_report', isWrite: true, summary: 'keep the decision to report a breach to the ICO or not, with the reason, and when the ICO was told; a later decision stands over an earlier one', guidance: writingGuidance, inputSchema: decisionInput, run: decideBreachRun })
];
