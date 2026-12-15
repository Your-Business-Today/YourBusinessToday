/** What a tab says when the company has no organisation of its own yet, with the prompt to copy for the person's Claude. */
export function noLeadOrganisationWords(companyName: string, clientId: string) {
	return {
		message:
			`${companyName} has no organisation of its own yet, so nothing has been built for them here. ` +
			'It opens by itself the first time something is filed for it: its research when it joins the register from the Pipeline, ' +
			'or the first page, domain or map your Claude files for it. You can also open it now.',
		prompt:
			`Set the domain and map the workflows of ${companyName} on Your Business Today, filing for it by its client id ${clientId}: ` +
			'its organisation opens by itself with the first thing filed. Show me what you find before filing anything.'
	};
}
