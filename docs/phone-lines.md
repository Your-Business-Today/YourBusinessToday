# Phone lines: ringing the team before Ellie answers

YBT holds each client phone line on `/admin/phone-lines` (tables from 0481, 0498 and 0503). A line can ring the team first:
in office hours (Monday to Friday between the line's opening and closing times, UK time, bank holidays in England
and Wales closed, and any days the line is closed for, such as a Christmas shutdown) the phones of everyone marked *rings first* ring at once for the line's ring time. The first person
to press 1 takes the call; a voicemail that picks up never presses, so it never takes a call. When nobody takes it,
the call goes to the voice agent (Ellie, on Vapi) with the line's missed-call greeting. Out of hours, or on a line with
no ring time or nobody ringing first, Ellie answers straight away with her own greeting, and still puts emergencies
through to the call-out team as her put-through rules say. Every call is logged in `phone_line_calls`: the way it
went, whether a person answered, who, and for how long.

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

Only a request signed with the Twilio account's auth token is let in. Ellie is reached with Vapi's `POST /call`
(`phoneCallProviderBypassEnabled`), using the line's voice agent number and assistant ids, which answers the script
that connects the caller to her. If she cannot be reached the caller hears an apology rather than silence.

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
4. Check the call email arrives for a missed call: the mailer is reached by the Vapi number's server URL.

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
