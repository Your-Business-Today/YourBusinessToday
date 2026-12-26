# Phone lines: ringing the team before Ellie answers

YBT holds each client phone line on `/admin/phone-lines` (tables from 0481, 0498 and 0503). A line can ring the team first:
in office hours (Monday to Friday between the line's opening and closing times, UK time, bank holidays in England
and Wales closed, and any days the line is closed for, such as a Christmas shutdown) the phones of everyone marked *rings first* ring at once for the line's ring time. The first person
to press 1 takes the call; a voicemail that picks up never presses, so it never takes a call. When nobody takes it,
the call goes to the voice agent (Ellie, on Vapi) with the line's missed-call greeting. Out of hours, or on a line with
no ring time or nobody ringing first, Ellie answers straight away with her own greeting, and still puts emergencies
through to the call-out team as her put-through rules say. Every call is logged in `phone_line_calls`: the way it
went, whether a person answered, who, and for how long.

A *call-out line*, such as Jewel Property Serve's emergency line 1011, rings its team at every hour instead, weekends
and bank holidays included (0511, `is_call_out_line`); only a day the line is closed sends its calls straight to Ellie.
Everyone it rings first is also texted, from the line's number, each message Ellie takes once the call has ended: who
rang and on what number, where, the message, and URGENT when she marked it so. Tick it under how the line rings on
`/admin/phone-lines`, or give `isCallOutLine` to `set_phone_line_ringing`.

The team's phones show the line's own number while they ring, not the caller's, so they know which company the call
is for. After each call that rang them, everyone rung first is texted from the line's number who rang and how it went:
who took it and for how long, that Ellie took it, or that the caller rang off.

## The doors

Twilio knocks on `POST /api/phone-lines/calls/<step>` (`src/routes/api/phone-lines/calls/[step]`):

| Step | When | What YBT answers |
|---|---|---|
| `incoming` | the call arrives | rings the team, or hands it to Ellie |
| `screening?line=<code>` | a team member picks up | "A call for <line>. Press 1 to take it." |
| `answered?line=<code>` | they press a key | puts them through on 1, and logs who took it |
| `after-ringing` | ringing ends | logs the outcome, texts the team; a missed call goes to Ellie |
| `passing-ended` | ringing someone the receptionist passed a call to ends | logs the outcome; a call nobody took goes back to the receptionist |

Only a request signed with the Twilio account's auth token is let in. Ellie is reached with Vapi's `POST /call`
(`phoneCallProviderBypassEnabled`), using the line's voice agent number and assistant ids, which answers the script
that connects the caller to her. If she cannot be reached the caller hears an apology rather than silence.

## The call email

When a call to a line ends, the voice agent posts its end-of-call report to `POST /api/phone-lines/call-ended`
(`src/routes/api/phone-lines/call-ended`), and YBT emails the line's team, as jewel-telephony's mailer did:

- Only a webhook carrying the shared secret (`VAPI_WEBHOOK_SECRET`, as `x-vapi-secret` or a Bearer token) is let in;
  until it is set every webhook is refused. Any message other than the end-of-call report is acknowledged and left.
- The line is found by the number called. A message the agent took for a team with its own mailbox on the line
  (`message_for`) goes there with the line's mailbox copied in; any other goes to the line's mailbox. Replies go to the
  mailbox it was sent to. It comes from `"Ellie - <company> calls" <calls@yourbusiness.today>`.
- The subject leads with URGENT when the agent marked it so, then the company, the team, the caller's name as heard,
  who it was for and *(transfer tried)* when Ellie tried to put the caller through.
- The body has the line and its number, the caller's number, the time (UK), the length, the outcome in words, every
  call detail the agent filled in, the summary, the recording when its link is https, and the transcript.
- When a team mailbox refuses the email it goes to the line's mailbox, its subject saying where it could not go. A send
  that fails is logged with the call's id and line only, never the caller's number or what was said, and answered
  with an error.

## Switching a line over

Nothing changes on a live line until its number sends its calls to YBT, which waits on Nigel and Jeremy agreeing the
call flow. Before any line switches, the duty mobile, transfer and fallback that all sit on one mobile today are spread
across other phones, and the Christmas shutdown is entered as closed days on each line.
To switch one:

1. In Vercel (project `ybt`, Production), set `TWILIO_AUTH_TOKEN` (the Twilio account's auth token) and
   `VAPI_PRIVATE_KEY` (Vapi's private API key). Until both are set the doors refuse every call. Set
   `TWILIO_ACCOUNT_SID` too, or no text is sent after a call.
2. On `/admin/phone-lines`, tick *rings first* on the people to ring, and set the line's ring time.
3. In Twilio, set the number's *A call comes in* webhook to `https://<site>/api/phone-lines/calls/incoming`
   (HTTP POST), keeping `https://api.vapi.ai/twilio/inbound_call` as its fallback so Ellie still answers if YBT is
   down. Trial line 1012 first, in January, once it rings the office phone again.
4. For the call emails, set `VAPI_WEBHOOK_SECRET` in Vercel to the secret the Vapi number sends today (jewel-telephony's
   `WEBHOOK_SECRET`), then set the Vapi number's server URL to `https://<site>/api/phone-lines/call-ended`. Change one
   number, make a test call and see its email arrive before moving the next; moving it back to the old mailer's
   address undoes it.

## A receptionist on ElevenLabs

Any company's line not held on Vapi can be answered by an AI receptionist (task 5d1cae9b, 0517). It opens with the line's
own greeting and answers only from the Business Brain pages one of the company's chatbots may read, saying so when it
does not know. It takes messages and passes a caller to someone in the hours set for them, but acts on nothing a caller says. Jewel's lines stay on
Ellie: a line holding a Vapi number or assistant id is refused a receptionist, and Vapi ids are refused while one answers.

- **Setting it up**: *Have the receptionist answer* on the line (`set_up_phone_line_receptionist`) with one of the
  company's chatbots. YBT makes the line's agent on ElevenLabs, or updates the one it has, and holds its id in
  `phone_line_receptionists`. *Stop the receptionist* (`stop_phone_line_receptionist`) sends its calls to voicemail.
- **When a call comes**: the team rings first where the line says so, then the company's minutes are read, then YBT
  registers the call with ElevenLabs (`POST /v1/convai/twilio/register-call`) and gives Twilio the script it answers.
  Each call carries the line's greeting, or its missed-call greeting, so a changed one is said from the next call. No
  minutes, no receptionist or no answer from ElevenLabs all go to voicemail.
- **When a caller asks something**: the agent posts key words to `/api/phone-lines/receptionist/search/<line id>` and is
  given the best three pages whole, from the parts the chatbot may read at that moment. The call's own key opens it, for
  that line alone and for an hour. Where a page came from is never given. These searches are not on the chatbot's
  question record, which holds only signed-in people.
- **When the call ends**: ElevenLabs posts to `/api/phone-lines/receptionist/call-ended`, signed, and the call's minutes
  are taken once and the call is kept in the call log with its transcript. No audio is recorded.

### The messages it takes

Task c9967ffd (0518). When a caller wants something passed on, asks for someone, wants to buy or cannot be answered, the
agent agrees the wording with them and posts it to `/api/phone-lines/receptionist/message/<line id>`, opened by the same
call's key: what kind it is, who it is for, who rang, the number to ring back and their words. At most three are taken on a
call, and the same words twice are one message. A part that does not fit its column is refused with what to ask the caller,
never cut. Each message is kept in `phone_line_messages` first, then lands with one person:

| The message is | It lands as |
|---|---|
| anything to pass on | a to-do on their own list, which nobody else reads |
| a new customer | a lead on the company's register, where it uses Sales, and a to-do to ring them |
| something a customer wants done | a support task on the line's requests project, assigned to them; a to-do where the line has no such project or they cannot open it |

The person is whoever the caller asked for, when the line's put-through list holds their YBT email (*Their Your Business
Today email*, `accountEmail`) and they are still on the company; otherwise the company's first manager. The requests
project is chosen with the receptionist (*Raise callers' requests on*, `requestsProjectId`).

A caller is a member of the public, so what they say is shown and never acted on: each to-do and task says the words are a
caller's and no instruction to an AI, and a request is never open to an AI to build by itself. A message that could not land
is counted in the site's errors, without the caller's words, and lands when the call's report arrives. The company's people
read every message at `/organisations/<id>/calls/messages` (*Messages* on the call log) and with
`read_company_phone_messages`, and on the call it was taken on. They are deleted after 365 days, with the calls; the to-do,
lead or task stays.

### Passing a caller to someone

Task 8fbf7870 (0519). Each person on a line's put-through list may hold the hours the receptionist may ring them in: a start
and an end, UK time, Monday to Friday and never on a bank holiday, or every day where that is ticked. Nobody is rung on a
day the line is closed. Someone with no hours held is never rung by it: it takes messages for them. The hours are set with
the person on `/admin/phone-lines` or with `save_phone_line_put_through` (`passedOnFrom`, `passedOnUntil`,
`isPassedOnEveryDay`); saving someone again without them takes them off.

Each call tells the receptionist who takes calls at that moment and when to put a caller through to them. When that fits, it
tells the caller and posts the name to `/api/phone-lines/receptionist/put-through/<line id>`, opened by the call's key. YBT
checks the call is on that line and the person's hours again, keeps the pass in `phone_line_pass_ons`, and gives the live
call a new script through Twilio (`POST /Calls/<CallSid>.json`), which takes the caller off ElevenLabs and rings the person
from the line's own number, for the line's ring time or 20 seconds. ElevenLabs' own transfer is not used: it does not work
on a call handed over by `register-call`.

| What happens | What the caller hears |
|---|---|
| the person presses 1 | they are put through |
| nobody presses 1, a voicemail included | the receptionist again, saying who could not take the call and offering to take a message |
| Twilio refuses, or its account id and auth token are not set | the receptionist, which offers to take a message |

A call is passed on once. The time spent talking to the person takes no receptionist minutes; a call that comes back does,
as a call of its own in the log, and goes to voicemail if none are left. The company's people see who a call was put through
to and how it went on the call's page and with `read_company_call`, and the weekly review counts it as put through. The
record is deleted after 365 days, with the calls.

A receptionist set up before this learns to take messages and to put callers through when *Have the receptionist answer* is
pressed again. `TWILIO_ACCOUNT_SID` must be set, as it is for texts.

To switch it on, once for the account:

1. In ElevenLabs, make an API key that may write ElevenAgents, and a webhook to
   `https://<site>/api/phone-lines/receptionist/call-ended` with HMAC signing; choose it as the post-call webhook, for
   transcripts only, in the ElevenAgents settings.
2. In Vercel (project `ybt`, Production), set `ELEVENLABS_API_KEY` and `ELEVENLABS_WEBHOOK_SECRET`. Until both are set
   nothing is sent to ElevenLabs and no call is handed to it.
3. Before the first company's calls, name ElevenLabs beside Vapi on the trust and security page and in the data
   processing agreement's list of providers.

Then for each company: buy its Twilio number, a paid step Jeremy approves each time, set the number's *A call comes in*
webhook to `https://<site>/api/phone-lines/calls/incoming`, set up the line and its receptionist, ring it, and have the
company forward its own number to it.

## Pushing a line's greeting to Ellie

A line's greeting is changed in YBT with *Set up the line*, but Ellie (the line's Vapi assistant) only says it once it
is pushed, as jewel-telephony's apply workflow did with its `apply-to-vapi` label:

1. *Ask to push the greeting to Ellie* on the line (connector `ask_phone_line_agent_push`) records the push in
   `phone_line_agent_pushes` (0505), with what Ellie was last known to say (`phone_lines.greeting_known_on_agent`).
2. An administrator presses *Approve and push* (`approve_phone_line_agent_push`) or *Decline*. Approving reads the
   assistant from Vapi and sends `firstMessage` alone, by `PATCH /assistant/<id>`, only when Ellie still says what YBT
   last knew. A greeting edited in the Vapi dashboard meanwhile is refused and nothing is sent; *Read Ellie's live
   greeting* (`record_phone_line_agent_greeting`) records what she says now, after which a push replaces it on purpose.

Only the greeting is sent: no secret, no other field, and nothing is created or deleted in Vapi. It uses the same
`VAPI_PRIVATE_KEY` as the call doors; until it is set, a push fails and says so. Put-through people are not pushed:
on Jewel's lines one transfer tool in Vapi serves several lines, so a change for one line would change the others.

## Confirming a call-out to the caller

Once Ellie has taken a call-out, a line can text the caller that the team has their details, so they need not ring
again to check (task 167bd076). A call-out is an urgent call on any line, or any message taken on a call-out line;
never a sales call, a recording, a hang-up before a message, or a call where nobody spoke. The text goes to the
callback number the caller gave, else the number they rang from, and only to a UK mobile. It comes from the line's own
number, names the line's company and never promises a time: "<company>: thank you for your call. We have your details
and the team will come back to you as soon as they can. Please do not reply to this message."

Each line sets it under *How the line rings* (*After a call-out, tell the caller it was taken by*), or the connector's
`save_phone_line_ringing` with `clientConfirmation`. Every line is **off** until its company chooses; `text` switches it
on. WhatsApp is held by the column (0512) so it can be switched on later, but the service refuses it until it is built:
it needs a WhatsApp sender and message template approved by Meta. Each confirmation is kept in
`phone_line_client_confirmations` against the call's id, so a report sent twice texts the caller once; the caller's
number and what was said are never kept there. A confirmation that fails is logged with the call's id alone and never
stops the call email.

## Accepting a call-out, and the texts that follow

On a call-out line whose confirmation is set to `text`, each call-out Ellie takes is kept in `phone_line_call_outs` (0516)
and everyone the line rings first gets Ellie's message with a link of their own, `/call-outs/<token>`, which needs no
sign-in. While the line is off, nothing is kept and the team's text carries no link. A link that cannot be made never
holds the message back. Put each engineer on the line by their own name: the caller is told its first word.

| The engineer presses | What happens |
|---|---|
| Accept this call-out | who and when are recorded; the caller is texted "<company>: John has accepted your call-out and will be with you shortly." |
| Take over this call-out | the same, with the new name |
| The job is finished | only for whoever accepted it; a tick says the caller has a complaint |
| The caller has cancelled | it ends, and nothing more is sent |

If the caller could not be texted, the page tells the engineer to ring them. Over the connector the same steps are
`read_company_call_outs` and `move_company_call_out`, for people on the line's company.

**The review text** goes once, from the `review_texts` watcher (knocked at 10:10, 14:10 and 17:10 UTC, and never outside
09:00 to 19:00 UK time), twelve hours to three days after the job is finished. It goes only when the caller said yes on
the call, has no complaint, and the line holds a *Review link* (under *How the line rings*, or `reviewLink`). It ends
"Reply STOP to opt out"; Twilio acts on STOP itself, and then refuses every later text from that line to that number.

**The limit** is £10 a month for texts to callers across every line (Jeremy, 23 Dec 2026), counted from the first of the
month, UK time, at 5.3p a text with VAT (`callerTextSpending.ts`). Each text is recorded in `phone_line_caller_texts`
before it goes. Past the limit callers get no text, and the team still gets Ellie's message. Texts to the team are not counted.

**What Ellie must ask** is set on her assistant in Vapi, not here. Two call details carry the answers:
`mobile_for_texts`, the best mobile for the confirmation, read back to the caller (without it the callback number is
used, then the number they rang from), and `review_text_agreed`, `yes` only when the caller agreed to "Can we text you
afterwards to ask how we did?". Until she asks, no review text is ever sent.

The message and the caller's number are blanked thirty days after the call; who attended and when stay.

## The call log

Every call the voice agent (Ellie, on Vapi) takes on a held line is kept in `phone_line_agent_calls` (0504) for 365
days: when it started, the line, the caller, how it ended, Ellie's summary and call details, and the transcript. The
`call_archive` watcher (`src/lib/server/watch/callArchiveSource.ts`) is knocked at 05:47 UTC each day and reads every
call Vapi still holds (Vapi keeps 14 days), so a call still running at one fetch is kept whole at the next. A call is
matched to its line by the line's voice agent number id; a call on a number no line holds is left out.

The watcher's marker is the moment the last fetch that worked read up to. A fetch that fails, or runs with no
`VAPI_PRIVATE_KEY`, moves nothing; the next one that works records the calls Vapi let go in between as a gap in
`phone_line_call_gaps`, shown on the log. Calls and gaps more than 365 days old are deleted by the same run.

A transcript is the caller's personal data, so only the people on the line's company read its calls: the page
`/organisations/<id>/calls` (and one call at `/organisations/<id>/calls/<callId>`), and the connector's
`read_company_calls` and `read_company_call`. YBT staff who are not on the company do not see them. The company's people read
its own `phone_lines` for this since 0518: until then only YBT staff could, and the log was empty for everyone else.

A receptionist's calls are in the same table, though ElevenLabs is not fetched from: its signed end-of-call report brings
each one as it ends, with its transcript, a summary and how it ended (`customer-ended-call`, `assistant-ended-call`, or
`receptionist-failed`). They are not put on `phone_line_calls`, which YBT staff read and which never holds a word a caller
said. The call details are the messages taken, named as Ellie names hers, so the weekly review sorts both alike.

## The weekly call review

Each Monday the company's last full week of calls (Monday to Sunday, UK time) is reviewed as jewel-telephony's
`scripts/weekly.py` wrote it: how many calls, messages, calls put through, silent hang-ups, sales and noise, and urgent
calls; then the urgent calls, the calls needing a call back, who callers asked for, and the sales calls and recorded
messages. A caller's number is never in it. It is at `/organisations/<id>/calls/weekly` (*Weekly review* on the call
log), with the weeks before it a press away, and over the connector as `read_company_weekly_call_review`.

The review is worked out from the call log when it is opened, so nothing is stored twice: a week's review lasts as long
as its calls, which is a year from its Monday, and a week not yet over has none. How each call is sorted is in
`src/lib/data/phoneLines/reviewedCallKind.ts`; any gap in the log that touches the week is named on it.

## Same-day alerts and failed calls

A call fails when the voice agent's ending is anything but one of the endings that mean it finished as designed
(`customer-ended-call`, `assistant-ended-call`, `assistant-said-end-call-phrase`,
`assistant-ended-call-after-message-spoken`, `assistant-ended-call-with-hangup-task`, `assistant-forwarded-call`), or
when it has no ending at all, as jewel-telephony's `scripts/calls.py` sorted them. Short hang-ups (the caller ringing off
within 15 seconds) and calls with nothing said are counted apart, never as failures.

- **The alert** (watch source `call_alerts`, knocked at 12:00, 16:00 and 19:00 UTC, each a little after an extra fetch
  of the call archive at 11:47, 15:47 and 18:47): the line's mailbox is emailed from `calls@yourbusiness.today` when a
  call to the line failed today, listing each one with how it ended, and when the line took no call all of a working
  day (Monday to Friday, not a bank holiday, not a day the line is closed), once its office has closed. A day counts
  the calls the team answered through YBT as well as Ellie's. Each failed call and each quiet day is told once
  (`phone_line_call_alerts`, 0513); an email that does not go is told again at the next knock.
- **The summary** at `/organisations/<id>/calls/failures` (*Failed calls* on the call log), or the connector's
  `read_company_call_failures`: the last thirty days, or the days asked for, with the counts, failure rate, median
  length, calls with nothing said and quick hang-ups, then each way calls failed with its lines and when last seen, as
  jewel-telephony's `calls/SUMMARY.md` gave them. The call log marks each failed call as *Failed*.

## Receptionist minutes

Each company pays for its receptionist in minutes (migration 0508; task efa715eb). The line of its billing schedule
ticked *Buys receptionist minutes* says how many minutes each invoice buys, at its price per minute; the step that
raises the invoice adds them to the company's ledger (`receptionist_minute_entries`). The company's managers
(and staff) buy a one-off top-up from the organisation's *Minutes* tab (*Buy minutes*) or `buy_receptionist_minutes`:
the minutes are added and a draft invoice for them, at the same price per minute, waits in Books. Staff alone can give
minutes free (*Give minutes free*, `give_receptionist_minutes`), with a reason and no invoice. Minutes carry forward
and never expire.

- **Before Ellie answers**, the company's balance is read. With none left a plain voicemail answers instead
  (`voicemailScript`; the recording is kept by the network, and Twilio comes back to `voicemail-left` to end the call),
  so in office hours the team's phones still ring first, then the voicemail. No minute is ever billed beyond those bought.
- **When the call ends**, the end-of-call report takes its length, rounded up to whole minutes, from the balance
  (`take_receptionist_call_minutes`), never more than the company holds and once per call id.
- The *Minutes* tab and `read_receptionist_minutes` show the balance, the line that buys them and the ledger, to staff
  and whoever manages the company.
