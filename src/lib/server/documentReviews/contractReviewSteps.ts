/** Which review steps a review followed, kept on every review filed (document_reviews.reviewed_with). */
export const contractReviewStepsName = 'YBT contract review, steps of 12 Dec 2026';

/** The steps a person's own Claude follows to review a contract against the company's positions. YBT calls no model. */
export const contractReviewSteps = `Review this contract for the company, against its own positions below, and file the review with record_document_review.

1. Read the whole document before rating anything. Note who the parties are and which side the company is on.
2. Go through it clause by clause, in reading order. Rate every clause that touches one of the positions, and any other clause a director should know about before signing: what the company must do, pay or give up, how it ends, and who carries the risk.
3. For each clause: give its reference as the document names it (its number and heading), quote the words that matter, and rate it:
   - acceptable — it sits within the company's stance;
   - negotiate — it is outside the stance but within the fallback, or unclear;
   - unacceptable — it is beyond the fallback, or the company has no position and it carries real risk.
4. Say in the finding, in plain words, what the clause means for the company and which position it is measured against. Where it should change, say in askFor exactly what to ask the other side for.
5. Name any position the contract is silent on where silence hurts the company, as a clause of its own referenced "Missing: <topic>".
6. Write the summary last, in a paragraph: whether to sign as it is, sign once the asks are met, or not sign, and the two or three points that matter most.
7. This is a first reading for a director, not legal advice: say so in the summary when a clause needs a solicitor.`;
