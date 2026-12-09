const whatTheReaderIsGiven =
	'The reader is inside the firm and knows it better than we do, so every sentence gives them something they do ' +
	'not already have (James, 8 Dec 2026).';

const whatWouldChange =
	'Every sentence about the firm says what would change there, in the words the firm uses for its own work: "A new ' +
	'site enquiry can become its quote, kit list and commissioning pack without being typed twice." Never tell the ' +
	'firm what it is, what it does, what it has won, how old or how big it is, how it has grown, who directs it or how ' +
	'its work is done today. "Bearbox builds access control for self-storage sites" tells its reader nothing and reads ' +
	'as proof that we looked them up.';

const researchIsNeverRecited =
	'The research chooses the angle and lends us the firm’s words, and it is never recited. How the work runs inside ' +
	'is inferred from what they publish and then kept to ourselves: it decides which changes we name. Never "Firms ' +
	'like yours usually" or "That tends to mean", which say the inference back to them as a fact about themselves.';

const newsIsAReason =
	'Never congratulate. News about the firm, such as an award, an investment, a new office or a new person in ' +
	'charge, is there to sharpen what we pitch: an award that shows demanding testing behind a product points the ' +
	'pitch at test records and sign-off, and an investment behind a plan to grow points it at the work that has to ' +
	'scale. The news itself need not be mentioned. When it is, it is given as the reason for what we would change ' +
	'and never as praise. News that changes nothing we would pitch is left out.';

const oneLineOfThought =
	'Once it has said who we are, the email is one line of thought: each sentence follows from the one before, so ' +
	'that "so" or "because" would fit between them. A sentence that only "also" would join is cut.';

const ourViewStaysGeneral =
	'What we believe is ours to say and stays general: "Every business is now in a race to become AI-first." Never ' +
	'put the firm’s trade into it, as in "Every tour operator is now in a race", which someone in that trade knows is ' +
	'not so. Only what follows from it is said in their trade, such as quoting sooner and commissioning sites with ' +
	'fewer slips.';

const saidOnce = 'Say a thing once. Name the firm sparingly and say "you" everywhere else.';

/**
 * What an approach gives a reader who is inside the firm and knows it better than we do, stated once for every Claude
 * that writes to a prospect (James, 8 Dec 2026: the research "is to feed an approach not lace the email with random
 * tidbits that prove we may have run some inference").
 */
export const approachPrinciples = [
	whatTheReaderIsGiven,
	whatWouldChange,
	researchIsNeverRecited,
	newsIsAReason,
	oneLineOfThought,
	ourViewStaysGeneral,
	saidOnce
].join(' ');
