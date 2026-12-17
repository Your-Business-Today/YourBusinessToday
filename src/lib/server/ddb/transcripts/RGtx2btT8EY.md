---
videoId: RGtx2btT8EY
title: Juno Live 16
streamed: Streamed live on 18 Nov 2024
url: https://www.youtube.com/watch?v=RGtx2btT8EY
---
[0:06] hey everybody uh welcome in this new episode of joural Live Already episode
[0:16] 16 looks like the live stream is working which is fine I should maybe invest in a mic I've noticed that the other day
[0:24] which I did not had yet but I should probably do that but yeah so
[0:30] let's CLE this today's episode so we have two things to EXC review what it what you like
[0:40] today one things is I want to go through the new hodies and show you a bit what's
[0:49] new and once we have done that maybe or for sure we can
[0:56] uh update the our demo app with the new relies and
[1:02] then start working on P which was a topic proposed by Richard so
[1:11] yeah um let's do that so yesterday I've released a new
[1:22] version and one of the major change is the fact that
[1:30] recently the computation and so on cost has been increased on the IC so as we discuss on Discord and open chart to
[1:39] reflect on those changes we also or I also updated the amount of
[1:46] cycles that is used to spin new satellites or Orbiter so I used to
[1:52] use 1A 1A 2 or something like 1A 1 and because I said 1A one every new satellit
[2:01] was spin with something like one teres but no because it cost a bit more I have to provision with one
[2:09] comma six th cycles and uh as a result we also decided that we increased the
[2:17] price from 03 ICP to 04 ICP for new satellites and new orbital still the same like every new developer that start
[2:25] as satellites for free but the additional one on the fature side there is like a
[2:34] new interesting I think I hope you you're going to be agree there is a new interesting
[2:43] features which is uh um what you call that ah I did not
[2:52] update it yet but doesn't matter there is a new feature for data
[3:01] store and storage collection that is Max update per minute so this is something that exist for
[3:10] example in Internet identity and also exist in in the Juno console itself it's a it's
[3:19] a it's a counter basically that lives in the smart contract and you can configure
[3:26] it to say I want to have so many tokens low for an amount of time and you
[3:33] increase it and once you reach the limit then it thrs on AOW and that's for example
[3:41] useful uh in the console so that I can monitor how many new users there is and
[3:49] for example I can say I don't want more than 10 new user per minute because if there are more than 10 it's probably an attack or something so
[3:57] yeah and to make this relatively understable I simplified the
[4:04] UI part where I just gives you the possibility to set a
[4:10] number for maximum updates per minute so if here for example I put 100 that means
[4:17] that for that collection I will allow 100 right or 100 delete per minute and
[4:25] the user that does 100 one then PES and and uh yeah so it's an option so you
[4:32] don't have to use it but know that there is that option that you can kind of limit the number of things that happen in a collections per
[4:40] minute and this is implemented for the data store and so on but it's also implemented in the
[4:48] authentication so here what I did is that I set like a a limit per default for every new
[4:55] satellite and that's going to be 100 actually we we can create one do I
[5:03] have do I have yeah we can do that so demo Journal live so letra
[5:13] one and I guess it should take a second if I go to the authentication
[5:23] now you will see that here I have Max updates per minutes so per default now it means that the authentication for any
[5:31] new satellites accept 100 new users basically here per minute you
[5:38] can down as you wish and uh yeah I think it's kind of like a useful kind of
[5:45] security mechanism last but not least you
[5:54] see here I I've created that new user and or new satellites and before that when you had the new satellites if you
[6:02] opened the URL in the browser it was just failing with a 500 error or whatever ugly eror we had so what I
[6:09] don't know is that like the stock uh satellite is spin with a default I hope goodlook HTML page so if
[6:19] we open the satellites I just created and here you see that we have like a
[6:25] nice um a nice uh page and it gives you like the link that you can copy to
[6:32] create and spin a template and you have a link to the documentation to the integration
[6:41] depending of what what framework you want to use some continuous integration explanation and a link to the community
[6:49] I think it's useful and um to do that I I Creed a
[6:58] new a new template here you see so what what it does it's every time it builds
[7:05] it it generate an index page and then when I build the satellites I get that index page and I put it in in the in the satellites which is not the interesting
[7:14] part but one things maybe that that that that is interesting to know is
[7:21] that um I've set all the pages to be per
[7:29] default not cable because of course like if you just pin your project you maybe don't want to have it out of the book
[7:36] indexed by Google and we don't want to have a zillion times the same page indexed and yeah once it's deployed you
[7:44] can remove the page or if you if you do a deploy the page will just be over
[7:50] right with uh with your your things and um yeah what what what's in also
[7:58] interesting is it just an index HTML there is nothing else it's not uh
[8:05] yeah that's it so we have that and yeah so we have a new version of the
[8:12] console a new version of the satellites uh I've updated all the crates because there was some change in the shed
[8:20] section and so on I updated all the Javascript file because there were new interfaces and so on uh there is a new
[8:29] version of the
[8:30] [Music]
[8:32] CLI to to reflect also the same change and I also bumped all my infrastructure
[8:38] to note 22 so every there uh I updated the the the plugins and when I did so I
[8:46] actually noticed that the next GS
[8:51] template of uh of uh of where do I have
[8:58] that the nextjs template for the for the creat here was still using next 14 so I bumped to next
[9:06] 15 and uh yeah it's kind of nice to to also have the last version means that in
[9:12] our templates both felt and next use the the last
[9:19] version uh what do we have more uh I updated of course all the docker images
[9:26] with the last version of the replica and uh a few other small
[9:35] fixes yeah that is something new to which I still have to document by the
[9:42] way so we already always have that function to delete one single document
[9:49] or we had the function to delete many documents like where you can specify yeah as it called many documents
[9:58] but we didn't have like a function that says I want to delete all my documents
[10:05] that I don't know like matches the key whatever and sorted by X and uh yeah so
[10:14] those two new function basically um take the same parameter as
[10:23] listing documents but instead of list they do delete um
[10:31] I don't know I I guess they have some limitation because you probably cannot like delete a z on INRI at the same
[10:38] times but maybe it can be useful to some um and for the for the serverless
[10:45] function there is also two new hooks there is on init and on upgrade it means that if you write serverless function in
[10:54] addition to having those hooks that that are triggered when document or an asset are modified you can
[11:04] also start something when when when for example an upgrade happens and that's particularly useful for example if you
[11:13] want to to to have your own round job or timer that that runs means that on init and on upgrade you
[11:21] can start your timer and do some some stuff which was a bit more difficult before yeah so yeah kind of like not the
[11:30] smallest release but not the not the biggest nether all right so if there is no
[11:40] question I suggest that we what don't know no I forget something
[11:49] of course um so let me first delete this
[11:56] uh this uh this demo that we just created because we don't need it and there is one more thing so last
[12:06] last week we we in Jal life we had a look at the derivation origin we have set up up and in that derivation origin
[12:15] it was always meant for um for derive with like a custom domain you know but
[12:22] maybe there is someone that want to change that or someone like
[12:29] like kco wants to and ask if it's possible to set a derivation or Orion
[12:35] based on the satellite ID URL and that wasn't possible so I changed this means
[12:44] that for example I'm not going to do it but let's say that's our application you know
[12:51] and instead of having to hosting where you going to set like redo the wizard to to change the the the derivation origin
[13:01] what you can do now is you go to authentication and into the settings you're going to have
[13:10] configuration and here you can edit your configuration and change it so for example I say oh I want know to always
[13:19] log my user with this URL then I can do it for for of course you have to pay
[13:26] attention that why there is a warning because if you already user and then you change your derivation origin the next time they sign it they going to get a
[13:34] different principal and then they're not going to retrieve their data so yeah so maybe something people want to set up
[13:42] when they start or something like that but it's nice to have it as a as a configuration option all right
[13:52] so here that's our bule up right and I can actually not upd it in the
[14:01] console because we have those serverless functions so if I would update it in the console
[14:10] it would use the default and then it would delete my code so if I if I go here you see I have that warning that say hey are
[14:18] you sure you want to to upgrade because you have some C code there and will be lost so so
[14:26] instead we we going to just make the upgrade I'm not going to do the upgrade because I I
[14:35] would have to open my password manager but let's have a look how we do that
[14:48] so I go to our project and I open it in my editor
[15:00] okay and here everything and I GNA
[15:13] Zoom right okay it's not easy to to set
[15:20] the right good so I'm on Main I guess I got all the last changes
[15:29] and I want to to update the project
[15:36] so what I need to do is I go to my server list back
[15:43] end and here I going to of course here it's because I'm using rust Rover it already show me all the dependency that
[15:51] are not up to date but if I go to the version I will find the same information so here this two
[15:59] noile satellites will be updated to 21 here storage
[16:06] [Music]
[16:10] 12 collection to n yeah I guess you understand what we
[16:17] are doing right so shareed 22 macros three and here youtil I need
[16:27] to do it too because that was in a previous release oh sorry here U previous release
[16:33] macro it's the new release and that's not something that is documented but I think I should find a way to document
[16:42] that actually I also updated in Juno if you if we go to the to the source
[16:52] code you see I also updated the iccd card to last version I think it's it's
[17:00] written here and there but it's not clear what version so I need to improve that documentation but nevertheless means
[17:09] that here and here we want to update right okay
[17:17] and if I build no I guess it will fail or succeed no
[17:25] IDE so it's always the same
[17:44] okay and uh yeah makes a bit of time because there was like
[17:51] one bit of of things to update right
[18:03] and I guess it going to fail I'm not sure but I would say that it should fail no no okay that's
[18:11] nice ah okay it doesn't fail because we already disabled all the
[18:19] features here okay you know like since there are those new
[18:29] function here there are also hooks so I would have expected the the build to tell me ah but those hooks are
[18:35] not implemented but since we are already disabled all the def features then it's it's fine we don't care about it all
[18:44] right so here we see it it opened and it has all right so just because I have to
[18:52] format things so here there is no no change but
[19:01] yeah like the the new version of the of the CLI automatically adds a a command to say that it the file is automatically
[19:10] generated that way we we are aware that this is gener dynamically generated so I I'm not going to did that there is like
[19:19] those new function that I told you about and uh yeah so
[19:30] yeah that's that's typical typical so so here we going
[19:44] to so we going to re inject this and
[19:49] that okay and then we are good so
[20:00] update Jal satellit 0021
[20:13] right and yeah uh as I told you once I've made the upgrade what I would have to do is like I would build
[20:21] my my uh my satellites and then I would have to upgrade it manually so I would
[20:29] have to make Juno upgrade minus
[20:36] source that file minus Target my satellites and then that would do the upgrade but of course if I do it right
[20:44] now I'm going to be ask about my password and then I have to open my password manager and I'm streaming and I
[20:50] don't want to do that but I will do it afterwards all right
[21:04] great so first to not that about all the things
[21:13] like you see I still have some work to do to document what I presented to you
[21:19] and I also have like somewhere uh um
[21:27] uh I should have a task that says better document uh the or to or to to update I
[21:36] think yeah that's the one so I going to do that now I mean no not not not in that
[21:45] particular call but yeah soonish like in the next few days all right so we are good and we can go
[21:53] to what happen here
[22:13] I guess it's the build right okay yeah we can discard this oh
[22:24] no anyway all right um
[22:31] okay great so what we wanted to tackle today
[22:42] is the pation right so I'm starting the back end I'm starting the front
[22:49] end and I'm going to sign in here all right
[23:06] yeah so you see here we have like zillion of entries and yeah like we did lots of test and
[23:15] that would be like a nice uh on the dates I think it's the right word to um
[23:24] to implement some infinite scroller or pation and
[23:33] um I think we're going to go with pagination with buttons because that's that's a nice way to explain it without
[23:41] adding the the member jumo of the of implemented our own scroller so let's have a look where we
[23:50] have that I guess we have a list do somewhere here okay so
[23:59] if we look at what we get when we list the data so yes we have the data but we also have some more
[24:06] information so what do I get I
[24:15] get the number of items and three items per page so if I
[24:23] do like pagination going to tells me and also the matches length and the matches patches so let's have a look at
[24:33] the documentation list
[24:40] documents so blah blah blah blah blah blah is the result
[24:50] documented collection filter that's what we're going to use and usage ah so we got the MMS which
[24:58] are the data we have the items link which is the overall length how many documents we
[25:06] have in the collection for that much is the the query if the query is paginated we're
[25:14] going to have the number of
[25:22] page available that's the total number of matching result result if we do some
[25:31] filtering and if the query is paginated we got the total number starting
[25:39] so yeah let's start building
[25:47] something first of all I think is if we want to have
[25:53] imagination we need to have a particular sort order because if the
[26:03] data are always delivered in another order then we cannot have that pagination
[26:11] since we want to have a reference to always take the the next batch right but what as a reminder what we want to do
[26:22] is we have a list of entries right and what we want to do is like we want to
[26:30] first list those and then if I click next then I want to list those and
[26:40] if I click next I want to list those and if I click back I want to list those and so on and so on right so to do that we
[26:48] always need to have like a reference on that
[26:56] particular entry and say ah I want the element that start after this one so that you have this and then you do the
[27:04] same again give me after this one and so on and so on sorry
[27:13] so first things we want to have we want to have like a constant order so for the order we going to have
[27:21] desk or not so let's say true and we want to have a specific key for the field so we going to filters on the we
[27:30] are sort on the keys okay let's
[27:41] do which is correct I'm not sure what's happening what dates I'm using here ah but
[27:50] yeah anyway okay then we
[27:57] need we need like um that that particular reference
[28:03] right which is the start after and if we have a look
[28:12] here mat sure it's it's like a filter it's what do we want uh and the pagin we want the start after
[28:22] that's the one we are looking for so let's here
[28:30] start after reference right which going to be string or undefined
[28:37] and going to be a state okay and here we
[28:48] do aat we say limit we want 10 per 10 for
[28:55] example right and start after
[29:01] okay right so here what it does is start after is not defined so it gives me from
[29:10] the beginning and limit 10 is because I want 10 and three so now we are
[29:18] here okay great
[29:28] so what we're going to do now is we're going to use
[29:39] those here I know I got like element zero 10 elements and I got 10 elements
[29:47] on this page and there are a total of 1003 so what we want to do now is
[30:01] we want to take this one the last
[30:10] element and get the reference so what we going to try is here start it will need
[30:17] some iteration right but matches Pages let's go like that
[30:31] so what we do is on the
[30:39] data we take much PES it's a b it yes
[30:46] so um here that's an array and we let me
[30:54] print that that will be more graphical it's an array so we want to access the
[31:02] last element to get the key so what we do is start after is that
[31:10] array let's go CL that oh no I going to use undefined just in case it's undefined
[31:20] so on the last position nine I want the key
[31:29] I guess that's a number that's why it's complaining ah it's possibly undefined
[31:38] okay so let's do that here we're going to
[31:48] do and here no it's complaining because it's a big in so I wasn't bad one
[32:05] any okay so so if we have a look now oh that's
[32:16] nice we have like an endless loop 20 why is that it's because I'm setting
[32:25] start after and each time I'm set start after it will start so we're not going to use a
[32:34] state because we don't want to be to start Auto to start automatically we just want to save the
[32:42] value all right so let me do it again so is the right one
[32:51] okay so now we going to add a button
[32:58] so here I got T so the table is here so
[33:05] let's that next is it there okay
[33:16] so oh do we have do we have a component button oh yeah we have so
[33:29] okay and and why is complaining because you
[33:36] want a non click and here we're going to do next
[33:44] and and next and here let's do a function
[33:54] next okay and when we click next what we want to do is we want to call list
[34:05] again that's basically it so
[34:16] okay nice you see so when I click it goes to list and in list what it does it
[34:24] it has the start after so each time it gets the new
[34:32] entries okay but of course at some
[34:42] point I don't want to go further and here I guess if I
[34:50] click next it's going to fail yeah it even starts again from zero it's nice
[34:58] but what we want is to say we have reached the limit and I
[35:06] should not be able to go next further right so what we need is a Buton let's
[35:14] say let next enabled okay and we do here we
[35:21] do a state which is enabl per default and what we going to do is
[35:32] is so when what is next enabled so what we do
[35:43] is like if
[35:55] the we have the limit
[36:05] here okay so
[36:11] if the number of matches
[36:21] equals the limit then we can it means that we still have data to fetch if the match is here
[36:29] smaller means there is no more data to fetch so what we can do is then we can if
[36:42] here right
[36:49] oh H I like when it doesn't work
[36:55] um why is that because I don't have H them
[37:04] lengths and eem length is the number
[37:16] ofal numbering of the P okay
[37:24] so sorry let's have a look where is my
[37:45] console and we are ma Spees let's do
[37:53] that so what do we have we have 10 and 10 10 and 10 10
[38:04] 10 and E we are 10 and
[38:11] three okay interesting so that means that we need
[38:22] to right so e we're going to
[38:31] all right and then we need um prw button
[38:40] right so we do something similar
[38:58] okay and we going to do they're basically the
[39:07] same I think
[39:17] so now what we do is first
[39:25] the previous bot pruse
[39:33] [Music]
[39:35] Buton pages so we want to have the page yes
[39:40] so here we had the itms page when we
[39:47] get a page that is bigger than zero then we can go previews
[39:56] right when it's not the first page what is that when it's not the first page I
[40:05] don't have previews but as soon as I go to this next page then I have preview button
[40:16] right okay and um what do we want to do when we preview
[40:25] so when we eat prev so let's say we are here when we
[40:34] eat previous or let's say even that we are here what we want to do is we want to list those so that means that we need
[40:41] to have this pointer that is here
[40:49] yeah basically so we always need to keep track for example
[40:57] of what was the previous the previous start after which is a bit weird but yeah
[41:06] so we have start after we call it start
[41:12] before why not so let's go it like that
[41:22] so like that so the first time we
[41:32] [Music]
[41:35] list start
[41:37] [Music]
[41:39] before and equals the previous start after okay and then when when I come I say oh that was the previous one yeah
[41:48] that's that's not too bad the only things know that we need to
[41:55] have it's it's a bit like code right now I have to think the things we need to do is
[42:03] like when I click preview I basically need to set that one
[42:10] to this and when I click next I need to click to say from start
[42:19] after okay
[42:25] so um let's missing two seconds um so what we can
[42:34] do is when we
[42:41] get when I click Start after I want to do that but when I click
[42:50] Start before yeah that's that's going to be really ugly code but but
[42:58] basically here I think I should do that I don't oh
[43:07] next no
[43:37] [Music]
[43:48] is the last no that's not correct that's the first yeah so
[44:07] and here we set the item so start after we take
[44:15] it so it should
[44:22] be me to Second To Think
[44:33] all right so we have undefined and azer and now we have ah yeah all right
[44:44] so and we should have undefined it's always one page less I guess
[44:54] so and
[45:08] I feel like having like you know you go you go to an exam to to get a
[45:18] job oh it's not my day um I think I started the wrong way uh
[45:28] let me show you so start before is undefined which is
[45:35] nice then if I click next I still have undefined so if I
[45:45] click previous that works right okay that works let
[45:54] start now if I click next
[46:02] before would be come this one here
[46:20] so okay F so if I click here should be undefined
[46:32] but before if I click next should become one I
[46:47] guess there is something fishy in my code um
[46:57] it's funny that I implement the platform and I have trouble to implement that so here we are after this undefined
[47:06] for before that's correct if I click next
[47:13] then which page am I I'm lost next I got undefined
[47:21] start is one which is correct but now
[47:31] I ah I lose track of the one which is
[47:42] actually blah blah blah
[47:54] so which is correct
[48:11] yeah it's always one before
[48:31] when I click next I fetch the next
[48:39] and before I have the
[48:46] next which is wrong it's like two before right so
[48:59] a bit dumb um how I going to do
[49:06] that have it so it's undefined and when I click to go to
[49:15] next is still
[49:17] [Music]
[49:19] undefined when I go click to go let's think graphically
[49:29] that's my first that's going to be when I click seun my pointer should be on
[49:35] undefined and when I click the third my pointer should becomes this one which is
[49:43] the previous previous start after and not this one because that's like and when I go to
[49:50] next start after has become this one but this one should become this one right
[49:57] right okay and all do I put that together is
[50:04] like let's start when I click the first time
[50:11] next when I L the first time I got this and I got that
[50:18] and if I click next this one become this one and this
[50:27] one should remain SL all right so that's the ugly code I put together before
[50:36] and if I click next this one goes
[50:43] here and this one goes there but I lose that information
[50:51] before yeah yeah yeah yeah yeah yes oh
[51:03] what we're going to do is we're going to track that so is the first time page it's undefined
[51:12] it's the first page I click next and this one
[51:21] remains and I already lose the information that's that's that's that's a bit
[51:29] dumb yeah so let's uh I'm missing something I'm
[51:39] pretty sure we want to have the key we just
[51:45] going to save the two last keys I
[51:55] guess yeah that's a
[52:06] solution okay we're going to do that um it's start before is always
[52:14] start okay so that when I come
[52:20] here is this then I click this one become this one but this one one become this
[52:29] one okay but now if I click before For the First
[52:36] Time start after should become undefined
[52:45] so okay so just the knife code right so
[52:51] next previe next previews okay now
[52:58] we are here and this one becomes here and this one
[53:06] becomes there now actually this one remains here and here this
[53:16] one that okay okay
[53:24] so let's do that first page it's
[53:37] undefined here I'm on the first page it clicks in defined but but but but but but but but
[53:46] but I need to save this one too so we're going to introduce a new
[53:51] [Music]
[53:53] one which we're going to called
[54:03] start since I don't know what I'm doing okay so at the start they are like
[54:20] this okay then I click on this one and this one remains there and this
[54:28] one becomes this one so this one should now
[54:35] be set to undefine it if the what where we using the itm page
[54:42] right so if itm spee
[55:03] okay okay and then here if I click
[55:08] this I go here then start becomes
[55:16] this which is nice but that not going to work the next time I click there which is
[55:24] the so yeah you know what I going to solve that for next
[55:31] week because I already have implemented that here
[55:38] right we see here that we have a pation
[55:54] so let's see who I have implemented that yes
[56:05] exactly so I take the ID all right I see all right
[56:12] um I clear that for next week and we continue to implement that
[56:22] function so nevertheless I hope it was an interesting event sometimes it takes a bit more time
[56:30] to do stuff and uh enjoy your week speak soon byebye
