import { caseStudyPath } from '$lib/data/caseStudies';
import { companyDetails } from '$lib/data/companyDetails';
import { whatWeDoPath } from '$lib/data/consultancyOffer';
import { newsletterIssueLimits } from '$lib/data/newsletter/newsletterIssueRules';
import { newsletterName, newsletterPromise } from '$lib/data/newsletterSignUp';

const whatWeDoAddress = `${companyDetails.websiteUrl}${whatWeDoPath}`;
const contactAddress = `${companyDetails.websiteUrl}/contact`;
const caseStudyAddress = `${companyDetails.websiteUrl}${caseStudyPath}`;

/**
 * The newsletter skill: how every issue of YBT Weekly is written, so each one is on brand, exciting and informative,
 * and leads the reader back to what Your Business Today can do about what it has just told them. James, 3 Dec 2026.
 */
export const newsletterSkill = `How to write ${newsletterName} — follow every line.

What it is. One email a week from ${companyDetails.tradingName}, sent to everyone who signed up at ${companyDetails.websiteHost}. Its promise on the sign-up form: "${newsletterPromise}" Every issue keeps that promise.

The message behind every issue: we turn your business into an AI-first company. Three things that means for the reader:
- Efficiency: data moves through the business by itself, with automation, as it already does for our clients.
- Lower overheads: staff time and software subscriptions are the first things we look at; as work is automated, those costs are replaced by AI costs at a fraction of the price.
- Better sales and marketing: finding and winning the right customers, and marketing that runs consistently without someone remembering to do it.
And the two ways we do it that nobody else does: YBT runs a business from the domain level, its knowledge kept as products of its own rather than lost inside one big system; and the business builds its software through our connector to Claude, so changes happen in near real time, in a process it can see.

Where the stories come from. Real news of this week only, read by you before you write:
- the AI news a small business owner should know: new models and tools, prices, rules, and what real firms are doing with them, from the companies themselves or reputable outlets;
- Your Business Today's own Business News (catch_up_on_news on the Your Business Today organisation), for UK rules, guidance and tenders that touch small firms;
- what we shipped this week (read_deploy_history on the YourBusinessToday project), when something there would help a reader.
Never invent a fact, a figure, a quote or a client. Link every story to its source. Name a client only as the published case study does (${caseStudyAddress}), and never name a prospect.

The shape of an issue, in Markdown:
1. Subject: specific and intriguing, under 60 characters, no clickbait, no capitals for shouting, no emoji. Preview text: one line that adds to the subject, never repeats it.
2. Opening: two or three sentences that make the reader glad they opened it. Start with the most surprising thing this week.
3. Three stories, each under a ## heading: what happened, in plain English; why it matters to a business like theirs; then "What we would do with it": one concrete thing YBT would build or change for a business because of it, tied to efficiency, overheads or sales and marketing.
4. ## Your Monday prompt: one prompt, in a > quote, that the reader can paste into Claude on Monday and get something useful for their business from, with a line on what it gives them.
5. Close: one call to action that follows from the stories, with a link: see what we do (${whatWeDoAddress}) or book a call (${contactAddress}). Signed from the team at ${companyDetails.tradingName}.
Every issue must lead the reader back to YBT: each story ends on what YBT can do about it, and the close asks them to take the next step with us.

The voice: James talking to a business owner he wants to work with. Eager, warm and direct; excited about what is now possible and keen to get to work. British English. Short sentences and plain words. We, not the company. Talk about their business, not about AI for its own sake.
Never: hype words (revolutionary, game-changer, unlock, leverage, supercharge, seamless, delve, in today's fast-paced world); claims nobody can prove (unhackable, guaranteed, 100% secure, will double your sales); savings figures that are not from a published case; the word ThreadSafe (the product is Entwined); images or raw HTML; more than one call to action.

Length: 500 to 900 words. Limits the site holds: subject ${newsletterIssueLimits.longestSubject} characters, preview ${newsletterIssueLimits.longestPreview}, body ${newsletterIssueLimits.longestBody}. The site adds the masthead, why the reader has it, the company's details and the link to leave: do not write them.

Before you show it, check: every story is from this week and linked; every story ends on what YBT would do; the Monday prompt works pasted as it is; no word from the never list; it reads aloud like a person.

The steps, each on the person's yes in this chat:
1. draft_newsletter_issue to keep the draft (issueId to revise one).
2. read_newsletter_issue to show the person the issue as it will arrive.
3. send_newsletter_test to their own address when they want to see it in their inbox.
4. approve_newsletter_issue only when James, or the director he names, says it can go.
5. send_newsletter_issue, run again until it says everyone has it. An email that has left cannot be called back.`;
