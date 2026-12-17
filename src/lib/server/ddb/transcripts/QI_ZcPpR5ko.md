---
videoId: QI_ZcPpR5ko
title: Juno Live 7
streamed: Streamed live on 26 Aug 2024
url: https://www.youtube.com/watch?v=QI_ZcPpR5ko
---
[0:04] hi everybody yes we are live I always have difficulties to understand everything it
[0:13] works but I hope everything is fine and welcome in this
[0:22] new episode of junor Live it's already the seven establishment in the series
[0:30] well it's like real season so yeah last week we did not had the
[0:38] call because I was leading to web 3 me in Berlin and this week we going to
[0:45] continue to work on the doodle app like clone app we are
[0:52] currently developing and um
[1:00] before we do so I had the idea that we can maybe go through
[1:07] the yeah we live through the things have publish it s there
[1:18] so there was a new release on Saturday with some breaking changes but if you as a consumer of the
[1:27] JavaScript library or the console that's going to be transparent it's more like on the smart contract level for example
[1:34] have renamed the name point and this kind of things but the most uh important part is
[1:41] that I added a new function to the Orbiter to the analytics
[1:49] I and uh yeah so now if you gather analytics with
[1:56] Juno you know you already had the pidu you also add the the the track events
[2:04] but newly what you can also see is a new section here called the web
[2:12] vitals so for those who don't know the web weals
[2:20] are matrics provided notably by by uh by Google and they observe that to for
[2:28] example rank your page in of Co and give some ins on the on the clients on how good your apps performs or not and uh it
[2:38] it measures things like when is the page loaded when the user can interact do the
[2:44] the the the layout shift IUN and all this kind of things so in case of Juno
[2:52] here you see you it's split per per pages and here I can see the the the the root page so for example here I learned
[3:00] that I I need some improvement and the interaction but it was interesting to do that because once you have this info if you need Improvement you know that you
[3:08] have to go in your page and and run like a a lighthouse test to see if you need to improve your
[3:17] page or not um one things that that that is maybe interesting to
[3:26] know is that the library you can opt out those web rals so on
[3:33] the let me show you oh no I documented it actually it's easier
[3:46] um when you initialize your Orbiter if you don't want the this performance metric you can disable those that way
[3:54] they they won't be collected and I also change the Orbiter in a way that in the future we can say I want P
[4:04] but I don't want the performance but I want I want the the the the the metrix so right now in the in
[4:13] the UI for the Simplicity still just one flag but but underneath with this new version there is already like some
[4:21] granularity okay um the other things that was introduced in this this version is new
[4:32] new count docks and count assets function that basically beaves like list assets and list Docks but just return
[4:40] accounts I'm not going to go in detail of that I think we just going to try
[4:47] those all right so if there is no question um we we we were working on
[4:55] that uh let me pump up my terminal
[5:03] yeah we were working on that uh on that
[5:09] um do the like up
[5:18] and zoom 50 all right and I will start it
[5:30] and I think we were also not developing locally so I also start the the local
[5:37] environment
[5:47] right okay and here if I
[5:55] go we should have the app sign in
[6:04] okay and E yeah I I I've cleaned my my all my Docker images that's why I don't have test data anymore so let's create
[6:14] an event super party which is scheduled for let's say
[6:22] next week and maybe we add another date possible date which is also next week
[6:29] and then we create the event and yes as I think we said that
[6:37] last week here we should improve the the U the uix but yeah so let's say I send that to my
[6:45] friend my friend open it and then you say my friend asked James why
[6:52] not and then my friend select that date and meet the avability
[7:01] super and here if I refresh no I have the count of one
[7:08] answer and here right what we do is we are doing like
[7:16] a list dock I think right answer count yeah I have to
[7:23] refresh my mind and you see we we do a list do and from the list docks we get the the the items lengths because when I
[7:33] get an answer I get the items I get how many items there is like how many pages there are and the
[7:42] matches lengths and so much matching pages so but when we do that if I print out
[7:50] here everything I get
[7:59] the result right so of course if then if I have like 100 and three I going to get 100 Andries but that's maybe not what we
[8:08] want so that's why there is no a new end point or function that is called condu
[8:19] but to use it I need to update my app so what we're going to do is I we check
[8:28] here yeah so we need to update
[8:38] junop
[8:50] right and if we go back here now refresh it so technically I should
[8:57] have cond DOS right and here I don't have a type because it's
[9:06] just a counter and here it's only going to be the item
[9:13] length and I can even do that there all right and you see now we just
[9:23] recite the the number so we don't have like hold the payload and so on but we just will have that
[9:30] and uh yeah and condu accept the same parameters as this
[9:39] Doc and if we uh we go to the documentation I should have added that
[9:46] to so here we have con documents blah blah I just referenced
[9:53] the other other parameter here which are documented and in the storage I think I
[10:00] also did it yeah contets which is basically the same and reference the
[10:07] ofets all right so let's do
[10:23] that and okay
[10:34] but so at this point I mean it's
[10:41] fine it works so I do basically here it works in that use case but let's
[10:48] imagine I have like 100 events if if I do a call for each line it's like
[10:55] 100 plus 100 other queries so it would be nice to Not Duplicate that and just
[11:02] have the the the information within the same payload that way that way we spare that code so last time we had the chat
[11:11] we say okay maybe maybe the idea is that we can use a serverless function so that we fetch that information when the
[11:19] document changes and then we we we update the number of answer right so every time there is an answer we update
[11:27] the number of answer in related document because we have that structure
[11:34] I think that is that we have one collection with
[11:42] the answer and one collection with the event so one events as multiple answer
[11:48] right so yeah so we already had run Juno
[11:55] Dev eject I think so if I open rest
[12:01] Rover I'm going to zoom to here we already have in our project the
[12:11] satellit that is ejected but similarly to to
[12:19] the to the to the front end I will update the the dependencies
[12:29] there was like an important uh fix in the IC cdk so we might not need it directly but
[12:39] better better have like the the last verion and here I
[12:46] will build the back end one time so that he gets all
[12:52] the it's still working lock needs to be
[13:11] dated sometimes he a
[13:25] biter yeah is switching the dependency all right
[13:37] so okay we decided to not let
[13:47] me EAS so for the sake of presentation I'm just going to do that all right
[13:57] so what we want to do here we we add nothing right now
[14:04] so that means that every time a documen in change these functions will be
[14:14] kickstarted but this include also when user sign in
[14:21] so if I just put like a
[14:37] this right and we we just going to have a a quick uh a quick uh quick try
[14:46] out since we are almost there
[15:07] not the smallest Kate all right you see it has buil and
[15:16] now this one detects that it has built and has deployed the new satellite um I'm not sure if it has
[15:24] picked the change so I just going to do this to be sure that our print out is
[15:35] there okay so here if
[15:42] I sign in and create a new user
[15:48] because you know like because every time
[15:53] op my Chrome has some issue just there just wanted to show you know
[16:02] because every time you sign in it creates an entry for each user and all
[16:10] the entry are also document themselves so if here I create a new
[16:17] user Juno will create that new entry in the documents and because of that it's also called onset dog all right
[16:27] and for our use case I mean here we we we don't want to we just want to create
[16:35] to to um to to spin or to hook on a document
[16:42] when we want to calcul calculate those answer so what we're going to do yeah that's a long story for a for a
[16:50] really short answer so I will open the examples or is it that in the
[16:56] documentation Maybe yes so what we're going to do is instead
[17:05] of having just onset dock we take this here and we
[17:14] say onet dock I only want to trigger that when we have a change in the
[17:23] collection answer it's a comma separated l so I I
[17:30] can had like multiple but right now it's only there so here I'm going to say
[17:36] answer okay and I build
[17:45] it here I just going to sign out and going to sign in again but with a new
[17:56] user okay and and if everything goes fine I should not
[18:04] have uh anything here you see I don't have anything printed but if I take the
[18:16] link the answer then we have the answer up
[18:22] okay cool but yeah that's not a bad start for today
[18:30] so um let me let me update a bit things so what do we have
[18:38] here we're going to push the
[18:45] update bum uh you
[18:52] create and we going to fit
[18:59] uh on set up only for answers yeah it's all right it's not my best commit I'm
[19:08] agree okay cool cool so now what do we want to do every time there is an answer we want
[19:18] to count the number of answers and then save the count
[19:26] within the the original question the original event that way when I list the
[19:33] event here this is not this comes with this okay all right
[19:43] so are here and I will just open the examples
[19:49] because sometimes copying code is faster
[20:01] right that's what you need yes okay so what we need first we need types all
[20:08] right so I going to create a new module that I'm going to call types and we
[20:16] have serialize and serialize okay
[20:25] oh yes and that's an answer so if we check our types in
[20:35] JavaScript oh it's plural so we need to type the
[20:43] the answer data so that's a first name which is a string right so we have first name which
[20:53] is a string and answer which is an array of data so we're going to have another one
[21:02] here which is answer data okay in answer data we have date which is a
[21:09] number so not sure of the size I'm going to do that and check add the
[21:18] Boolean and here we have anwers that is data so it's
[21:25] a make okay so basically I I I redefined the the the
[21:34] type now what we're going to do is we get a context here so from that
[21:41] context I reive several information like the collection the key of course it
[21:49] has to be generic because way not too cool and you got the docker which is basically the document before it was updated in the in the smart contract and
[21:58] after it was updated and in our
[22:06] case I'm not sure the the the the result doesn't matter we just want to to know that something
[22:14] happened but what's interesting for us is we we want so we want to sum the
[22:24] number of answer right and how did we did that so
[22:33] basically we want to do the same things as here is counting the docks in the collection answer and do a
[22:40] filter on the description with the
[22:49] key the description what do I have here so we want the
[22:57] answers okay I I have to remember what what what uh what's
[23:04] the yeah you see so in the document we save a descriptions the
[23:11] [Music]
[23:12] the the the key of the document in the events collection is the description in
[23:20] the in the in the answer all right so
[23:29] that one here you don't tell me
[23:35] that that's a funny one ah here we have it okay
[23:48] so the event key is
[24:01] the before or after doesn't matter but we're going to take after because it's I
[24:07] know for sure that it exist and here we
[24:13] have so that's the answer right so so we have it here
[24:21] okay that's optional Okay so
[24:44] okay so if the event key is defined we're going to do something that going to be okay and if
[24:53] it's not defined we're going to SW an error
[25:01] right I mean I doubt that this is this will happen but yeah just in
[25:11] case okay we are in Rust so I need to use okay
[25:19] so I going to print that here oops
[25:29] yes event key event key okay I going to build
[25:38] that and if everything goes well when I click
[25:47] submit then in the log out in the print out here I should have the the the the event document key yes you see so that
[25:55] was the so that's the a ID so that's the ID of this event which
[26:04] of course I don't print but that will be useful anyway so what I was saying so now what
[26:12] we should do we should do this so what we going to
[26:20] do um we going to implement here
[26:30] so the function is called count Dock
[26:35] Store that's sounds inaccurate that's sounds
[26:45] like oh you see H let me I'm not sure if it's the the
[26:54] update of the the create that has not happened or just web storm that doesn't use the the right
[27:02] function
[27:14] [Music]
[27:22] or okay so uh sounds better better with
[27:30] you so now we have con do store okay and this Con do store except a color a
[27:38] collection and the parameter so and this return either the count or
[27:47] an error so what I can do is like let count PL and ignore the error and here we need a color so because we are in a
[27:56] serverless function we are administrator so I can set the color as the smart
[28:03] contract itself ID comes from ID cdk collection we want the same
[28:10] collection so here I think we should have the collection so just for sake of
[28:19] Simplicity I will take the collection here and then we need the list param
[28:29] all right
[28:30] [Music]
[28:38] so okay so tell me that I expose that
[28:49] no that's a bit dumb in that case
[28:59] all right oh it's because I don't have Juno shared so let me is
[29:11] that so we need that Library here which is in version 008
[29:21] so here we add it's not per default because yeah maybe maybe we can expose
[29:29] it someday per default anyway that's another crate so if you want to know all the the creates we have by the
[29:38] way we have the satellite one that is just for defining the collection we have the macros which is the one that we use
[29:47] here for those macros interpretation here the some tiles that I use everywhere in in Juno storage is like
[29:56] all the web capability of of Juno including file storage and leaving the assets and U is ND to
[30:05] convert the the the data that are saved within the smart contract back and forth to to to
[30:13] types all right so did he did not install
[30:22] that
[30:23] [Music]
[30:24] um okay maybe if I do it here he will pick it
[30:36] up just to see if no he not decided to help me
[30:45] today ah but it's because um
[31:02] so you we need wasm 32 and no no no because it's the the target required when you build for the I so it's a it's a
[31:11] wasm without F system or
[31:19] whatever did it pick it
[31:30] all right so list params what do we have owner we doesn't
[31:37] care here let's just put all of those and then
[31:45] we so we say we want filter which is called matcher here and
[31:54] in matcher we want description okay so this it's going to be this one so that's going to be
[32:04] sum and tell me all right so description going to be our event
[32:13] key and key we doesn't we do not care update that we do not we do not care and
[32:22] we do not care and here he says what why why he's complaining ah because it's some okay and here we pass
[32:32] the those sparms so we are basically doing the same as in the front end and here we
[32:39] have our count so here print out count
[32:49] okay yeah it's a bit like okay and
[33:01] what did I do wrong so move Ur blah blah blah okay
[33:09] so it's because here I need to clone
[33:18] it okay okay and if everything goes
[33:26] fine no when I going to answer again then I should have the count
[33:35] printed here yes you see four and if I do it
[33:42] again have five yes super not too bad I'm surprised that it works without
[33:50] too much errors from my side because rust is not my my my my main things but yeah super
[34:00] so build uh add sh
[34:08] create two dependencies and E we going
[34:14] to fit what do we do we uh counting
[34:20] right count number of answers all right so now that we count the number of
[34:29] answers what we want it's nice to count but what we want to do the final step is
[34:36] update the event with the count of answers all right so what we going to do is
[34:48] we we need to read the
[34:55] entry change the value and then save it so before it
[35:02] becomes too too too too CTIC here I will cre a new
[35:09] module let's call it answers right I don't know what's the if there is like a pattern or
[35:19] whatever but yeah so and we're going to call that
[35:33] F count answ okay and E what we going to do is we're
[35:41] going to get EV
[35:50] key and we just going to return okay or an error if something bad happen
[35:58] [Music]
[36:01] and first here we're going to have a function count okay
[36:10] uh count and save answers let's do a count
[36:22] answers here except that here we return the count
[36:29] I do that put that here t t t t ah we need the collection right
[36:39] so no because I know the collection so we're going to code it here since we know it all right for for Simplicity
[36:47] let's do that and here I think we can and it's U size
[36:58] okay and that means that here we don't
[37:07] have oop here we pass the event key
[37:15] and that way okay
[37:23] okay and so it's like that that way here we
[37:40] can no actually you can just do that I think this one I will move
[37:52] it and I will also move that remove this
[38:00] there there here so what we did is just like here we take blah blah but instead of having all
[38:07] the code here I move that code to a new module and in that module I extracted a function with just what we did and have
[38:16] moved the print out all right so Factor move count and and
[38:24] now what we want to do is we say we want to read the document and update it so
[38:32] here that's going to be save count answers correct yes
[38:41] and we get the key but we also get the
[38:48] count so and if
[38:54] you here we return success or an error
[39:03] and let's do that like this so I say save so here we're going to have a
[39:10] key count I'm going to Bubble the error and like
[39:21] this otherwise clippy going to going to complain all right so
[39:31] first we want to read the document
[39:40] so the event document going to
[39:46] be I think is get dock store again we are the manager so we're going to use
[39:55] ID and here the colle I guess it takes the collection yes
[40:02] so I think it's EV yes so for Simplicity reason we take
[40:12] it here and then here what do we need as last parameter the key and the key is
[40:18] our event key a CL that stuff return an error or the the
[40:27] document so I bubble the error and here I have the document okay great
[40:41] so uh move I'm not sure any it's off or in yeah it doesn't matter actually let's
[40:50] let's do like this so
[41:01] if there is no document that's a bit unaccepted so we going to end in error
[41:15] with yeah I mean yeah you there are better better error message but of course I just do just go to the
[41:25] point okay so we have we have the event now what we want to do
[41:32] is we want to update this so first we need the type so similar we
[41:40] don't use those I don't know why I declared those but maybe later so we need the
[41:47] events data so the events data is currently
[42:01] yeah I could be maybe a bit uh consistent in in the yes let's do like
[42:08] that so the events data
[42:13] has a TI is a string and the dates which
[42:19] [Music]
[42:21] are not sure it's maybe it's F size I'm not sure anyway and now what we want to
[42:27] do is we want to add the account here okay
[42:33] so I suggest that we count answers okay uh which we going to
[42:43] Define
[42:46] [Music]
[42:52] as that's a good question um I never put an optional there that's a
[43:01] it's a nice things uh let's try like
[43:11] that okay good
[43:18] so what we need to do here is that we need to decode those data so to do that
[43:28] we have something called decode data so I going to take that here just for Simplicity reason so here that's going
[43:37] to be event data I don't know why I put plural
[43:49] but here that's just let let's just say that
[44:12] the okay and decode data comes from
[44:18] Jun and here as data we give the event data because you see the
[44:26] data is a blob so then when we have done that we have the events data which can be
[44:33] mated and here we we also need to
[44:40] to to to increment that so to make that clean we we we need to create a tray and
[44:47] we we can refactor all this stuff but I just going to go straight to the point again here so I just going to do match
[44:55] data Dot cont okay if it's NN then data cont
[45:02] answer got
[45:10] one data cont sum one and if it's
[45:18] sum cter then we do con plus one yeah it's not like the
[45:28] most Beau in code in the world but yeah you know my point you understand and now that we have done that we want
[45:37] to do the contrary so we want to incode back the data prepare an update and then save the stuff so what
[45:46] we're going to do is we encode back those data here then
[45:55] we prepare an update to update the the
[46:02] document so we have the data do we have a description no we need the version so
[46:10] the version was oh actually we can take the description here
[46:18] and take the even. verion and here we put set do store and again color
[46:27] [Music]
[46:30] um we going to use the ID again collection is even so here
[46:39] I okay and
[46:57] what's that ah it's the key so the key is the event key right
[47:06] and we should be good clean up some
[47:16] sty not not not ah no it's cool
[47:28] yeah it's funny because I'm doing a plus
[47:34] one that would work but I can also I yeah I I I forgot it that we had fetched
[47:42] the the count so we going to do that way more easily it's like I going to comment
[47:52] that and we're going to do data count on sir Su
[47:59] count and we are just going to do a clone
[48:08] what okay so let's put that as usze I'm not sure of the type we have to
[48:18] check but sounds good so okay
[48:27] so far so good so just going to check if we don't have an issue so what we had before I
[48:35] think it was five right five ah five
[48:41] okay so if I answer again that should be
[48:48] six not sure if we still have the print out six right on so now
[48:58] what we're going to do is we in
[49:06] serverless function okay and now here in the front end what we're
[49:16] going to do is I said that here we have a typ called count
[49:23] answer I'm not sure about the type so I going to do that but yeah let's see I'm
[49:30] I'm we're going to have to print it out and where we have the answer count here
[49:37] should be able to delete that because we don't need to fetch
[49:43] anymore but if everything goes according plan count should be equals to the
[49:52] document
[49:58] [Music]
[50:01] yeah why not I love it all right so it works out
[50:11] so let's just um I just I'm curious about the
[50:18] type so what do we get here we get it's a it's not a it's not a big in
[50:25] it's just a number okay
[50:32] and we're going to create a new event because I would like to to see what's the value when when there is nothing
[50:44] set okay so uh it's it's undefined I think
[50:54] okay yeah so our type is is correct cont answer
[51:02] number undefined all right six and if I share that link
[51:11] again should have seven and if I sh that
[51:17] one I should have one seven and one yes cool stuff
[51:27] stuff all right um
[51:34] number okay there you
[51:46] go and display count from do all right
[51:54] uh yeah that's a success so I think we we should stop here for today
[52:01] um maybe just to to summarize quickly what we did is yeah we updated the library blah blah blah and what we did
[52:11] is that in the serverless function every time there is an answer in the collection there is an answer in the
[52:18] collection answer we get the key of the related event and then for that related event we
[52:29] do we're going to count how much entries how much answer there is for that key in the in the
[52:36] store and then we load that event we update the value with the most recent
[52:44] count and we save that
[52:50] back to the to the smart contract
[52:58] yeah cool so that was it for today we should think about what we're going to continue to do that next week the the
[53:06] app is not ready so we can for sure continue doing stuff I don't know if anyone is watching
[53:15] this live stream if there is any question or so um if not you can always ping me on
[53:25] Twitter or Discord or whatever and oh no actually you know
[53:33] what next week you might want to join the live because one of the topic might not just be coding might be about Dow
[53:42] and launching a and white paper and this kind of things just just saying maybe maybe there is
[53:52] even already like a pool request with some information so somewhere maybe maybe not who
[54:00] knows so thanks for having join me today and
[54:08] uh see you next time
