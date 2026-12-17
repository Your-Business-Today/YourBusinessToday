---
videoId: E2Ue4jYl_zk
title: Juno Live 8
streamed: Streamed live on 2 Sept 2024
url: https://www.youtube.com/watch?v=E2Ue4jYl_zk
---
[0:00] I hope everyone is fine sorry for the slight delay I just noticed that that I spoke for 2 minutes
[0:07] but I forgot to click live so yeah I hope that we are live now and thanks for
[0:15] joining this eight episode in the junal live
[0:24] the so today we are going to implement something special in
[0:32] our doodle calendar clone app and um
[0:41] yeah I also suggest you to stick to the end of the call because there might be a
[0:48] special announcements for what's coming next all right so no further
[0:57] Ado let's have a look at what we are going to do today
[1:07] so you know you you always have those app where user can generate
[1:14] content and then you want to have like a public URL a public page that you can share on social media and when you share
[1:22] on social media you don't want to have the same image for all everything you share you want to have
[1:30] like um a dedicated page similar to when we share for
[1:37] example um I don't know like if I go to that's the website that's generated
[1:44] statically right but if if I take the the blog post if I go to Twitter and
[1:50] share that then I have the image here that comes here and that work well for
[1:59] static page but sometimes you want that Dynamic so that means that you want a way to generate a dynamic image yeah
[2:07] right so you have different solution one solution is to use third party providers where you pay them to call your app and
[2:15] then when something is generated in your then they generate an image and you can just use that
[2:22] image but yeah that's not that cool so I thought that one other solution is is
[2:30] generating an image on the Fly
[2:38] therefore the ID is that in our
[2:49] application so when once I sign in right so I just
[2:59] going to create a new
[3:12] identity the IDE is that when I create an event you know so that's my party or
[3:20] whatever that we generate an image for that that I can later use in a post that
[3:27] I will share we will not generate the static content or the
[3:37] HTML we we're just going to take care of the image today right and that's something that I developed
[3:44] yesterday and which is also already available as
[3:49] [Music]
[3:51] a draft Pier here but we're going to have we're going to go step by step and uh yeah I mean
[4:00] honestly I've used jpt because R is not my my main skill so I had to figure out some stuff and even even that way I have
[4:09] to say it it took some some tries to to to finally figure out the solution
[4:16] and as a proof that it took several iteration I just wanted to show you that when I sign in with that
[4:23] identity look that's all the test I have done manually yesterday
[4:32] until until I finally managed to have what I wanted so there was various problems along the way but yeah
[4:40] ultimately it worked out so we we're going to do that right okay so
[4:48] um let's open the project in
[4:58] first and I going to go to the mains so that we do
[5:06] step by step everything right and as always I can to
[5:11] zoom here super all right
[5:19] so that's our current uh serverless function when someone answers we remember we have that
[5:28] things that when someone answer to a to a link remember we did that last
[5:40] week we had that that function that kickstart in the back end and that counts the number of right but now what
[5:48] we want to do is we don't want something that triggers on answers what we want to
[5:55] do is we want to generate a social image when some when
[6:04] something new is added to the events right and okay so what we going to do
[6:14] maybe it's first we're going to clean a bit that so let me just take the same file structure as I had here so I did
[6:22] something called answers I think exactly so first what we want to do
[6:33] is we want to test the collection and according The Collection either do this or do that
[6:41] okay so what we going to do is we going to move that somewhere else
[6:49] and I will have the same structure so in answers here we're going to make this
[6:57] one five that expose this
[7:03] one get context move that take this here
[7:14] okay and let's sck that
[7:21] so you see what we do now is here we going to
[7:30] that so we're going to take the context in the context I get the collection
[7:40] and if the collection is on Ser we're going to do the same logic as we used to
[7:48] do so blah blah blah we SC and we add a default exception that
[7:56] says this is not supported or whatever huh okay
[8:09] good okay so here are going to commit that with refactoring uh
[8:17] extract answer function and add match all right so so
[8:26] far so good so now what we want to do is we want to react on events so as we have
[8:32] seen last week if we want to react on events we also have to add the The Collection here and here we're going to
[8:41] add okay on
[8:43] [Music]
[8:44] events we going to generate a social image
[8:51] okay and this function I will add it in a new module let's call
[9:00] it images okay here we do
[9:10] that and everything is all right so that here we
[9:16] can do images okay so let's print out
[9:35] and let's try to redeploy so here are going to
[9:54] build here it deploys and if we create a new
[10:05] event we have the print out here okay good H
[10:12] so so far nothing
[10:19] new here you see it updates the D file
[10:24] [Music]
[10:26] because the the CLI when I build always check if there is a new did file and if there is one it automatically uploads
[10:35] that way we always we are always up to date so I will rather put
[10:42] that yeah let's put it here anywhere I see
[10:49] afterward and and here we're going to do say F init h on events
[11:04] now something I did not add in the draft PA is what we want here we want to do
[11:16] something if this is a new event if if if I edit the event or if the user
[11:27] if the if this action here is is running and update the cons you remember we we are updating the
[11:36] cons in in the event collection are triggering we don't want
[11:42] to to to do anything so what we have to do is if
[11:51] context. data do data again but before is the the value
[11:59] be yeah it's the value before something is modified so is none or let's say let's rather say is
[12:07] some that means that it's not a new entry then we're going to do nothing
[12:15] okay and only
[12:22] if this is not a new entry or a new event
[12:30] okay great now what we want to do we want to generate an
[12:38] image so the logic to do that is the following
[12:50] is we create a SVG okay
[12:57] or let's say we load SVG then in the
[13:06] SVG we do some modification like adding a tile so it's
[13:13] because we want an image it's like a template and then in that template we modify something dynamically in that
[13:22] case let's say the tile we convert the SVG to an image like
[13:32] a PNG OA because to be able to share that image
[13:39] for example as in as TC M here we have to have like
[13:48] either a gpeg or a PNG or something like that and
[13:56] then we upload that PNG to the storage and that's basically
[14:04] it all right okay
[14:12] so we need a SVG so what I well let's let's create one
[14:20] that way we we are we have an example I guess but
[14:32] what we can already do is we're going to create module template
[14:42] okay did I do singular or plural okay and then we're going to do
[14:52] that just going to create like a SVG Okay so
[15:00] here let's create a new image so we're going to do 1,200 per 630 I don't know if it's still the case
[15:09] but I have the feeling that it's still like the best practice to have that size that way the social image Works kind of on all all
[15:19] social platform so yeah
[15:26] let's let's have a background like with a funny color and
[15:34] then let's put like what do we have like a star this one here and this we're going
[15:42] to have like a what color we can have like this oh yeah that's that's really really
[15:50] nice and super and we're going to have like another form it's really important
[15:56] to have like beautiful card as you see yeah let's add a cur or her Cur is in French sorry for
[16:07] that all right super so we have our social card and I guess
[16:16] we're going to have like somewhere here in the middle some text so I export it to
[16:27] SVG all right and here what we're going to do is create that
[16:38] template just to see how it ends yes nothing particular we just do that okay
[16:45] and I'm going to put the SVG here so
[16:59] all right so I want thisg ah and I don't want to have it in line so I
[17:07] just format SVG online I probably have searched that yesterday
[17:15] yes but it's probably better to have it in line but just a bit it's going to be more readable for
[17:24] our use case here Plus blah blah so that's some
[17:32] mumbo jumbo added by by Affinity
[17:44] Series so we don't need we don't have link we don't need that
[17:51] NE okay so let's take that right so we have a SVG but at this point it just
[18:00] that image what we want to do is we generically want to add something here in the middle dynamically so what we
[18:07] going to do is we going to add a
[18:16] text within that things so in the somewhere in the middle of the
[18:23] SVG here okay that might not be good we can adapt that later but we had like a text
[18:32] Zone with x the font size we're going to come back to the font and here we put a placeholder okay
[18:42] that way when we load the SVG we can say load that SVG and replace that TI with the dynamic
[18:50] tile of our data right
[18:57] okay so if there is any question you tell so let's prepare the
[19:07] SVG so that's going to be step one and
[19:15] two okay and I think I put that at the bottom here
[19:28] all right so what do we do we pass the context and in that
[19:36] context we decode the data we know that from uh I think we have seen that last week that we need to encode and decode
[19:44] the the data because those are encoded is the new data events is a
[19:51] type that's the type of our answer right we have done that last week too and
[20:00] and here just I don't know it's like let's let's keep that for
[20:09] now we import the template and in the template we replace TI with
[20:15] our DET okay and if we print that now
[20:23] print data so if we
[20:37] build okay so now if I create an
[20:48] event you see here we have generated our SVG we see that's the SVG blah blah blah here the text and here you see that's
[20:56] the text that I generated okay good so now we have potentially an
[21:04] image a source data that has been dynamically
[21:12] modified that we can transform to
[21:17] PNG all right so here it's going to
[21:24] become from there honestly that's where J GP helped a lot all
[21:31] right so helped a lot but also kind of killed me but yeah let's
[21:38] let's start from there so first of all we need a library called
[21:47] R SVG I did not start it let's go so are
[21:57] SVG is a SVG rendering library
[22:05] and something really important is that it support wasm so you can run that R library in
[22:12] wasm and that library has also a tons of
[22:19] other project linked with it like tinis skia and PNG
[22:29] Oris and PNG that's another project and all those
[22:37] together can be used to generate that PNG so the things we do now we take
[22:45] that and we put that in a cargo file
[22:54] okay and E we are good so now here as you
[23:02] see I exclude the default features and here I
[23:09] only set text so just that that cost me two hours of
[23:15] my life so yeah so the thing is by default
[23:28] Aris V use text and the local fonts but since we are
[23:36] running that library in an environment in wasm where there is no font we have to disable the fonts to provide our own
[23:44] fonts otherwise the library won't render any text
[23:51] so yeah just something you have either to debug or to know
[23:58] anyway I I found it for you all right now that we have that Library what we can do
[24:08] is we can take that monster image or
[24:16] snippet to convert it so here we're going to go here and we going to do this
[24:24] one okay so and I will call that and then we
[24:34] can see what is what's happening let me close and open again
[24:43] that way restover going to pick the libraries I don't know why I have to do that but yeah
[24:52] anyway okay so as I told you when we
[25:00] convert the first things we want to do is we want to have our own font and because there is none we want
[25:09] to provide one and in the template I have used open S open S open I don't
[25:16] know how you pronounce that open S French so what we need to add is we need
[25:22] to add the font so what I do is take this one
[25:32] download it no no no no no no no no
[25:39] no here and I add it here
[25:49] okay that way when I will build the canister or the satellite these bites we
[25:58] include those okay now it's important to note that
[26:06] currently you can upgrade your own satellit up to 2
[26:13] Mega it's just on generally on the IC you can go to 100 Mega but it just that
[26:19] I don't have implemented the support to upload larger file uh
[26:29] yeah in the CLI so whoever starts to have more data in that in in the the
[26:38] satell so just Pig me that way we we synchronize the fact that we had those functionality in the C just like I never
[26:45] had the need right now but if everyone has the need then we're going to had it all right but yeah in any case it's always nice to have like small was but
[26:54] let me know okay good so here we take the default option of the
[27:02] library and we add open S with our font size because we want the font size of 48
[27:11] oop then we pass a three we prepare the map
[27:19] Etc this is just plain that GPT code okay so I'm not going to explain you
[27:29] something that I basically copy pasted from the internet um what's interesting is that
[27:37] we give the wids and the a to and as I said 1,200 and so on okay so now I just
[27:46] going to try to build
[27:56] that also was to not that I did not check how much resources it need so it
[28:04] works out but I don't know if it cost me like lots of Cycles or not or whatever I
[28:11] was able to do lots of test but if you want to have that productive you should also have a quick look at what are the
[28:19] performance and what are the cost at the end all right you see by the way
[28:26] here I'm really close to the two Mega already so I'm really already at the
[28:32] limit so that's really interesting
[28:41] okay just going to do a test to be sure does it still
[28:54] work I don't have a so it's fine yeah I remove the the the print okay so here we
[29:01] have our PNG as bite so what we want to
[29:09] do we want to do
[29:15] is we want to upload that to the storage right
[29:25] therefore we will create
[29:33] correction here let it images which we put in stab memory that
[29:40] everybody has the right to read but that only us the administrator which mean me
[29:47] as a controller but also the the satellit itself can write okay and here
[29:54] it should detect my configuration I don't know why you did not pick it up all
[30:03] right okay it's probably because I created already that collection
[30:10] yesterday so now what we need to do is we want to upload that right
[30:25] so tick tick tick tick tick uh yeah it's where we're going to need
[30:32] something is the satellite I notic it yesterday you remember like on Jal live one or two
[30:40] we generated the Json file and in the Json we we we then uploaded that Json
[30:47] file on to the to the web that was that example right and then uh I don't remember like we did
[30:56] enode blah blah blah and then we did insert asset and here we inserted the assets with theer and set asset and L
[31:05] when we did that we added or I added this function and this function was accepting a string as parameter and then
[31:14] the string was converted as bite within the satellites however in our example is
[31:20] the same approach but we have bytes here so this
[31:28] on the vector for bites
[31:36] so what we want to do is use bites so that's why yesterday I
[31:43] created a small patch of the library which will be delivered in the next version but can
[31:52] already be used that way and
[31:58] we also need the types for the storage which we also deliver as
[32:08] patch okay then what we do
[32:17] is going to copy everything okay
[32:28] that here so and I do the same jumbo to so that rest Rover notice the
[32:38] types and here we going to insert
[32:53] this okay so what we do is as name I pass the key because every
[33:02] time I generate a new entry I have a unique key so I can use that as a name and I pass the bytes and we target The
[33:10] Collection image and with that unique key and collection image/ unique
[33:17] key we create the PNG then we create an asset key with that name the full pass
[33:25] no token because it's public the owner is the satellites we set some
[33:33] headers notably the content type P and then we do the set Handler which is the
[33:43] function coming from the Juno satellites which takes care of everything and that's it the
[33:52] function is in the storage right and
[33:59] similar to the you you can go up here to there is no limitation in size but of course it's if it's too big it's going
[34:07] to be too slow you're going to have to pay too much ccle and so on so it's it's good to stick to a to a social car that is
[34:15] not too heavy right so and here I just print out the pass for local
[34:24] development right
[34:38] okay
[34:49] so okay so if everything works fine I should have like that yellow stuff with
[34:56] the star and return hello word okay it's not too bad we just like
[35:03] hello word is not there right so we have to find out
[35:09] why uh and it's where it's going to be a bit tricky to debug so what did we
[35:23] forget set what you we
[35:34] forget so let me compare with the template we had uh we had
[35:44] like okay H yeah uh it's probably let's put
[35:52] it in position zero here it's maybe that and what color is
[36:00] it white let's call it black
[36:29] ah yeah we're getting there okay
[36:36] so let's put it a bit like why is it z0 it's here that's kind
[36:43] of funny
[36:53] and of course it's a bit rough on the edges and here we are only setting a s
[37:00] text then you you know like if you generate Dynamic content maybe the user H like a super long text blah blah blah
[37:09] and then you want to split that on two lines and if there is two lines that means that you need two element in your
[37:15] SVG and so on so of course we we I don't did that fine tuning in the in this
[37:23] project but yeah we are getting there right right
[37:31] so uh I'm a bit surprised that this one has
[37:41] such a
[37:50] [Music]
[37:57] okay
[38:09] so doesn't matter at the end of the day H like that maybe and we just going to
[38:19] put it like in above the others like
[38:25] this yes
[38:38] okay and we do a final
[38:48] test super party yeah so
[38:56] yeah there is a small Delta somewhere so it's maybe due to the font or whatever but yeah that's something we can fix
[39:04] later I guess okay so I going to commit
[39:12] that and we want to deploy that on on mainnet
[39:19] so
[39:29] yesterday I CED a satellite here by the way makes me remember that
[39:36] someday I should really add a button to download the configuration directly from the satellites that would be really nice
[39:44] but in this case I did not
[39:52] commit the junile that's weird I no have it
[40:00] here okay looks like I I committed it on Main I guess the other day Okay
[40:19] so okay let's see afterwards which P request I so what we want to do is we
[40:26] want to build and we want to upgrade
[40:39] so we do a you know upgrade Target satellit minus
[40:46] Source The Source right and uh I need to provide my password
[40:55] so that's a b annoying uh yeah I'm going to skip that because I don't want to open my password
[41:02] manager on the live stream but yeah you get my point
[41:09] so yeah and yeah I deployed it actually yesterday so if we if we just have a a try
[41:18] is are we sign in here I going to go in my configuration
[41:25] there and that's to run against production locally
[41:32] and here we have list docks in the dashboard I will just print out the
[41:39] items that way I find out my ID
[41:51] so I signning uh I'm not in prodution yet
[41:59] what did I
[42:02] [Music]
[42:04] do so with config container
[42:12] force that should be good uh
[42:27] ah yeah yeah remember it's ah here we have it
[42:39] so and create next
[42:53] party and if I go here no I have this three here let's party which
[43:02] is this
[43:10] so if I open Images slash dis key.png I should have yeah I
[43:20] have it so of course that's another iMat that I generated yesterday but you got my point
[43:28] yeah so that would be um I will have we I have two PR open so I will do a cleanup and
[43:36] decide which of the two I I I I merge but then you have the solution sorry
[43:45] and yeah at this point you have a social image that is generated but you don't have yet the metad data that means
[43:55] that yeah you you you still need the page like the HTML page that is generated dynamically and that's maybe something
[44:03] we can do in in another junal life because I think that what we have to do
[44:10] is when an event is created we need to to generate an HTML page for that so we
[44:18] probably need to to read the the the state like the DB find the index
[44:27] HTML and then generate like a special page for the for the for the
[44:35] event yeah we can do that but we cannot do that in 50 minutes so I suggest that we postpone that for
[44:45] for the next event all right I don't know if anyone has
[44:53] question so far
[45:06] if not um yeah as I told you there is a special announcement
[45:14] today um for those that are in the community you probably already done that
[45:19] but uh I want to propose SNS for uh Juno
[45:27] because I think that the Juno console particularly the console and the ecosystem in general
[45:36] should be a dow and um I will announce that I don't know
[45:44] like this week either tomorrow or Wednesday or Thursday but one of those days all the material by the way is
[45:53] already prepared like if you sneak in in the draft p in the website you might see
[46:00] some PA with the white paper blog announcement and so on and uh yeah uh the idea is that I
[46:08] will propose that and next week we might code something but I would like also to
[46:15] use next Juno live to answer question about the SNS so that way everybody has
[46:22] like few days to check out a bit all that documentation and ping me with any question but
[46:31] um yeah generally speaking my point is that do not provide code to developer
[46:40] like op smart contract and uh even though I'm probably a trustable person I
[46:47] hope also I think everything will be really trustable if it becomes
[46:55] Dow and yeah I hope you're going to be all in and um looking forward to your
[47:02] question and your support all right so that's it for
[47:11] today lots of stuff coming on it's going to be great and uh speak soon enjoy your
[47:17] week bye-bye
