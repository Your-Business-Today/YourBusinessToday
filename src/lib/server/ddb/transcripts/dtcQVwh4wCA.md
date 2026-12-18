---
videoId: dtcQVwh4wCA
title: Develop a Cycle Swap with Wallet integration: Concepts & Kickoff
streamed: Streamed live on 20 Jan 2025
url: https://www.youtube.com/watch?v=dtcQVwh4wCA
---
[0:06] hi everybody Welcome in this new episode of jun live just checking if we are live
[0:14] yes I hope you had a good start of the week and a nice weekend and uh
[0:23] yeah let's kick off a new series
[0:32] so I was thinking at what we can develop that
[0:39] both matches what you can do with chuno and also what you can do on the internet
[0:46] computer and I found the use case which is actually useful for me because the
[0:54] feature would be Endy for me a feature that can be developed in an existing app so we we can do something
[1:02] that is productive that also uses the last um standards on the interior
[1:10] computer and that will also take a bit of time so that would be something useful to to to to occupy few live
[1:20] stream so that's why I was thinking that we can build some kind of swap for
[1:27] Cycles on cycle doat which itself is a satellite so I will show you today
[1:34] what's cycle. watch and then maybe we draw the concept and then we we start
[1:42] but again I think it will require a few episode so yeah what's cycle doat cycle
[1:48] doat is um is a all application that I've buil
[1:57] like few uh few months or few years ago I
[2:04] think which basically allow you to monitor your Cycles but manually just
[2:12] going to you can assign a controller to a to a Smart contract a canister and then it just show you its status so for
[2:21] example here when I go there I can sign in let's let's do that
[2:31] and since it's us Juno it's like notification right like I going to have a new entry in uh in the data store of
[2:39] the satellites and once I'm signed it if everything goes
[2:53] fine is there a problem with
[3:01] my session here all right so I'm going to show you
[3:09] in this in this case here when you are signing in you can list controllers and then when you have
[3:17] controllers then you can attach it and it tells you how many cycles and stuff we have and what I want to do is of
[3:27] course this is open source right and what I want to do is I want to add
[3:36] like a button where I can say I want to top up that canisters with as many ICP and then
[3:45] get back Cycles so let's uh let's throw what I want to
[3:54] do all right so here I going to sign in hopefully it
[4:05] works and we're going to start a new drawing that we going to
[4:12] [Music]
[4:15] name cycles.
[4:17] [Music]
[4:20] watch swap layer J that's also a good
[4:26] name all right so what do we want to do we have I said cycle.
[4:37] watch right and here we have
[4:46] various canisters so what we want to do is we want to add a new action
[4:59] [Music]
[5:01] let's say that does like a a top up
[5:10] right oh that's small that do a top up can I zoom here some
[5:19] [Music]
[5:22] somewhere okay I want to do a top up here and of course since
[5:32] I got a principal here I would be able to just send some ICP there and implement
[5:40] the the the top up from the front end but I think we want to do that a
[5:48] bit like a bit in more modern way or more complicated I don't know if it makes
[5:55] sense but like just to try to have it a bit differently so that we can a bit use more uh newer features so what I want to
[6:04] do is like when when we're going to press top up it's going to open probably a model where we're going to show
[6:11] something like U you know like how many cycles and so on
[6:20] but before doing so actually what I want to do is I want
[6:27] to do that with a connect wallet button what I want
[6:34] to do is that we don't have any ICP here but we add a connect button so
[6:41] that for example we
[6:50] connect the DB let's say with o wallet
[6:56] or the Juno Dev wallet and and then once it's connected then I
[7:06] can then here we can Define how many ICP we want to use to do the the top up a
[7:13] bit similar to to this for example let's say here that's my wallet
[7:20] and I want to to receive some some some uh some ICP I go here and I open the
[7:29] Moda of the of the wallet and then it going to get
[7:35] connected right and here I can enter the amount but instead of just transferring
[7:43] what we want to do is like we want to say we're going to want what we're going
[7:50] to do is here first we're going to connect right and then what we're going to do is
[7:59] we're going to do an approve see let's see approve we're
[8:09] going to say basically what we want to do is we want
[8:19] to so that's the front end let me zoom out let me even it's even if it's the
[8:26] same uh even if it's the same so that's the satellite okay so what we want to do is we want to
[8:36] do an approve that says we want to allow our our satellites but here we're going
[8:46] to use serverless function right here we want to do we want to is
[8:56] that Excel yes we want to do an icr proove that
[9:02] says ICC approve my satellites
[9:10] to uh to transfer ICP to
[9:20] myself and to transfer ICP and
[9:27] do uh top up in return basically so what we do is like this one here we're going
[9:35] to ask the wallet to sell okay from that wallet can we use for example let's
[9:43] say so let's say That's The Ledger
[9:54] right here we're going to do an approve that say can we use
[10:03] I don't know like let's say one ICP for this account
[10:15] here on The Ledger and we're going to use that ICP
[10:26] to to basically
[10:35] do here we're going to do effectively the top up with the with the
[10:44] here it's going to be the IC management okay but to do that we're
[10:52] going to use
[11:04] basically this ICP right something
[11:13] like if we have a look so that'ss cycles.
[11:21] watch and that's the the wallet
[11:31] what we want to do is basically here he want to sign in
[11:38] give the permission blah blah blah and get an account let's call that like this and
[11:49] then when we have read the account we want to approve I don't know like one ICP
[11:59] whatever and then this one of course going to prompt the user and so but
[12:09] basically he will tell assuming the user accept that will transfer that approve and then
[12:17] this what say okay I've registered that I registered this and then this
[12:25] one here will do we're going to use a serverless
[12:38] hook all right and this one then I guess here we're going to see for trustability
[12:46] and so on but let's say happy pass what we're going to do is here we going
[12:57] to we going to get the one
[13:06] ICP something like that I'm not sure yet I have to think and then when it's
[13:19] done that's why we we should probably do a refund if there is something that goes bad
[13:32] [Music]
[13:37] here we going to do I'm not sure it's a get ICP I think you can do like a transfer and like all in one go that's
[13:45] why we want to do the approve but we can revisit that basically here we do the effective top
[13:54] up something like that so this might be just this might good be one just one step and
[14:02] that's why we want an approve but yeah
[14:10] and all the things here will happen on the front end side
[14:19] so that will be like some JavaScript and library and this kind of things
[14:25] and all the things here we happen let's say on the back end in the serverless function so it really covers a bit like
[14:35] everything we can do and uh yeah
[14:42] so basically my ID all right okay
[14:53] so let's start with maybe adding a
[15:01] top up button that's probably a good start that open a model and in the model we're going to have the the the connect button
[15:10] doesn't have to be shiny but just that it works out right okay
[15:21] so here cycle.
[15:25] [Music]
[15:27] watch I'm not sure if it's
[15:30] [Music]
[15:38] already running yes so yeah it's already on SP 5 too so it's also F
[15:46] project and it's already configurated to run Jun
[15:54] right is it also configurated to run Juno locally H maybe
[16:02] not so that's maybe something we can do to get started all right
[16:15] so yeah we are using Juno but we are not yet using Juno to work
[16:22] locally so what we going to do is
[16:31] is t t t t t I'm in
[16:38] the and we going to do Juno Dev start and this will tell me ah but you
[16:47] don't have stuff configurated yet so I going to say yes create me a configuration file and I also want a Docker compost file and this should
[16:57] create the comp post file to start and my Dev config
[17:04] okay and then I have to check
[17:11] which uh collection are use
[17:22] so let's do that more easily if I go to cycle
[17:30] watch I don't use the storage and here in the collection I
[17:38] have nns canister ID so we're going to do
[17:45] that yeah we go to the configuration and I will install the types that I don't
[17:52] have yet all right and we
[18:02] gonna so manage it manage it and so we're going to have collection
[18:12] this read maned right
[18:21] OA it's not my managed and I think we also need to set per
[18:30] stability as true why
[18:38] not ah and yeah okay and then we also
[18:49] have SNS but we don't really going to use it but we can hi it
[19:00] and we have settings H as
[19:06] well okay there and everything goes well here it should configure the
[19:17] satellites okay and so now if I open let's go here
[19:31] ah should start the front end right so here we should be
[19:39] able to sign in so I'm going to create a new identity since it's a new state
[19:46] ah wait no not yet you see when we start we are still using production so we need
[19:54] to use the container so we need to say
[20:00] that we want the local development
[20:08] environment okay so not yet
[20:46] we have container is true right so
[20:56] ah I guess I am using some I might be using some old Juno not
[21:04] really but yeah let's try so I going to
[21:13] update that's another migration we can do that another day and here we going to
[21:20] update this one oh
[21:40] oh I'm dumb minus D for
[21:47] development oh no it was already up to date interesting all right so where do we
[21:56] are we are container ah now we are well maybe he
[22:03] needed there was some cash or whatever all right so we are using local I create a pass
[22:11] key locally and no the signing should work unless there there was a bug as we' seen
[22:21] before oh good maybe there is is a bug in the
[22:29] solution was about time to test oh no it's a bit unfortunate you
[22:39] you see here I'm not signing in if I sign in I do have the new Option here but not
[22:48] this one is still displayed so looks like we going to patch that too
[22:59] so the welcome screen is a bit misleading
[23:08] because it's canister empty and
[23:15] here can should have like a canister empty
[23:22] and not signed in or something um
[23:52] yeah okay and now I got nothing so
[23:58] what we're going to do is
[24:29] section so we're just going to do something
[24:40] like and here we're going to say open the menu
[24:46] to add your first canister
[24:53] right not not pretty but I will do for now right okay and now that we are here we're going to
[25:02] be able to add a canister and when I add a
[25:08] canister I should be a controller
[25:14] so I need to register this as a controller and since we are developing
[25:22] locally here we will add this controller to
[25:29] [Music]
[25:30] the satellites that is running locally and to do that we can go in the configuration and we can add a
[25:39] controller you see so here what we're going to do we say we want the controller that is the ID that we saw
[25:46] and we want the scope to be an admin and
[25:55] what admin or right ah con okay so the configuration is run or
[26:05] it already run and when it does that it going to add ah it going to do it now it going to take
[26:12] that principal and add it to the satellite so now we are a controller so what we need to do is
[26:21] to continue and now we need the canister ID and this can be found
[26:28] in juner I think it's documented
[26:35] right yes no I need to document that somewhere I
[26:41] thought I had it all right um I know where it is but i s had that
[26:50] somewhere anyway um that's our canister ID Loc
[26:59] so use it here and here we see that it fetches the
[27:07] information and syn error because ah yeah so
[27:17] that's that's because in this particular application I'm using a web
[27:26] worker you see here and this web worker is not using the the the authentication
[27:34] that is implemented in the JavaScript library of uh of U of Juno I kind of
[27:40] load it so what I have to do is since you see here I'm loading it right
[27:50] since I'm loading it and then I guess yeah you see it here the
[27:59] status I'm using an actor here to load this information I need
[28:09] to create the actor I guess for the local
[28:15] environment and uh blah blah blah let me remind me like in an actor there is an
[28:22] agent right yes you see here when I create the agent here I use that property that
[28:29] doesn't exist at all that's like code that I never removed so what we're going to do
[28:39] is let me check this so here we going to
[28:48] get oh I still have that somewhere but that's like kibish code
[28:55] of yeah no don't need that oh that's really uh that's really old
[29:03] school
[29:13] uh let me think what I want to do I want to remove
[29:23] that oh yeah that's real have stuff hardcoded and S when now we can just use
[29:31] the the configuration it's fine um three and hold up so what we're going to do is
[29:38] like if
[29:45] container is defined uh we
[29:52] can use
[30:01] in if I have a look to what we inject in the ah so those are the the value oh do
[30:11] we have that that's really
[30:25] nice not use m
[30:36] Just For a Check maybe I should uh I should expose it anyway then
[30:46] so otherwise we're going to use
[30:55] um where is it I CP right
[31:03] yes basically we do we do that logic here that that that that Juno does for
[31:11] myself all right and so
[31:28] no the port is wrong um it's
[31:35] uh it's
[31:44] um it's
[32:04] no yeah sounds
[32:17] good o not too bad huh I would have to I have
[32:26] to say uh or
[32:41] ra it's really old school here nice and
[32:50] uh what's that oh ra that's like a
[33:02] it looks like code from another uh another era and here I think we have a shoot fetch root
[33:10] key so we can remove
[33:19] that okay this is definitely incorrect so
[33:41] undefined oh nice what did I
[33:49] do yeah I'm really like sometimes I'm I don't even remember what I'm doing so
[33:58] it's even simpler than that here we can do
[34:12] this I guess
[34:20] and to fetch the root key we just going to use
[34:29] de right like
[34:37] this all right not too bad and then here we have
[34:43] an issue because I try to get the xcp XD conversion
[34:50] rate to the CMC but the CMC is not spin with that ID I think
[34:59] uh if we go to The Container
[35:06] here samec we spin it is
[35:12] that was that the same looks like
[35:20] yeah but we have it here so in any case I don't want that so so I'm going to
[35:29] find this and then we have a good
[35:36] setup so here and here we want
[35:55] whoa okay I need to inject it or
[36:04] [Music]
[36:07] what oh yeah we need to I need to to add that to the you see we don't have the CC
[36:15] as a as a value yet in the plugin so I going to I going to do that after the call so meanwhile here I going to re
[36:23] inject it and I'm just going to correct control call double check whatever you call
[36:33] it and the canister ID that we use
[36:42] okay good good so why is it complaining here we create an
[36:49] actor that actor is here and he says that
[37:01] does not
[37:15] find host should okay
[37:23] and it ah Ah that's a good
[37:29] one you see it's because the CMC
[37:37] canister is actually not deploy in the Ah that's a good one that's an
[37:45] interesting one so in the in
[37:53] juner I do have the CMC and the governance but those two
[38:02] are only deploy for
[38:10] the console bundle and not the satellit bundle and the satellit bundle deploys the satellite but does not deploy those
[38:18] two so what we going to do
[38:31] yes so for this I will think about if I want to spin that or not because it's a
[38:38] bit I don't know like it's it takes a bit of time so what we're going to
[38:44] do uh but then I cannot apply the yes all right
[38:50] so that project is my working copy of Juno that I use locally right
[38:57] so I will start the emulator and the console here are going to close that
[39:06] because we're going to start again
[39:15] okay all right so I co
[39:29] okay and I'm a new developer so I start that and what I going to do
[39:39] is6 okay we going to spin a new satellite for that
[39:49] project so cycles. watch locally okay
[40:00] and what we will do is we're going to take the ctil ID
[40:10] here okay and I will clean up afterwards we're
[40:18] going to have that here okay
[40:27] okay so basically what we're going to do is I will remove the this part where we set up the
[40:41] compose we're going to re inject that I stuff here that is
[40:49] outdated and in the actor util here we're going to also remove that in the
[40:56] actor U going to use this
[41:04] again which is the O so yeah I guess we're going to go back old
[41:13] style so the host and here we're going to do.
[41:24] create like this that's going to be local but here we gonna
[41:32] have okay so and
[41:40] here that can do it so except that now here we have the new
[41:48] okay so what we're going to do we start
[42:04] this and this is not local so we
[42:15] [Music]
[42:16] need here so where we sign in here right so here there should be an
[42:26] option I don't have an option to
[42:35] say what VL I want to use
[42:59] is a that and this would
[43:12] be this
[43:24] no okay that's not what I'm looking for
[43:35] for
[43:54] what okay
[44:04] so I guess that we still
[44:10] need to use the container here the feeling
[44:19] okay so close this close that
[44:28] still not
[44:40] there I did not had some cash before something when we tried it I don't remember
[44:59] ah no okay I'm here so here I can create a new identity or just use I guess the one that I used
[45:07] before doesn't matter and now
[45:23] here do have some cash again to here
[45:44] probably that come from oh no so it says that he cannot query the
[45:52] document on canister blah blah blah and canister blah blah
[46:00] blah uh it's because
[46:16] or yeah I like when we try to work around the
[46:23] stuff so what he's trying to do is like
[46:32] ah wait I maybe have that
[46:42] e ah yeah slowly slowly slowly slowly I think
[46:49] I know I think we can
[47:02] I should be able to how do I do
[47:16] that okay there you go that was
[47:24] a okay so here no but in
[47:31] in in satellit
[47:41] okay so what do I do what was so we do a n satellites we give the
[47:49] satellites ID and this so here we're going to do a sync
[47:59] T Tac a wait t t t t and here we're going to pass that stuff and which going to be
[48:09] the satellite ID and here we're going to have the local internet identity
[48:20] ID okay let's try that generally not provided okay yeah no
[48:31] and here we want to use that CMC there
[48:39] and what does it do now
[48:49] oh nice okay so it works now
[49:01] again no here it goes there so here we need to Ste need it's a
[49:10] bit a bit dumb this story
[49:24] here the ID is wrong
[49:45] MH okay that's correct but the issue we have
[49:57] oh no no we are good we are locked in but now it say ah yeah but in that canister or in that satellite the The Collection doesn't exist so here I'm
[50:06] local and I have to create those collection that was a bit funny here
[50:15] we're going to create this one nice and now we're going to
[50:24] create what is it settings okie dokie I
[50:32] refresh no error finally then we can go in your settings get the principal and
[50:39] here we go to our satellites and we add the controller as an
[50:47] administrator and while you does so here I can click add canister yes that will
[50:55] be this one and here we do
[51:05] that still the same issue I'm not eating the proper
[51:12] signature so let's check that actor utils
[51:23] again what do we have another and false MH so it's because H
[51:32] here yes we should
[51:41] eat okay I don't know if I
[51:48] should okay okay
[52:02] so no we are noal we have the host but why why does
[52:11] agent complain
[52:24] here is that the issue that's a kind of where
[52:36] no so is it because it doesn't like
[52:51] ah voila ah finally okay great
[53:00] so um to summarize what we did we
[53:08] sketched what we going to implement and then we started fixing the my local environment so that we get started
[53:19] right okay yes thanks to to Chrome I've lost my session here but
[53:34] that's our document right it's what we want to implement and in the application we have
[53:44] I will clean that but basically we have updated the library and then in the environment I set up
[53:53] local host and the same C and the satellite and so and first we tried to
[54:00] use the standard developer environment but did not work out ultimately because there is no CMC deployed so we went to a
[54:10] solution where actually I spin the whole console locally and then I deploy a satellites from there and then we work
[54:19] around the fact that basically we have two different instance and two different environment and that the second should work on the first first and that's why
[54:28] here we set up stuff like a custom init function and this kind of things
[54:36] super and so I will clean that that way we have a production
[54:44] and um local environment and next week we
[54:52] continue oh we're gonna start so what we're gonna do is we're gonna build the connection to a wallet okay and we're
[55:02] going to add a lib then we're going to open that uh that o model and then here we're going to display the account and
[55:10] maybe the balance right okay if there is question in the meantime you can always ping me
[55:18] and
