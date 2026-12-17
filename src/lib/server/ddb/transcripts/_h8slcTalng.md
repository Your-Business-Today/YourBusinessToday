---
videoId: _h8slcTalng
title: Auto-refill and Email templates for blockchainless functions
streamed: Streamed live on 6 Jan 2025
url: https://www.youtube.com/watch?v=_h8slcTalng
---
[0:02] happy New Year so welcome back to Jun live I
[0:08] hope you had a nice Christmas break for those who have the
[0:15] opportunity and uh yeah welcome to this new episode and new adventure and we
[0:23] continue so I continue to work a bit on the
[0:30] Auto refill cycle monitoring tool that I hope I will be able to
[0:40] ship this week is maybe a bit challenging but I let's say next week or latest next next
[0:47] week and um I discovered one or two interesting things that I want to share in the live coding part of the live
[0:56] stream but uh yeah so let's start by the demo so as I said it's not finished so I
[1:05] going to show you the status um on the smart contract side I think
[1:13] it's basically finished it's more on the UI side that have to polish the action had more action like improve the wording
[1:21] and this kind of things but yeah anyway so let me start my local developer
[1:29] environment and let's jump in the
[1:36] console so I'm going to create uh maybe a new user
[1:43] first yeah let's do that just going to wait for my kicks yes
[1:51] all right so let's say I'm a I'm a new developer on
[1:58] Juno and I will create my uh first
[2:04] uh satellites once I have a mission control all right
[2:14] so hello 25 and I create my satellite so here you see already like I've changed
[2:22] this part where it's more like a step by step because there will be some change and we're going to see that in few minutes
[2:31] but yeah so I started my satellites it's all the same blah blah blah and you see here now the information that the auto
[2:38] refill function is disabled I'm I will had of course documentation about why and stuff
[2:46] and maybe some link as I said it's it's not finished and in the monitoring tab no it explain uh
[2:57] look you you Cycles are not observed and you can start the monitoring for that and here what we're going to do is we're
[3:06] gonna totally remove what exist and switch to this new solution so I we start the
[3:13] monitoring so here I select one or multiple satellites because my idea is
[3:21] that when we introduce this is people might have more than one project like myself have 10 projects so it's nice to
[3:28] be able to Define strategy for all of those here I will probably provide some default values because otherwi it's a
[3:36] bit difficult to know how much cycle should be observed but let's do
[3:45] that here I should rework the wording but the idea is that I can save that strategy that monitoring approach has to
[3:54] be the default and we're going to see in a few minutes why then it's important that the mission
[4:02] control my wallet is also monitored because since it's the mission control that send the Cycles as I displayed in
[4:08] the previous uh previous live stream so here we're going to use the same strategy and what's new what I
[4:17] implemented during the holiday we also going to have a sneak peek of that is that I
[4:25] can enter an email to which I will receive a notification each time one of
[4:33] my module is automatically top it up then blah blah blah I got the review
[4:42] and I can apply that strategy all
[4:50] right and um yeah the cool things now
[4:57] is I need to to to do that part but the cool thing is let's
[5:03] say I will send myself some uh some coin so that I
[5:11] can do something else right so here I got more so if not I would create
[5:19] a new satellite my next project you see here per default I will have
[5:27] that strategy that I have previously set as a default that way when I create that
[5:35] satellites it will automatically be added to the monitoring so I don't have to create new rules and whatever when I create the
[5:43] satellite you see it initialize it and when it's done then it starts the monitoring for
[5:51] me that way if I go to the monitoring you see I already have my new project that is already monitored which is kind
[5:58] of I think it's kind of relatively useful and um let's me jump in
[6:08] another I think that was 108 no ah
[6:14] sorry um let's have a look at 10,000
[6:24] 4 yes I think yes you see so when I start the monitoring then currently it's
[6:32] one one time an hour it will check if there is enough cycles and not Cycles he
[6:38] will try to top up and so on and um I will save the information in the in your mission control in that way we can
[6:47] display a graph of what's what's happening and for example if we take this one we see it's current status
[6:54] that's the progression of the cycles and we see that it was checked 1 ago because
[7:01] I just started again my my my local environment and it was toed up with 0.5
[7:09] ter cycle 22 hours ago and if I have a look at the data so
[7:15] I find the same detail here I find my rules when it was check the last stop up
[7:22] that's the graph of all My My My Cycles evolve during last month because I thought once of data is interesting
[7:31] enough but not too much data to to hold and um here I see just added a new
[7:39] chart where I will have some ins on when was the the the
[7:47] module top it up which can be I guess interesting
[7:56] so let's see uh I don't indicate
[8:04] yet what's my email address here right okay
[8:14] so let's do again another
[8:24] account okay I create a satellite and when I start the monitoring this time I I really going
[8:31] to I want to trigger the the mon the the the auto refill so let's do
[8:39] it and we're going to try to send an email to see if it works
[8:48] so how many cycles here I have one. four so what we're going to do is we going to bring
[8:57] it to two with each time two but because the
[9:04] mission control has also 1.4 what we're going to say is that it's fine because it's a demo to go down on the on the
[9:12] mission control we say okay on the mission control we want I don't know like a Max of this and each time we
[9:19] going to say that you will try to to use ICP to do it and here we going
[9:27] to specify the the email we use for our Pet Project
[9:34] which is a at dat Pier doxyz right a
[9:44] right and uh start okay so you save those
[9:53] option start the monitoring reloads my setting blah blah blah
[10:00] and if I have a look in my console
[10:08] hopefully see here it's fed that canister exactly here with two teras 0.2
[10:18] ter Cycles so if everything work it fine you see here I haveed an
[10:27] email that tells me okay two t cycle were deposited maybe I going to open it
[10:33] in another tab so that we have a better View and here the logo but yeah whatever
[10:41] so how much to which module because it can be like your mission control or your Orbiter and so on then you have the
[10:48] module that's the name here then here it's the amount the time
[10:55] stamp sorry and here you can copy the link to uh to your module of course here it doesn't going to work because it's
[11:03] the it's in production and here there is just like a small text that say that you can reply because I created an email to
[11:10] which you can answer so I can check that email if there is anything else and the date and hopefully it is going to go through the spam filter I tested it and
[11:19] it works also with Gmail so we we are on the on the right track and ah you see here I reserved
[11:27] another one because of of course I said that I want to bring that to what was the rules that I set already I want to
[11:36] top it to two so because I was on under two we had to top it up twice
[11:45] right and yeah that's basically where I stand so now I should here had some setup
[11:52] information like being able to change the email or um the stop or already
[12:00] works also um um what
[12:07] else yeah I was thinking also having like an option to add like a a sub account
[12:14] probably because you might want to have like your uh your main wallet for doing whatever stuff and then to have like a
[12:22] separate sub account uh to do the stop apps
[12:29] I might foren this in the in the smart contract and introduce it in the UI later on and we might also want to have
[12:38] like a on each model like having like here a block to that say Ah that's the
[12:45] particular monitoring rules of that module and then having like also the update button pair module not all but
[12:54] yeah as you see it it kind of works out and uh not we are almost there I'm
[13:02] confident cool cool I hope so um yeah
[13:11] so as we seen know I send there a super stylish email and you remember in your
[13:18] uh in our weekly pet project that we are using to to to life code a bit what's
[13:26] possible with u with um with Juno we also we are also sending
[13:34] email from the from from our calendar app so I was thinking that maybe we can also try to have like a stylish email
[13:42] like that when why not no all right so
[13:51] let's first let me close what I'm doing here all right and
[13:59] and here I going to open our bet project I will zoom in as
[14:10] usual and we going to start it okay so uh
[14:21] start and I might have had to clear the local state so we might start with a new local
[14:30] development update and I'll start the front end so here I look it
[14:39] out yeah you see we are here okay so
[14:48] let's sign in okay
[15:01] so as far as I remember what we do is
[15:12] that here we have a send email and we send an
[15:19] email each time someone answer one of our
[15:25] our poll I guess so if I go to my settings uh
[15:35] going dater XYZ I think it's
[15:42] that all right so I'm going to save it ah but locally it doesn't work because I don't have like the the the
[15:51] key saved yeah so we're going to develop it and then we're going to do it on Main net
[15:57] because big go I guess if I go
[16:03] here I should have the project yes and did we already
[16:12] configure a secret to send email
[16:19] yes so let's try that
[16:25] so if just want to check what's what's the
[16:34] status here okay and then we're going to do
[16:40] Journal upgrade
[16:50] and we want to install that in this canister right correct
[17:12] okay funny did not take a snapshots maybe I'm not up to
[17:27] do oh no no he took a snapshot it was just super fast all right
[17:34] so if yeah it doesn't matter um if we sign
[17:45] in
[17:56] here I going to check do you have here I going to have a pier. XYZ right so that's going to be
[18:06] my email and I going to create an event happy New Year o here going to
[18:17] let's say the party is on eight or n like at the
[18:24] [Music]
[18:27] event if we go to the dashboard we have it here huh that's the link so if we
[18:34] go here then is
[18:44] not you see it's funny the link is wrong because I still have Local Host where I should
[18:52] have this right
[19:01] okay maybe maybe we can we can fix that today too so let's that seems good
[19:10] right doesn't work uh should we should we deploy the last version of the front end
[19:22] maybe it doesn't work okay so what's that
[19:29] it's interesting okay
[19:42] we
[19:53] and ah sorry okay
[20:02] so okay and here we do a Juno deploy
[20:12] right okay maybe there is a small issue it's been a while since we since we did not use the project right
[20:42] because yeah I should really check that with the bond not team because
[21:01] oh yeah but the deploy is in progress I guess oh some cashing issue yeah all right
[21:09] so that was weird but anyway we are good so now does it
[21:18] work no so here we are good okay that's that's
[21:28] fine because that's color is not yeah that's all
[21:35] right but this link here doesn't seem to
[21:44] work because events
[21:55] okay so here we don't have that
[22:13] page okay okay oh that's events oo
[22:30] okay and okay so that means that what was yourl
[22:38] again um we have different URL because here it
[22:45] uses this and that would be that right so here that would be
[22:53] this yeah okay so the the fact is that we have the
[23:01] page as event HTML and not event folder SL index HTML and maybe like the build
[23:08] is different that the the the local development so let's have a quick look that way we can fix
[23:15] this uh so e did I Cate a one before or not I
[23:24] don't remember okay my local
[23:37] event okay and here we have it and here if I open this link this work right but
[23:45] if does this work too okay so we should just update the the link right so what
[23:53] we're going to do is EV slash I guess we have Su yeah super
[24:03] so we going to fix this by
[24:12] saying location so we're going to use origin I guess right
[24:21] okay P name is SL event Okay so we're going to
[24:30] use can I have a function within a diive no so I
[24:38] need okay so here we're going to have window. location.
[24:46] origin and we have pass name then window. location pass
[24:54] name and then this okay and so this should work
[25:07] locally looks good right yes so now what we're going to
[25:15] do should we test in production I think that's a good
[25:22] idea so
[25:50] all right so if I go here now going to refresh this
[25:58] and I here how do say right if I copy
[26:05] now I should have like a nice link no ah event is missing I'm stupid
[26:12] you see
[26:15] [Music]
[26:16] thatav so what we should do is not use this but art code EV here because of
[26:26] course here I don't have event in the past just because before I clicked on that locally that's why I had
[26:36] it and that's why you should always test in production of course I'm
[26:43] joking um
[27:00] all right so
[27:15] too good all right so I go yeah we test in production we can commit on mean
[27:23] right so I'm going to should maybe do something in the par
[27:33] about that and here we're going to do F correct Shar event link for prediction
[27:43] right and um yeah so we wanted to test the settings right so now we are going
[27:51] to say David yeah
[27:59] and I want to attend at that dat that was slow and I going to submit the
[28:07] ability nice here is the C super so now we
[28:16] go here and if I refresh
[28:28] yes I have a account so that means that we have like one one one serverless function that does the count so that means that the serverless function run
[28:36] which is already a good point and here oh you see we have the
[28:43] answer yeah we got it okay so from undefined that's a bit of pity maybe there is another bug but yeah we got
[28:52] that we got an email which is which is which is nice so I just wanted to check to here in the
[29:01] function if I have errors and yeah we have an error but it still
[29:09] working out so maybe it tries to send two times message which is a bit
[29:16] weird so maybe something to uh to have a look on a second tries but yeah it doesn't look too
[29:25] bad all right so coming back to my point was
[29:36] that this looks better than this right and the idea is to have something that
[29:43] looks like that for this
[29:49] so during my H days or all days I found that Library called react email which
[29:57] allows to build email template with react and
[30:04] it's also nice because they have like examples but they also have
[30:13] some templates which is nice so we can just use the templates for for our approach and so you can code your your
[30:21] template with with react and then you can generate HTML or text to send your your email and it's what we're going to
[30:30] do all right so do they have here you can start that so what
[30:38] we're going to do is in our project here so we already have like zillion of
[30:46] stuff so let's a bit a bit less a bit more doesn't change so here we're going to
[30:54] started the things and it created a folder called
[31:02] reac so we going to call that let's call it move react
[31:13] Emil we're going to rename that to templates right okay and if I go to templates Dev
[31:21] start start npm
[31:29] npme first and then we goingon to do
[31:45] Dev maybe maybe not all
[31:55] right all right so we have the the thing so what we're going to do is we are going to create a
[32:06] branch we're going to commit to stuff
[32:17] [Music]
[32:19] okay and we going to go to our and now
[32:29] good so what we going to do here what do we have we have this one this one this one and this
[32:38] one but maybe we want what do we have here has templates very female access token Rec
[32:48] re tips your magic link I'm just looking for or something
[32:58] that that can fit our our use case right oh that's a bit complicated
[33:13] no ah this one is simple enough maybe we can use this one oh this one is not bad too and then
[33:20] we add an image ah this one is super Okay so
[33:28] coala so if we go to coala right so I take this one and
[33:36] you see here now I have the different view but I also have the code so what I going to do is
[33:45] in the emails
[33:49] [Music]
[33:51] here do the use koala logo okay
[33:58] so what we're going to do is we're going to remove the static folder here we're going to here create a file that's going
[34:06] to be uh that's going to be
[34:12] [Music]
[34:15] answer em
[34:23] email notification answer it doesn't matter actually any anyway we got it here T and now what we're going to do is
[34:32] we're going to copy this and if we refresh here we got this one hold on
[34:41] okay does this look like yes except that we don't have the
[34:49] logo because we don't have yet a logo for our apps right but um I think we don't have a logo yet huh
[34:58] no we don't have one someday we should create one anyway so what we're going to do is I going to
[35:08] strip out that image since we don't have a logo
[35:17] and I did something wrong what's uh what What's Happening
[35:24] Here what's that cannot use
[35:33] G6 yeah anyway um okay
[35:41] so I remove the logo
[35:53] I maybe it would have been better to have that in a separate folder but yeah because otherwise my editor
[36:00] would not be uh fully uh fully out out of his
[36:09] mind um yeah so if
[36:21] I export now you see will react is not defined ah
[36:28] what how come react is not
[36:53] defined ah so it's this uh is the prettier ignore that
[37:03] is tripping out react
[37:10] [Music]
[37:13] so here is react.
[37:16] FC that something like that it's been a while since I didn't don't do any react okay
[37:28] let's do that all right
[37:38] so if I export then you see it generate an HTML file which is really nice and
[37:46] that's the file we want to to to uh to embed so we're going to update the
[37:56] text okay so
[38:05] I that and here we're going to have you
[38:16] okay Pier okay and then here we add the link to the
[38:25] pier open up best
[38:32] Co okay and here we can had
[38:43] okay great so now we don't want to
[38:51] always uh send an email to Alan so what we're going to do is the same things as I
[39:00] did for Juno we're going to open the observatory
[39:10] template here that we had and what we're going to do
[39:17] is we're going to put the name as optional so here we're going to have an optional
[39:26] name okay and when we develop we're going to use
[39:33] Alan and here that's going to be name and so then
[39:43] e I'm going to use name so here now you see I got Alan right
[39:52] likewise I would have hoder right I have hoder but now when we build we don't want to have Alan hardcoded in in the
[40:01] output and we don't want to have undefined nether so what we're going to do is we're going to add a placeholder
[40:08] for the production build so here we're going to say when we build we want to render with name that way when here I
[40:17] generate export you see somewhere here I will
[40:25] have name are coded that way what we can do is when we uned that HTML file with
[40:35] SE our satellites then we can take the string and say replace the name with
[40:43] the person that answer it yeah
[40:50] so boom boom template
[40:58] right and we're going to mer
[41:09] this right and E yeah that's doesn't
[41:20] matter here all right and here I will just remove this okay and now what we
[41:27] also going to do we want
[41:34] that not necessar yeah we we can yeah no no no actually no
[41:44] so here in the git ignore we going to ignore the template SL out folder that
[41:52] way when we generate npm export this one doesn't get added to G
[42:01] okay but we still have it nice
[42:09] about okay so what we're going to do now let's go to our
[42:17] satellites where we send the emails and we seen that email somewhere we should have this right
[42:37] yeah you see what we do right now is we are art
[42:45] coding oh nice okay so we do that so what we do right now is in our
[42:52] proxy you know because we need a proxy to to to send the HTP out call
[42:58] right so what we are doing is we are providing two but then
[43:08] here you are sending the content and that's why you have a new response
[43:16] on schedule and I guess we did not deploy it yet
[43:23] so what we want to do instead of having those ear art
[43:32] coded is here we're going to use subject and HTML so let
[43:40] me let me ex let me show you what we're going to do
[43:47] so that's our satellit okay that
[43:54] leaves on the blockchain on the internet whatever so what we going to
[44:02] build our Satellites with the we're going to build the wasm right what we're going to do is we're going
[44:12] to search that HTML file we have generated for our
[44:20] template and we're going to embed that within the wasm that way here we're going to generate the email
[44:27] and then what we will do is we gen we send that email no we deploy the wasm and then that satellites
[44:36] will will send the email to the what symbol do I have here to
[44:46] the proxy site and here he will send the
[44:52] email with the two body and
[45:00] subject and that way that's that that proxy here just send the email without thinking at what what's
[45:09] what's to do in it right so what the proxy needs to do instead of
[45:18] just taking the two e from the body and send it to it we're also going to pass the subject and HTML that way can do
[45:27] this and that okay and what we need to do now is here
[45:36] when the satellites send to the proxy it needs to pass body and subject so in our
[45:43] satellites here uh
[45:57] two second just yeah uh request you see we are doing the HTTP
[46:05] all cod with the request and the request we are building it here so here where we are building the
[46:14] two we want to pass the subject which is this one
[46:24] right subject
[46:27] [Music]
[46:29] and here we want to pass the body and that's the things we have to
[46:37] do okay so what we going to do
[46:44] is I'm going to use something called includes bites
[46:53] so let's use that so includes
[47:05] bites it takes a file and include that as B array within
[47:12] the wasm when we build it so here when I do that
[47:20] I um in SRC am I always in SRC or does that
[47:29] work yeah it's always from SRC folder okay
[47:37] so I'm not sure it will be able to pick the
[47:46] file so T Tac resources so that will be like
[47:51] here so one more one
[48:02] more and then we have templates I'm not sure that works let's see
[48:11] out and Yeah o yeah yes okay
[48:21] so let's assume two seconds it works so that would be email template
[48:28] and then what we're going to do is I'm going to do the same thing as I
[48:38] did here is we read the
[48:53] template to string right and
[49:01] then what we're going to do is we're going to do a
[49:08] replace with what we need okay so we're going to call this email
[49:17] body and we're going to call it template replace the name and here that will
[49:25] be the answer name but I don't think we have that information at this step we will need to
[49:31] add it so right now I just going to put a p holder I'm going to say Bob okay and here
[49:39] then we have it so let's try to build not sure it
[49:48] works ah you see so
[49:57] let's try to do that okay so what we're going to do
[50:07] is do we have a scripts already here no okay so let's make
[50:16] a script uh oh cool we going to tool that
[50:23] build template
[50:33] and what we're going to do is we going to do go to
[50:40] templates and here we're going to go and Export and then we're going to go back
[50:48] and here we're going to copy templates slash out slash yeah I I do
[50:57] something really naive just to have something quick right you're going to to copy this
[51:09] no this super
[51:12] [Music]
[51:15] to there okay
[51:23] so uh
[51:31] yeah so here I have build
[51:42] template okay and here now have the templates and to
[51:49] simplifies here we going to use resources and there that should
[52:06] work still not
[52:21] correct ah all right
[52:29] okay so I we put that one
[52:39] here and in the script yeah we are good okay
[52:47] so that's that let's make a pool request
[52:57] and here we're going to have use email
[53:06] template use email template okay that way we can summarize because I
[53:14] cannot deploy the the the function here I need the the password and so on but I mean the the proxy
[53:21] sorry but let's create a pool request and continue next week so just what we did
[53:30] is in the proxy instead of having AR coded the mail the proxy just get the subject and the HTML without thinking
[53:39] that much at it we copied the template to the resources folder of our satellite
[53:47] serverless function and in the satellites what we do is we Ed
[53:53] it we Ed the bytes of of that template and then we transform the bites to a
[54:00] string and then we replace the placeholder we have defined it before with something and then we're going to
[54:07] add that to information to the to the request
[54:17] okay no otherwise I can sleep if it's not properly
[54:24] formatted all right so let's continue next week in the meantime I will uh deploy the function and then
[54:33] next week we can continue by um by uh updating our satellites and also replacing that temporary place holder
[54:42] right
[54:56] all right so thanks for having join this
[55:06] new Cho live stream I hope it was interesting enough and um ping me if you have any
[55:13] question and U see you on next wi and
[55:20] again Happy New Year
