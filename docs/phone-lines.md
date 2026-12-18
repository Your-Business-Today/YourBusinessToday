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
`read_company_calls` and `read_company_call`. YBT staff who are not on the company do not see them.
