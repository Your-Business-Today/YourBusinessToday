---
videoId: lnvjHzC4eaM
title: Juno Live
streamed: Streamed live on 8 Jul 2024
url: https://www.youtube.com/watch?v=lnvjHzC4eaM
---
[0:07] hey everybody I guess it works out it's the first junal live so I'm not
[0:17] sure that everything is set up but
[0:22] yeah going to assume we are live or not
[0:32] [Music]
[0:39] but yeah
[0:58] so
[1:28] e
[1:58] e
[2:28] e e
[3:11] am I back I'm back I think I'm back sorry for that like I should be good
[3:33] yeah all right so what's happen is that my phone to cover my headphone and yeah
[3:43] you know I told you it's going to be bumpy so yeah let's let's start
[3:49] um this weekend I I was developing proposal.
[3:58] networks and I added the ability or I started working
[4:06] on supporting SNS proposal
[4:13] and when I did that I actually fa said an issue so I thought that it would be maybe
[4:22] interesting that I show you what issue I had and or I solved it right so
[4:31] so to implement those types of proposals the SNS is my ID in the in the platform
[4:38] is that the user can upload their yl file for snss and their logo uh I did
[4:45] that because on the IC right now you use a yaml file to configure and test your your SNS and I think it's it's it's
[4:54] going to be ND for proposal. networks to be compatible with the the rest of the platform so what I did is okay I did
[5:02] some styling whatever but here I have an input button which triggers few things but ultimately what it does it lands in
[5:09] a in a function with few parameters and here we have the Juno part right so
[5:18] we're going to upload a file to a particular collection in my case I
[5:25] defined two collection one SNS parameter and one SNS logo and here it takes a blob the file
[5:35] and I give a full pass which is for example slash name of the
[5:43] collection slash name of the file. yl
[5:49] right and a to a token sorry which is used to make the that particular file
[5:56] secret so that if you want to query it on the web you can only query it if you give the particular
[6:04] secret all right so that's basically
[6:11] standard and it works out all right so here for
[6:20] example I going to upload that water neuron yl file
[6:30] and it sh it save on Shain right same here if I upload the PNG of of of
[6:39] what neuron it works out right I can I can I can get that
[6:47] F however what I also wanted to have in that in that uh in that application is
[6:55] the fact that user can maybe do something else and come back later on right and here
[7:04] what I wanted to do you see there is an error is when the user
[7:17] load you know
[7:24] like blah let me search that I'm going to show you why it
[7:34] doesn't work right so you see when the when the user come
[7:43] back in in
[7:50] the so that's a gigantic init function whatever but what I mean is like when the user brow
[7:59] one draft proposal in that particular case what I want to do is I want to come here and I want to load those two assets
[8:08] that have been uploaded before that way we can show the user ah look your your asset is
[8:15] already here so what I do is I use the function get assets which just give me the meta data of the assets for a
[8:24] particular Full Pass and collection and then once I got that asset the idea was to use node GS or a
[8:34] browser fetch so that I can get the response of The Blob however as you see here I've got an
[8:42] error and here if I inspect the error I see that it's a course error because indeed
[8:51] per default course is really restrictive and I cannot download the file that I have uploaded so
[9:00] some way I would have to set that particular course permission for those particular
[9:10] files right so there are two ways to do that you can either do that on
[9:18] the file itself or you can do that globally so in that particular case here
[9:26] I I I've solved it on the on the file level so what I can do is remember
[9:36] when we add that um that upload service here what we can do is here I going to
[9:46] specify some header when I upload the file and here what I'm going to do is
[9:53] that I say I want to set the access control or
[10:00] to something of course I can put whatever so that every single front
[10:09] end in the world can fetch that file but in my particular case I want to be a bit more restrictive so what I going to do
[10:17] is I going to wh list the origin so and if we if we check what's the
[10:28] origin if you see in the window we got the location and in the location we got the origin which is the domain with the
[10:37] port and the HTTP or https
[10:43] so if we try again no I guess I'm fine so I going to of course I have to create a new
[10:51] proposal come here I'm going to upload my yl file
[11:03] right and here I going to upload my
[11:12] logo and I go back here and then I reload and normally it should works
[11:19] out Ah that's the demo effect I love it what did happen again oh so let me
[11:29] revert my code because I know that my code works ah you see I've put string instead of using the object my
[11:37] bad that's funny all right so let's do it again yeah
[11:47] like live coding is fun all right and here again
[12:03] and E if I go now you see it works out and here I can have and I don't have any
[12:11] so yeah it's quite handy to be able to specify those headers on the file
[12:20] level but what's also interesting maybe to know is that here that means that every time I
[12:28] upload a file going to have that metadata so somehow it's also use a bit of space so I can also Define those
[12:36] headers on the on the app level so if we for example go go to the
[12:44] examples here and I think here I have like a Json file so you have your Juno configuration
[12:52] file and you see here in that particular case what I've said is like in the store so I've got my Juno
[13:01] config in my satellit storage I can set headers and I can Define pattern for
[13:08] example gpeg but in our case that would bej and then you can specify a list of
[13:15] header such as here I've put everything and once you have done such a
[13:22] config you go in your CLI and you e Juno config and then it will
[13:30] it will config all your application so yeah so that was my my my
[13:39] my my first example I hope it was useful um if there are no question
[13:48] particular question regarding this um I think we can tackle a bit of more life coding and
[13:56] uh yeah so I think it was last
[14:06] week yeah last week son suggested that maybe we can we can expose
[14:15] the the data store to Json because then it becomes a bit more easier to to query those data
[14:23] if we can just do a Fetch and uh do that on the for public data
[14:30] and um yeah I think before jumping in in doing it in the core I thought maybe we can try to do that with some serverless
[14:39] function so try to build that with serverless function and have kind of like a custom solution that does
[14:48] that um yeah I'm not maybe I should also mention that
[14:56] the since it's a recurring G the idea is like that something we we we develop together during a during a
[15:05] during a a live stream can be finished another week and maybe we're going to build some stuff that that uh that least a bit
[15:13] more and uh yeah I'm saying that because there is a chance that we we don't we don't manage to do that within the hour
[15:20] but yeah we'll see so um what we cannot do
[15:30] to get started I guess we can create like um like um a simple app right and
[15:38] uh maybe since we going to publish that on the web maybe we can add that to the
[15:46] example report of Juno that sounds not too bad
[15:52] so in the example here we going to that's going to be server L function
[16:00] right so maybe we're going to put that let's put it in
[16:07] rest yeah let's do that so I'm going to close this and close
[16:20] that and go in the okay so let's
[16:31] start the new app so for those you have never seen it here you have like the the command to scaold the new
[16:41] app yeah let's graub the most recent one
[16:47] and we can call that one Json yeah it's not too bad don't have a
[16:56] good idea right now so yeah yeah and we want to use an
[17:04] application and yeah let's uh let's take it easy and
[17:12] to F and I'm going to use the example because I know that that the example already persist data in the in the back
[17:21] end and I don't want to gab action and I want to deploy Lo develop
[17:28] locally
[17:31] [Music]
[17:33] and yes all right so since I going to develop locally I
[17:40] know I going to use Docker so I can start that right
[18:10] lovely what's in it we have the new repository that's
[18:21] good will maybe do
[18:32] right all right we are good
[18:40] and add all the
[18:54] stuff yeah I'm not really creative in terms of naming
[19:01] today and that's the one so we can
[19:07] [Music]
[19:20] already all right um good so at this point if
[19:29] I start the back end and start the
[19:46] application M that's correct I was developing something else so here we
[19:53] are there just going to wait for the back end
[20:03] I hope video and audio quality are all right by the way if if not please scream
[20:23] again yeah I cleaned my my Docker State recently so that's why we have to pull the
[20:35] theage okay
[20:44] doy cool awesome thanks so yeah it started and I think
[20:53] now it deploys the ICP Ledger and so on the ICP index internet the satellites and now I should do the
[21:01] configuration yeah and we are good so here I can sign in create an authentication and I got all
[21:09] my setup that should be
[21:11] [Music]
[21:16] ready I think so yeah and I can enter stuff okay so yeah it works out so I was
[21:26] thinking is no in that simple rep we we can enter entry so what maybe what we can do maybe
[21:34] since our challenge is to expose data on HTTP as a Json file maybe we
[21:44] can yeah we can try to have like one Json that contains all this entry maybe you can think that this example app is
[21:52] kind of like a I don't know it's like that's our that's our admin view
[22:00] right and and and and and we have kind of like a making the data public is our
[22:07] is our goal that's maybe that's our scenario so
[22:13] [Music]
[22:15] to to make this happen we want to use serverless function so to build those serverless function we
[22:24] need to to supercharge the the smart contract so what we're going to do we going
[22:32] to by the way just to say that should be documented I guess so if you go to
[22:40] build function you have hold this command and explanation and so on and Dev eject
[22:48] should be there yeah exactly so what we do is we we eject the the the smart contract
[22:56] and now I going to have to use St because it becomes rust
[23:05] right so here know I have a satellites you see
[23:17] and in that satellites so that
[23:25] was that was the text and E are just going
[23:35] to commit the file so so that I have always like a I like to commit the initial files file because then it's
[23:43] always easier to come back backwards if if I screw something while while developing like going back in time like
[23:52] with a clean first first first commit um
[23:59] oh what's that I'm going to take that too so that's the lock file similar to the package package lock
[24:09] right all right
[24:16] so okay all right so if I take this I also going to zoom
[24:26] right okay all right okay so
[24:35] here in that in that
[24:42] um satellites we just have like this asynchronous Hooks and synchronous
[24:50] assertion that we can we can we can we can tweak right so if we if we check
[24:57] briefly it was is like we save data with the set dock from our JavaScript and this one going to call the the hooks
[25:05] where we we we want to do stuff so basically if
[25:12] we what we want to do is we have the the front end client here
[25:21] we're going to call like uh set document right and the set
[25:28] documents calls the the smart contract with here going to save the the document
[25:35] and going to answer but at the same time that it does that I also want I don't know this one to can I do
[25:44] that yeah I also want it to call it in so that here we can do
[25:55] like we can generate the Json file that's kind of the the ID I'm
[26:03] really good at doing Shima you see so all right
[26:11] so let's try to do that so first of all I want to check if that calls works so
[26:19] what I going to do is here I just going to
[26:29] enter ero let's let's yeah small steps so now that this works I going to that
[26:38] will take some times because he going to needs to fetch some some dependencies I guess but what he going to do it's going
[26:46] to build that new version of the of the the smart contract and once it's updated it will it should
[26:54] update the the the things but yeah so we're not going to wait too
[27:02] much I'm going to try to see if anyone saying something no so let's do that and
[27:11] while he's doing that we already going to start
[27:17] defining our types
[27:26] so if we H yeah my machine is super slow right
[27:34] like really slow
[27:42] whoa I'm glad I've got to MK M2
[27:55] so you see that's the from the Java script s that the note I'm I'm saving so we are saving
[28:03] like a text and an optional URL F so that's the type we want to redefine in
[28:11] our back end because the back end is type once we we begin to do some serverless
[28:17] function so just going to check if that stuff yeah slowly slowly yeah it's the
[28:24] first time we we you start but after it's co so let me close that one to have also
[28:34] all other examples in the same
[28:47] workpace yeah yeah because PR is I'm not as fluent as
[28:54] rest as am I in JavaScript have to say so I always need to pick a bit some examples I've got there and there to to
[29:02] find so yeah all right
[29:09] so here I think I got an example of
[29:15] types right so doesn't matter I just going to stick that
[29:24] and all right so we says
[29:33] that we have a text right
[29:41] and an URL which is optional
[29:47] and we need third to disiz that
[29:55] [Music]
[29:56] yeah looks like I really need to to f all this crates to bring back my my my computer to life it's like it's loading
[30:13] everywhere you're almost there come on
[30:29] all right I guess streaming doesn't
[30:45] help come
[30:55] on yeah didn't
[31:12] all right okay just going to is it better no
[31:23] here it's indexing I love it
[31:42] come on
[31:50] ol yeah if there is like a bug after waiting I'm going to cry
[32:07] ah thanks for asking yeah um right now I'm building old by myself but
[32:15] um uh have contact with freelancer friends of mine in the network for
[32:23] example with everything that comes to design I I I I go to my friends DJ um there was a freelancer that helped
[32:33] to to to do some stuff on the on the website and um right now yeah maybe I
[32:41] never never shared that yet but my friend Benjamin who happen to be in the call too gonna help Juno with the
[32:50] marketing and everything around it within the next three months so yeah it works like that right
[32:58] now but um the the idea is also
[33:05] to to yeah I kind of like I don't want to build that alone anymore kind of if I
[33:12] can say that that way and I also want to do not not just to be a side project but kind of to become
[33:21] like a real Community effort and so on so that's why I want to my target is to try to prop the SNS within the yeah
[33:31] let's say next two three months or something like that and then if it if it works that will be yeah you know like
[33:38] then it becomes a dow and then you have contributors and so on and yeah it will be like really
[33:48] fun so go back to the to the the crate you see here it has
[33:56] generated the files and here if I come here the the the the back end of Juno is the local back end automatic detects
[34:05] when something is new and install that for you so it has been done so if I go back here
[34:13] and add an entry I should see uh you see here we see our hello
[34:20] world so yeah oh that's a that's a good first step right so I just going to delete that one
[34:28] so what we want to do now that's actually really close to this
[34:36] example except the end so I I just going to going to follow along so it's not a person it's a note
[34:46] so here we're going to say let's go and E so and it's not going to beable
[34:55] so what we do I need those two function and I explain
[35:04] okay all right so I have that here we are
[35:12] good what we do is on that function we reive an object a
[35:21] context and I cannot show you because for some reason hust Rover doesn't don't resolve
[35:29] stuff which is a bit weird so let's try to start it again
[35:39] since c yeah oh yeah you see we have colors
[35:52] now yeah so that context we got the hook
[36:01] context and in that hook I get the color that call it the function originally and
[36:09] the data within that that that things and in for a
[36:17] document I get which collection was called I get which key was was was used and the data and if we check the data
[36:25] the data is a docup set because we get optionally the document that existed before and the document that existed
[36:32] that exist after so so that way we can kind of make lots of stuff but here we are interested is the document after
[36:41] right because what we want to do is to build the Json file for what we generate so we get the context data data it's not
[36:50] super name but maybe you can find that somewhere and and we're going to have it and we use
[36:58] decode dog data because as you may know it's like all the the the data of of Juno are are are
[37:07] um are encoded as blob as bites in the in the
[37:16] in the in the smart contract so what we do here we basically take this data and we transform
[37:23] those to structured value using under the wood
[37:29] it's just deserialize and serialize to Json just going to take one
[37:36] question oh yeah one like I mean like that's the plan it's like in my opinion Juno should or must
[37:45] becomes a dow because like I always provide or Juno always provid the satellites and I send
[37:55] code and then you get a wasm and then then then you upgrade your your smart contract and you're like yeah yeah super it works everything is based on trust
[38:03] and of course you can you can trust me for sure but somehow I think and it would be make way more sense if there
[38:12] would be a governance that can review this proposals and say yeah that that that that wasm that is sent to the
[38:19] developer is definitely legit so yeah that's why I think it it needs a Down
[38:30] um right so here we have the data okay
[38:38] okay I'm not even sure that we need to do that because basically I'm trying to
[38:46] decode something yeah anyway let's let's let's
[38:54] go with the flow and I'm not sure about the solution so we're going to have
[39:00] to to to find out
[39:09] um let me two seconds blah blah blah that's for a set
[39:19] but that's not what we want we don't want to do that so here
[39:26] what basically what we want here we want to build a Json file and then we
[39:35] want to upload the Json file to the memory so that it
[39:45] becomes available on the web right so here I'm going to put that but that's
[39:53] not the one I want to use we want to
[39:59] [Music]
[40:07] use so we want to use so G it's not the document we want
[40:15] to get Chun set Chun H that's a neat trick
[40:27] H interesting so it looks like we actually don't
[40:34] have the function exposed
[40:42] to sa a document uhuh yeah that was really a good good idea to to make that
[40:48] example so here I'm I'm opening the the source code of Juno right and
[40:57] exposing a Json file is is similar to to to setting up an alternative origin so
[41:05] we can have a look how I do that right so here if we go to the
[41:14] storage somewhere we should have alternative
[41:25] origin and blah blah blah
[41:34] here here probably so update alternative you see here I've got a function that does upload
[41:42] assets and here what it does it takes the assets and it does
[41:51] that and then it upates the CR time because
[42:01] uhhuh so it means that
[42:09] e we need the function inser set
[42:19] right okay that's interesting
[42:40] all right I'll try to explain what I'm looking for right so here we have all data Regin the
[42:47] strategy and this one at least it's complicated enough Okay so
[42:58] if we go back to to our example here I know we can build the
[43:08] Json file here that's no problem I know I have the data I know I
[43:15] can find other documents that's not an issue where I'm currently limited is the
[43:23] fact that here I would need something like that
[43:31] upload or set the Json file directly something like that and that doesn't
[43:38] exist yet so yeah we can actually try to build it I would
[43:49] say uh decode data transform a blob into an object of type note exactly uh one
[43:56] that's that's that's what it does so if if I if I if I take
[44:06] um in that's kind of if that would be JavaScript that would be cons data json.
[44:15] pass this basically except that that's not a string that's by AR but that's basically
[44:22] what we are doing here and here then the data is of types note and and and contrary if I want to
[44:32] you see if I want to to save back
[44:40] something I'm going to do encode so basically I manipulate the data I do
[44:47] encode and then I see I can show you actually doesn't matter so let's say that here we have our note
[44:56] and I can modify modify my note okay and what I want to do
[45:04] is I want to take the note and update the text by
[45:13] saying checked okay so what I do is
[45:21] here I take the text and I add the work checked Dot and I set that back to the
[45:28] to the text then I encode
[45:39] back the node that we have manipulated to a b aray
[45:47] okay and then I want to save that back to the to the to the to the satellite so what I
[45:56] have to do I have to take that piece of code which does the following it sets
[46:04] what ah nice it's not up to date it sets the data here the description I reuse the same description and here I also use
[46:14] the same version because you know there is that that that checks that that checks that only the
[46:22] current version can be updated and so on and
[46:27] [Music]
[46:29] then I do I save that in the so that's the function all right so
[46:38] if I build this should be faster this time
[46:47] yeah right so it
[46:54] deploys all right and here you see if I said hello and
[47:04] dra here I got hello one 123 checked
[47:11] because here hello one two three then did hello one two3 checked and then set
[47:20] okay and and basically what we want to do here it's kind of we don't want to manipulate that we want to generate a
[47:28] Json here and instead of saying in the dog we want to save that in the in the in the the storage hope hope that makes
[47:38] sense all right so um we still have 10 minutes so I think we're going to spend maybe like
[47:46] two or three minutes just trying to figure out if I find that uh that uh that set asset
[47:52] stuff and then and then maybe we can discuss is the next iteration right
[48:02] so uh yeah we were in Jal so we saw that we use that set doto
[48:11] agree and here that St do store is exposed so we have delet do store delet store
[48:20] delect store store blah blah the loggers blah blah cont set store letter set St
[48:28] no that's not what I'm looking for okay so I'm really looking for a function that allows me to upload that
[48:38] file so I really need something that
[48:46] does so that's my key and Ah that's the one we
[48:53] want that's the one we want here ass TW content
[49:02] exactly I don't know why ah yeah that's really nice okay so where are we we are
[49:11] in storage and that stuff is exposed
[49:19] yeah so what we what I going to have to do is you see that comes from a utility
[49:27] no am in storage so what we going to have to do is take that function in the satellites
[49:36] code and expose it so that me as the developer of the serverless function I can ultimately come here and
[49:45] [Music]
[49:47] say that and then here I going to pass my asset and here I going to say uh Full Pass just s code I going to
[49:57] that's going to be my my file Json you know and here I going to
[50:06] have like content for example and that's going to be the Json data for the
[50:14] no okay yeah all right sounds good so it's a bit short so I don't
[50:24] think I'm going to start that today uh let's do that either I manag
[50:30] to do that a bit this week otherwise I would say that's the going to be the goal for next Juno live that we try to
[50:39] implement that within Juno and as validation we try to use it here opas
[50:47] code um for for other um iteration I also want
[50:57] to say that the idea of this stream is also to to to support each other so if anyone has an ID or a problem that we
[51:06] should discuss during that call uh I'm more happy to do so you know that you can always reach me out either
[51:14] on Twitter Discord or open chat and uh beside that I was thinking
[51:22] that maybe one of the things we can also try to build but that that that can take some T is you know like in in Juno you
[51:31] have that Ming in place that send you an email uh each time um each time your
[51:39] Cycles are done and stuff so I was thinking that maybe we can also try to to to build one day that that kind of uh
[51:47] that kind of example where where we have like a web to back and that send some email or something and yeah I was thinking that
[51:56] we can do that mon every Monday at the same time like uh at 3 3 p.m. looks kind
[52:02] of cool um I don't know if I if I will manage to to keep the pace like uh
[52:09] Forever on every Monday but I mean we can we can try a bit and see where it
[52:17] goes all right so yeah like I said we just Tred to build stuff and we weate from there uh I
[52:27] hope it was uh it was cool enough and uh yeah so there is no other
[52:36] question to soon and enjoy your day evening or
[52:43] whatever bye-bye
