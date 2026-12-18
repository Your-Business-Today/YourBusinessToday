---
videoId: EoyP_KsSW_I
title: Juno Live 10
streamed: Streamed live on 16 Sept 2024
url: https://www.youtube.com/watch?v=EoyP_KsSW_I
---
[0:05] hey everybody I hope you are doing
[0:12] fine this is already the 10 episode of JAL life so it's been 10 Monday this one
[0:21] where I was three stre me uh where we have this live chat as
[0:29] always I hope that I don't have technical issue and everybody this work fine that the stream
[0:37] is live that the sound is up and uh yeah
[0:43] so today we going to continue to Deep dive
[0:49] into the serverless function uh with our
[0:55] um do the like d that we are building
[1:01] but before jumping into that I wanted to show you an improvement that I developed
[1:09] in the the tooling last week so until today it has always been or it
[1:17] has always been since this year it's possible to to implement those serverless function and in those
[1:24] serverless function you have like the hooks like uh as we are using like the
[1:31] onset hook and so on and so on but you couldn't generate your own
[1:38] function like your own public endpoint and it's not like you couldn't it's just like you could but then
[1:47] the the the developer experience was cumberstone because it was not implemented by by Juno so yeah I did
[1:57] that and I kind of pump about the way it works so let me show
[2:03] you so we have our project here the you know like the demo application so I going to start
[2:12] it okay that's our app right and let's just say that I want to add like some end
[2:21] point to that just say hello or whatever doesn't matter so I go in my rest editor
[2:31] and I going to zoom right and I go to our satellites like the
[2:41] where we have the serverless function right and let's say that here I want to add a new end point so just one that
[2:49] does hello so we're going to declare a query that's standard on the I and we say it's
[2:58] going to be called hello doesn't take a parameter return a
[3:04] string and it return word well let's let's do better let's
[3:11] say here we say we get we give a text as
[3:17] parameter and this one return hello with the text
[3:26] okay good okay so now generally what you do on the IC you build and then you generate your types and whatever and
[3:34] stuff so here let me just show you what we're going to do you go to
[3:40] your console and you build the Fister as you know it builds the
[3:48] satellites with your function and it also Auto live reload the the the back
[3:55] end the replica and now that it's done what we're going to do is we just go in our public route like in
[4:04] our code and here let me add console log the function was called hello right
[4:11] so we're going to import hello and we say David tick and here we go here
[4:19] and and I got an error because I need first to install the last version of
[4:27] Juno which I did not do here because I literally updated my dependency before
[4:35] starting the live so to second we need to update this
[4:46] one all
[4:56] right let's do like that I got some issue but we're just going to go quick
[5:03] for the demo so here I got 27 right and
[5:11] now oh life is hard sometimes all right you see hello David
[5:21] and that's it so I have updated my CLI updated the library to have the last tooling as always but you see the thing
[5:29] is like whatever I going to write here now for function let's do
[5:43] update I can pass parameter or not and then I can also return result that doesn't matter that can be an object too
[5:51] like if I want to have like a let's take that for example
[6:01] let's say that my strict is called second doesn't matter right and contains I don't know like a
[6:10] Boolean all right and here we return this or an error doesn't really matter and here we
[6:17] just going to return return a
[6:25] success okay just for test and you see again here I go I
[6:33] do I build ah it's because I have to import
[6:40] this
[6:51] sorry oh on De type
[7:01] okay and then I go in my front end code and here I do console log
[7:09] with that was second example I think right no what was yeah so second
[7:19] example and I should get the value here you see it's an
[7:27] update call so I get the result and so on and it's all typed and if I take that in a const to check
[7:39] typescript you see that here I can go there and here I going to have the result with the
[7:46] types and so on and I can also had like lots of
[7:53] parameter for example I don't know like
[8:02] etc etc which can be object to and so on and
[8:09] every time you do that like your IPI is is automatically generated and if we if we have a look to what is generated is
[8:17] you see here you have a declaration folder that was created and in that folder we have the typical file
[8:25] generated on the I which are the D file and here we have an IPI that is by
[8:32] the way here you see it's already failing because I have to pass two
[8:39] param and this old file here is
[8:48] automatically generated so every time you're going to have a new function it will creat a new export Cons with the type then generate
[8:57] all the parameter return the type use automatically an actor means that you you you don't have to care about
[9:05] Identity or whatever sign in it's all it you know it works out of the box and that's
[9:12] it so it's kind of nice I mean of course I'm B since I implemented it but uh yeah I hope you
[9:22] also find that it's kind of Handy and um it's not yet documented I think
[9:29] generally speaking all the the serverless function feature we have implemented recently in
[9:35] this Monday live stream have not yet been imp documented but uh yeah
[9:43] particularly if the if the SNS Dow pass then I think we're going to have
[9:50] to add all the examples in for of stand Lo example document that on the website
[9:57] or on guub but at least it should you should find that through the website we should also add all this function that
[10:04] that we are adding right okay so uh let's do just a cleanup because we
[10:11] don't want to have everything so I just going to keep a simple example
[10:21] here I going to remove this to clean up all right I'm going to generate the
[10:29] types and here in the we don't need that some
[10:35] [Music]
[10:36] more yes super and here I will clean up also the the ya to just have the hello
[10:45] world remove this okay and let's let's make a a pull request for that which is
[10:55] Auto auto IPI I don't know what you call that
[11:08] okay don't no ah making the pool request make me
[11:18] thinks that maybe some someday like in a in a future uh Monday call we can maybe have a look or you can create a CI that
[11:27] use Juno Docker as as as backend to run your 0 test it's something I do quite often nowadays and even even when I work
[11:35] for my clients and uh yeah it's it's just a few lines of code so we can set up that in a in a
[11:43] call so maybe we should do that all right okay
[11:59] if there is no question so far as always you can ping me anytime
[12:05] um I've also implementing something new this weekend so that you know I I've got
[12:12] that D proposal. networks which is used to create motion proposal or any types
[12:19] of proposal I I basically need and
[12:22] [Music]
[12:24] um am I locked yes so can C proposal and so on but we can have that another
[12:31] another day but so far there there were no no no option to to delete your own
[12:38] proposal so so this weekend I added the the the this option that you can come here
[12:47] and then here you can delete your your your proposal and I made all that that steps where I first
[12:55] implemented it in in the front end and then I started reimplementing few parts with serverless
[13:03] function uh therefore I had the idea that we can do something similar to here
[13:10] with our Juno calendar things okay because actually if I sign up
[13:19] here maybe maybe not yes if I go to the dashboard I have a delete button that
[13:29] those nothing right so let's Implement that
[13:37] right okay all right so let's say we right now we just want
[13:45] to implement it with the front end so we search where we have that button I guess
[13:53] it's delete yes and here are going to need a non Clicker
[13:59] [Music]
[14:02] and here I going to have like a function we delete stuff right
[14:13] um did they have a clean architecture not really just we just we just do stuff okay
[14:20] so do I have yeah I have the dock so I want to delete that
[14:27] dock so going to do U delete Dock and if I
[14:36] need the dock which I have and I need the collection which is notes I think
[14:46] no events okay and then I guess that
[14:53] once is deleted we want to reload everything or I don't know how that apps
[15:01] works anymore you know like reload all the stuff so do we have that somewhere you events login
[15:09] dashboard here we do list and list do that blah blah blah ah we have example
[15:18] reload and this is triggering nowhere
[15:24] so I going to copy that where do I have that I
[15:31] guess propos Network I got that okay someone you sometimes you you
[15:40] use a store and so on and Global store but here just for for for Simplicity what we
[15:47] do is basically we Emit and E we have to pass a
[15:54] [Music]
[15:56] parameter which is the message it's called example reload so we dispatch an event on the
[16:03] document and in our dashboard I think it is we have a
[16:11] spelt spelt listener on the on the whole window that listen to this event and if
[16:17] it dis happen it just going to reload all the document like yeah I mean
[16:25] disable if we Implement that in a real app but yeah we are just in a test so if I delete this one here
[16:34] no you see it disappear do we already have like a buzzy spinner or
[16:42] something when I when I do here not really yeah okay
[16:50] so alert answer all
[16:58] we got the toast I guess no does that work aler
[17:13] store yeah where do I set that stuff nowhere come
[17:20] on oh here so set yeah let's just do that so that we
[17:28] see that's not super but yeah right let's
[17:34] see docu document deleted all right so now if I go here and I delete it's not
[17:43] perfect but at least at some point should have this
[17:53] and yes it worked out it was ugly but it worked out here huh
[18:00] okay right so we got our
[18:11] delete great
[18:22] no let's assume that when there are few answer like here we have like one answer
[18:29] you know like we did that commit we we want to delete the answers too maybe it's not what we want in in a real life
[18:37] application maybe there is a status but in that case we want to delete those so those answer are saved in another
[18:46] collection right so we have I think the answer in a collection answer and the
[18:55] answers are added with the event as a description right
[19:06] so if we want to delete those from our frontend what we're going to do
[19:12] is we're going to search for the answers
[19:19] list docks I guess ah but then we don't have the answers right we just have
[19:26] their ID H but let's do it then we see overb it is that's a good good point or maybe it works
[19:34] anyway um so collection was answers right and then we search with a filter
[19:41] on I think it's a matcher on the description which would be our event doc. key
[19:50] right and if I do that I should get a list of answers
[19:56] here okay I just going to C mment dot comment right let's put
[20:05] e okay super so if I click here yes I have like the
[20:14] items okay so we want to delete those as well so
[20:20] either we do a loop or we do or we or we do a loop and we delete all or what we
[20:28] can do do is we can do a delete money docs I think yes where we pass the docs
[20:36] which is an array and in the docs we want first to delect all this answer so we're going to
[20:44] do answers do map I no it's
[20:50] items items do map here I got a doc and I want to map doc to collection
[20:59] answers and Doc right what what does not
[21:10] work that's a dock right itms
[21:17] return what collection string that do is not
[21:26] ah yeah I should spread it and once it's done I want
[21:38] to delete also the document all right
[21:45] so if I do that I should delete all the answers if there are some and
[21:54] then delete the event so yeah that should work all right work it out
[22:05] so it's cool to Sol extension but it it has pros and cons right
[22:15] because here we have to do a list but the list is pin so maybe I don't have all of those and then also like a
[22:23] request can only be 2 Mega so maybe like spreading all the the documents like going to be more than 2 Mega but on the
[22:31] other side list is cheap because it's a query so yeah has pros and cons
[22:39] but one cons that I can think of is like having the data in sync it's
[22:46] like it still always think that when you do something from the front end is kind of like the best yes scenario but I
[22:54] don't know if something go sideway and this kind of things and maybe it would be nice
[23:02] to just delete the dock and actually let the backend smart contract do the job and clean
[23:11] up those uh those um those answer
[23:19] and another thing which can maybe be interesting is if you delete an answer maybe you say
[23:30] yeah but I don't or delete an event let's say maybe you want to add an assertion that say yeah you don't have
[23:37] the right to delete the event because they are still answer or the contrary you don't have the right to delete an answer because you know what I mean like
[23:45] having like a not an effect but like having a a prev validation to a to a dation so that's the the two things I
[23:53] implemented in proposal. networks and it's what we what I suggest that we try to implement
[24:02] today okay right
[24:09] so before we get there I I also did something else in in proposal. networks
[24:17] this weekend you see here in the in our library
[24:26] now smart contract yes we have implemented some jobs here but there is that function that does nothing this one nether this one Nether
[24:35] and so on and so on and that's because when we get the template you not just add all functions so that you know that they exist and and so on
[24:44] but actually we can clean up that and just have what we need to to make a bit things more
[24:51] readable so what we can do is I'm open
[24:58] proposal Network so that I have like the the snippet all right so what we're going to
[25:08] do is we go in our cargo Tel here ah and it's is similar to that actually so on the Juno satellite what
[25:18] we're going to do is instead of having just the version we pass an object and we say okay the version is this and then
[25:26] we say okay we don't want the default features and we only want the only one
[25:36] we have implemented right now it's onset doct right so here we
[25:44] say we only want this one that way in my library I can come
[25:51] here and I can just pin that so that's a bit more
[26:01] uh yeah it's a bit more readable right and if I
[26:09] build should still work because if I don't disable default and just remove a function then the build going to say hey
[26:17] pay attention that's that's not what you want I think like actually we can try
[26:22] that's a good point like if I do that and go in the lib here and here I just
[26:32] delete this function for example remove the import and then try to
[26:41] build it should complains right yes you see they say ah that stuff doesn't
[26:49] exist so we should I don't know if it's good or not but that's that's how it
[26:57] works all right so here let's commit that
[27:06] default all right oh I forgot to zoom
[27:14] here sorry for that okay and uh I'm going to sync the
[27:22] branch super and here I will switch back to the
[27:29] delete delete documents and just going to pull right okay so
[27:37] now let's Implement an assertion as an example that says you
[27:45] don't have the right to
[27:47] [Music]
[27:49] delete an event if that even contains answer okay
[27:59] so to do that we going to implement a ner delete dock
[28:06] okay so I go in the cargot tel and then I say okay we also want
[28:14] that read I take the snippet here and I go in
[28:21] my library and I put it here and
[28:28] import that I going to import this all right so we don't
[28:35] want an events to be deletable if they are answer which means that we can also
[28:44] just run that assertion on the collection event so here what we can do we can
[28:53] scope as you know we can scope to which collection so we just on the events
[29:00] right and uh I going to create a modular assertion because that's going to be a bit more
[29:08] clean right assert and here what we want to do is
[29:15] assert no answer okay and I going to use this
[29:24] here and I will return as e okay or an
[29:31] error and what we going to do is
[29:38] H didn't we add a function to count I think so
[29:45] no how do we do that oh we already have a count answer function
[29:54] here I guess we can use that oh yeah it used the count do store we
[30:01] have implemented recently so cool so here let's let count equals count
[30:11] answer okay and here we need to pass the event key so we're going to pass
[30:20] context so in the context I get I get I get the collection the key
[30:28] and I get the current document within the within the memory and the the the
[30:35] payload of of what's passed from the front end so but here what we say we need the key I see that I have the key
[30:45] key key
[30:54] wrong what to a come on
[31:00] so okay sorry for that data key super and this
[31:10] except that and here we don't to
[31:18] do if count we going even bigger yeah that was French
[31:26] sorry if count bigger than zero then it's an error
[31:33] um events has answers maybe we can even go fancy and say
[31:41] event as X answers and here we want to put the
[31:51] count else o okay right
[31:59] and so we going
[32:09] to text okay sounds good so if I
[32:26] build uh where did I that's unrelated but it me
[32:36] okay okay so if we go to the front end what we going to do is here I will come
[32:44] on that that way we we on purpose don't delete the answer right
[32:51] so comment this okay so
[32:59] so much example
[33:09] so okay so here I have two answers right so now if I delete I should get an
[33:18] error yes beautiful but that's not the error
[33:26] accepted because it does return theor do I get the P what do I
[33:35] get promise void I guess I just get a general error I don't have the detail which is a bit annoying maybe that's
[33:42] something we can we can improve in the future
[33:47] right let me try with just a a delete
[34:03] collection events do like
[34:18] this interesting
[34:25] okay I don't know
[34:34] so maybe I have mistyped that in the code but anyway we see that it works if
[34:41] here for example I would return
[34:51] okay ah I'm dumb it's maybe just because I don't I don't catch the in my front
[34:59] end anyway if I delete here it going to go through yeah super so let's do that
[35:06] again and here I build and
[35:21] here not sure really it's maybe maybe something missing anyway
[35:33] so let's
[35:44] look not better maybe something that I should pop maybe that should say that
[35:51] maybe the the message is not well sent back anyway we have our assertion
[35:59] and what's interesting to know is that this assertion
[36:06] happens before the the actual update so when you do like a a delete dock or an insert dock then if there is an
[36:14] assertion the the satellites will call first the assertion and then do the change so it's not like something that does a roll back or whatever and change
[36:23] just it it's like really like we SE the same call it's synchronous unlike the hooks which are asynchronous and started
[36:31] afterwards okay super cool so let
[36:42] [Music]
[36:43] that okay SE all right
[36:51] and no I was saying that it's cool to do that with a Del man dos but maybe we
[36:59] want to do that in the back end so what we do is we
[37:09] want to delete the answers when an
[37:20] event uh how you going to do that yeah but then our check going to be I want to delete the
[37:28] answers when I delete an event but of course here then this is kind of the contrary of what I want to implement now
[37:36] because here I want to here with this allow deleting a document if there is no answer so we're going to have to change
[37:44] that so here let's say that it's actually answers and
[37:53] assert assert no events and here we GNA
[38:01] do so now what I want to do is I don't have the right to to delete an answer if an exent exist
[38:11] just the contrary so I got the key so I going to do
[38:19] let event get Dock Store which is me
[38:28] the smart contract so I'm a manager I want to query The Collection events and I
[38:37] want to query that particular key right two string maybe yes and here what
[38:48] we do is oh if there is an error we bubble it and here what we do
[38:54] is match event oh
[39:01] let some if event is
[39:09] none then it's fine okay but if they is still an event then
[39:18] we're going to throw an error and we're going to say answers
[39:29] um uh event
[39:37] okay but you see it goes It goes yeah one way and another it works
[39:44] right okay so here we just do if there is an answer if someone would try to delete an answer then you would check if
[39:52] the event still exist and if the event still exist would say oh no no no no no you cannot delete that because the
[40:01] answer has still an event okay and now what we want to do
[40:11] finally we want to implement on delet Doc
[40:18] right so here and we want to implement this
[40:30] so here likewise I had it there and here now we say that we want
[40:37] to start it when a document in the collection events is deleted so when an event is deleted we check if there there
[40:46] are answer and if there are answers then we we we delete those answer kind of like a cleanup
[40:55] so let's create a module and here we're going to
[41:05] do Cube FN delete answers here we take this we going to
[41:14] result or right or a string super
[41:23] so leave here we're going to do t t t T context t t
[41:30] t awesome so here we're going to check if there are answers which is
[41:37] basically that's a get dog store so we going to do uh we're going to do our releas dock
[41:46] here I guess is there another
[41:55] way no I guess we can do that yeah list we have list now
[42:04] here get
[42:13] so is it is it list Dock Store okay let's do that but we already had that
[42:20] that that things once in one of our Juno C no
[42:28] maybe we have that in the examples it just I'm that lazy and I just want to to copy a piece of code H
[42:36] that's weird anyway I sure that we already used that
[42:42] but so let
[42:51] answers all right so what do we need to know color so that's
[42:58] us manager I guess collection and filter oh yes of course we don't to need the list
[43:06] PS so so in the
[43:14] answers and we need the filter what
[43:23] does non order no match uh yeah we need one right so here
[43:33] we need a list matcher going
[43:41] sum and here we going to get key doesn't matter description here going to be our context. dat.
[43:49] key and created at we don't care updated at we don't care and we have owner we don't care
[43:59] neither and E we just need to guess clone or
[44:05] string should I should I should someday have a clean up of this uh of those
[44:14] types what ah sorry for that
[44:21] St cannot move clone how we good no still not
[44:29] good option
[44:46] string okay and E we are and E I think we pass
[44:52] the filter here all right
[45:04] so okay so if we get answers we going to need to iterate on
[45:13] those so do I have like maybe an example of four or something
[45:23] here have I'm really lame like don't have that delete Del
[45:32] do no all right so um for what what do yeah what does
[45:43] that for for answer in answers I guess is that
[45:55] correct uh least result okay and in list result what do we have
[46:03] items okay so in itms we got key and dock so here we want
[46:13] key we don't care about the dock we do care oh that's a good point maybe we
[46:22] care and so now for each of those we want to
[46:29] delete the document so we're going to do a delete dock star I guess
[46:38] yes that collection right and what do we want to give we
[46:45] need to give the key and an object for delation so the key is key right and
[46:53] here we need to make so it's a partial uh it's a partial document because when
[47:00] you update from the front end you don't have to pass everything so it's going to
[47:06] be let how that work Del dock Del
[47:12] do you see that just it's basically just the version maybe in the future there will be more but right now it's just that so Del do up version T doc.
[47:25] version bambo oh yeah all right we got it so if we
[47:36] check when a document in the collection event is deleted this one should kick as synchronously then we get the key we
[47:45] search for all the answers and if they are answer we itat unknown days and then we just delete one
[47:54] after the other so let's put a print
[48:11] here and we going to put a key right and here I guess you're going to complain because this one is not
[48:20] copied so
[48:33] all right funny I still have lots of lots of console out so here we are cool we have
[48:42] an answer so if I delete this one I should see one time that that that
[48:49] delete answer maybe beautiful yeah it worked out that's
[48:59] super so let's try to have like two and three in that uh in one
[49:08] stuff so here we should see two delete answer in the console log
[49:16] nice yeah so that works out
[49:28] okay that's it so what you have what did we do today so first we have seen that uh new
[49:37] features that if you do a if you add your own endpoint you build and once it's build you can just go in your front
[49:46] end code and in your frontend you don't have to know anything about whatever actor did whatever stuff you just call
[49:55] your function and it works out of the box and we have written
[50:03] some assertion that are run before something change in your smart
[50:11] contract and in that assertion what we did we did like some checks for example get do store and if it's fine then we
[50:20] return okay otherwise an error and if there is an error then nothing happens and we also implemented a hook
[50:30] that no it's funny that here so here I list some documents
[50:40] within that hook and then for each hook I delete
[50:47] to not too bad for 45 minutes of of live
[50:54] stream all right so I think we going to call it Monday or
[51:01] Monday live stream um thanks for joining if you have question you can ping me or anytime as
[51:10] always and uh next Monday if everything goes
[51:18] well if everything is clear I suggest that next Monday instead of coding we
[51:28] actually propose or create the proposal to transform Juno into da through
[51:37] SNS I've implemented support to create proposal in in proposal. networks but there are
[51:44] two things to do like adding canister this kind of thing so we can review that and submit the proposal together that
[51:51] will be fun right so thanks for
[52:00] joining enjoy your week and uh yeah speak soon
