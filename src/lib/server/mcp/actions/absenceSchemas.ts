import { textField } from '../actionTypes';
import { absenceKinds, absenceLimits as limits } from '$lib/data/staff/absence/absenceRules';

/** An absence as the connector takes it; the same choices and limits as the form and the columns. */
export const absenceProperties = {
	kind: textField(`What kind of absence: one of ${absenceKinds.join(', ')}. Never give a medical reason`),
	firstDay: textField('The first day away, as 2026-11-30'),
	lastDay: textField('The last day away, as 2026-11-30; the same as firstDay for one day'),
	isSelfCertified: { type: 'boolean', description: 'true when the person signed their own sickness note; leave out otherwise' },
	fitNoteDocumentId: textField(
		`The fit note kept on their record, as read_staff_absence lists it; needed for sickness past ${limits.longestSelfCertifiedDays} days`
	)
};

export const absenceIdField = textField('The absence, as read_staff_absence gives its id');

export const absenceRemovalReasonField = textField(`Why it comes off the record, at most ${limits.reason} characters`);

export const calendarMonthField = textField('The month to show, written as 2026-12; leave out for this month');

export const summaryDayField = textField('Any day in the leave year to sum up, as 2026-11-30; leave out for this one');
