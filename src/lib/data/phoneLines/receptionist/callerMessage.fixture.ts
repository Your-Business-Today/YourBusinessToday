import type { CallerMessage } from './callerMessage';

/** A made-up message, kept and not yet landed. */
export const keptMessage: CallerMessage = {
	id: 'message',
	lineId: 'line',
	callId: 'conv_01',
	kind: 'message',
	askedFor: 'Dana',
	callerName: 'Tom Reed',
	callerCompany: 'Northgate Lettings',
	callbackNumber: '+447700900999',
	message: 'Please ring about the gate.',
	isUrgent: false,
	takenAt: '2026-12-26T09:00:30Z',
	landedAt: null,
	landedFor: null,
	todoId: null,
	clientId: null,
	taskId: null
};
