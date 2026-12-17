---
videoId: cHLgbeG3G30
title: Juno Live 14
streamed: Streamed live on 4 Nov 2024
url: https://www.youtube.com/watch?v=cHLgbeG3G30
---
[0:02] hey everybody Welcome in this new episode
[0:09] of Z it's actually the 14 episode in the series so it's
[0:18] becoming quite uh quite something almost more episode than then
[0:26] lost so yeah so I was thinking that I quickly going to
[0:33] show you two things I've buil and shipped um this weekend or end of last
[0:39] week and then um we can continue to work on our calendar
[0:47] application as if we would push it to production and maybe also do the
[0:54] migration of SP four to SP five I guess um yeah that can be interesting I
[1:02] think so starting with the website uh one
[1:09] thing I I done is um I red all the or most of the
[1:16] description and meta tags like that was a suggestion of B my friend who help with the marketing of Juno so you see
[1:25] like for example this PO it up and other things have been done and um also change a bit
[1:34] the onboarding it's a bit simplier like you have the getting started then you have the C satellites you still have the
[1:42] SD C but here I haded like a a note that if you just do the hosting you don't need it but the biggest change is
[1:49] probably in the guide so know whatever guides you picked you always going to have going to
[1:58] have a question like what do you want to do do you want to build or do you want to do the hosting and if you pick build
[2:06] then you have a question what do you want to do do you want like a step by step to do all the steps yourself or do you want to have a quick start if you
[2:15] pick step by step it's what was there already if you go to Quick Start then you're just going to have a small intro
[2:21] then tell you to use this the template and hosting the same use the
[2:28] template or not and then in the deployment there is always like something if you need to to to have the
[2:37] static asset or not but beside that on the deploy step
[2:45] each guys you see finish with a question do you want to deploy with gab auction or manually if you click manual then you
[2:53] have like the step that explain install the CLI do the login and the deploy and so on and if you use the gab action then
[3:03] it's the gab action that we know and speaking of manual there is
[3:11] something cool that is new too um if you use the last version of
[3:19] the CLI and the last version of the gab action and the last types you
[3:26] canot use skps to build your
[3:33] up as always I need to zoom right so what did I
[3:42] done yes so you see before we had that and if you wanted to to deploy that app
[3:49] you always have to do npm run build and once you have build your
[3:56] app you always did then Juno deploy and then it would have deployed what you can do now
[4:04] is in your configuration you can had a deploy script so it's an array of commands and in that array you can add
[4:12] whatever scripts you want to run before the deploy so in that case you can have a build but you can also add like
[4:22] a I don't know some script that does something it
[4:31] doesn't necessarily have to have like a JavaScript that can be anything right you can have post deploy script and you
[4:40] can just run those and now if I would run of course here it doesn't work
[4:49] because I would need my password to to deploy but yeah those scripts are run
[4:55] automatically before and those after which which is nice yes and
[5:05] uh yeah last but not least maybe in the console so I had to fix a
[5:14] small bug and at the same times I deployed a new version that also shrink a bit the size I
[5:21] think it's a bit nicer now there is a bit more information that is displayed on a on a standard U laptop screen as on
[5:30] my machine for example and beside that and the migration to SP file and so on what's
[5:37] new is that if you go to your wallet here you're going to have the reive
[5:44] button and this reive button I I I I had to test it but also it's a nice feature
[5:51] I implemented the the signer standards which is a new standard on the IC that allows D to communicate
[6:01] notably and here I pluged that the easy wallet so here if I sign
[6:08] in that was too quick let me sign out o so that's going to be a bit nicer
[6:16] so here if I open it then I have o that's open I going to look in in
[6:23] O potentially that can be any wallet that support those uh those transfer function
[6:31] it makes the connection and say okay in O that's my account that's the balance I have in O and here I can say Okay I want
[6:38] to reive let's say 0.05 ICP from there the
[6:46] request and here I'm going to have to approve a consent message that that summarize what I want to do so I want to
[6:54] transfer those to my wallet is here over
[7:04] and I got my ICP that should pop up like in a bit I should maybe ah you see they are
[7:12] here and I have Saed my my mycp so you still have the way to to use like the
[7:19] code and transfer and so on that's that's still there but just like a a nice uh nice small addition and also for
[7:27] me it was a way to test something all right so if there is no
[7:36] question um going to close Brave we're going to close this and we're going to go back to
[7:46] our application so
[8:09] start the back end and the front end
[8:15] um right so I Chang a bit the the design it's not finished but uh kind of
[8:24] think like know that I've bought that dick picker do XYZ we can start having fun a
[8:31] bit and uh yeah I just wanted to have like my signature border style things if
[8:39] you have a look that sign in button is the is the same as this one you know so
[8:47] I just copy pasted basically my the same style I already had and
[8:56] uh yeah so my IDE is here is that given that we M I have migrated
[9:04] multiple apps to to spell five recently included the Juno console that we can maybe try to Mig up this application
[9:13] given that yeah at some points we might want to launch it in production so we want to have it up to date
[9:21] right so let's do that so
[9:28] spel migration guide to it's really nice they have a nice they have a tool to do
[9:34] it so I just need to find the guide yeah so we need
[9:43] to just update the dependencies so what we going to do is
[9:52] we just GNA
[9:54] [Music]
[9:55] bump the spell dependencies and uh maybe a bit right
[10:05] so do that and here we're going to compare
[10:11] so no s s yes L we don't do that now no
[10:18] ne ne no and we don't want to bump up we can
[10:26] bump Global why not even though it's not really
[10:35] required oh here we are SP five right spell check we want that tail win we don't
[10:42] want sleep I don't think we need bit we can do
[10:49] that don't think we need maybe we going to do V anyway test s
[10:57] two and and uh this one we don't need all right
[11:04] so here install thees and it failed
[11:13] so I'm going to remove this
[11:22] one okay and now
[11:37] right and the application should still build of
[11:49] course so
[12:18] that's unrelated but the types that are not clean
[12:26] enough all right so it's still build if I start the application it still works
[12:35] out and that's maybe one things I really like about that migration to S is it's it's backwards compatible so that's
[12:44] nice right so we going to
[12:59] [Music]
[13:08] five okay now that we have migrated the dependency we also want to migrate the
[13:14] code and they provide a nice tools to do that which is where is
[13:22] it and P yeah this one so they have like a like a the tools that going to do most
[13:31] of the work for us which is NP and that's their new CLI
[13:37] spel it's SV and we say Mig to spel five so I want the last
[13:45] version and yes so we don't want to migr those
[13:54] folder we only want to migr the SRC folder all right so let's have a look what it
[14:05] did so you see that's maybe the one interesting change is that there
[14:15] is no more slot in Sp V5 instead you going to pass
[14:22] something you you you basically pass snippet and those snippet are on thehead
[14:30] and the SL without name is a children so in that case here we say
[14:39] that component except a slot except children and it honders those children and the migration tools don't
[14:47] know exactly if when there is a slot he makes those as optional and the other change is
[14:55] that instead of having did you have
[15:02] that you see instead of having like export let and always have properties no
[15:10] we always Define an interface poops for example with all the
[15:16] properties inside and then there is like a deriv properties on
[15:25] which you deconstruct the element you need so yeah it's a bit like a different
[15:32] approach a bit more typed but it's nice with in the type so let's have a look so here we don't have to do
[15:41] anything that was just a slot you see here it doesn't compile so we had the
[15:49] typescript was missing here it just a slot it's
[15:56] fine ah before you know you had all as let that were um reactive by default and
[16:05] another the difference is that you have to express Express the fact that something is reactive and is a local
[16:12] state sorry and you do that by using those dollar state so before we had a title and we
[16:20] had like an array so we are fine that was same
[16:29] another change is you don't have on double Point submit but now the event is
[16:36] closer to HTML so here it's called onsubmit and by the
[16:44] way is this page you know before you add like on submit and then you can PR
[16:51] prevent default and so on that doesn't exist anymore nether in in Sp five if you want to do that you have to to get
[16:59] the event in your uh in your callback and in the event you do Event Event
[17:10] default right so that's fine
[17:16] too that's fine it's a state we are good submit ah so here you see that's why
[17:25] that's interesting is like they have like a they have introduced some Legacy code
[17:35] that way you can migr without the need to change the code but we're going to do it anyway because it's fun so if we
[17:44] compare before what we had we had an auto subscriber that says every time event key or up State changes reload the
[17:54] event and that's not possible anymore so what we have to do is like uh to have an effect which is a bit like having a use
[18:03] effect in in react so this is the one right so I going to
[18:10] delete the code here and this not going to work anymore so what we going to do
[18:19] [Music]
[18:21] is we going to do an effect and
[18:29] and um how do we do that uh I'm not sure actually if we do that like
[18:38] this that way it notice that when this Chang this is executed and then we're going to run that one things to know is
[18:47] there is no you cannot do have something as sank in an effect that doesn't work so here we ignore the the
[18:56] promise that should do we we going to we're goingon to we're going to double check right
[19:04] um then the state it's fine on submit we know that unchange same logic on click same
[19:13] logic H where are we we are in answer count interesting
[19:21] so here you see we had count was number or undefined and
[19:28] then every time event do Chang it count was assigned with the count answer and this can be done instead of an effect
[19:37] with a derived state so instead of doing a state we do something called derived and we ask actually assign the
[19:46] value here so every time this one change that derive will triggers and then we will
[19:53] get the count from this and kind of nice
[20:02] actually that's the slot ah those one change it to it's not on
[20:09] anymore and I think we have to
[20:17] change we you see because otherwise it complains so let me see oh I did that in
[20:25] Juno so we
[20:37] are this so here we had Global so no I think
[20:44] what I say it's at the root right okay and at the root we're going to have
[20:55] those but without this all right like
[21:05] this I'm not sure my editor will picked it but you will be fine when I build
[21:12] [Music]
[21:14] okay look property it's fine you see the
[21:21] property is the property is optional
[21:29] and then you set the default value when you destrict it here by setting in
[21:35] equals false so instead of having the value propal false you say props is
[21:42] optional but then when you use it it has a default value uh what do we have oh that's a
[21:51] nice one ah interesting so
[21:59] in F 4 you add you we bubbled the event like on
[22:06] click or you have the dispatcher too where you you you always use event bubblet to the top and that doesn't
[22:14] exist anymore no I think the ID is more like that you actually pass function that are
[22:22] executed so if we check where that button is used
[22:31] just in the login and that's a nen function right so what we're going to do
[22:38] is I don't know how we can call that let's call it one click okay and that all click function going to be of type
[22:47] promise void we remove this
[22:54] right we District our function that's a bit
[23:04] ugly and here we do this actually since it's the same we
[23:12] can sorten it so when it clicked it calls on click on click is the function that I have to pass as a
[23:20] property and in the login if I can pass on click another function so
[23:29] yeah you again you don't have to to to change it because when you do the migration it used as there's a legacy
[23:37] code to do it for you but if you want to to do it sometimes you can uh so that's all the change look
[23:46] good ah another one where are we dashboard so let's remove that
[23:53] Runner and what do we have so every time the user sign in we want to list and
[24:00] list is a reset or so so what we can do
[24:08] is okay let's do an
[24:19] effect each time this change this should start and when it start we want to list I'm not sure of that pattern we we're
[24:27] going to have to check one example we have seen that
[24:37] right uh that's an event and this is derived so we have seen that
[24:45] pattern that's the same just properties that are used so it's
[24:52] good click on click oh derived yeah yeah
[25:02] indeed and we should be good I don't know what this changes so I just gonna see where
[25:10] that change because I don't want to have 2
[25:18] 360 2 360 all right so
[25:28] not sure why it is changing NE
[25:37] 5 so 5 Z okay so let's go
[25:49] for all right so let's see if it works
[25:56] out so far so good
[26:08] okay not bad
[26:21] H yeah we have we have S uh did I cut a new
[26:29] one is it what's the order here uh I have to check
[26:36] again uh
[26:48] s now yeah we have it just that I should maybe add some sort in that in that in
[26:56] that uh model say settings we have that that should work too
[27:04] and if I copy the link here that should still work too
[27:12] right uh super super and here I going to
[27:22] attend oh yeah I should maybe update the color but that's not related and
[27:32] uh if I refresh here yeah I have the count of one now
[27:39] because the the the started okay so so that's that's not too bad right and I
[27:45] think last week we set up some test right like should sign in with
[27:53] a new user should set user settings so we're going to make a p request and let
[28:01] the the test run to check if everything is fine
[28:06] so right let's let's do that first nice
[28:17] okay yeah I see all right uh this is more a near slint issue than something
[28:27] else all right so that's not re related okay so
[28:35] me B5
[29:00] okay and what we going to do now because we really want the The Full Experience
[29:09] so we going to migr as link since we are already
[29:16] there okay okay
[29:24] so first I going to format
[29:34] okay this here we going
[29:40] to it should be hopefully of course not
[29:48] so going to merge mean do we have for
[29:56] conflict yeah we're going to we're going to accept you accept ours we're going to do a
[30:06] format and we're going to merch all right I going to make my
[30:17] editor happy
[30:32] okay um so I said we're going to merge a slint
[30:42] and ear what we going to do I did it in this report and I did it by comparing
[30:49] what's what's generated with a with a default spel kit project so let's do the same so and blah blah blah blah
[31:00] BL the configuration of as lint has changed so
[31:08] let's update the package first
[31:31] okay so uh okay okay okay what we're goingon
[31:38] to do is I will remove everything that
[31:45] is ased that way we can start with a with a clean clean
[31:53] State no no no yes
[32:07] PR and typ is okay so I remove those and now I going to add the same
[32:16] things related as my my my template here so we
[32:25] have this because we we we we go from A8 to nine so maybe there is a better way to do
[32:33] that but yeah I mean if it works it
[32:40] works and here typescript
[32:49] okay nice then one things that change in typescript in sorry is that
[33:00] you don't
[33:01] [Music]
[33:04] under oh we already had that that's nice we already Mig hated that's
[33:14] super oh nice okay so let's check that
[33:29] okay we are a bit better right here so I going to have some merch conflicts
[33:36] but doesn't matter um BM P
[33:46] lint okay and I let those and now we go here in
[33:56] the Mig branch I merge
[34:02] Main and what I going to do is I will keep mine and I going to do the
[34:10] same amount as I just did okay so now we are in
[34:22] sync and now we should be able to run as lint
[34:36] okay so in the
[34:43] dashboard accepted instead of is like 32 32 ah you see so it doesn't like that
[34:52] pattern that's that's interesting so what does it do use sign
[34:58] in was it what that things is a Boolean so what we're going to do is here we're
[35:04] going to have signed in buan okay
[35:11] and here we're going to pass that as
[35:18] buan and E we're going to have St
[35:27] and here user sign it in and do
[35:37] that okay and then in EV Cell online
[35:52] 30 so we want to we don't want to have an nint rule when
[36:00] we use underscore so to do that and Define a rule
[36:09] here that says that we all and dat is never use in creative and
[36:16] page so is that a bug of the migration on 94
[36:27] let's do the same and then
[36:36] 54 ah yeah we have the same same same stuff ask myself what's
[36:43] the what's the correct pattern to do that yeah if you if you if you if you know the answer please
[36:50] shim um yeah
[36:57] so I just going to ignore it for now but I should really check what what's
[37:05] the to do what's the proper SP V5 pattern for
[37:14] this okay
[37:23] so almost there
[37:44] oh it's funny it's what I told you it should work
[37:51] uh so what did I
[38:16] do interesting I did not have to migr and E Jun what did I
[38:23] do no I inde did that it's funny
[38:31] so let's
[38:46] uh let's uh let's try
[39:02] so we had that in global before
[39:20] okay okay yeah what live I should I should check why too
[39:28] so so all right and
[39:35] here that's interesting because it seems that our N2 test are failing
[39:42] so we should check what's the what's the what's the issue so our back end is running front
[39:50] end is running and we have npn run end to end What's happen
[40:03] looks like the signing doesn't work anymore all right so what did
[40:15] change o too much R oh not enough
[40:42] my my uh my uh my editor went banana so if
[40:51] there was like some issue in the in the Stream I'm really sorry for that
[40:57] so uh yeah so I was saying that the N2 test doesn't work
[41:06] anymore and that's probably because the login button is
[41:13] broken so let's have a look yes it's broken but it's not
[41:25] related to this migration it's broken because if we have a look
[41:33] here oh here so here we added that data T
[41:41] ID then here I added stor style and I was still having that data T ID no you
[41:48] see here that's a mistake I did what was that Saturday I lost the
[41:58] login ID so if we fix it on Main now here we
[42:09] need so I'm going to fix yeah let's fix it in our Branch because it's it's going to be
[42:16] a merch complic what we need here we need a test ID which is optional
[42:25] right and if the test ID is set we going to see
[42:35] ID here we're going to set the test ID and what we do here
[42:43] is set that properties right
[42:50] okay so f
[43:09] right so let's we going to take my look
[43:16] again there no
[43:32] okay looks good huh right and not that's the one that should P this settings if I did not remove also the
[43:39] call to action yeah all right so
[43:51] oh yeah yeah I should be gain and uh yeah
[44:00] yeah if it's ke to or is it h so it deploys the
[44:09] the the
[44:10] [Music]
[44:12] server and yeah that should be it so while he's doing
[44:22] that there is not much to say about that Mig we just going to wait that it's
[44:30] over and um yeah I think we going to hold it a there for this tun live
[44:40] because I don't want to introduce a new a new component today
[44:49] um what we can do next week is we continue to iterate with the goal of of
[44:55] uh of reporting this application to mainnet I can think of two things we can
[45:03] set up the custom domain next week and we can also set up the automatic log
[45:12] out of the user when the session is over because Juno has
[45:19] some worker that works and that can inform you FR that a delegation or identity is not active anymore and then
[45:28] you can grab that one and sign out the user and tell the user hey the session is over so we can set up that and other
[45:36] things that we need to continue to for that
[45:43] production okay so we just going to wait for
[45:50] the both cach loer which should be not an issue but you see like our test are good
[46:00] right T pass it so going to match this and we going to
[46:08] call it a
[46:20] day right super so if there is no question thanks for
[46:27] for joining the call and uh as usual if there is any issue or question during
[46:35] the week feel free to reach out and I'm happy to discuss those in the next junal call
[46:43] so enjoy your week and see you soon
