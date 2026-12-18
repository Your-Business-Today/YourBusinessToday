---
videoId: 5IATTvOcvU4
title: Juno Live 17
streamed: Streamed live on 25 Nov 2024
url: https://www.youtube.com/watch?v=5IATTvOcvU4
---
[0:00] in this new episode of youo Live um yeah just checking if we are live and
[0:08] if the sound is all right uh speaking of sound I need to improve that I going to
[0:16] have a look this week so that in next episode it will be fortunately a bit better but uh yeah in why
[0:26] let's have a look at today's session so before continuing
[0:34] to before continuing to work on our um cample H and pagination I just wanted to
[0:42] have a quick look at what uh I've built last week so first things I'm working on
[0:49] the on supporting larger wasm because you know like in the in our demo we are
[0:56] not able currently to upload the wasm because our apps has become more than 2 Mega and uh I just have a bug with the
[1:04] with the one library on the IC so I will need a fix there probably but yeah it's
[1:11] it's almost done on on my side and the other thing that I did is I integrated cycle
[1:19] Express in the console
[1:25] [Music]
[1:27] so o what's happening
[1:39] do I have issue happens
[1:48] so let me switch here let's go here right so if we take for example one
[1:58] of uh of my the lights here oh definitely there is something off so if I take one of my
[2:06] satellites uh you will see that on the satellites mission control and so on if you go to the to this menu I I've
[2:15] changed a bit the UI know so that we we we better know which part is dedicated to the module and which part is dedicated to the Cycles you have the top
[2:23] up the transfer that was already there but now there is like a buy action and when you do that you are
[2:30] redirected to cycle Express with your module ID prefilled and then you
[2:40] can buy Cycles against dollars basically so for example
[2:48] here if I scan the code then on my phone I will be able to use my master card or whatever but I can also use Apple pay
[2:57] and then I can directly top up the the module which is reallyy and uh
[3:05] yeah so that's a nice nice add on um right so that was it for the small
[3:17] news about what's next so let's continue building our um date picker up right
[3:27] so last week we were working on that uh vagination here so and we struggled a bit or I struggled
[3:37] a bit implemented it like preview was working but was just working on the first page but was not working on the second page so here it works but then if
[3:46] I go further it doesn't work anymore and we we noticed that the issue was due to the fact that so that's our um let's say
[3:56] list of list of of entries right and when we do the pagination we do a a query and we say
[4:05] Okay list dock starting from the very last document and when I do that that I get
[4:13] an answer from the back end and I'm able to to display the new list and when I want to display the
[4:20] next I again I do like a a list from here which give me what comes next but then the issue becomes when I want to go
[4:30] back because to list those I don't have a starting point
[4:38] but if I'm here if I want to display those I should keep track of that
[4:45] starting point so it's kind of like here we can say Okay I I keep the starting
[4:52] points of two before it but then the issue is like if I go back I have this
[5:00] one or do I know that this one here should become that one and so on so it become a bit tricky
[5:08] and we were trying to implement that using two states so
[5:14] like one state or here one States about what was before and one state about what
[5:21] was after so there's two Arrow But ultimately I figured out that we went in the right in the wrong direction
[5:30] and since we want to have next and previous what we can do is we can basically keep track of all
[5:40] those pointers you know let's do like that and say okay so when we list this
[5:46] one here we start from here so we are the key and then we list again those one
[5:57] we had a key we list those one we add a key and then if we want to go back I
[6:04] remove the key if I want to go front you know what I mean so we just like keep track of all the index that way we have
[6:11] the pagination and we can you can say Okay minus one element in the queue or plus one element
[6:21] basically so I hope that makes sense and uh yeah let's do that so
[6:32] all right so what yeah I going to do that every Monday okay now we are good so here I
[6:39] already have a solution but we just going to follow it so instead of having a before and after
[6:47] as I said we're going to keep track of a key which is an array of keys right
[6:57] and not not going to use that and of course no because this is an array and not the
[7:05] single value here we always want when we call our list function to start after
[7:12] the last element in the in the key so here we always want to start with the
[7:18] last one in our queue so to do that I'm going to add like a a small
[7:27] utils it's uh it's a generic function that allows me to to retrieve the last
[7:34] elements in a in an array it's a bit fcy I like it so here I District the elements with the length I took the
[7:42] length minus one and then I got the last element so here we do
[7:52] last start after right and if we find the element I think
[8:02] no let's do that okay I think I'm good let me compare
[8:14] right then of course here what what we were doing is what we were assigning this value after the list and we don't
[8:22] want to do that anymore we just want to process the items
[8:30] but what we want to do is when I click next or I click previous
[8:37] I want to tell if I want to start with this one or if I want to
[8:45] start with that one so what we do is for the previous it's easy we just
[8:53] want to do a start after pop because we want to remove the last element
[8:59] and for the next one I going to copy the code it's going to be
[9:08] faster
[9:12] [Music]
[9:14] Che yes I going to take this
[9:21] so I get the last key of the array
[9:30] interesting and actually I take the last key of the displayed items that means
[9:38] that I take this element here and then I take the
[9:47] key and I District the current list of of of of elements we have and if it's
[9:53] not undefined I add it in the list so I take this one I extract the key and if it's not inde defined I put it here
[10:02] right and then I code list and then the list will start from this one and we will have this
[10:11] result so if everything goes cool here I gotd
[10:17] ISD here I got hello word hello word hello word so here I should have lello word L word that's right and I
[10:25] should have ISD okay and now we have a pagination that
[10:35] works all the time cool
[10:43] so I will merge this
[11:13] and I things I had to add is that we do this that way
[11:22] because our collection has no particular structure so we are us
[11:29] using a random ID for every entries
[11:37] and that's why we have to do all that checking which one is the key go
[11:45] back and forth um of course or if you want to have like
[11:56] um let's say let's say you don't want to to have just previews and next but you want to have like all the buttons for
[12:03] your pagination displayed then you can do that by by adding some sense of structure in your
[12:12] key because in the data store the the key doesn't have to be unique for
[12:19] example if you want to add lots of data with the same key it's
[12:25] possible so for example you can have like key where you use like the public ID of your
[12:33] user and uh maybe a counter of course right now there is
[12:41] no Atomic way oh no direct Atomic way to to other counter so you cannot tell the the back
[12:49] end to generate a counter for you you would have to use for example U um I would I would I would use a a set
[13:00] manone do like like you would do something like um I don't that
[13:15] sorry you would do something like I do some s of code you will do
[13:23] something like get count and then you will do like a a count
[13:31] docs and then when you would enter the the new key you would do something like
[13:37] a wa set Mone docks where you would give I don't remember is that an array or something no it's docks right so you
[13:46] would give something like docks and here you would have like a collection and dock so you will have
[13:55] like your uh that's an array sorry you would have like your real entry like
[14:04] collection data I don't know what you call it and here you would have your data and then you will have something
[14:11] like a like a collection counter and here you would
[14:18] have like a a document that would be your uh your counter right where you increment the value that way if it's
[14:25] already used then uh then you will throw an error and basically here in your data you would
[14:34] have like as a key you would have like user ID plus the counter basically
[14:41] something like that yeah
[14:50] um maybe there are other solution I guess of course you can use serverless
[14:56] function to always specify uh to generate a counter for you um what
[15:06] else you can you can also just say given that the key doesn't have to be unique
[15:13] you can also that's not an issue to say yeah you just do a a wa set Dock
[15:23] and you add your document by saying uh
[15:29] your user ID for example plus what a counter and you don't really care if the
[15:37] value is duplicate or not because since you're going to do some pagination yeah I mean in worst case you're going to have the the the entry
[15:45] twice but it's going to be fine yeah so that's a bit like the the idea of the top of my head right I hope
[15:54] it's helped all right so
[16:02] where do we stand this work out ah the N2 test are still running oh we are we are really
[16:11] serious about the state of of work but yeah the test run already so
[16:20] it's going to be fine all right so where do we stand in our application um
[16:33] got a new identity because it's a bit messy right now I got so much
[16:43] data oh we have the dashboard we can create
[16:56] event we have settings and when I have this I
[17:03] can and take the link right and I can share it to my
[17:09] friends oh yeah that's interesting
[17:17] but oh I should fix that but
[17:25] um once my friends are sub
[17:37] submitted then it will be maybe nice that um as
[17:45] um okay as a friend that want to
[17:52] participate I uh I find the way to sign
[18:01] in and and can save my
[18:08] um my participation I think that would be nice no
[18:16] yeah because otherwise I'm never going to know if it happens or if it doesn't happen so yeah let's do that all right
[18:26] so what do we have we have hoot which is public
[18:35] right and I don't know why iug
[18:46] here blah blah blah and here I get my answer and so so that would be nice
[18:55] that once I answer it
[19:02] I see uh splash screen that says congrats and oh yeah we can probably add
[19:11] some ction right and then oh yeah that's so cool and then then then have to call to
[19:18] action all right so let's do that
[19:25] um first I gonna fix this because that really that make me
[19:32] uh that make me a bit sad so what do we going to do that is it the same it's the
[19:38] same on every page my
[19:50] gosh do I have
[20:01] matter okay so TT white I
[20:11] guess a bit ugly
[20:27] um uh order like that order
[20:34] [Music]
[20:36] solid it's not exactly what we want but
[20:44] and black yeah a bit ugly but doesn't matter
[20:51] Cent so we're going to create a component detail
[21:04] where was I take this
[21:19] here prop so it's going to be TI going to be a snipet all right and
[21:28] cor no yeah and I'm not yet familiar
[21:38] with things so so we take this
[21:48] one okay and here we do a r so that's um
[21:59] yeah but that's way too complicated just chose the children which is basically the the
[22:05] spell five version of of a slot without name and here we're going to do up up
[22:18] up okay new event
[22:28] no not that one this one I
[22:41] guess yeah a bit ugly but I love it
[22:49] um I guess yes and then we have settings
[23:00] not this one one
[23:08] right and uh we have this one which
[23:15] is on the slack page
[23:29] be good that I guess we can move it
[23:40] here yeah yeah
[23:51] what yes okay yeah it's not like not going to
[23:59] oh you see there's a border that is missing also
[24:06] here order two border black better oh
[24:19] no better yeah we're not going to win the the Nobel PR price in design with
[24:26] that but yeah I mean so
[24:36] okay right so I
[24:41] want a success page where and submit my availability
[24:49] so what do we want to do we want to keep this but we want to
[24:56] have that that goes way when I've submitted my availability
[25:03] so I think that we going to create a
[25:14] component I don't know EV submission EV form
[25:22] yeah event form and we basically going to move all
[25:29] the mumo
[25:36] but maybe we keep the event here because that could be useful we keep the
[25:44] load event what we going to move
[25:52] is all this right so
[26:01] let go that's a nice name whatever
[26:12] um okay so here in this form we move this and now we're going to have zillion of isue of
[26:20] course so going that
[26:35] let go first name and answer we need that ah
[26:50] gole where are the answers we need this one and this
[26:57] one okay okay we need a sort answer what is that it's a
[27:06] function so once ah there was a more
[27:15] utility Okay blah blah blah so we are almost good uh we need the even do
[27:21] so interface props and we want to have the even dock
[27:30] right and the even dot
[27:39] work be here there and we have move our
[27:47] code not too bad right and E we can why do we have
[27:55] answers here so lowand blah blah blah here and
[28:02] answers ah okay so we want to
[28:15] initialize want to initialize the answers when we jump in so let's try
[28:24] that just going to sometimes I got
[28:34] somewhere this see because I'm not yet flent with spell five so just to be sure that we don't do that too many
[28:43] times and here we can have event form event dock
[28:51] right so yeah I told you it's like we are cing
[28:59] it like a zlion times so let's do just on
[29:13] Mon better better better if if it's correct yeah
[29:22] it's correct all right so uh we have done our refactoring blah
[29:30] blah blah and here I just going to clean up all the stuff we don't
[29:37] use okay okay okay it's a bit it's already a bit more
[29:45] readable Factor extract event
[29:52] form and we GNA
[30:00] so let's cact like a like
[30:07] U maybe we can do something like a stepper like
[30:13] step and or state step State yeah State and we say okay we are
[30:23] loading or we are fing the form
[30:32] it succeeded
[30:42] oh oh or not found yeah I don't know if it makes sense but yeah and that's a
[30:50] state and we start with loading okay what be correct what did I find
[31:02] something ah yeah bad name okay so let's go the
[31:11] step all right
[31:22] so we going to do something like that hi
[31:32] [Music]
[31:36] the step will be it's maybe we need error but anyway
[31:44] and I think here we can also add
[31:50] this and here we can see step equals form okay
[31:59] okay and oh it's loading so technically we can even even
[32:08] show like a a loading animation right and um and so on and so on but what we're
[32:17] going to do is here we're going to say if uh
[32:25] step equal success we going to S awesome you part
[32:34] we're gonna that aome and
[32:43] else so the event form that's super but now
[32:50] from the event form we need to update the the step right so here we're going to pass a call back which we're going to
[32:59] call like I don't know unsubmit let's go it like that I
[33:08] don't have much unsubmitted maybe like
[33:17] this on success let's do that and here at the
[33:23] end of our function where we submit the event
[33:30] success here we call the function okay now what we do here is on
[33:40] success we set the step to
[33:48] success so okay yeah we are here
[33:58] not too bad right um we probably want to keep a bit the style
[34:07] so here it's the form
[34:13] and so we going to do we want to keep that right so what we want to do
[34:23] is it's going to become a deal remove this that's not good semantic so it's going
[34:31] to be an artical like this and here in
[34:40] it we have our form we remove that
[34:53] and the Buton was outside oo oh that's that's that's that's okay okay I
[35:04] see I see I see I see what you did here so I cannot have everything I can just
[35:12] have that and that would be like a like a like something so we're going
[35:22] to do like a card
[35:33] okay and uh where did we put the children before this
[35:42] one here still that here we take this and
[35:52] instead we use card youare that where e we can also
[36:00] use card and E we're going to Cate even a component so let's be fancy and we say
[36:08] event success where we put that stuff in
[36:23] it okay so yeah not too
[36:34] bad except
[36:45] that I just want to have a bit of of of space at the bottom yeah like
[36:54] that okay right so let's let's Merch
[37:07] this by the way well I'm doing this because I hope that when we are finished we we can publish that app on on on on mainnet and I just feel like it's it's
[37:16] nowhere need ready and I also like to to work a bit around and what I want to achieve here is that ultimately that we
[37:24] have like a a appp where you just have to sign in when you need to sign in not
[37:31] like sign in up front when it's not recquired
[37:37] so here success pin
[37:43] and okay and to finish a bit uh today's uh today's workout what we're
[37:52] going to do is we're going to do something not related to Juno at all we're going to have some Comet because that's really important so if I have a
[38:02] look to the Jun code you know like when you create the satellite and so you have this confetti and I use a fantastic
[38:09] library for that so let's use it too so let's go it it's called confetti
[38:19] I think exactly so SED confetti so SED confetti is this Li
[38:29] here build that Mitchell yger buil this this nice
[38:37] Library which I started right and you can install it by
[38:44] running npm install s compet version two if you use five or version four so let's
[38:52] do that you're going to confetti I guess it's going to take a l verion
[38:58] here repair and not Library really nice you can do like there confet lots of confet few
[39:08] cometes large confetti red colored multicolored with images gradi you you name it and you have all
[39:17] the crazy things that you can do with confetti like this
[39:24] right and uh yeah so maybe what we can do is in the screen
[39:30] here on the old screen or just in
[39:35] the or just with the page what's
[39:42] best here submit and here confet and I want
[39:51] confet yeah let's put it here so I guess in June now I should have
[39:58] like a component so we can copy
[40:07] it okay and when it's the display then it's already runed with some attributes
[40:14] so let's let's try to take
[40:24] this so need some cleanups here and uh we don't going to have this I
[40:32] guess we don't that this
[40:42] and that okay so in the event success we
[40:49] have the card so we going to add the confet
[40:55] here and let's see what's happening
[41:04] oops oh yeah they are everywhere on the screen but I just want it in the card so here I going to add
[41:13] relative let's try
[41:23] again seems to work out so what do we have we have run that blah blah blah ah
[41:30] it's position fix
[41:33] [Music]
[41:34] it better on all screen right something like that we can itate
[41:41] and and have like a better UI but what I wanted to point out is like it's really like a neat Library if you want to add a
[41:49] bit of fun in your application and it's called SP confetti
[41:57] yes so I will
[42:05] this and uh I think we can call it a W for
[42:11] today so we have seen the new function uh we have implemented the pagination we have
[42:19] started the factoring T screen to split a bit of things and we have an nocean mask
[42:28] and next time unless there is some question or we have some ID or some new stuff to watch out and so on and so
[42:35] on uh we can continue by adding here like a login button so that when you login you are not like an administrator
[42:44] but you are the user that just fulfilled the the the form and that probably with
[42:53] a serverless function I guess we're going to attach your sub mission to your
[43:02] profile yeah still lots of fun but we are getting there with that small application so I have a look at the
[43:10] other s so enjoy your week and uh see you around
