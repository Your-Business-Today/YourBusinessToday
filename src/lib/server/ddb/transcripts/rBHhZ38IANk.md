---
videoId: rBHhZ38IANk
title: Juno Live 4
streamed: Streamed live on 29 Jul 2024
url: https://www.youtube.com/watch?v=rBHhZ38IANk
---
[0:09] all right live
[0:17] [Music]
[0:46] all right it looks like we are live so hello everybody Welcome in this new episode of
[0:55] tun live um yeah I hope everyone is all right I hope there is no technical issue
[1:05] with the video stream as usual and yeah so today we can continue
[1:13] what we started last week developing a new application using
[1:19] Juno but um before doing that i' developed um two new
[1:27] features that I wanted to show okay isn't like huge features but it's like
[1:34] two cool new features that have developed that are not yet live that will be part of the next release because
[1:41] I still have to write the documentation but yeah so now was the
[1:48] idea so I going to start my
[1:55] local development of environment right
[2:03] okay so when I develop locally I I basically use the same setup as you can
[2:10] use when you deploy a satellite locally it just it's a bit tricked by the way
[2:17] for for Juno so just telling that for information
[2:24] there in the J doer project there is actually
[2:30] somewhere I guess there should be two we have the module and so we have
[2:37] the docker file and that Docker takes either the satellites or the the
[2:44] the console as parameter and build two different images so we go
[2:51] here we see that we have like one Juno satellit is the one that you can use to develop locally and Juno console is the one I use when I
[3:00] develop the the the console anyway that was not
[3:06] my uh my what I've developed just as a as an
[3:13] info so you see have got like the the console locally you know
[3:21] that and the first things I added newly is
[3:32] let's go in that one is here on the overview page I've
[3:41] added like a a noting link which basically just take one of the if you
[3:49] have configured multiple custom domain it going to take the first custom domain and display it here so that way you don't have always to go to hosting to
[3:58] find your link or whatever can just come here and have the the first thing so just here I going to that not going to
[4:06] work that's not because basic locally I don't have everything to set up that but you see here I've got the custom
[4:15] domain that is set and here no I got the the custom domain so I can maybe beautiful that a bit more because should not be that
[4:24] shortened but then yeah it's a it's a noning and could be more clever but as a start you
[4:32] just going to start with the the first link and then what I've also
[4:41] implemented is now you remember here so I going to go in in production for
[4:47] example let's take this one you see here we have the status is running the Tera
[4:53] Cycles remaining the the the memory it has the daily e contion and so on here
[5:00] I've got the the monitoring miic which I don't have locally because you nothing work the the
[5:08] monitoring doesn't run locally but you can notice that now here have added those information
[5:16] here so there are information about the queries that are made to that satellit so here I see that had like
[5:26] 1K call of quy that there was like 50 million transaction and so much request
[5:34] in terms of data were exchanged and so much responses so yeah just like um it's Matrix coming from the the internet
[5:43] computer so I just query the the the IC and displays this
[5:51] information I've also renamed that in inside instead of uh of uh of of nothing
[5:59] because I actually updated the the the style so that every box has always a title so not
[6:08] going to change lot but I don't know see there is always like a a title everywhere so not not a
[6:17] biggie but just as info and then you also notice that here now
[6:24] it's going to be called settings instead of previously called controllers
[6:32] so I've did that because that way we see which one is one
[6:39] you see controllers settings because there is more now than just the the
[6:46] controllers if I go to to settings here you see that there is no a new
[6:52] panel which provide various settings for the satellites but it's going be the
[7:00] same for the mission control you're also going to have this information and it's also going to be
[7:08] the same for the analytics you're going to have also of course here it's Auto setup but you're going to also have this new box with the the
[7:18] setups and those information comes also from the from the IC
[7:25] so I guess that if we go to the to the
[7:32] documentation somewhere we should find the freezing Cal so I still have to do the the documentation so I I will I
[7:42] will try to to to put everything together
[7:49] and oh it's so complicated to find something where is that
[7:56] documented managing cont canister managing
[8:06] canister no know if we got more information here not
[8:15] really yeah so it's a bit dumb if I
[8:26] cannot I would like to explain what it is but find where it is in the documentation initial interface overview
[8:35] that sounds good right all right so here we have it okay
[8:46] so a canister is considering Frozen whenever the IC estimate that the canister would be dep Cycles freezing St
[8:54] second pass given that the Cur and so basically bye bye
[9:01] per default the freezing shal is 30 days and it is and the canister use it to to
[9:08] get to know when it will reach a point of no return
[9:17] basically that's so convenient so anyway then we have the Reser cycle
[9:25] limits is the cycles that can be used like you will also see when it tries to do an operation if it
[9:33] you can set an amount of of of space that it requires there is the log visibility the
[9:41] logs are those you can find here in function you got the logs so here I don't have much error but if
[9:49] for example we take one such as propos a network here I should have some error I guess you know all the loog that are
[9:57] triggered so you can Define if just you the controllers of the the satellites can see that or if
[10:04] everybody you can also set a a memory limit in E so on on on on on
[10:13] Juno the new satellites Theon since last release have one giga of limit and those
[10:21] previews don't have a limit but the C uh when you do a deploy kind of
[10:30] enforce one one gig so it's the CLI that checks the sign say ah you can go go over and so on but that's really like a
[10:37] it's like a hard limit that mean that's if you reach one gig then you cannot had more data and here it's
[10:46] useful because we are still in that in that area where the max is four and we know that if you want to
[10:54] migrat a canister with the E safely we we should kind of use one giga uh generally and the memory allocation and
[11:03] computer allocation all you to to raise there also memory and and computation is um is more in percent I think yeah you
[11:13] can reserve an amount of resource you need to to make
[11:20] um changes or update calls and so on um it's a bit vag but I will document
[11:27] that with with some example like um like like
[11:34] meaningful anyway so we have those and maybe one might say no but for me I want
[11:41] really like a big freezing threshold or a smaller one or I want to reserve so much Cy or have like a slightly slower H
[11:49] memory so have added a function edit here and you
[11:56] can yeah of course it's Ed it so you can can edit your value so let's uh let's uh just going to put e three and then e are
[12:06] going to put like two and then we submit and that's
[12:13] it then you have your uh your your your values that are updated oh I've put like
[12:22] really slow a low he memory I'm going to add a zero and
[12:31] so maybe I mean those settings going to works best by default but depending of what type of
[12:40] project you have you you might want to tweak those and at some points when we might want also to have like
[12:50] a a bigger freezing threshold than 30 delays for the for the mission control given that that's the canister that we
[12:58] really want to to be always alive and yeah
[13:05] so we got those here and it's Al also thought yeah but it would be also nice
[13:11] to be able to set those values with the
[13:18] CLI so what I did is
[13:37] in the Jun config file there is a new settings that's
[13:44] that's optional you can it's back compatible no no worries but you can set
[13:50] up all this value we have just seen so we have the freezing sh Show Reser cycle
[13:57] log visibility and so on and so on and um similar to
[14:04] um to to the other configuration that we have in the CLI if you want
[14:11] to execute that CES right you're going to do a
[14:20] junal config okay now before I run this uh this um
[14:27] this function if you have updated your CLI today so
[14:37] npm see know if you have run that today you might have already noticed it but if
[14:45] not you might notice today that if you run a conf a command like deploy
[14:56] to the CLI going to prompt you you about encrypted your configuration
[15:05] so locally the CLI has a this file that contains the the list of satellites you
[15:13] have and so on but also the token that is used to connect to your satellite and that you as wi listed as a as a
[15:22] controller which you do Journal login and while it's safe to have the the the file in the in the in the application
[15:30] application no preferences folder um you might want to have some
[15:37] extra security and provide like a a password to encode the file
[15:44] so it's optional so if you answer no then you're not going to be prompted because what going to do the CLI is the CLI going to going to have like another
[15:53] configuration file where in the configuration file is going to written if your preferences is with or without
[16:00] um uh security but if you say yes then here I just going
[16:07] to do like a a password but yeah please choose a more complicated password and just what
[16:16] I type and then the first time you're going to ask you a second time to execute the command
[16:24] but then every time you you for example if you do Juno version then the
[16:32] the the CLI going to ask you what's your password to read
[16:39] the def F and if we
[16:46] um let see if we go in the and I try to read the Json
[16:55] file you see it's a binary and I cannot de good it so yeah it's a it's a nice uh
[17:03] added level of of security and uh yeah so that's it for
[17:12] the new things like I will continue to to pack a few other things before doing a release but
[17:21] that's already some some I hope some some nice small additional tools that are still
[17:29] easy to to check out right okay and uh of course when I got the documentation
[17:36] I'm going to link that when I uh when I create the
[17:42] release okay so if there is no question
[17:51] I close my browser and let's continue
[17:59] with what we had last week
[18:08] so uh what was the name of the project that we created already that
[18:17] was Juno calendar right okay and where did I save
[18:26] that wonderful okay so I'm going to close this close that and we going to open
[18:35] our project right and as far as I remember sorry I going
[18:44] to zoom in that way we see a bit better what we
[18:53] do uh J know the start
[19:08] de okay we are good so what do we have okay we were here right we are able
[19:16] to sign in I think and we add that yeah exactly we
[19:26] add the ability to enter a name the date but that's where we stand and as far as
[19:34] I remember we did not had yet uh yeah it's empty but the way I can
[19:43] rename that data store so all right
[19:51] so did we document. e no e
[20:01] yes all right so that's our wonderful Shema anyway so
[20:09] we have done the signning and now we want to schedule the events and to schedule multiple date I would
[20:18] have to to to to improve that UI so let's do that later what I suggest that we want
[20:26] to do is that we want to yeah let's let's start easy we can
[20:33] always iterate with the with the with the back end so I suggest that we create a collection yeah and that collection will
[20:42] contain Sant and each shent which contains a list of date yeah it's not
[20:52] too bad let's do that and
[20:59] yeah let's start like this all right
[21:09] so okay so blah blah blah blah blah we have
[21:16] the model and the model is here right and on change blah blah blah
[21:24] loading show model close and here we have our at for okay
[21:34] so what we want to do is we want to save in a new collection
[21:41] so we're going to create a collection name what do we know plural
[21:50] or singular Let's do let's do plural events uh that going to be on stable
[21:59] and we going to give
[22:01] [Music]
[22:04] read so I want I want other to be able to read the
[22:15] dates right
[22:22] okay but uh but I don't want them to write in it so
[22:31] yeah let's make cre public and write managed that way other people can
[22:41] read the date but only me can change the dates and just in case we we made something
[22:49] wrong okay did something is missing U I guess it's because of
[22:59] types crept
[23:17] okay better
[23:32] all right so now if everything work right okay our satellit is configured so
[23:39] now that we have set the collection events what we going to do is
[23:46] here we're going to define a type right what's that
[23:52] use okay so let's call L
[23:59] it's going to be one event but one event going to be conflicting
[24:06] [Music]
[24:09] so I I just don't don't want to use event
[24:18] because that sounds like a reserved keyword you know so so we going to just call it Juno
[24:25] event because I no but that's let's call it that's the data right so let's call
[24:36] it EV data okay and in the event data to get
[24:46] started we're going to have that's going to be an array of date right and
[24:55] uh so that's going to be a EV data that's going to be an event and that's
[25:02] going to be the proposed date right so naming is Art so let's call it
[25:11] dat and um I don't want to persist the date object in the in the because that
[25:18] not going to work because dat subject needs to be calized
[25:24] so let's go use numbers that way we can always use dat do now
[25:32] something do now get time
[25:41] okay and uh yeah let's start like that
[25:47] so in the collection uh
[25:57] that's so here we're going to have event data in the collection events with a key I use
[26:04] Nano ID and here do we
[26:15] have do we have a date I think so selected date
[26:22] right okay so
[26:34] what did I say now dates okay that's going to
[26:43] be oh what did I do okay so here we want to
[26:51] update selected date uh uh what does it say get
[27:00] time yes and I don't want that so of course in a real life application
[27:08] we would probably catch that and and display an error so we're just going to do
[27:15] assert I don't have that yet here so we going to do
[27:25] if and Define it buff return and here we're just going to have the too on the errors
[27:35] right okay so here we do a set doc with t t t and we get the
[27:42] dates and here in the table I have like a global
[27:50] listener and this we list the events so E I got all the all my
[27:59] events and uh it's going to be all my events that's a good
[28:06] question I think so and here we have the data that are
[28:12] the items and here in the items we want
[28:18] to remove this and E we're going to have a data so
[28:27] we're going to do so that's going to be a number right so new
[28:37] date
[28:38] [Music]
[28:40] uhuh
[28:53] so so yeah yeah
[28:59] so here we want for each item do data dot what it us
[29:07] do dot
[29:19] dates my dat right and here we're going to have
[29:32] let do like that right
[29:48] so okay so here I still have the mid button that should be enabled
[30:00] here we have disabled if not valid valid input text selected that
[30:16] H all right
[30:24] so okay that's uh
[30:31] unfortunate
[30:52] unchange okay better party okay so here we have
[31:00] party all right so you see we are able to save of course then we we need we need something way more fancy like being
[31:09] able to add more dates and time and stuff but yeah I mean that's a that's a start right
[31:17] okay so no I'm hble to enter dat
[31:35] okay okay what I want to do is being able to share that
[31:46] link with other people right so actually here I deleted
[31:53] something interesting I think yeah here there was a link right
[32:03] so this okay so I just going to do a
[32:10] commit setup events
[32:17] collection and where was I
[32:24] here and here we going to so for each
[32:35] date we want to have a link so what we going to
[32:44] do what was data so we're going to call that
[32:54] event uh event
[33:03] so here we going to reive the the event dock
[33:17] okay good and here we're going to get
[33:22] the my gosh even that okay and
[33:32] e o CU I don't want to hold that in my in
[33:40] my copy paste too long and here we going to have this
[33:48] right here we're going to do event cell yes t
[33:59] data that's the Dock dock even dock I think I call it
[34:10] here actually so here for each
[34:17] document okay so that's even simple so here even do equals
[34:30] item okay yes not too
[34:38] bad there okay so what we did is like yeah for each
[34:48] document blah blah blah we're going to use that component so in that component we want to display the dates as we see
[34:57] is before and we going to want to display a link so let's uh start with
[35:05] the display date so to do that we going to do a display date let's call it like that it's going to be a
[35:14] string and here what I'm going to do is I going to derive even
[35:22] do even do data dates and here because
[35:29] yeah I just going to oversimplify it but we're going to take the first one and we going to do a
[35:37] two two ISO string that was
[35:44] right does that work what did he say
[35:51] okay ah it's a number I'm done did
[36:01] so we want to have two so we do a display class flex and first
[36:10] we maybe that's an output yeah all right and next to it we want to
[36:18] have like a link so the link what we going to do um
[36:30] should we use a query param yeah why not
[36:39] so and something like the question mark event equals blah blah
[36:48] blah the the ID event ID event yeah
[36:58] such such a such a such an important question so let URL
[37:05] string even call it share share
[37:13] equals uh do like
[37:22] that okay and what do you say event yeah event it's
[37:31] fine and we're going to use event do ID oh key
[37:39] sorry okay and then we
[37:44] want something like this okay
[38:03] comment okay yeah that's was really that was really useful
[38:10] um take start remove
[38:16] this and let's put that and okay so
[38:26] event in blah blah blah blah blah
[38:35] blah yeah so here now if we go to the that's a bit ugly but yeah I mean
[38:44] it's life it's not super elegant but here if
[38:53] I copy it then we have those event
[39:02] right okay so yeah so we are going to
[39:13] [Music]
[39:14] do and I got the format
[39:23] here also going to go format and I going to push
[39:30] that okay now so what we want to do
[39:37] is if I L out and come with this when I sign
[39:48] in let's do that here let's say I'm another
[39:53] user so I send that to to my friend who actually actually
[40:02] actually wouldn't be that cool that that I don't have to sign in to see
[40:11] the dates like if I do the doodle I don't have to sign in just like at the end I have to sign in so maybe I don't
[40:19] even want my friends to sign in yeah I just I'm just thinking out that loud I don't know if it makes sense
[40:27] but so maybe we can share maybe the link to
[40:34] another page and that page is public that can be cool so then we have two layouts one where I have to sign in and
[40:41] where when I don't have to sign in I like that don't know if it makes
[40:49] sense but I mean so here we're going to do share
[41:00] we going to call that event so here here we're going to call this one
[41:10] herey and um then here in The Roots what do I have
[41:18] here blah blah blah yeah I got that so we're going to do a bit of spell SP
[41:25] rooting so we going to have a layout that requires an
[41:33] authentication so we're going to call it up and we're going to have a layout that
[41:42] is public so we're going to call it guess what public and
[41:49] then what's that oh yeah in the app we need the authentication which is like the the GU that Ro that is if loser sign
[41:57] in this log out and blah blah log so yeah let's I don't know if let's see if it makes sense at the end
[42:06] but so here we're going to have that
[42:15] okay and here we have slot and here in public we're going to have like a
[42:27] like this and then here that page what do we have model what's
[42:33] model and what's table Yeah so this page here going to move
[42:40] here because the page here we have the model we can tip stuff okay
[42:46] so just to be sure that my changes are live yeah it still still have the sign
[42:53] in button no here in the what in the public we going to add that page
[43:00] which we call it event
[43:08] right and e that's YOLO public if I go
[43:17] to so here I going to sign in again I should have the content I get the
[43:24] link and I send the link to my friend and my friend open the link and my friend has yeah all right so that's
[43:34] that's good right so now what we want to do is we want to
[43:40] be able to get that key so we have to map it so I don't like to reinvent
[43:49] the wheel so I'm going to go how do I do that
[44:07] you see we have a page so I take that page
[44:13] here and here we not going to have this of course because uh yeah so utils
[44:22] utils and all right and that's what we need
[44:28] so we going to do the same right so here I'm going to create a u package and I
[44:36] want to
[44:37] [Music]
[44:40] Thats Right and E we're going to take this which
[44:47] is not super pretty but that doesn't matter what that that all right so I
[44:56] take this there and we're going to call that load
[45:04] root Event Event key yeah event
[45:12] key right so we're going to this that and here that's going to be H key
[45:22] right key and key here this one is this one soot key b
[45:34] boom that's just for a server s r since we don't have it like when I when I do npn BR build I don't want an error we
[45:42] don't need this here the name is key and we return key right
[45:51] wonderful and here we okay we have
[45:58] that and now so that super no that means that every time we
[46:05] do this we have we have a we have a root that going to that going to Returns the
[46:12] key here but we still need to to read that in the code so I
[46:19] think I should probably derive that stuff somewhere so that's all my
[46:28] and blah blah
[46:29] [Music]
[46:38] blah okay so oh that's not not too bad page if page page
[46:48] type so ah we already oh beautiful
[46:57] and we're going to call that uh
[47:08] pivs and STI that and I explain okay
[47:16] so page is a store from felt that provides you all
[47:24] the information you have in the page and here we're going to check if
[47:34] the data that I Come Those contain that
[47:39] [Music]
[47:47] keys and if not I return undefined if we do have it then I return the key and
[47:56] that's the let's call it key store I don't know
[48:04] let's it I don't let's call it event key let's call it like that
[48:11] okay I just going to print out to show you and here in the page
[48:30] okay so if we check here you see because I have that page. TS that's
[48:38] that's that that takes the query parameter and returns it in an object then F do some
[48:46] magic and pass that into the page store object of F and I can get it in the data
[48:53] so that at the end I've got my key right okay
[49:04] so
[49:11] okay okay and what we want to do now is in that uh page
[49:21] here so we want to function to load the event
[49:32] okay put that in a service but let's C it like that and here what we're going
[49:39] to do is each time that change because maybe change maybe it becomes n maybe maybe the the user just changed the the
[49:48] the the the in the in the navigation bar right
[49:55] so all right so here what we're going to do is we want to
[50:03] load we want to do a get dock because we know the ID right so it's going to be uh
[50:13] what this called that what did I use before EV do do event here see ev do EV dock
[50:23] doc event data right and this can be undefined
[50:31] so if event key
[50:38] undefined then event oh that's a bad name doc event I said right EV do
[50:53] yeah otherwise of course we we should do way more cleaner but no Dock and we put
[51:02] get dock okay and E even
[51:09] data come on it's not even
[51:17] data so we have collection which is events and the key is our key
[51:28] right and what why does it doesn't work what's what's wrong oh
[51:36] yeah all right and here what we have is like we're going to a div no let's go like
[51:45] this Tu tuck tuck so if
[51:56] yeah if we want to do that nicely we we should have like a loader and so on but let's just do like a like like Barbarian
[52:05] right now so if event
[52:11] dock undefined okay uh if uh we want
[52:21] to that's a d yeah let's let's let's go really Barbarian and do
[52:29] cell come on and here we're going to have event
[52:37] talk okay no
[52:45] Ah that's good so what happens here is
[52:55] that we are coming here and then here we try to do a get dog but the library tell me yeah but did you in as Juno because I
[53:04] don't know where to call and that's because when I move those stuff here I
[53:10] move the O and in the o
[53:16] no where do I have that it's like here he comes and need
[53:26] says that's not initialized that's
[53:37] surprising okay let's try again so here just going to commit that so that we have a
[53:43] point get do
[53:53] and ah it's a risk condition I I love it but that's a that's a good example uh
[54:01] you see e
[54:08] so you see I come first here then it goes the it tries to get the dock but
[54:15] actually in the main layout the initialized setup is not done so I'm like trying to to to access Juno while
[54:23] Juno is not let loaded so we going to solve this
[54:35] uh initialize blah blah blah so I just going to make maybe
[54:47] [Music]
[54:51] like so here I going to have called I'm going to do a App Store
[54:57] and I'm going to do uh I'm going to add
[55:05] um initialized store or app oh no let's
[55:11] call it up state store no that's that's ugly up
[55:20] up whatever up State let's go it like that it's really not my day to so it's going
[55:29] to be either
[55:38] initialized or undefined okay that and here we're going to
[55:49] do going to put that right and here we're going to put up state do set
[56:01] initi and what we're going to do is uh yeah really what there could be more
[56:09] beautiful way to solve data so we just going to add State
[56:17] here and yeah let's let's do two different
[56:28] St and defined I'm going to do the same right okay and
[56:38] now ah we have it so yeah like I got some some issue with the the
[56:47] colors I guess somewhere here I should have blah blah
[56:52] [Music]
[56:54] blah that
[57:04] okay and
[57:14] yeah okay I need to extract the component for
[57:24] that right for
[57:31] each so and whole index Z
[57:42] z% right okay so good so bad so good not not bad for a
[57:51] for a Monday all right so it's already time to TW to Juno so I just going to commit
[58:01] that F uh fetch public document when up is
[58:11] ready okay so yeah it's really it's
[58:18] really bbor but uh yeah we we we getting there slowly we it's a it's a bit
[58:26] difficult when I try to not sty the UI and just do stuff I hope it was fun I
[58:33] hope you like the new features too and uh yeah see you next week thanks for
[58:41] joining the call bye-bye
