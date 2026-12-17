---
videoId: 3PnAUjWKptg
title: Juno Live 6
streamed: Streamed live on 12 Aug 2024
url: https://www.youtube.com/watch?v=3PnAUjWKptg
---
[0:04] [Music]
[0:06] everybody happy
[0:08] [Music]
[0:10] Monday um say are in the chat if you are watching the
[0:16] live and um yeah welcome to this new edition of uh Jun live it's already the
[0:24] the six establishment in the Ser so
[0:31] yeah the idea today is that we
[0:37] continue to work on our doodle sample app that we have
[0:47] uh started to build together but um before that I was thinking that we
[0:56] can have a look to an issue that we had yesterday and that was reported on Discord
[1:05] actually so if we have a look to this project
[1:15] that's a nextjs object right
[1:21] and it uses the static export to um preer the application because
[1:32] Juno uses does not support server site rendering yet the IC do support it with a work around but given that Juno is
[1:40] buil for Speed we don't have that yet and um yes and what the developer
[1:49] was trying to do let me Zoom here as
[1:53] [Music]
[1:54] usual this we see that in this particular page which is in a product
[2:04] product ID so we want to use Dynamic uh fetching of data we have
[2:12] to declare a generic static param that's comes from next right you see that generic static
[2:21] function is called to load data when you have a dynamic route and what did the
[2:28] developer is use list dock to get the products from that Dock and then here the IDE is to return the item so that
[2:36] the page here can reer that however if I do that here so now I going to build
[2:43] that
[2:53] project you see that there is a an error and uh
[3:03] yeah the issue is you see that the certificate is signed for more than five
[3:08] minutes and even if I try to
[3:18] use I think so that's a by the way that's a really goodlooking app that the developer is currently building so if I
[3:27] try to let's say whatever here an ID I'm going to have a 404 because I
[3:36] don't have the right URL which I don't remember right now uh
[3:46] products ah it's because it's Marketplace Marketplace
[3:55] produ you see D have got cence five minutes and then and I keep getting that error despite the fact
[4:04] that I'm on the right time so we we Tred to figure out a way to uh
[4:12] solve that I just going to check if anyone saying hi given
[4:18] that all right so I did not find the solution so what I did is I
[4:27] opened an issue on on the Forum so if you are interested it's the one to
[4:33] follow here I documented it I even provided a a sample repo to reproduce the error
[4:43] because that's not an error that comes from from Juno but what I want to show you is how you can work around this
[4:51] isue so what we did is the follow
[5:01] so instead of fetching the data when next
[5:12] build we created a script that does the same things but
[5:19] instead of just injecting the data in in next it it creates a Json file so if I go in
[5:28] that project and do script of
[5:34] [Music]
[5:36] course uh what did I do okay I just that I don't have the dependency installed but yeah let me do
[5:44] that
[5:57] quickly m yeah it doesn't matter not let's not it so if I run that script it will use list
[6:07] do to Le the document and because I'm just interested in the product ID I I I I just do a map to get this
[6:16] information so right text ages when that scpt run it going
[6:23] to write in app data it going to write a product json. contains do the
[6:31] ID and then what we do no right it work out and then what we do
[6:41] is if we go to the same page here that has the issue so in Marketplace product
[6:49] blah blah blah we see that here
[6:56] instead of reading directly on the doc here we read the Json
[7:03] file and then we inject this ID from the Json file so it's really a work around because
[7:12] then it means that when you have to build you have to first run that script and then build next but when it's done then
[7:21] you can definitely build assuming I've got my my dependency here and um the
[7:27] other things too is like if you want to then use Juno on the client side what you're going to do is
[7:34] you create a component so you you extract the the the the see it builds you extract the client part in a
[7:43] component and in that component you use you add the used client but interesting enough is that you cannot have used
[7:51] client and that we in the same page here next not going to be happy you see
[8:01] all right so yeah so if you are interested track the issue there otherwise um you
[8:10] know that if you ever try to preer some data in a negs application you know that
[8:18] we have now some some sample to share right
[8:26] okay so if there is no more
[8:36] question um I canot connect my
[8:42] phone because I
[8:54] signing J not right
[9:05] so no question so I going to
[9:16] continue we were working on our doodle H like you know calendar go
[9:24] like that all right
[9:34] and if that's something annoing all right and I going to start
[9:43] the fer image to like a bigger screen no
[9:55] yes so I start the emulator for the back end
[10:03] and I start the front end right okay
[10:12] so we are here huh right we had our calendar and put signning and blah blah
[10:20] blah that event and so on and yesterday I thought yeah I want to to try to have
[10:28] like a a different UI just because I want to
[10:35] change a bit so I created like a heap
[10:43] design you see yeah it's a it's a bit of a change right so what I did is I
[10:50] removed all the Tailwind style that we had and I've installed the UI
[10:59] so that uh if we need more components then we're going to be able to find some here and also I never used
[11:08] the UI so it was also interesting to try to set it up right and uh yeah I just
[11:16] selected the the Retro so yeah
[11:25] that's it's nice and uh yeah if we have a look so we have the same
[11:32] functionality we sign in then the difference is we don't
[11:39] create the event anymore in a in a in a model no there is like a distinctive
[11:48] Roots so in our project I added a new root
[11:57] here and basically copied the code from the model there and I added a title so
[12:04] to add the title in the config no
[12:11] sorry uh where was I just in the junile
[12:20] eventss something like that yes here I added a new Field title so
[12:28] that we can have the tit here we can select
[12:37] it remov it and then we create an event it's not shiny
[12:45] yet here I got an issue with that but yeah the event is created and if we go
[12:52] back here we see that we have now the events and we get and that's the link that is
[13:01] displayed this does not work is something we have to implement and
[13:07] uh this something to do and if I log out then this information are still public
[13:17] right okay so what we're going to do is we going to merge this because that was
[13:26] in a full request I call it cheap design because actually I just took the D
[13:35] UI twed the style and then I basically went to chat GPT to ask give me the
[13:41] layout so really did not spend too much time on
[13:47] that uh right
[14:07] all right so we probably have some Todo now yes of
[14:18] course so that's the public page right which means
[14:27] that the let's use two two browsers that's going to be fine so here that's the
[14:35] link and here that's the public link so
[14:41] here I'm David and I want to select the dates I'm available to join the
[14:50] party so if we are EX
[15:00] we have oh no we have it here do you remember where
[15:08] we did the design no that's definitely not that I don't remember where we displayed
[15:16] the exchange of message for that things yeah anyway maybe
[15:25] here right okay so we Lo into we can create that I can send
[15:33] a link to my friend and now my friends want to select the dates and we should select those dates and save them
[15:41] somewhere so our Shema currently has events which
[15:49] is managed by the user and the dates are public and we don't want to save that
[15:57] there we want to have like another collection where
[16:04] the my friend can enter the data and then both both can write there and here the
[16:14] question is do we make
[16:22] this participation modory so do we add like a login button or do we allow my
[16:31] friends to just participate by entering the name and I kind of find cool that
[16:38] they don't have to sign in we can add that later
[16:47] so I was thinking that we can add another
[16:55] collection that has read and right public
[17:06] also and yeah that could be
[17:12] cool and what we can do
[17:21] is we chin H we going to do
[17:36] that so we generate stuff with anonymity and
[17:43] then so let's SC that's link to and then we put a tier yeah let's
[17:51] let's just try so um what's it called partici
[18:00] ipation answers yeah let's call answers to get started and we say it's public
[18:07] and public okay so here I just going to wait the Sha to be
[18:15] updated okay all right so what we going to do
[18:23] is here we got the answer so there we got the poal date
[18:31] so each time I click I get the dates H right
[18:39] so we got two dates with check it false and here is checked
[18:49] true sounds like it's inverted right check it false
[19:01] get true it's not look good
[19:11] okay so let's do that we declare a
[19:20] type get started so we have the events we're going to have the answers
[19:29] and to follow the same pattern EV data so export interface
[19:34] [Music]
[19:40] answer answer data and we're going to
[19:49] have h i put the date but
[19:58] maybe we should yeah let's let's do it quick and dirty and then for each date
[20:06] we're going to have a flag so yeah we're going to do that so answer data going to
[20:15] be one answer going to be a date and check
[20:23] kid all right okay
[20:33] and the answers data going to contain scario of
[20:40] that aners data
[20:48] okay that way we're going to have like a doc yeah I can something like that
[20:58] and here in this page so blah blah we load the event and then
[21:06] here we do a map date and date okay
[21:16] and here we do date okay so we're going to call this
[21:25] one on
[21:34] okay and
[21:43] okay it's going to be the answers and then here when we fetch the
[21:57] data okay we get the answer and here when so that's going to be an answer
[22:06] to and here we have answer date but I need to provide a date
[22:14] here and here I going to when I toggle I going to give the answers and here what we have we have
[22:24] answer data singular and this this is a
[22:32] filter on the date and
[22:40] uh then all right so here if we print
[22:48] out answer that should still
[22:56] work t t false
[23:07] false okay so we are we are
[23:18] FSE uh something is wrong in my uh in
[23:24] my so they come they are false and
[23:32] then okay why are the fools what's what's
[23:40] what What's Happening Here
[23:48] filter the dates that are not the selected date and selected date
[24:14] sweet true and then they become FSE that sounds weirdly
[24:22] inaccurate um
[24:42] oh ah you see that no I get it here it's moving
[24:52] yeah so uh um
[24:59] I don't remember oh you set up a key I think that
[25:06] e we have to is that something like that wa okay
[25:15] so no
[25:22] uh okay so we just going to do
[25:37] so uh
[25:48] be I think did uh minus
[25:58] B right okay and
[26:09] so here we have the answer too so con sort
[26:19] answers here we going
[26:21] [Music]
[26:25] to Okay so here we're going to have the answers which is
[26:33] answers data
[26:48] St Okay so
[27:03] no no no no no no no no where was I
[27:30] okay so we're going to have just need this one
[27:41] done and a number
[27:48] and this is answer data and this one is on data as
[27:55] well so way we can just sort answer all the
[28:05] time okay t t bu boost through
[28:12] bu okay we are good yeah okay and now what we want to do
[28:21] is we want
[28:23] [Music]
[28:25] to save the document so some I have a set dog right
[28:34] yeah is a key because I just want
[28:42] to use the same pattern so we are the flag for the
[28:50] progression and then we're going to do that
[29:00] e so do which key yeah let's do that and that's
[29:08] going to be answers data plural in the collection answers
[29:17] and uh as result of the data here we going to have the answers
[29:25] okay and successfully uh what we going to
[29:33] do yeah should we redirect when finished or what should we
[29:44] do your answers have been
[29:51] registered let's see afterwards and to do what do we
[30:01] do and that's an alert right
[30:10] answering event yeah
[30:24] um so if answer is undefined answers.
[30:30] length is zero we want to display an
[30:54] error okay and uh what do we do with that progress here I guess we set
[31:01] something as disabled okay so in the input we can do that
[31:10] which is fun so here we have the input
[31:19] so is abled on progress and in the class we going to
[31:29] have that am I missing
[31:41] something oh yeah
[31:51] okay and the Buton as well okay
[31:58] so let's do the same thing here Buton blah blah
[32:13] blah and progress Okay blah blah blah blah
[32:22] blah blah blah and here okay so
[32:33] okay it's a good start right no we probably won't
[32:42] given since since we don't want to have a login now I guess we want to have a a
[32:51] first name or something right so
[32:58] ah okay of course so we're going to have we're going to
[33:06] change this to an interface
[33:17] um and here it's going to be first
[33:26] name and answers
[33:32] okay yeah first name yeah and then here it will fail everywhere because of view
[33:41] that tip type so here we need to remove
[33:47] it here I know it's going to be like this and
[33:54] like that's correct here and no I should have an issue here exactly because the type does not work
[34:03] so um here I
[34:09] am is it a form nice card blah blah form control so I take this block here which
[34:18] is the event tile but I know it's a text block that way e we can
[34:26] have your first name oo first name okay and
[34:34] [Music]
[34:36] enter your first name super and
[34:42] E that first
[34:51] name now here we know we give the first name and the answers super
[34:58] and here we have the first name so done here I go back your first name blah blah
[35:05] but it's ugly okay
[35:13] so your first name to be a bit
[35:25] consistent so leave form control blah blah
[35:33] label that's a bew to have that level there but yes so be it
[35:41] [Music]
[35:42] so we going to have this here
[35:51] and we put what do we call
[36:02] that uh that's the opposite dates I
[36:11] guess and event proposed dates so we're going
[36:19] to
[36:20] [Music]
[36:24] do T Tu T okay yeah
[36:35] so okay and just for the state of the art I also going to have
[36:45] e first name first name
[36:57] first name right
[37:07] super so just for for my the
[37:15] code okay and here we have the we want to make public
[37:23] we want to create a sign in right now now provide username first name displ the potential attendees for the date
[37:30] yeah we can do that here and
[37:39] so add something else so here we do
[37:45] pleas save on okay
[37:54] um yeah um let's keep it like that right now but
[38:02] somewhere we need like some Comet and stuff and whatever so now here if I am
[38:09] on the dashboard I have the event but I don't
[38:17] know yet if there is any answers so
[38:26] somehow we are missing something because here we have an event that has a title and a date and
[38:35] which is save with a key but here we have the answers but we don't know the answers to what so that means that here
[38:43] we need the event key otherwise we cannot make the link and actually I'm not going to unve
[38:53] it that way I going to save if it with the description
[39:09] field here I going to call it un key
[39:18] because here we have the EV Dock and the even KN has the event key which is which
[39:25] comes from from the root right but the even dock also probably add the key
[39:32] so here in the description we going to have the even dog dot
[39:40] key uh yeah we're just going to add a guard
[39:48] in case it's not defined dog
[40:01] event has not been initially said that is
[40:09] unexpected yeah okay okay so here then when I save it I
[40:17] use the description field
[40:27] you see where do we have
[40:38] that yeah so I'm not sure if I add it yeah here so when you save a document you can
[40:46] actually save it with a description that you can use for anything it just limited to,
[40:53] characters and you can had hashtag but you can also add other information that are useful for
[41:02] your filtering of the data and in my case we want to use it as a key so that we can retrieve it that
[41:12] way when I'm here on that page for each of those I can make a
[41:22] query to check if there are documents right
[41:28] and uh yeah so your events so that means that in
[41:35] that uh in the dashboard here we have the dock so for each of
[41:45] those dock for in the cell here we want to
[41:53] have we want to add a count okay so here ins
[42:02] okay and I probably have to
[42:10] 4 one two so I guess I going to be
[42:20] four we want to have the count of the answers so we going to call
[42:30] it first count that's SP and in that count we going to get the
[42:42] document and that's going to be super consuming but yeah let's let's do that to to have a
[42:49] try and here we're going to do this
[43:04] so I need so uh we going to have a let count and on
[43:19] Mount we going to do that's it's one way to do it we we
[43:28] might do that differently ultimately but let's do that uh this way right now so I
[43:35] just going to do list do so we're going to list the
[43:46] answers data collection
[43:55] answers and and a filter on the this a
[44:02] matcher matcher I think is it called on the description it not called
[44:12] matcher filter and the filter as a
[44:23] match and the matcher as a description which is R
[44:29] do key right and then here we
[44:37] get D slings okay here we can have
[44:44] account than Define it
[44:51] here in or undefined okay and e I'm going to do a
[44:59] span I
[45:24] guessers count it's not called what is called
[45:37] [Music]
[45:40] do yeah I mean okay
[45:50] so let's create a new one just to be sure new test
[46:00] this that that event it's new
[46:12] test and E we load new test
[46:24] and here I reload the dashboard ah and I got one answer
[46:33] nice and if another
[46:47] answer okay two yes nice so
[47:10] no this is not optimal
[47:22] because every time you want that count so there two thing that is not optimal the first thing is here we are
[47:30] listing the docks so so I get all the
[47:40] payload you see
[47:47] but I don't need it I just need the count right so it's a bit Sub suboptimal in that
[47:55] sense so if what would be nice here is to have a count that just returned the count and this is actually
[48:04] something
[48:14] so solo one this is actually something also the the guy from soluo would find
[48:23] interesting and opened an ID and say yeah that would be nice as discussed with them that would
[48:31] be nice if we can query that so if you are interested to implement that and
[48:37] know to implement it so please Jo to solu one a nice
[48:44] platform and uh suggest Your solution because yeah that would be
[48:52] Endy another things we can do is
[48:59] where was I here no here it would be nice
[49:09] to to have the count within the entity
[49:23] but that means that that that we need a function to do that so
[49:33] that every time where was I every time someone is
[49:42] answering here we
[49:49] do uh serverless function that update accounts in event
[49:56] means that here we have even data with a tiil and the
[50:04] date maybe we can
[50:11] have a count on the number of answer you know like having something like
[50:20] count number that can be an option I'm thinking also at some points
[50:30] that the user will have to
[50:37] select the date so that can be another one here yeah let's let's let's let's do
[50:46] that one so oh I don't know if we're going to have enough time today to do that maybe
[50:56] not but let's just take like I don't know if there is any
[51:03] question if not we yeah there isn't as far as I
[51:13] see so let's do just what we need
[51:22] so what's the id so the ID is that
[51:31] we have the table events right here and in that
[51:42] table enter things and then there
[51:47] is a user that comes and the user says
[51:59] or a friend of mine says and com and Esa something
[52:08] like yes no yes and then what we're going to do
[52:16] is each time one of those is created the servers function notice it
[52:27] and then here we're going to do the list or the
[52:36] count and here we're going to save the count in the event okay so what we're going to do
[52:46] is we're going to do a Juno Dev
[52:53] eject and we going to open and the project back
[53:04] end and which means that here in our serverless function onset
[53:13] doc we will let's add some dock so
[53:20] here if context uh targeted
[53:27] collection is answers then count answers
[53:37] for uh description field because we save that in the description field
[53:45] right and then we do save count
[53:53] in events collection all
[54:01] right fun fun okay
[54:08] um yeah let's do that in the next
[54:15] you um that's it for
[54:20] today next week there won't be uh full on because I'm
[54:29] attending the web three Summit
[54:36] inin I will give a workshop on or to get started with
[54:46] Juno and um so that means that we're going to have the next junal live in two
[54:54] weeks beside that uh for those who like this kind of
[55:00] things I've updated the website and if you scroll down you can register to a newsletter
[55:10] which won't use intensively but for example I might use it to send you news
[55:17] when there is like a new relies or this kind of stuff so
[55:23] yeah that's it so since for joining if you have any question you can
[55:31] reach out anytime and uh
[55:40] yeah bye-bye and see you in two weeks
