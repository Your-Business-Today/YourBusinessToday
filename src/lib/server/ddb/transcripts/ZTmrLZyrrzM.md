---
videoId: ZTmrLZyrrzM
title: Juno Live 5
streamed: Streamed live on 5 Aug 2024
url: https://www.youtube.com/watch?v=ZTmrLZyrrzM
---
[0:06] yes we should be live
[0:16] soon all right so hi
[0:23] everybody I hope you're doing well hi
[0:31] and uh yeah welcome to this new junal live funny it's already the fifth one
[0:37] so yeah we we keep good the pace so it's great so before we we jump in today in
[0:47] the in the makeer programming part I was thinking that given that I released a
[0:56] new version yesterday evening we can take take the time to go through what's
[1:02] new in this right and as always any time if you have question and so on you just
[1:09] P me right AUM and if there is any technical issue also please
[1:16] scream all right so when when when I do a uh when I
[1:23] create a release on of Juno I always try to be a bit discrep itive and like to to
[1:31] have a brief suar an overview of what changed and then I try to to list basically what were the change so my
[1:39] idea is that we grow through that so in sumary there weren't like crazy
[1:47] new big features in this F even though there was like many many commits and uh from my perspective one
[1:56] one thing which was really nice is we finally removed the fix from the whole code base so no
[2:02] when we develop Juno itself it use the
[2:07] [Music]
[2:08] same tooling as when you develop onjo so like the local developer environment is
[2:15] based with the docker file so if we check out the the docker project you
[2:21] see here that that project actually generate an image which is the
[2:30] one you use when you develop locally with Juno but it also generate a console
[2:37] which is the one you see Lon load that I use to develop or anyone who wants to contribute to
[2:45] the console okay so in terms of of of smart contract I've released the console
[2:54] but it's mostly front end changes there were few backend changes but mostly to adapt the the
[3:02] crates and there was changes in the satellites there were breaking changes but it just because there was like
[3:11] one uh function that was called set config which has no been renamed to set storage config so it's not like a big
[3:19] change but yeah still a breaking change um those are always the crates that are
[3:26] used by the by the by your satellite I can show
[3:36] you close this close that and
[3:46] zoom this so you see that's the satellites you get
[3:55] when you actually I should use rest Rover that's going to be more uh
[4:04] sorry for that I'm going to zoom
[4:10] too so the satellites you get actually in Juno uses all the creates so there is
[4:20] like one that provides some utilities for for the for
[4:24] [Music]
[4:26] the for the serverless function there is one Shar which are like like tools that are used everywhere in
[4:33] the in the code base there is the storage which is really like just the storage part of of of your satellites
[4:41] there is the satellites itself which contains the storage the data store everything which has to do with controller the authentication and so
[4:50] on Macros are used for serverless function and collection is the create that is used to when you create new
[4:58] collection all right I've all the the the library but
[5:06] mostly because have to adapt for the new function and also because I'm bump agent GS which is using it and likewise for
[5:14] the CLI and so on and so on so as I said the console in the back end not that much
[5:22] changes in the front end we had following change so if
[5:33] jump in in my my personal thing so if we go for example to this project so one
[5:41] things that is new maybe you already see it is like in the function you can now
[5:48] see if your project has generated errors you can also if you
[5:55] use serverless function you can also log more influence so on but here you're going to have like the the eror
[6:04] so yeah so for example here I take another project I go here and I see that I don't have error for that particular
[6:14] project uh ah yeah that's really really convenient I was missing that every time I do a a
[6:21] workshop in the storage and in the data store if you select a collection in the menu you're going to have a new Option
[6:30] reload which is convenient and it reloads well all the content of that particular page of
[6:39] your of your collection before I always had to click here and then click there and then yeah was that was painful so
[6:46] there is a new reload option for both data store and storage
[6:53] then yeah that was a function that was often requested we have a new function
[7:02] to edit entries in the data store so let me go to that project so here you see
[7:12] that's a that's a a developer or test app I use for for um to test when when I release a
[7:21] new version of of the of Juno so
[7:30] if I sign in maybe see here I just have like a
[7:37] dumb cter right so this is save in the data store I have a
[7:43] counter and here for each user I have a value okay
[7:52] and it was often requested to have the ability to to be able to change those value so so the first idea was to to
[8:01] build like a blown UI so that you can edit it but I was thinking that it
[8:09] would take quite some time to to build a UI and at the end of the day we are all developers and it's easier to make that
[8:16] with our own editor so what you can do now is here
[8:24] you have download document and replace document so let's just say that we want to bump that to 20 so what I going to do
[8:32] is I going to download the document I save it somewhere like
[8:40] here and then can I do that yeah then here I get
[8:48] the Json file change the value
[8:54] and I go back here and I do replace document and here I
[9:03] select the entry and I do replace so here it's not yet super user
[9:11] friendly because it reloads everything but here you see now have 20 and the version has go up and here if I do a
[9:21] Reload I have the 20 now right and then I can go on so yeah that's coming
[9:31] and I also added the fact that maybe you don't just want to to to replace things maybe you also want
[9:40] to create document so what you can do is here on the collection pan you have create a
[9:49] document the same then you select the file for the content so that's
[9:55] the the the Json part um then you can generate a key so either
[10:04] you enter your key or here there is like a small in to to generate a nano ID you can there is a description which is
[10:11] still optional and to create and then you have your document
[10:19] that is created of course when you create the documents then the document
[10:25] here the the owner is actually you the developer that is locked in the
[10:34] in the in the console you see here that's o
[10:41] k same right so you cannot Cate a document for a user there is
[10:49] still like some I mean it makes sense that that it's the user that first should create the the entry so yeah that
[10:58] will great and um I don't know if I have e collection
[11:05] no but we can create one just for testing purpose I guess so let's say that if in that
[11:13] project I would have like a an images collection it's typical um
[11:22] yeah so same thing here if I go to images
[11:30] just going to take a screenshot here quickly
[11:43] that demo if I go here I have an upload file and I can select a file and upload
[11:53] it it should
[12:01] work let's see I've uploaded the file right and here the same way you have replace file
[12:09] and you have also delete if you wish to
[12:14] [Music]
[12:16] um just going to put so that no one is putting things here um one things
[12:26] that you have to know here is that if you want
[12:33] to where do I have that I don't have it if you want to enter a big INT in
[12:44] that uh in the Json data you cannot just
[12:51] write ear and or big in 20 because that's not that's
[12:59] not that's not standard you know like it's not supported if we well look here if we
[13:08] do let's see because if we go con oh let's con
[13:17] temp here I got like a a big right if I do a Json string if Sun
[13:25] string stringy the P that's give me an error because big begin is not serializable so
[13:34] if you want to to introduce a big in here what you do is
[13:42] actually you not do that for you so what you do is
[13:48] like here you enter actually a an object with the key big
[13:56] int and E I think let me check I
[14:04] think um two second I have to check my
[14:12] [Music]
[14:14] uh big in I don't know where to document that and we have we're going to use an A
[14:21] String so here you're going to have like one two three four okay
[14:30] and where were here and here if I
[14:36] replace yes I
[14:49] replace then it's a a valid
[14:56] valid did I did demo all right and uh yeah it's the same if you
[15:03] want to use a a principal let's say you want to give a reference to the
[15:11] user uh you're going to do something like we going to do something like user
[15:21] and here you're going to do also this with
[15:27] principal and that's very specific to uh what we do here and here you give the
[15:35] principal as text so um let's just was here let's just
[15:42] take this Principle as text all right and here then
[16:02] you are what you need all right okay
[16:10] um if there is no question let's continue
[16:18] the um here that was a an input from bicycle so
[16:26] that he said that the stop explanation were not that clear
[16:35] here so so I try to be a bit more verbos and we added the fact
[16:41] that if it stop it still consume cycles for the space that it occupies and also explaining
[16:53] that it's deleted after after some times when uh when there is no more
[17:01] Cycles okay it's not beautiful I
[17:10] probably uh improve that I think I displayed that last time but um yeah
[17:18] so here I added like a link so that you can directly open the your satellite without the need to go to to the
[17:27] hosting if we check like when you have a custom domain it's endd because here you directly
[17:33] have the the it just pick for right now I just picked the first one so like the first custom domain that's why here I
[17:41] got vvv and not not uh I draw we can iterate if we want but I
[17:49] think it's Endy that's a small number formatting change ah yeah so that's kind of cool on
[17:58] the I see there is a new metrix to that gives you the amounts of queries your uh your smart contracts
[18:06] made so for example here we see that IC draw has got 15K query calls
[18:16] that's billion of instruction yeah billion yeah billion I think and that corresponds
[18:23] to 600 Mega of responses and uh yeah I mean it's kind of like funny starts for example we
[18:32] notice that the Juno website has reced half a million query calls since since it exist and he
[18:41] already responded with n Giga of responsive yeah it's I mean it's like it's it's fun fun
[18:50] Matrix and uh the thing is like every change I made in this pain is available
[18:57] in in in every um satellites of course but also if you go to your uh let I'm going to go here
[19:05] if you go to your mission control you also have that you see and if you go to your analytics in
[19:14] the settings you also have this uh this inform where do I put that ah here in
[19:22] overview you also have this information right yeah bit less calls but
[19:30] nice okay and then we have this we we we we had a look at the
[19:38] option last week right so in the settings now you have the
[19:45] freezing thresold option an option to set the eat memory limit and the Reser Cycles limit and so
[19:52] on and here in edit settings you can change this value
[19:59] and I Oly added those settings in the documentation in miscal settings you're
[20:06] going to find a bit of explanation um yeah I hope that I try to
[20:13] to add some some example that yeah that says something in
[20:19] English yeah I hope it helps um make this editables for any modules
[20:28] and and yeah so Chang it a bit the the structure so now it's all like every the
[20:37] mission control the analytics and so on they all have that overview and the insid with the query the monitoring and the settings here first the settings and
[20:45] then the controllers right so that's small eror blah blah
[20:54] blah and uh yeah in terms of sa it
[21:00] itself there is a new option to list uh documents and assets with update
[21:09] and created at so I have that
[21:19] somewhere if
[21:21] [Music]
[21:22] we so here I just got got a small examples
[21:30] let me the
[21:44] library anyone ask question no right okay so if I go to I go probably a list do
[21:54] somewhere yes so here in the filters you have the matcher and in the matcher
[22:02] you have now optionally created at and updated at right
[22:11] and those how does that work
[22:17] so either you provide an equal so you have like match
[22:26] equal and you say the time should be equal to
[22:33] this or you have greater than and then it takes all the time stem that are greater than that you have less
[22:42] than and you have also between and if you specify between you can say the time stem should
[22:49] be start here and and E right
[22:57] oop no that's my fault it's speak all right op okay so yeah that's new and you have
[23:05] that for created ad and updated ad and uh yeah there is a
[23:15] new max memory size option which is currently only available in the in the configuration
[23:24] so do I have a b config here yes no oh that's old um let's take another
[23:35] project more project there is more beautiful it is
[23:42] so let's just update that
[23:49] one where I got the types so last week we added the setting things
[23:58] blah blah blah so if we look at that now here I can configure my storage mean the Juno
[24:07] config file and here there is like a new max memory size option so that max memory size option if you provide that
[24:17] you can say for example on the E I want that's in bytes so if you want like
[24:25] one giga you you have to or more you have to put that I think it's in it's a big too all right
[24:33] you can say okay the storage accept on the E as much data as that but then when
[24:43] that limit is Reed any upload of new assets will fail the SAT satellit will work normally but it
[24:52] fails after that limit and the same for the stab memory where you can say okay I can
[24:58] accept as much and then it start to fill and since I did that for the storage you also know have that for the data store
[25:07] where here you can add the same configuration okay and yeah of course when you have
[25:16] done your uh your configuration then you go in your uh in your editor in your terminal and you onun jun j confing
[25:25] right okay and and um of course this has all been
[25:33] documented so if we go to um the dock build data store
[25:42] so if we take the list document what I told you about the equal
[25:51] greater than time St blah blah blah you're going to find that here and at the end you're going to find
[25:58] configuration with this max memory size mentation and if you go to storage you
[26:07] have the same if you go to list you're going to have the L matcher blah blah blah and at the end you're going to have
[26:15] also the the configuration for the maximum Max size and here you have a reference to the hosting because all those
[26:23] hosting like uh like HTTP and so on are documented in the hosting
[26:31] section right uh yeah that's a bit of clean up for the other junal life we
[26:37] made that's uh key and yeah so that's basically
[26:47] it yeah like I said not a crazy big release
[26:53] but kind of really handy features and let me know how the the the that function here go out if you need more
[27:02] fine tuning or whatever please let me know by the way I going to delete that since I'm already
[27:09] there all right cool
[27:17] so I guess we are fine here so we going to continue with
[27:25] our Jun calendar project
[27:32] so close that close this okay
[27:40] and this this this St so do I make ah yeah okay
[27:50] so open source Juno calendar that's our our project right
[28:00] and we were
[28:06] here so we
[28:21] had not where where we are staying last week yeah where you can not yet up ah
[28:32] yeah I should I should had something in the CLI that starts dock
[28:40] [Music]
[28:44] automatically that's so big all right so we have that stuff here right
[28:55] where uh we did last week the things where I can share an URL and then I send that URL to my friend and my friend see
[29:03] the 3 this so maybe the first thing we can do is we
[29:14] can update our dependencies right so what I do is I use that tools to
[29:23] update everything and then i i cherry pick what I want so I don't want
[29:32] that and I don't know what it is but I should probably remove
[29:43] that that was not a good idea what's happening
[29:50] here it does sorry let me do it again so let's
[29:59] install the dependency let's remove that
[30:10] stuff all
[30:20] right okay and now we're going to do update that
[30:32] so that's the the file we need to start and deploy Juno right and
[30:42] we going to install the last version of
[30:55] corer All right so
[31:04] and I noticed that I was probably drank when I set up that project because that's another library
[31:11] that is correctly set all right so do I have something
[31:20] else that is wrong no it's a bit cleaner and just
[31:28] or move static
[31:37] see right and I'm just going to do that for no reason other than cosmetic
[31:49] one all right we are back on track right so
[31:59] I was thinking that no question yeah it would be nice to direct
[32:09] even though we don't want to to to mess around with the UI since we want to where did we document
[32:18] that here no I see
[32:28] yeah we want to to to f at potential event that have potential date so even
[32:35] though we don't want to to go crazy in the UI maybe it will be good to have that like with two or
[32:43] three date so that we can be a bit closer to the to the real use case right so even
[32:53] though that's going to be super that's that oh that's why they ask it for
[33:02] globals it's a slint funny
[33:09] okay that's weird why you do that oh did you know
[33:16] that I don't I didn't know okay good then I I reinstalled that
[33:26] stuff okay okay okay okay
[33:41] okay okay I turn restart so that webstor pix
[33:49] that okay where are we so it's not going to be like beautiful but let's just
[33:55] duplicate those so that we have so select
[34:03] it and then what that
[34:09] stuff okay so we're going to do that
[34:17] is just going to duplicate things and that's going to be ugly doesn't matter okay so I going to
[34:26] do he going to come select it one and this going to come select
[34:37] it one all right and then we're going to do
[34:47] the same because let's get ugly let's get two two two
[34:58] to right
[35:15] and just so that we have two dates when we do stuff right blah blah blah
[35:21] select it and then we put just another
[35:34] [Music]
[35:35] be so one two right and it's going to be
[35:45] two all right just so that we don't do dat and we put one date and here just just
[35:54] so that we add two okay and then here in
[36:00] the I guess somewhere you have a list do right
[36:08] umah blah blah blah blah blah blah blah event display
[36:24] it okay so what we going to do we going to
[36:32] do oh I always forget so what does that work
[36:43] again as okay as
[36:51] did and here we're going to put this one there and that we
[37:06] up yeah it's it's pretty ugly
[37:17] but Flex Flex
[37:27] just let's put it yeah it's not beautiful but and here
[37:36] we're going to do a class flex and flex color Flex col so super right okay so we
[37:47] know that this one has two dates and if I share the link yeah all
[37:54] right okay and know what we want to
[38:06] do when I share the link to
[38:12] someone so here I going to sign in with another user
[38:21] right funny
[38:38] all right so that's not good why what did we
[38:48] do so ah we have read that is public so
[38:55] that when I sign
[38:58] [Music]
[39:00] in I get all the that's a bit that's a bit of
[39:10] pity a bit a Pity I don't want to have everything
[39:17] when I sign in here as a as a user that should be empty right so
[39:32] okay so here if I this should be empty now yeah exactly and if I sign in with
[39:39] the first user then I should have it right however when I share a link so
[39:48] I send the link to my friend to ask my friend he do you want can you join one of this
[39:54] party then yeah I don't know why we have one here
[40:04] that's a good question so uh where do we where were
[40:12] we so public route event page here we have get
[40:20] duck so yeah I I I get the dock from the events and what do I get
[40:30] here what did it return and Define it yeah so and E just that
[40:39] I that's funny ah yeah it's because you know life is hard
[40:52] um oh no let's just do that all right
[41:22] okay okay so it means that
[41:29] we need two columns actually
[41:38] yeah yes yes yes yes yes yes
[41:53] so no no no no no no no it's correct that it's public the only thing is
[42:04] like yeah yeah yeah so it's public but I'm the only one that can change those
[42:12] so that's correct but what's not correct is that
[42:20] in the list I should scope so here no I going to have the the event right so
[42:28] where is the there's no l but here in that particular screen I should
[42:36] scope the list because since it's public it gives
[42:41] me the list of everything so that means
[42:49] that we have a filter for that or something filter I guess
[43:00] owner is me and me is the user
[43:10] store get princi key yeah sounds good ah um let's
[43:22] do yeah I know it cannot be empty here but uh um
[43:30] let's let's do that then yeah it's not not the proper way to
[43:41] to under your but anyway so here I don't have those but now if I sign in with this
[43:51] one rep there okay so still public
[43:59] but we request those of the particular user all
[44:12] right okay
[44:21] okay so don't to work with to it's going to be easier so I send the
[44:29] link to my friend okay now we want to have the date
[44:36] with checkbox so that I can select because I'm the friend I can select which event I can attend right this
[44:46] means that in this page
[44:54] uh in the document we
[45:02] [Music]
[45:03] have yes so f f f Flex span span so
[45:10] that's that's a r right so for each
[45:22] date so for each
[45:29] date we want a whole
[45:39] and I'm not sure anymore if I can do that can I do that
[45:51] so and if we want to have
[46:00] so that's again it's not like it's not
[46:06] production ready code okay
[46:15] so ah here okay so here I got the first date here I got the first date and then
[46:22] we going to add a checkbox so why do you have so
[46:44] much yeah it's really important you know like the spacing all right um so we want the
[46:52] checkbox to add a checkbox for Stuff uh I have for a check boox in the Juno code so I don't
[47:00] want to re one the wheel so somewhere here I guess I got to
[47:09] checkbox yeah here so it's like this in okay
[47:19] so span span give whatever and we're going to
[47:27] add which is the checkbox
[47:34] and uh okay so we going to
[47:40] [Music]
[47:46] need it's an array of object and each date we say if it's checked or not
[47:53] checked I guess going to
[48:04] work we have something like potential
[48:11] dates and those going to be an array of
[48:18] dat and attend check it selected uh
[48:35] default and here when we have loaded the event what we're going to do is we're going
[48:42] to take
[48:44] [Music]
[48:45] those and we're going to map so here we have a date and you going
[48:52] to rate and check it going to be fals per default
[49:06] right okay yeah
[49:23] but oh okay um
[49:36] um all right and so
[49:47] here like this and then here that's going to be it and
[49:55] checked o I'm not no that that sounds that sounds
[50:03] bad so that's good
[50:11] here but okay just to see if we are really
[50:21] far away
[50:37] okay and now uh we don't want we probably want
[50:45] unchange I guess
[50:59] super super so what we want
[51:05] is each time un select date I guess huh
[51:14] right basically we we each time I click here I want to toggle the corresponding
[51:20] check element right so yeah so what I'm going to do is here on
[51:31] selected date we it's really KN code but let's let's do that
[51:43] and toggle and toggle this one right so here we're
[51:53] going to have like
[52:10] okay so here each time I move something it's like potential date
[52:17] becomes potential filter
[52:29] um so here I going to have the date and what I'm interested in is this
[52:38] one so we want um get
[52:46] time one the different
[52:58] right different at this one and we add an object which is date
[53:06] selected date and check it becomes check it all right so that way every time I
[53:16] click the whole object that
[53:22] contains the selected date change okay
[53:30] great all right that's good so I'm just going to add s code so that next week we we know
[53:39] where to continue so what we're going to do next week
[53:48] is we going to need a collection
[53:56] or onti where to save the user choice
[54:03] right because once I've done that we want to of course it's ugly but we want to save that
[54:12] somewhere here we want to submit to save those choices
[54:20] and then we want to display the
[54:27] potential attendees per dat or the one that
[54:33] created the event so basically here if I going to say I can participate here I cannot participate here submit then save
[54:42] and then on the one that that did that e we're going to we're going to display a for that day there is one person for
[54:50] that day there is two person ah um t tck tck
[55:00] side quest do we want to make this
[55:09] public do we want user to create a profile sign in
[55:18] with authentication and we probably want to
[55:26] provide a username or surname for the entry okay okay
[55:41] okay yeah it takes more time but we slowly we slowly get
[55:49] there all right um that's already it for today so
[55:58] if you have any question please let me know you can always
[56:04] join and ping me also on Discord or whatever Twitter and so
[56:12] on thanks for joining the call and enjoy your
[56:20] week byebye
