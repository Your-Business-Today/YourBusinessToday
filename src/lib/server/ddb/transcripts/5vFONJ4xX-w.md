---
videoId: 5vFONJ4xX-w
title: Juno Live 3
streamed: Streamed live on 22 Jul 2024
url: https://www.youtube.com/watch?v=5vFONJ4xX-w
---
[0:03] hi everybody I don't know if we are live not
[0:17] yet is it working
[0:33] start out no yeah
[0:42] so hey everybody how you hope you are doing well on
[0:49] this cold summer Monday lovely
[0:55] day so I'm just checking if the live stream works
[1:02] out it's this yeah it does it's the third live stream but I'm
[1:09] still un sure or really everything works or not anyway
[1:19] so last week we discussed what we can build
[1:24] next and um yeah I've got some IDs but before we start that
[1:31] actually this weekend I had something to do on Juno's website which I did not do because I
[1:39] thought that it could be an interesting use case for those who are using
[1:45] Juno so let's have a look on the Juno's
[1:54] website this weekend I improved the the SD
[2:03] documentation and uh yeah it's nice but I was thinking that now that we have like a guide and
[2:12] example section you will be actually interesting to have here like a node
[2:21] GS um page instead of having that put in misuse but if we move that page then we
[2:30] going to have to configure it with a red direct otherwise the back link is going to be broken so I was thinking yeah we
[2:38] can move that page and set up the rir and yeah basically do
[2:45] that so here I got the documentation so it's aorist website
[2:52] right and here I have that page so that's not really related to Juno but we just going to do it so as usual I going
[3:01] to zoom my editor here should be better I hope and
[3:08] we going to move that page to the G all right so let's move
[3:15] it here right and let's rename it no
[3:23] GS and I want to have the page of the h
[3:32] H so take
[3:38] that okay so ID node GS T node GS that
[3:49] let's in the NOS context we can give that and because the next one I'm going to do seven and then I need to
[3:57] move it's already eight super and local development is
[4:03] already nine so let's just check five six 8 9 1 2
[4:14] 6 3 four yeah we should be good okay and
[4:21] um so just going to quickly check that we are good right
[4:32] okay so okay we're going to update that
[4:45] to going to update that too okay so here we have rest and then we have no GS and
[4:54] here we're going to have no GS right not too bad right okay sounds good
[5:05] so okay so I going to do a pool request restart so GS
[5:14] page okay and uh where was I yeah so
[5:25] e move no G page to guys
[5:36] okay so just going to click here so that was the original plan yes so here I go to
[5:45] the dog and I move
[5:55] this okay and what we also going to do since we are already there it's not related to
[6:02] the call but let's let's let's do that so we have seen here that we that's
[6:12] somewhere I got gab.com so use with asra
[6:23] right and
[6:35] here we have Astro yes we want uh it's because it's the van GS
[6:44] example okay I see so here we should put a node okay I going to do that another day all right
[6:57] so it's it's deploying and once it will be finished to to
[7:04] deploy this page here should lead to a 404 and we're going to have
[7:13] to redirect that page to this new page which is guides no
[7:21] GS right so I going to prepare the configuration while while while while it's uh deploying right
[7:30] an eye on that so when we want to to do um error Direct that's
[7:39] documented here in hosting we have these capabilities which are redirect
[7:46] so in our configuration we can provide a source that would be this
[7:54] pass and the location which will be the URL and the code to say if it's a permanent
[8:02] direct or so so what we're going to do
[8:09] is here in the configuration of the website which is J no
[8:19] config here you see already have some some some rir in place for
[8:27] example this one which six here
[8:40] right and ends here so what we want to do
[8:49] is take this pass here
[8:57] right funny and we want to go
[9:05] there okay so also going to provide a PO
[9:13] request for that
[9:45] okay so here it's deployed so technically if I call TL right now I
[9:53] should get a 404 except if it's cat of something so
[10:00] of course there is some delay did I
[10:07] deploy oh wait maybe some some
[10:18] [Music]
[10:22] cashing we deployed everything right and here I should have guide slash node we
[10:31] have it here so here
[10:39] funny okay so I guess it's the boundary note that still needs a bit of time to refresh the website ah here now we have no
[10:48] GS and here we don't have it so if I do it again that should be a
[10:57] 404 of course ah yeah no I'm done okay so the thing is it's
[11:08] not a 404 because I've deployed the new page but the old page is still there
[11:16] because the the build just deployed the new page it doesn't delete the old page I would need like for example to clear
[11:23] all the states and deploy again so that page get get goes away but what I can do
[11:30] is because I replace the P now is I going to check who am
[11:39] I okay I'm David so what I can do is like you know there is that clear option
[11:47] where if you don't give any parameter it deletes all the file you have done uploaded what we can do is we can do
[11:55] Journal clear but we give the pass to the file so here we're going
[12:02] to give that pass I need a slash at the beginning I think that way it going to just delete
[12:11] that file all
[12:17] right oh kind of no assets okay so do I have like a t
[12:33] okay it's not my day um asset cannot be deleted no assets so
[12:42] it's like that pass doesn't exist let me
[12:51] check when I build
[12:57] [Music]
[13:02] ah HTML I guess or SDA usage
[13:11] no this is the the the F name all right so
[13:19] okay so now I've said the the my my my asset canister I said my asset canister
[13:26] my satellite that have Del this page so now if I do a refresh ah finally I got an error all
[13:34] right so now what we're going to do is as I said here we have set up a direct
[13:41] from D pass to this okay this pass
[13:49] which exist all right so if we have that so what we do is you know config and
[13:59] this will take all my configuration and apply it
[14:07] again all right and if we go here now and if you refresh I got my rir that is
[14:15] in place yeah all right so where was I
[14:27] yeah okay so again what I did
[14:36] is in my project I move the
[14:44] file then I let my GitHub action deploy and once I was deployed I did a
[14:53] junor clear minus f with the absolute pass of the file so let include the
[15:02] extension and once it was deleted
[15:09] I set a r direct and then I did a junal config to set that
[15:17] up Okay cool so now it's very nice with the journal build if you go to the guide
[15:26] an example you're going to have no GS cool and uh
[15:38] yeah that's uh that's that's that's already it for for that particular part
[15:45] I hope he was cool enough
[15:51] so as a Next Step last week we discussed a bit the the idea of what we can do and what we can implement
[15:59] and we thought yeah that would be nice to have some some notification
[16:07] mechanism and I was thinking that instead of just so just implementing only the the
[16:16] mechanism maybe we can try to actually build kind of an
[16:24] application and then so that we see also all or maybe I can share how I structure the app like you know like where I put
[16:33] the guards and notification and all the things and and then then we can sign in
[16:40] persist data and then at the at the end of the process we we we we send a notification kind of like trying to I
[16:49] don't know like spend three or four different junal live on the on the same project like having building together a
[16:56] small app uh I don't know if that would be cool I don't know if anyone is in the chat but um yeah
[17:05] so that's that's basically my idea and um yeah
[17:19] so what I was thinking is we can build something like
[17:26] um a bit like um I don't know if you know do know or kly one of those app
[17:34] where you you can schedule dates and then then you can send that to your friends and
[17:42] your friends can come and pick the dates and so so so I thought that would be that would be a nice use case so you
[17:51] can do something like okay let's
[17:57] me clear this do I have a clear button on that
[18:10] application I don't have clear really yeah
[18:18] okay uh yeah so let's say we have a a user right and
[18:27] the ID is that the user sign
[18:36] in goes to adap do do we want to sign in yeah let's see if yeah yeah we want to sign in so the user sign in with
[18:47] a with two and once the login is done the user
[18:56] can enter different date C like that so let's say the the user
[19:04] want to have dinner with with friend like
[19:14] 22 it's going to be a bit small
[19:22] that yeah yeah so maybe
[19:30] ju 2 whatever you see my point July 25
[19:40] and anyway and then once once that
[19:45] done uh the user get a link
[19:59] and the link can be sent to to the Friends of
[20:13] him right and then when the when those open the
[20:20] link they go basically to the same view but
[20:31] they can answer if what date fits or doesn't fit right and ultimately what we can maybe
[20:40] also add is that when one person is clicking a day or
[20:52] so we going to I don't know we're going to do that but
[21:02] we're going to do something like a bad job pad chops going
[21:13] to this a Chone
[21:19] ear going to send some emails okay so that uh if uh John is doing
[21:29] start like David and Toby get an emails because someone has joined the the meeting so
[21:37] yeah uh yeah we probably not going to be able to implement everything in a in a
[21:44] go but uh yeah something like that does that make sense hope
[21:52] so so uh today I would say let's start by
[21:59] doing this starting the app and plugin to okay and my IDE is instead of reusing
[22:08] the the example I I start a blank kit and then I copy Brick by Brick what we need from the example so that I explain
[22:16] a bit why and and what we do okay um yeah all
[22:25] right so
[22:34] let's go so we going to do Juno atlet
[22:42] test okay we going to call that stuff let's call it right now let's call
[22:51] it just uh I don't have ID um
[23:04] Cal let's just use youo calar for no okay I want to make an
[23:12] application and yeah it's it's it's already enough uh challenging to to do live some live
[23:21] coding I I think I really would like to use view because I don't know you really
[23:30] don't know except the the the basics but I feel that if I if I if I select you we
[23:40] we just going to most of the time have me I going to have to try to search and
[23:46] see so I will go with spell kit even though spell kit V4 is really different
[23:54] from V5 so yeah yeah yeah let's let's do Let's do
[24:03] let's do that for the for the sake of things and here I going to select
[24:10] starter but just because as I told you I I want to that we put the pieces together that
[24:17] not that we just jump to the solution and uh not
[24:25] yet I want the local IM and yeah yeah we can start
[24:36] the yeah let's do that okay
[25:16] it takes at least ages nice okay so we have G calendar
[25:26] right and okay so what do we have here I can start
[25:38] this that's going to be the application so I already have the style
[25:46] and so on and so on nice but I can also start the local Dev
[25:54] ulator which requires toer
[26:10] okay okay so what do we have we don't have much we just have the
[26:21] layout here the various article and some libraries
[26:28] okay and if I check the config we have an empty config Ah that's
[26:37] interesting let me this has been renamed into Data store so I can open pull request or an issue
[26:48] if someone want to resolve it no config files
[27:01] rename DB to data
[27:20] store okay great um good so we are going to
[27:29] those are all the sours for the templates that uh that the the CLI is using so I going to go in the spell kit
[27:39] example because as I told you we we're going to go break by break so first thing first
[27:48] is we going to remove the logo here so in static I got that
[27:56] illustration so I'll remove that that's a background component so I
[28:04] will remove it we don't need it
[28:12] right we can keep this for now and E we want to run not things
[28:27] to okay okay and these articles here we don't need those right now
[28:35] okay so what I going to do is here I
[28:42] will remove to I going
[28:51] to all right nice so now what we want is we want to have the authentication in
[28:59] place right so what I generally do
[29:08] is I'm not sure if I do that here here I'm just SP keep
[29:17] example okay I going to take the example of the wallet it's
[29:24] going to be easier not really that's not a good idea sorry
[29:33] um let me two seconds yeah
[29:45] so first what we need to do is to in need chuno so here you see in the
[29:54] in the VD configuration of my project I already have the V plugin and here I have the container which is set to True
[30:01] which means that it will automatically inject the environment variable for local development in the in the
[30:10] project and when I build for prod it will automatically inject the the prod value right
[30:19] so what we need now is this part all right so in the layout
[30:28] okay so in my layout here ah yeah why would I do it if it's
[30:36] already done so what we have here is we say in need satellite so blah blah blah and it take carees of everything so now
[30:44] what we need is to go to table I
[30:51] guess and somewhere I should have
[31:00] L buttons give me two second
[31:11] template oh kit this is the one we are interested in
[31:21] so here we I going to take those two
[31:31] yeah exactly what and where is that
[31:38] us layout there you go so okay that's what I wanted to show
[31:49] [Music]
[31:54] you here in the layout
[32:02] okay and the final things we need to do is copy
[32:11] this okay
[32:22] so okay so let me explain a bit What's Happening Here
[32:32] I need to copy more than i s store user store user D so we take
[32:42] those two okay so
[32:47] [Music]
[32:52] calendar okay and this and we going to
[32:59] go really like all log log out log what time missing
[33:11] Buton
[33:22] log we have it here log out all right is
[33:30] good we need a type
[33:34] [Music]
[33:43] user okay and okay
[33:51] so let's um have a look what I did
[33:58] in the general layout of the application I added a component all like
[34:06] a context okay and in that
[34:15] context it does one important things is when the context is
[34:25] mted that's going to be more beautiful if I do that when it's
[34:31] mted it call that old subscribe from from the journal library and it set the
[34:41] user in a store okay and user option is either the user
[34:49] and Define it or n likewise on destroyed you use the Callback and it kills the Library
[34:59] list what I've also done is you see here there is a SW window that listen sign
[35:06] out or timer so here I don't really use it I just do a console log but what does that
[35:14] stuff does is if you go to the hosting
[35:23] here no sorry the authentication you have ADD Advanced and in advance you have session
[35:30] expiration so if you
[35:38] add a post in scal script to your application so here what
[35:46] we do is every time there is an install the file that is in this worker of the
[35:52] library gets copied in static worker so here if I look you see I got a worker
[36:00] so this will automatically copy copy a worker in your
[36:07] project so that when you initialize the satellit
[36:14] you can say workers through and by doing that it happens that automatically in
[36:22] the background in a web worker you will have a job that checks every I don't
[36:29] know seconds I think if the the the user authentication is still valid so it tis
[36:35] it ticks it ticks it ticks and when the authentification becomes invalid then you will
[36:43] have an event Juno sign out or timer that will be automatically trigger it so that way you can catch that and log out
[36:52] the user on the no it's automatically logged out but you can you can catch it so that you can for example change the
[36:59] root in your application you know like uh you you for example you notice that
[37:06] the authentication is is over and then you display again the login screen so yeah and here what I did is in addition
[37:15] I had to add this in the typescript defition file so
[37:22] that SP project understand the the types okay and
[37:30] uh blah blah and here I have a derive store so that's that's that's F stuff so
[37:38] basically what it does is like each time the user is set if the user is not new and not undefined then we can assume
[37:45] it's signeded and what it does it's if not signed it display the log out if the
[37:53] user is signed in or the contrary he display that and and uh yeah I don't
[38:00] know yeah that's basically it so so if I try here if I do a sign in of
[38:11] course I'm working locally so I have to create an
[38:20] identity okay and now have the L out
[38:31] right okay super so we already have the the sign in
[38:38] here okay and the login and the log out you know it works just like calling sign
[38:44] in and sign out from the library okay so I will make an
[38:53] intermediate pull request maybe which I should have done ear but anyway so Juno calendar
[39:02] so I going to make a new
[39:11] repository okay right and E
[39:34] maybe format is good just checking the lint file and the
[39:49] check then
[40:10] okay so now we should syn a bit at what would be
[40:16] the the the structure of the data right
[40:22] so every user can probably have a list of even the
[40:30] organized it's going to kill me I should have
[40:40] flag um yeah
[40:47] so we should think about the structure so a user probably going to have
[40:58] a list of event I guess right so the user going to
[41:06] have events so event
[41:12] one event two event three and each
[41:20] event going to have a list of dates
[41:28] so we are event one I take and those
[41:37] St so jly 22 July 25
[41:47] August 13 and
[41:54] then for each event now for each
[42:05] date for each
[42:15] date we're going to have who can
[42:25] participate use one Z
[42:32] [Music]
[42:33] two Z three okay
[42:43] so that's going to be a collection seems to make
[42:52] sense and then
[43:00] we might make one collection one collection
[43:09] with the ID of each
[43:21] event M and each event
[43:28] yeah I'm not sure we're going to have that so here I can we can this the
[43:38] events then the user select an event and when the user select an event we can retrieve this
[43:45] information but somehow it would be convenient to retrieve everything in Block but we can also have get
[43:53] money which doesn't wouldn't be too
[43:58] bad and when the user select an
[44:06] event they can add this are right so let's start can it let's start with
[44:15] the begin like we want the user to
[44:22] enter event so we just going to start by the the
[44:31] begin and create a form
[44:43] right okay so I think we're going to take the
[44:51] same UI as in the example so that when the user click
[44:58] new it opens the model and then then then we going to we going to f form from there
[45:09] so if we go to table I think actually we're going to
[45:15] take the same logic right so
[45:22] let's let's actually yeah I should have just take the example at the end of the day
[45:32] um anyway so here I we're going to modify that we not going to use note for sure this one I close it this one I
[45:41] close it no I shouldn't have not where was
[45:48] I here we're going to take the backdrop the
[45:57] footer we have L we have t t here
[46:05] okay we need that one we don't need that one so backdrop nothing particular
[46:13] model we are good and tble I think there should be an error because this is not
[46:20] here right so this one we remove it sample reload yeah we going to take
[46:31] this here okay so
[46:39] now signing in so that's still the case
[46:45] but I should consume the modal and the tble this
[46:54] two I go to the page here here yeah okay
[47:01] so here instead of events we going to call that no instead of Entry we going to
[47:08] call that evance right and when I here we going to call
[47:20] it that it's going to be SK
[47:28] an event okay and here we got that all
[47:37] right that's not too bad okay so let's format
[47:43] this oh uh all right
[47:59] okay and now what we're going to need to do is that here when I schedule an event I don't want a text area
[48:07] but I want I
[48:13] want an event name to get started right so what we going to have here first
[48:24] is and to have an input it's going to
[48:33] be nice one and place all the I guess like your
[48:44] event name and here I going to reuse
[48:54] that and yeah need to set Prett
[49:05] here right and what we want also to do is like
[49:13] when when the things are in progress I just want to display the input field all right so here we have our event
[49:21] name yeah not too bad actually like to have the the name
[49:29] before but uh yeah let's let's not re invent the wheel and we don't want to have attach
[49:40] file because we we just want to keep things simple I don't think we want to add assets here
[49:48] so we going to remove that we going to remove that we going to remove the input file
[49:57] F you can remove that we keep input we have show model progress valid yes yes
[50:04] reload Okay add okay F blah blah blah we remove
[50:10] that here that's n no ID it's all right stack and E
[50:24] we okay so just
[50:29] [Music]
[50:30] need and I
[50:37] guess what is like yeah not too bad okay
[50:42] so when the user enter an event
[50:51] name e
[51:01] we want to add like a calendar picker
[51:12] right uh yeah I'm using Tailwind here by the
[51:21] way okay so here we're going to have a calendar picker and once the calendar picker
[51:29] and when the calendar picker I actually want to to select multiple
[51:36] days so it might be multiple calendar picker I don't know how we going to do do that and when it's going to select
[51:43] multiple days then I will click submit and that should persist the data
[51:51] right but yeah I really want to have like a have that in a group that would be
[52:01] nice like have like a don't know if I should use a
[52:06] [Music]
[52:08] d label here we're going to use
[52:15] this we're going to give it a name event name
[52:26] yeah it's a bit more uh I don't know of like I like it like
[52:42] that oh David that's not better uh let put that
[52:50] here p x p so
[53:00] no that's the going to add some margin here I guess that we do all right yeah that's a
[53:09] much okay good
[53:15] yeah yeah all right
[53:22] and for the calendar Pier we can
[53:30] so here we're going to have div I'm not sure that D is semant semantically correct I have to say okay if we go to
[53:40] Juno code yeah so we go to the
[53:51] analytics and somewhere here I should have a date or something no
[54:00] orar filter ah not bad um here you see that's what we are
[54:08] looking to implement so we just put that way and here we going to
[54:16] have what do I use
[54:28] selected data but just going to be Run Dat right now and
[54:36] unchange so we don't really have to do that
[54:42] nether I guess ah yeah we can pass to a real date that can be interesting
[54:53] [Music]
[55:05] so yeah that's a nice go SE input and here we're going to set
[55:12] selected date which is a date or in defined right and then we're going to do
[55:19] unchange we're going to do if and
[55:27] from okay so if selected
[55:34] date and selected date t t new date selected
[55:46] date right ah sorry the input
[55:57] all right okay and here the field can be clicked if this is different and Define
[56:05] it as well okay and this one goes here
[56:12] okay yeah we have we have a picker it's pretty ugly but we we have a we have a picker
[56:18] right and that means that here we can have like something like give
[56:27] selected dat and going selected dat as
[56:43] well C right
[56:56] mering for yeah yeah it's super ugly but we can
[57:05] still take this one here and put that as
[57:13] class yeah all right selected data at least I'm consistent in my okay
[57:22] so I will merch that oh
[57:29] yeah add UI input okay and we are good
[57:35] for today already so what we can do next week is
[57:43] we start persisting the event and date in a satellites and we basically
[57:53] try to implement that things and then we fetch the events and
[58:02] then we also try to generate somewhere I said we we need a unique link too and
[58:09] all this kind of things right so yeah I don't know if everybody is was
[58:17] watching but uh if everybody was I hope it was
[58:23] right hope it makes sense to and if there is no
[58:32] question guess we see each other next
[58:42] week right so thanks for your time bye-bye
