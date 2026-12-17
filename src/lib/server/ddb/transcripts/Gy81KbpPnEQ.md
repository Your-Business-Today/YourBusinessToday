---
videoId: Gy81KbpPnEQ
title: Cycle Swap & Wallet Integration: ICP-to-Cycles UI and Init Serverless Function
streamed: Streamed live on 10 Feb 2025
url: https://www.youtube.com/watch?v=Gy81KbpPnEQ
---
[0:04] hi everybody I hope everyone is all right and fine had
[0:12] a nice weekend and a good start of the week I see that we are live so you should be good and the recording should
[0:20] be fine so today we going to continue to build
[0:28] our like a swap let's call it like that and uh yeah so let's get
[0:38] started if we have maybe a look before we jump in the code at where we stand
[0:46] at I think I got that here
[0:54] so where we were we were already connecting the wallet we had seen permission account and all this kind of
[1:02] things but what we want to do sorry what we want to do is we said okay we don't want to have an approval for a constant
[1:11] value we want to implement in the UI the ability
[1:15] [Music]
[1:17] to tell how many ICP we want to convert to cycles and we want to implement uh a
[1:24] u feedback that tells the user ROM many cycles compare to an right before
[1:32] jumping in the the effective implementation of the Bon and last week
[1:37] we started this implementation so if I start my environment so here I'm
[1:45] starting the back end here I'm starting the D we are building and here
[1:53] I'm starting the wallet we are using yali so if we have a look where we stand
[2:05] and
[2:06] [Music]
[2:11] so if I sign in here I can start the
[2:18] process connect the wallet then here I sign in in the wallet I want to
[2:26] connect blah blah blah I accept the permission and then they will read the accounts and balance and so on so account balance we did that last week
[2:34] and now we have a field where we can enter the amount in ICP but we don't display yet the cycles and that's what
[2:43] we want to finish this week so amount of Cycles so if we have a look
[2:53] at the code what did we do yeah if I remember
[3:01] we are the worker and in that worker that that runs periodically right we
[3:07] [Music]
[3:08] say that we want to send the information of
[3:17] the Trion ratio which allow us to convert one ICP to
[3:25] one Cycles we want to sync that on the content and for that purpose I think
[3:34] we should have done something
[3:44] like like not wait two
[3:57] seconds or did we not do that no way I was sure that we already
[4:04] implemented it funny so let me check
[4:14] that we don't have fetch oh yeah you see we did
[4:24] that so what we did is we have that sync function here that's
[4:34] that's what we are interested in okay here it is so here we have it uh
[4:42] and then from our back can worker we send to the UI a
[4:49] message and in the UI we have that conversion rate nice
[4:56] so if I open this we even see it right here okay
[5:06] so now what we need to do is we need to convert this value here using this value
[5:12] there to Cycles okay so I going take
[5:19] this and I will search for the amount here and here we're going to
[5:27] say let Cycles and this one
[5:35] will derive I I would say the amount and this
[5:45] here and because I don't like to Rin the wheel what we're going to do is we're going to jump in the code of
[5:54] Juno and we have a where I have a topup model
[6:01] and the top up model as a form and in that form I input ICP and I
[6:08] get Cycles so I just going to that way I can just copy the code you see here we have a function ICP to
[6:16] Cycles so let's take
[6:23] this uh do I already have this here I don't think so oh ah we have Cycles to ICP but we don't
[6:32] have ICP to Cycles so I going to add ICP to Cycles which takes an amount and ICP
[6:39] in number that trillion ratio and what it does it does
[6:47] ICP multiped by the Tran ratio nice
[6:56] so if I got it right
[7:03] we going to do non Nish and and yeah we can basically take this
[7:10] one so converted
[7:20] cycle can be calculated if we got a value
[7:30] as conversion if the user amount is a valid
[7:41] number and I should probably inverse those field but doesn't matter and in that case we're going to do this that
[7:51] and the three on ratio going to be this all right and then we want to
[7:59] displays it interesting do I display that here so
[8:06] input IP value converted cycle display we probably want to display the
[8:14] Cycles not as a playe number because if I do
[8:24] that I probably going to have some numbers like
[8:30] I don't know like a large number you see
[8:38] like it's not really readable so we probably want to display something like
[8:44] 4.9 or something like that so to format the
[8:51] Cycles we going to take these two and I'm not sure we have that
[8:59] function here oh interesting we have it
[9:06] already let me check if it's the same same same right yeah
[9:13] so what we do is if those are
[9:23] converted we format like that and then we
[9:29] display the value so what we do is the number so we have to the ICP we have multipied by the conversion rate and now
[9:39] that we have that conversion rate we go in it and what we do is we take the cyes and we divid them by one
[9:47] trillion that way if everything looks
[9:56] good and yeah sh
[10:02] happens all right so here if I do one do five we see that I got a nice conversion
[10:15] right not too bad huh not too bad
[10:22] um you're going to check yeah maybe maybe I don't have like the same uh same ratio with my local replica and
[10:31] production so I cannot really convert but we're just going to assume that it going to work and once we're going to be live we we we're going to be able to uh
[10:40] to tweak T right but yeah not too bad not too bad
[10:50] so let's mer this display
[11:01] convert and display
[11:11] right okay and did I had too
[11:18] here okay so we got this we got that the next things we want to do is like even
[11:27] though I have an input field here that's that's that's really ugly but
[11:33] yeah we don't use yet this entry to make the approve if I do that here you
[11:41] see I still have 0.5 ICP while here I want to approve
[11:49] probably 12 ICP and we also want to approve the 12 I
[11:58] see p
[11:59] [Music]
[12:01] p plus the fee because we are really picky and we
[12:08] don't want to pick to pay for for them so what we're going to do
[12:17] is I have user amount right so that's what the user introduce so we will need
[12:25] to bubble that I guess here
[12:33] so let's declare an interface so user amount going to be a
[12:41] string and we going to do let user equals
[12:49] bindable this hops oops and
[12:57] this here so should be good but then in the approve
[13:03] mask I going to add the state
[13:11] right and here I going to bind it super and now so now when I enter the
[13:19] input here in the parent component where I have the button I have access to the value so since I have access to the
[13:26] value I can use it right okay
[13:32] but before using it maybe we want to ensure that first it's not
[13:40] zero and it's maybe smaller than the than the account balance right
[13:49] because we do display the account balance if I remember
[13:54] correctly so let's do that um okay and here again I think I have a
[14:03] function in Juno that we can use so there should be something like
[14:10] asset whatever I don't have that
[14:18] somewhere yeah nice okay
[14:26] so we're going to copy it and then we're going to look what it
[14:33] does so take that
[14:40] and so do some extension you just CP so I can just convert to a8s and then go
[14:49] right just going to be this but it's always like you always have to play with
[14:57] decimals because one token not that much decimal and it want that much and yeah it's kind of nice to have like a
[15:04] function to do that so token all
[15:11] right and here we going to have a look at the fee later or
[15:20] no let's predict that so for the token amounts
[15:29] I going to take that from definity utils okay so we don't care about this we have
[15:38] a toast I think right which also accept dat so here
[15:47] your balance is oh balance
[15:57] ised or no so what we do here if the balance of the
[16:03] current account is undefined or zero we throw an error or we display an error and we say that's not
[16:11] valid then we do the same for the amount if the amount is not defined we say no amount
[16:20] provided okay then we want to convert that amount
[16:27] which is a string entered by the user into an ICP token and
[16:35] that's this one so what does it do it take that
[16:43] string which by the way cannot be undefined in our case but yeah so we can remove
[16:52] this and it uses that utility from def utils
[17:01] which takes that amount as a string and convert it based on the token that you pass and a token is basically the
[17:09] definition from a token so in our case we are using ICP so the symbol going to be ICP the name ICP and the decimal is
[17:16] going to be eight but if that would be I don't know like I think usdt is six decimal so here I would have like six decimal and then it will automatically
[17:24] convert that amount that is on R by the user in a human readable way into a
[17:33] proper struct that I can use a bit like a big number kind of on
[17:41] to all right and then also assert if there is an error if there is an error it undefine it otherwise it cast The
[17:50] Token so here we have the token or undefined and if it cannot if it's still
[17:57] undefined we say cannot
[18:09] convert I don't know cannot compare amount token yeah
[18:19] that probably doesn't mean anything for a user but let's use that and then I think it's the final test so now we know
[18:28] that the balance is positive we know that the amount can be pered we know what's the real value of the
[18:37] amount we need to know if the user has enough balance
[18:44] and given that the fee are always in addition so for example if I transfer 10
[18:53] ICP it's 10 ICP plus the fee we can do something like I don't know if it's clear but balance minus V
[19:01] should be bigger than what I want to transfer and in that case I conver to
[19:08] token so here valid
[19:15] amount not enough balance all right and if is fine I return true and I say
[19:22] that's the value right and the Fe
[19:30] here so we want a default fee so in that case here I use 10,000 so do I
[19:39] have this already no so let's add it to I guess I have that
[19:50] o yes so we also going to add this okay
[19:59] so the default fee is 01 and here we going to
[20:06] do so post equals Asser and here we pass the amount which
[20:15] is the user amount and the balance which happens to
[20:23] be here but we don't expose it to the par
[20:30] so we're going to do the same we going
[20:40] to add props balance mind
[20:49] defined okay t t t and here we set it so that now here similarly to the user
[20:57] amount we can have balance and here do a bind on the balance and no here we have the balance
[21:06] okay and not here we can check if the result valid so we do
[21:16] if that's aoan yeah so if not valid
[21:24] o o yeah you see that I speak French that's we return
[21:32] so we don't have to throw or whatever since since everything like toast are
[21:39] cuted in that utils all right so let's just test
[21:48] that okay I'm going to close this one all right so I connect
[21:59] oky doy so if I enter zero and I click I should have an error and I
[22:06] [Laughter]
[22:10] don't okay so let's Dev that okay so what do we have here user
[22:20] amount and balance right all right so
[22:32] zero we have zero and so which s good ah but user amount is
[22:40] already why already I think it's because we have different types
[22:49] of values because this is a
[22:56] text why do I get H strange let's debug further
[23:04] so ah but we don't have a check that says that we don't want zero yeah um
[23:13] really what no we have it here balance ah but not on the
[23:20] amount all right so if uh let's do here
[23:32] if uh token on 2 a s equal
[23:41] zero I'm going to say amount cannot be
[23:50] zero should be better all right
[24:01] zero okay then bigger than what we want not good
[24:10] to then we going to put t t t t t t
[24:17] tck and this works nice
[24:25] okay so we are good so we are checking the value but now we are checking it but here we are
[24:34] still passing 0. five right so what we want to do
[24:45] is I we commit the approve so
[24:53] F Asser amount and balance let's go CL
[24:59] that and no what no not that big but if you look at
[25:07] closer they are really big all right
[25:14] so um yeah what we want to do now is we want
[25:23] to pass the amount a large amount has large as my
[25:29] ears all right so what we want to pass here is not 0.5 ICP we just want to take
[25:37] the token amount and do to a with A8 s and if
[25:44] everything goes up cording
[25:46] [Music]
[25:53] plan so now I going to pass to 34
[25:59] right and here we have 234 woohooo super and the allowance will be set blah
[26:07] blah blah so we're going to correct that and we have the approval fee that is at the
[26:15] top I wonder if we should double the fee ah yeah because there is the fee for the approval
[26:23] and but we can pay I guess off yeah
[26:32] probably in know we do one
[26:39] approve and here we're going to do one
[26:47] transfer and there might be one Fe and one feed
[26:56] there so we're going to keep like like that that's that's something we can we can we can Asser that's going to be interesting to know once we once we get
[27:04] there so I will have a to-do here
[27:15] and should we double the
[27:21] [Music]
[27:24] fee one fee for the up approval and one for the effective
[27:32] transfer in the backend that's something we can check another day all right so
[27:42] good it use amount so it's cool and
[27:51] everything but there is always a Goa you see now
[27:59] what we do right now is we say can the swap use 12 ICP
[28:08] forever and yeah that's not probably not what we want particularly that here in our use
[28:17] case there is like a direct I mean I want to trade ICP for cycles for computation power and I want that now
[28:26] so we we probably want to have a time frame right so let's let's set I don't know
[28:36] like five minutes all right so let's
[28:45] check here we need to pass expires at do we have some documentation for this field
[28:55] it's a nice crc1 T system nice
[29:00] [Music]
[29:02] and so thought that's a number that should be a big in yeah so the documentation is wrong
[29:11] here let's just correct it once we are here because if you don't mind otherwise I
[29:18] will forget so
[29:33] where does that come from that's
[29:47] funny wait where are we Ledger converters Ledger ICP so
[29:54] [Music]
[29:56] Ledger convert I said right
[30:03] here and request here ah there you
[30:16] see so what did we say expires
[30:23] at oh no it's the compiler it's it's a bug in webstorm nice because here we just said time stamp and time stamp is a
[30:33] ah no that's the error sorry webstorm you are super so the error is that this
[30:41] is that and where do that even come
[30:51] from all right okay I need to r that all documentation great so anyway we need to
[30:59] pass a big in and the big in when say it greater than the current Ledger time so we want
[31:08] the time and then we want to add something
[31:14] so I think we have a utils to in icgs that is like now in
[31:23] something no right no B Nan so this gives
[31:35] us the time
[31:40] so this will be now I guess
[31:47] and then we want for example five minutes 60,000
[31:58] th right I think you tell me if it's wrong all
[32:08] right so
[32:15] okay so let's see what it does
[32:26] yeah ready
[32:44] so the allowance will be sent to IP until has been executed prev expiration
[32:52] Monday 10 February at but I guess it's yeah UTC time
[33:00] no it's not five minutes since it's the same uh same
[33:08] minutes did I miss like a
[33:17] thousand no way maybe
[33:36] yeah so Monday taada and here we say we have five minutes and you see the the good things
[33:44] about that is that the the provider or the adapt so in that case
[33:52] me I mean you you got you kind of got some guarantee that you don't get the BL check with some ICP you just give
[34:01] something like for for right now and in real case I will probably even use less than that
[34:09] in this use case should be like less than a minute it should be just executed now but uh yeah let's do that
[34:17] so going to make a constant con five minutes
[34:30] all right and this is
[34:36] good yeah yeah so I like when uh when when things starts to to to adds up it's
[34:45] nice all right uh oh
[34:54] no going to close this one before I do some stupid F set
[35:03] expires okay okay
[35:14] no all right
[35:24] so where have we we we can do
[35:31] this some ICP right and then the wallet going to
[35:39] approve the S blah blah and we approve and then we are back here but now we want to trigger the serverless function
[35:48] right so we have two solution actually
[35:58] so one solution is we just had an IPI endpoint to
[36:06] our satellites that says start the swap or whatever and then it does the job or we
[36:15] can actually use a document save something and then h on that
[36:23] and I kind of like this idea because we can potentially it it will be
[36:31] interesting to track the request you know like because if it fails one user might say hey I want to be refunded that
[36:39] did not work out if we don't Implement like an automatic refund
[36:46] so maybe we can do something like
[36:58] like this actually so I'm going to let's move this a bit like this oh
[37:07] like
[37:21] that yeah works better if I keep that like this like that that
[37:32] and this move that here but actually that's not absolutely
[37:39] correct so let's improve our Shema yeah I can move it so what we did
[37:49] is not cycle the r yeah kind of it is but
[37:59] client what we did is we implemented everything in the client site so until
[38:06] now and what we're going to do is that's in the poser but
[38:15] no what we're going to do is implement the sync in the satellite
[38:23] right so uh and here I should take
[38:30] those we did that actually that's a bit more clear I
[38:43] think yeah know yeah yeah yeah that's that's
[38:53] better yeah maybe it's not as cute but it's explain a bit better what we want to
[39:01] achieve so what we want to do now
[39:10] is we want to start the swap but
[39:21] by registering um and even say okay okay we have done
[39:28] an approve now we want to make the we want to request yeah let's call it a request we want to to
[39:36] request uh the swap so this
[39:44] will answer what did I press this will answer
[39:51] instantly when ready but then what it going to do is this one
[40:02] we'll call it itself
[40:12] right and then when it will call it it will do the
[40:20] transfer he will do the top up and
[40:29] oh yeah this was here and every time this fails or something like
[40:37] that we're going to write and update the request State that way we can track of
[40:44] which one succeed or which one does not succeed and to do the request actually we just going to
[40:51] use what's already in place to do that here let's put it here
[40:58] so this part here is the serverless function and we use the collection and
[41:06] the data store of Juno to do that okay
[41:18] so yeah we're going to do that okay all right
[41:27] so what we going to do is we going to create a collection
[41:37] to for this so I go
[41:45] Jun I need to run my local environment so I run Juno loal the
[41:53] console right and I don't remember
[41:59] what where so it's what is it d lbn d so
[42:06] do I have the lbn D of course I have like zillion of those so it's difficult
[42:12] to see but I don't think so
[42:29] cycle watch local and demo is DLB okay
[42:37] so this is the one that we Monitor and Cycles itself we're going to say it's
[42:44] installed here in this satellit which
[42:52] probably yeah you see that's the one we have so
[42:59] we're going to create a collection so we already have settings we already have this things and now we're going to call
[43:11] that request swap request Cycles request yeah why not so
[43:19] let's call it cycle request why not
[43:31] and we want the one that creates it to be able to read it they can also
[43:39] write yeah yeah we can do
[43:49] that yeah yeah yeah let's start like that we can probably
[43:57] all right so here so what we want to do is we want to have a
[44:07] type so we're going to call it Cycles request
[44:19] right and in the cycle request we going to put uh om many ICP
[44:31] I guess so
[44:37] ICP amount it's going to be a big int and because here what do I get
[44:46] back block eight do we need the block eight of the approval I don't think we need it right
[44:54] now o but maybe we can just keep the block
[45:05] it and then we retrieve the amount with the
[45:13] block eight in the in the back end you know
[45:23] like instead of saying so
[45:30] much we actually consumed the all block eight that could be
[45:38] interesting let's have a look I always forget what what's the
[45:46] canister what's the what's the idea of the IC pger canister I don't know
[46:06] white all right my machine is becoming a bit slow yeah the worst the worst is that I
[46:17] documented it so I don't know why I go in the code but all right yeah so
[46:28] account balance blah blah blah balance off query
[46:38] blocks start
[46:49] and query blocks do I use that in in uh in Juno
[46:59] yes and what do I get we get a
[47:02] [Music]
[47:10] response oh yeah but that's over complicated to to start doing the things
[47:18] here and what do we get we get a response that contains certificate the
[47:24] block yeah but we not going to have like have a
[47:34] transaction and here in the amount we're going to from spender
[47:42] expire but we don't have the
[47:54] amount I'm drink so amount for mint amount for burn amount for transfer and here I don't have the
[48:03] amount okay yeah so all
[48:12] right um then let's just use ICP
[48:20] amount and uh yeah so
[48:28] we going to put that in a service because that would be a bit
[48:37] nicer so let's call it we have a wallet so we're going to
[48:45] have we want to call that it's not wallet really it's
[48:52] more that's for the wallet and
[49:02] uh and we're going to have to do so because it's already Le so what we're going to do
[49:08] is to do I will do that this with I'm going to extract approve function to wallet.
[49:18] Services because it's clean to have like the UI part and the services split that way it's
[49:25] reable then I will create a swap.
[49:32] services in which I
[49:40] Implement a function to do both approve
[49:48] and the request then next week in the call
[50:06] we implement the request we
[50:14] initialize the server function and we
[50:23] do the effective transfer of the amount of ICP so we try
[50:32] to do this and that next week this way we are
[50:40] here okay yeah sounds good all right
[50:49] so I hope it was interesting as always if you have any question ping me
[50:58] everywhere and I'm always happy to to help so enjoy your week and see you next time
