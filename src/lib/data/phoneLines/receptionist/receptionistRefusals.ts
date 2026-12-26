export const receptionistRefusals = {
	chatbotNotChosen: "Choose one of the company's chatbots for the receptionist to answer from.",
	chatbotNotTheCompanys: "That chatbot is not one of this line's company, or Your Business Brain is switched off for it.",
	projectNotTheCompanys: "The project for requests must be one of the line's company.",
	notSwitchedOn: 'The receptionist is switched off: ELEVENLABS_API_KEY and ELEVENLABS_WEBHOOK_SECRET must both be set in Vercel first.',
	lineAnsweredOnVapi: "Ellie on Vapi answers this line. Take her number and assistant ids off how the line rings before setting up a receptionist.",
	noneOnTheLine: 'That line has no receptionist to stop.',
	agentNotNamed: 'ElevenLabs made the agent but gave no id YBT can hold, so the receptionist is not set up.'
} as const;
