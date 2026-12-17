---
videoId: TVW_QhY6wSw
title: Juno Live 12
streamed: Streamed live on 7 Oct 2024
url: https://www.youtube.com/watch?v=TVW_QhY6wSw
---
[0:00] right hi everybody as usual I going to check
[0:06] that the live stream is actually live and that you are hearing me I hope you
[0:14] had a nice start of the week
[0:30] yeah looks like we so yeah I was saying welcome in this new edition of you
[0:39] live uh New Edition which might be the last one I have to say since
[0:47] the our sale doesn't look that good yet but let's see until the end of the week we still have
[0:54] time and um yeah so when we started this
[1:01] format where we or where I C on Monday and you ask question and so on and back and forth I think one of the idea we had
[1:10] was to implement notification sham where
[1:17] the app kind send notification when something happens in the in the in the in the
[1:25] project so I thought that it was time that we do that today
[1:31] and uh yeah until there is no other question or anything let's try to build
[1:39] that um I've build the what we're going to do today on Saturday and today I took a day off for once so I'm going to have
[1:47] to refresh a bit my mind but yeah it's going to be nice so before we start maybe
[1:56] just a quick draw so you you have two ways of um oh I've got lots of sha here nice so
[2:05] we we got two ways to to send notification but in both ways
[2:12] we're going to need a web two service whatever it's the SMTP mail platform or even a proxy in
[2:21] the middle we we're going to need some web to things to to do that so here we're going to say we have the
[2:32] Web Two world and here we have oured it right so
[2:41] then often when you want to send notification it's because something is happening and it can e
[2:49] be every I don't know like X minutes or whatever or it's the contrary it's like maybe because something happens it's a
[2:57] it's a notification that is s so you have like kind of a push-up po so one way to to to send those
[3:05] notification is for example to have like the the web2 platform that
[3:11] PS the smart contract and if something happens then get back the answer and then forward that let's say to to the as
[3:21] an email right here I going to draw like a nice email see and
[3:30] so that works fine if it's a repetitive task like for example the the the monitoring tool currently on Juno does
[3:36] that it's like every hour the platform is
[3:43] crawling to get the information that's wi listed with a principal but still
[3:50] it's still a web to platform and the other solution is rather a push it's like something happened in the
[3:58] satellites like document is created or something and then the satellites want to push here or
[4:06] even directly there it doesn't matter and here it answers
[4:12] and and yeah and um since this is already implemented in
[4:20] Juno I thought it would be interesting today to have a look at the push mechanism so really like a document is
[4:28] created and we we want to send a notification and since our
[4:39] application let me close this and I'm going to start a big
[4:46] window Jun calendar
[5:01] sorry so since our application is
[5:09] a kind of doodle like application where someone can create event and once the event is created that person can send
[5:18] that to the friends and the friends can answer and so on I thought yeah
[5:25] maybe as a as a first use case what we do is that when someone is on answering the
[5:31] poll here click submit availability that in that case we send an email to the
[5:39] person that have created the poll all right so just one of the use case I guess there would be more use case in
[5:46] that particular platform but I thought we we're going to start with that and
[5:53] um to do this I going to have implemented some stuff that we not
[6:01] going to implement today but I just going to show you what I did so that we you keep in the with what we have built in the
[6:08] past so the first thing I've done is in our application I've added like a new tab called
[6:16] settings where I can enter my email right because obviously if I want to receive mail uh it's better that I know
[6:24] which me so to do this I've cre like make a
[6:32] new collection called settings let me
[6:36] [Music]
[6:40] Zoom yes all right so I've got a new
[6:48] collection settings where we can save those information and the settings is relatively simple it just may or may not
[6:57] connect an email and that particular formula is nothing new nether it's like a new
[7:06] rout all settings with an input field a
[7:12] form a Buton and when I click the form blah blah blah I do short check but basically what it does it just a SE
[7:20] document that use our sorry that use my
[7:27] user id as um as a key and the setting so that means that each user going to have an entry or
[7:36] not the things all right good and another things that have done two
[7:46] that I've set up and that I will just explain it works because we're not going to deploy that together is have build
[7:54] this part here so first of all I've both a new custom a new domain
[8:01] so that I have like a way to to send notification and set up an email which
[8:09] use SMTP and here I've set up a small web to
[8:18] infrastructure that is able to get um requests from the satellit and
[8:26] forward them to the mail provider so to some extension maybe it's possible to take
[8:35] that call and directly ping this one but I wasn't sure and I already had like a solution
[8:44] to put like a let's call it a proxy in
[8:50] place and so I just went on and I deployed a proxy on on fire base because there are two two important
[9:00] things to know when you do calls from our satellites to the Web Two World
[9:06] using what what is called the HTTP out calls right and beside the fact that c Cycles the
[9:16] two things that are important is that you need EP VC V6 otherwise it doesn't
[9:23] work and the response is that you get for a
[9:30] single call should be reproducible in the sense that here we
[9:38] draw a single call but what going to really happens is that the smart contract would send I think three
[9:48] calls and then if the all three answer are the samees then you can assert
[9:54] that's the valid response so that's why you need a way to tell okay here I sent a query and then
[10:04] the response come back for that particular query and all the three responses are the same and by doing a proxy you kind of can fake that and
[10:12] ensure that it works and that's why I set up this infrastructure
[10:20] so yeah and I don't know if you remember like few months ago I did a demo of uh
[10:28] of using http call with from Juno is a satellites to call open AI to generate some images based on prompt and drawing
[10:37] and I use the same proxy so if we look at the code in our project
[10:44] so in junal calendar I added like a new repository called proxy and yeah that's custom made but
[10:52] it's basically it's a Firebase function e I think yeah it's
[11:02] a function and that function is in Europe blah blah
[11:13] blah and it's available under the past notification SL email I added like a a small secret but
[11:22] yeah I mean it's not like super super secret but like just to have like a some ways to Asser that only
[11:30] the person that knows the secret can use that function so that not that the emails got does not starts to be used by
[11:40] whoever so here you know I just sorry I just going to check that in the authorization I got a particular token
[11:49] otherwise one cannot call the email and the email itself use um node G
[11:59] Library called node mailer and then it's standard transport so that's assume
[12:09] nothing new here and uh if we go back here so if the token is correct then what it does is it
[12:18] takes this function and say okay do a proxy for that
[12:25] and what it basically does it if there is like an indeep pocy key in
[12:32] the request that way we can identify that this is a particular request and what that proxy does
[12:40] is I'm going to skip it but basically all that chunk of code here do the following it's like if there is already
[12:48] one query to the outside board that is done I put the two other or the three
[12:55] other request that comes here on hold and when the query is finished the query going to save the answer in what I call
[13:03] the Cache but it's actually like the fire store database so that those that are pending can then read within that cache and then
[13:12] send the same value so basically if we if we have a look to uh to the to the mechanism it's
[13:20] like you got one entry point that can be called like let's say three times and
[13:26] then we just have like the first one
[13:35] going to send the email and when it's
[13:41] finished it save the response in the in the D
[13:51] database okay and so that if in the meantime there are other query that comes those are put
[14:01] hold and that way when this is
[14:07] done they hold go back to the to the to the to the CER yeah it's not like
[14:16] my most uh beautiful Shema but I guess you you understand what I what I did and that way all those go back with the same
[14:25] key to here and you can say okay that's the same response once we can process those all
[14:33] right okay so that was for the setup so let's start implementing this
[14:42] right so I going to follow the full request that I made that way uh just going to do a bit of copy paste
[14:51] right all right so I gonna
[14:59] start with our lib and I need rest
[15:13] Rover okay here we are all right
[15:24] so right what did we have so far is that when an
[15:34] answer is submitted by by one of my friends so when I say blah blah blah blah blah blah and I
[15:43] submit then this asynchron Endo kicks because we want to count the the number of events that happens and
[15:52] then we want to display in the here you know you remember the Conant answer and now we want to extend that because in
[16:01] addition to Counting we also want to send an email so what we going to do
[16:08] is here we're going to do two things right we going to come the events and in
[16:18] addition we're going to send an email okay and to send an email I
[16:26] created like a I created a new module
[16:35] here all right so just it's a bit more reorganized I
[16:41] was I went a bit fancy and then I added like
[16:48] a I added a module notify right and here I add that
[16:59] send email function and I need to make it public so that this this can access
[17:05] the sub module and here we add the send email and because I going to need various things I'm going to pass the
[17:13] onset doc right so here I'm going to pass the onset do you might notice that
[17:21] what like this all right because send email also return okay or string so you
[17:29] notice that this is a is a no weight it's because I already know that the
[17:35] HTTP out call is asynchronous so that's why I
[17:42] need to mark that function as asnc all right
[17:49] okay now that we have this uh we going to need two things so
[18:03] we're going to need the answer key and the events key so the
[18:12] event that's the list of events right and we also need the answers we also need a reference to the answer here
[18:21] because you see for here I got the name so the name is in the in the answer I so
[18:29] we need I just want to access that that for example if in the future I want to
[18:34] to say he David has on and so on and so on
[18:43] but this event is optional so what we
[18:47] [Music]
[18:49] do is if the event key is defined then we send the email otherwise we just
[18:57] throw an arror right okay so o that's going to be like
[19:04] a big one right okay which should not be a
[19:16] okay we want to notify email so what do we need
[19:25] yes as I told you before in that proxy
[19:37] here no here almost there there yeah here I added like a a
[19:46] token right so when the smart contracts call this one I want to have
[19:56] an HTTP call with an http that contains beer this is my secret right
[20:08] and right now to to encode that that safely on the IC you will need vet keys
[20:16] but to my acknowledge the the the the tooling is still a bit cstone I
[20:23] would say and it's also not implemented in uh in in Juno
[20:29] so what I did is I just decided to add that key within a a
[20:38] collection I mean I could have hard coded in my code but at the end of the day it's the same but at least if I had
[20:47] it to a to a collection then it's not public in my report which would be really bad
[20:55] so what I did is in addition to
[21:05] that to that new setting collection I created a new environment collection but
[21:12] that collection is only available to the administrator right
[21:19] so what we're going to do is
[21:22] [Music]
[21:24] here I should Zoom too here there we go all
[21:33] right so here we had this function that get the environment because I made
[21:42] it generic like maybe there will be more information in it and use the key notification and returns me a document
[21:51] so get dog data and because I was really like in a fancy mood but
[22:00] there H I need to install this and I explain you what's
[22:21] happening where was I so we are
[22:43] all right I going to start so that first robber picks the new library I don't know if there is a common to do that but
[22:51] yeah anyway so here what I've created I know that I will need some ways to decode the data for few things in this
[22:59] uh in this um in this uh module so I did like a generic function that takes a collection
[23:09] a key it gets the document if the document does not exist I just throw a generic error because in that
[23:18] sample I don't really care about what's the type of error and here it calls the decode data you remember that's the one that takes the byes array and decode it
[23:27] like in a data so that here I got like my uh my n
[23:34] so if we think in the database in as a key I just use notification and I put that as a a
[23:42] JS you will see in the in the in the repo I also added
[23:50] um a function to save the notification because since I don't have the console locally I cannot just upload the file
[23:59] so I've already done that in the in the memory so I'm not going to need to do it but just that you know if you need
[24:06] something it's there all right so I got the m and I also need the settings because we want to
[24:14] know so we want to find this information here we want to know where we send the email so
[24:23] I haded the get settings so I'm going to take that
[24:34] okay so the settings data we don't have it yet so I going to add this to the type and since I'm already the also want
[24:43] going to add n so M data contains a token with a string and the settings contains Iain
[24:52] right so to get the setting
[24:59] again I get the get do store in the collection event with the event key as I told
[25:07] you and once I got the event I search for the settings for the
[25:14] owner of the event right because let me draw
[25:22] that if we remember our database so it's like there is one person that organize
[25:31] the party right and that person creates events right and
[25:39] then there is the person that join the party and that person
[25:49] create an answer right the answer is related to the event
[25:58] and with the event we can find we have the relation with the person that created it
[26:05] so here we can do once I got the event I can get the data of the setting
[26:12] with the owner and then I get the settings Okay
[26:19] cool so then what did we have blah blah blah blah blah blah so
[26:28] blah blah blah setting oh yeah
[26:39] so we have the environment so I got the secret to call my web to
[26:47] service I got the settings I know to which email I
[26:55] will send the stuff and here I just just take the answer key we're going to see in a bit why I need that okay so at this
[27:04] point I can send an email therefore where did I put that I put that
[27:13] in request okay so I think we did
[27:22] not discuss HTTP out call in in junal live but there are
[27:29] already examples like even two examples in the in the in our GitHub example repo
[27:37] and so on that things that should be documented but there are one here and
[27:43] one there so it's at the end of the day it's always the same but let's do that
[27:52] so okay that's what we get and here I just want to copy that
[27:59] because it's going to beier so let me copy
[28:06] this I'm going to remove the lock part we want to
[28:13] print and here I'm going to put all the Imports in
[28:19] [Music]
[28:22] Block Plus sun and this one one we don't need it this
[28:30] one we don't need it okay so what do we do first I want to
[28:38] build a request I got all this parameter and I want to build my HTTP
[28:45] request so this I put it in a function so let's have a look in the
[28:54] request I want to have the URL so URL is my
[29:01] function and this is my subpath that we have seen here
[29:09] before in the app right this is this
[29:16] one okay and then I want to build the requesters so indors are going to say oh
[29:23] are going to send some Json stuff here it's a tricky part I provide an
[29:33] in poy key that's not difficult it's a difficult term to say
[29:40] and to have like a unique key for that request that way when the response comes I can identify that the same key I use
[29:48] the answer key because once I'm a lazy person and two I know that I want to send an email for that particular
[29:57] particular answer and that particular answer has already a unique key so I just thought okay I going to reuse it
[30:04] and that's why here we pass that on key so once again what I want to do is
[30:12] that here I really want to give one key so that the response going to be a
[30:20] produc and then here it's the authorization as we see we want to use a beer with our environment token that
[30:28] secret not that secret this is that one right then we build the body for the the
[30:37] call can be anything in that particular case we want to send an email to David right so I just that can be any name I
[30:47] just put two I encode the body to Json because we are sending a Json right and here we
[30:55] have orle so URL it's post method the body we don't need this and those are
[31:04] right and once I get that request I use HTTP request out call
[31:12] which is called actually HTTP reest but I have to rename it to otherwise there is a naming clash in in in my
[31:20] context that comes from the iccd K I give the request and here I should give an amount of cycle so here it's
[31:29] really too high uh I don't have yet the the the the
[31:36] proper uh solution for that I have to say it's a bit like
[31:40] [Music]
[31:45] a yeah try I mean like I try and then I figure out but it's worse to note that
[31:52] Dominic Verner um recently
[32:02] published a CO calculator that he that he has yeah build with Juno by the way at
[32:09] least hosted with Juno so if you go to that request calculator technically I think we should be able to
[32:18] to estim St cost like putting our thing here saying it's a
[32:25] post the content type okay so we have content type application
[32:33] Json what do we have more what did I say it oh yeah but I don't remember what it is so we're just going to do like this
[32:42] and we have an authorization that is be
[32:49] Euro uh the pad going to be something like two hello at
[32:58] come right I think we are on 13 and here we can see another
[33:07] request but I'm not sure what it feels we not going to spend too much time on it but yeah technically we can use that tool to
[33:16] um to simulate what it will cost us and uh estimate the cost in terms of
[33:22] Cycles but uh yeah because I know that with this larger value it works we're going to use it okay and as I told you
[33:32] it's a and when you get the response either you do something with the response if you want to decode it and so on but here in that case I don't really
[33:39] care and just print an error there is an error we are almost set
[33:48] but we still need few things so I'm not sure that in this particular example we
[33:57] really need it but again I was just like it's Saturday I going to use what I need what I know that works
[34:05] so here we add a response
[34:14] module which we are going to use to declare a query Point
[34:22] transform in our Li so
[34:29] what the stuff does is like you can declare a
[34:42] Transformer on your canister that is automatically
[34:48] called or used when the answer come back and this is useful because then you can
[34:55] start triming http that you don't need that way for example let's say that one
[35:02] of the is not interesting but is always changing then it would be an issue to to to replicate the response so that you
[35:10] can you can you can trim those right so again I don't know if in that case we really need that but it doesn't
[35:20] harm to have those so I just went like headed do
[35:26] right okay okay did I forget
[35:33] anything we have that we have the lib we have the
[35:40] type I'm not sure that we need that and there is nothing to
[35:48] so we're going to try right so let's that
[36:03] stuff okay it compiles I mean I probably got already
[36:13] already I know that was the other day Okay
[36:17] so let's try so here I create a new
[36:25] event live 12 and since we don't have any things another
[36:34] dat yes and we create the event okay I go to the dashboard
[36:43] and here we have it so I copy the link I send it to my
[36:51] friends and uh my friend name is uh
[36:58] whatever super yeah and the answer is this and
[37:09] that see meet availability so now here you see starts the
[37:17] request and the request was processing so if we go to this back end
[37:27] in our cash uh I I did not put time stamps so I don't think you can sort
[37:37] result I don't know I don't use that stuff that open like once in a while so I don't know it works so let's go in my
[37:46] emails and let's see if in ah you see oh
[37:53] yeah okay so here we see ah it worked out yeah so I've built that
[38:01] that name de pier. XYZ I thought it was a cool name um yeah okay that's nice should we try
[38:12] to to we still have time we try to add the the name just to
[38:19] be sure yeah let's do that
[38:24] so in that FX see what I going to do
[38:32] is that's not typed oh my gosh all right so we're going to add a t let's go
[38:43] it name and in the content we can say Hey you re a new
[38:51] response form name
[39:00] right okay and then I going
[39:08] to deploy that stuff that doesn't matter fire what is this like this
[39:17] okay so while it's doing that what we want to do is in the request
[39:27] where I build a request I want to add the name to here okay
[39:35] of the participants so instead of just passing the key I think we're going to
[39:42] pass the all data
[39:49] so what is that here I should have the old document uh what do I say event or
[39:56] answer soorry the answer answer that's the answer but in the
[40:06] answer I have the all object okay so the tip is answer
[40:15] data ansers why why did I put like uh why is there plural singular what did I
[40:24] do yeah that's that's uh it's because those are multiple answers oo fancy so
[40:32] my variable name should be plural yeah naming is so hard anyway so
[40:39] here then we do oners data okay and
[40:46] then the key answer key is anwers data Dot what
[40:58] about but no yeah that's nice okay I see
[41:09] so but I'm not sure if I'm not going to have some issue mapping stuff so since
[41:16] it's a live stream let's take it let's do it safely right because I'm
[41:24] happy if it works so I just going to add one keep it and here we add the name which
[41:32] going to be answers data dot dot first
[41:42] name okay good then in the
[41:49] request I do the same so here I pass answer data and we have post email yeah
[41:57] that's bit refractor here we want also the an
[42:08] data and E we're going to have that so
[42:31] key event key okay let's let's do it like
[42:42] this oh no see here sorry sorry so let's answer data
[42:49] is data data and here it's complaining because I've got duck upset so I want after and
[42:59] here I want the data but H yeah I want to decode those because this is a bites
[43:06] so I need to do
[43:14] this okay so here I decoded the bytes to
[43:20] that all right so if I that's deployed so find that
[43:45] okay so e if Batman
[43:52] answer the J live
[44:04] okay request process set so here we have a new request 44
[44:10] right and yeah you see it worked out yeah all right
[44:22] so not too bad not too bad it works out pretty well so
[44:30] again if you know will continue in the future all the things we have
[44:37] done in this joural should be documented and this would be another
[44:44] example and uh meanwhile you can find it in
[44:52] Theo and if you can if you have question you can ping me and
[44:59] anytime and that will be it for today unless someone has a
[45:15] question all right so I can assume it was relatively clear
[45:23] and uh yeah thanks for having uh watched this episode and the
[45:32] series and U see you next week maybe who knows
