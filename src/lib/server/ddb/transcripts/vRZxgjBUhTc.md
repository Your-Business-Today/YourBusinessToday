---
videoId: vRZxgjBUhTc
title: Fix HTTPS outcalls and more live coding!
streamed: Streamed live on 13 Jan 2025
url: https://www.youtube.com/watch?v=vRZxgjBUhTc
---
[0:00] hey everybody Welcome in this new episode of Chanel live just checking as always if
[0:07] the stream works and then we can get
[0:14] started all right looks like we are live so
[0:22] yeah first of all I don't know if you see the news last week I've finally released the new
[0:31] version that introduced the monitoring function so it's kind of a short release notes
[0:40] but it's actually a huge release and uh we have all this new function that we have
[0:49] seen in the last two episodes which means that no if you sign up you're going to have
[0:57] like a new tab here monitoring there is the new navigation and if you go there you can get
[1:06] started select which satellites or analytics you
[1:13] want to set up set up if you want a default configuration and so on Oni your
[1:20] email and so on and then you can enable monitoring which is kind of nice
[1:27] and I already got some of my satellites that we toped up automatically so I know it works out
[1:35] but when I deployed um Friday I actually
[1:43] run I had some issue when I deployed The
[1:50] Observatory and um we have the same issue in the in the application that we
[1:57] develop on a weekly basis so I saw that we can fix those two in in our app
[2:06] right um yeah but maybe before that just a
[2:13] short note like what's the observatory I don't know if I have that
[2:19] in the architecture that's a good point yeah you see here Juno has the
[2:28] console which is the one you use to administrate your mission control whatever wallet and so on and you also
[2:34] have a CDN which is the one that holds the wasm module used to upgrade your modules which is nothing less as
[2:43] Satellites by the way and you have the observatory and the observatory
[2:51] is is a smart contract canister that I have in in the main report to
[3:00] that basically just transmit messages so it's basically
[3:07] what we do if we have a if I sketch
[3:15] that when you oh this when you sign in in the Juno
[3:24] console so here we have the console blah blah blah and then uh you get through the console you get the principal and
[3:32] then you have access to your uh to your uh Mission Control right and then
[3:40] um let's say that mission control do the automatic uh monitoring you know like
[3:47] once every hour it going to checks if your let's say
[3:54] satellites has enough Cycles or not not
[4:01] Cycles or not then if it if it notice that it doesn't have enough Cycles then it going to top up and then if you want
[4:09] to get an email what it does is here we have that Observatory and what it going to do is
[4:17] here he going to say send send me send me an email and this one going to try to make
[4:27] a htop https out
[4:35] call to the web to world right and the web to
[4:45] World here going to send you an email right and that one is basically is not
[4:53] just a proxy but it close as just being a proxy right all right and when I did that I was like yeah it took me one hour to set
[5:02] up and I had a b so let's have a
[5:10] look I going to open our yeah our our weekly up
[5:20] here going to go on Main
[5:29] and I will also open Jal so that I have the the source code that U that I fixed
[5:36] right so remember we were able to send emails
[5:44] so we are we have also that function that says
[5:54] um if I go here
[6:06] we also have that function that here if you if in our app if we register an
[6:12] email and then we share uh we share a link to
[6:25] someone if that someone on
[6:31] first then we should get an email right which probably is the case I'm not
[6:42] sure here you see Reed an email but the thing is it works
[6:52] out but in the sense that
[7:00] yes this has worked out or here but actually when we
[7:06] do an https out call from the blockchain what what actually happens is
[7:13] that this call here is replicated for example three times and
[7:21] then there is another that come backs and all the answer are compared and only
[7:28] if those answer matches then the response is really certifiate because otherwise it
[7:35] just some query that maybe function ated and when you get the
[7:44] answer you are maybe interested in the in the body of the response but there are lots of fields on around it that are
[7:51] maybe not that interesting I don't know like for example if there is like a time stamp in
[7:59] the in the header and you consider that it's not that relevant for what you are doing then you can trim that and it's
[8:08] what we tried to do in our app but we actually forgot to use it or
[8:16] we yeah okay I I forgot it so if we go in the
[8:25] application here we have our satellites and here we have the HTTP request
[8:32] right let me Zoom t t t you see here I prepare a
[8:43] request and then in the request I say transform none however in the when when I use the
[8:52] response have declar the function transform here that I even EXP
[9:00] POS on the canister but it's not used here
[9:09] so basically we have we have set up everything to say when a response comes I want to
[9:17] transform the response to strip out everything we don't need but we never
[9:24] told the chain that we want to use that function yeah yeah happens so what
[9:32] we have to do is actually if I want to look at what I've done
[9:42] here so what we have to do is here in the
[9:52] request and this transform context so
[9:59] this return HTTP so we're going to simplify a bit s
[10:06] here and transform transform context is
[10:13] this so we're going to declare a
[10:26] function bar transform and and we add this one
[10:32] here so in the request we say that we want to use the
[10:41] transform and this one going to be transform context and transform
[10:50] context get
[10:57] function all right and the function is given by a principal which is our
[11:06] smart contracts our satellites and the name of the method that we want to use to transform and
[11:14] that name is actually this name here you see
[11:23] transform transer right and because we do that then you will know that when the
[11:30] response come back that it has to go through that function that is here which will call this transform function which
[11:38] in turn will clean up everything we don't need and when I was
[11:45] there I was looking at the internet computer main report and I
[11:54] started looking for some transform function you know know like I went really like bulk like I
[12:02] didn't know what I wanted to do so I just had to look like this and when I did so I actually notic said
[12:12] that at least in CQ BTC I think it's in CQ BTC let me ultimately I forget the repo yes you
[12:21] see here I mean the Bitcoin kyt
[12:29] and they have the param transform right
[12:37] and in this where am I Jun all right in this
[12:45] they should also have a transform response to this
[12:52] right yes you see they also have that transform function and here they do it kind of
[12:59] [Music]
[13:01] more more simple solution that what we have in our example they return the status they take
[13:08] the body but actually don't care about what are the others and yeah it's not
[13:15] wrong I mean it's not that important for our use case too so what we can do is except of having
[13:24] that big function that strip headers that we actually don't get just that we
[13:32] kind of kind of copied them we
[13:43] can remove the stuff and do that here it's just because I red
[13:51] it so we're going to remove this there
[13:59] and it's all it's way way simple right we just have a response and we care about the status and the
[14:08] body and last thing is when I do it
[14:16] so if we open our satellites in the
[14:26] dashboard you see now we should have a function transform somewhere No No Maybe not maybe because we did not
[14:35] deploy it them I'm not sure maybe there is some
[14:45] cash anyway this um
[14:53] function isn't that important actually I mean like even in the did file here we
[15:00] have transform it's not something we we we we we really going to use
[15:07] ourselves so what I learn to is what we can do
[15:17] is there is like an annotation hidden that's actually
[15:24] [Music]
[15:25] allow to say no I just don't don't want to display that
[15:32] right
[15:39] so let's that and make a pull request
[15:46] fix uh HTTP is out transer
[15:57] right fix GPS all
[16:07] right yeah okay we are
[16:20] good so we have the function so that we provide a transform function for the request we have simplified
[16:29] everything here by just stripping out all the
[16:37] headers and here the param transform is the call back for the request where we
[16:44] say we want to Target ourselves and that particular transform function
[16:54] right plus here we are setting up it super
[17:06] okay and um once that's done uh last week
[17:14] we have developed a template for how he is and I said that I wanted
[17:23] to redeploy the proxy so that we can try today which I did so we're going to finish that other P
[17:31] request so so so I'm just waiting for the test to finish and
[17:38] then we're going to sync our branch
[18:02] okay so that
[18:15] was I will I'm going to add those two main once we got this one
[18:31] all right so I know it's right so I going to speed up things
[18:37] so do that and we
[18:43] justly shap this going to go to Main and going to
[18:53] see as you see the difference is that no our transform function is gone because
[19:02] it's hidden right nice okay
[19:13] transform and I will synchronize our Branch
[19:21] here all right so if we go to our template if we have a look of
[19:30] what we have done so that's what I deployed this week
[19:41] right is the fact that no the proxy doesn't generate the the text that's why the
[19:47] mail I had before here was
[19:52] empty but just pass the value along
[20:06] and um here we have a template and in the request we load the template as
[20:13] bytes and to prepare the body we take that template we replace the name with
[20:19] Bob Forno then we also set up a subject and a body and we transmit that further
[20:27] and in the response we have changes no and in the li no so I just going
[20:34] to synchronize a bit s because I think May up to date
[20:44] here feel like I got lots of
[20:53] Branch need a bit of a clean up right
[21:00] Okay blah blah now we are good and here if I
[21:05] [Music]
[21:08] compare yeah it's a bit cleaner okay
[21:14] so what we're going to do is I will
[21:24] build our back end and we're going
[21:31] [Music]
[21:32] to deploy it Juno what is this called upgrade right
[21:41] yes so Juno upgrade this file in a
[21:53] satellite o
[22:02] ah yeah that's accepted it's because you know you can have multiple project and what I do is I I
[22:11] split
[22:11] [Music]
[22:13] the the encoded file for the C CLI for for demo so that I don't have to use the
[22:21] password manager so I'm going to go where those file are
[22:30] saved and I going to copy the config file which is which
[22:40] is password all file are password protected which I I copy which I use for
[22:46] for junal live and let's try
[22:54] again o not St
[23:01] accepted ah
[23:11] what oh yeah I was yeah the the issue was between the the the screen and the
[23:18] the keyboard I was typing a wrong password so
[23:30] 7 a blah blah blah 490 7 a 490 so that's right and we start
[23:37] the
[23:49] upgrade okay so it has created a backup now it's upgrading
[24:05] and it start the satellite so here we should have I did not extend I did not implement the I should have bumped the
[24:14] version but let's try again so here we're going to call
[24:24] that doesn't matter because we have our coded Bob right but new try select all right and we
[24:33] send and every if everything goes well we get an email you
[24:41] see but without content H that's interesting so there is something fishy
[24:50] somewhere new answer on date Piers is that the right text new answer on date
[24:59] that's correct but I did not get the body which is a bit
[25:05] weird body
[25:18] ah in the proxy I expect HTML not body
[25:24] so here that's wrong so
[25:32] we going to rename this remil HTML and this is HTML right
[25:42] so fix body is HTML and unrelated but we're going to do that
[25:52] anywhere that's the version that is provided by
[26:01] by Juno but I can also have my own version
[26:07] here so we going to bump that to version two
[26:15] right so
[26:42] okay Andrade I'll try to type my password
[26:49] correctly this time okay so let's go
[27:01] yeah I could have skipped the backup there is an option for that if anyone is interested just tell me what actually
[27:08] should be documented now yeah no
[27:19] backup all right so let's try again try try
[27:30] okay and here if we go woohoo no we have our
[27:37] beautiful email that's that's right a six
[27:46] seconds beautiful perfect as I said that is something we
[27:53] should still improve but yeah way and also here now if I refresh I guess I
[28:04] should have you see here I have version two now all right so
[28:13] let's Okay that's something we can do in another Pool request but let's
[28:21] already merge this because it works out right so again
[28:31] we are using cact email to generate the templates
[28:41] and we have added a script that generate the template takes the source do the export and then
[28:49] copy the template in the sub folder here and then that's for the
[28:59] foxy and here we just includes the bites replace and send
[29:05] super super super okay so we going to M
[29:16] that and we going to go to main okay
[29:28] okay and here I just going to um custom
[29:39] satell now we are C
[29:48] Okay cool so that was for this function we can
[29:56] continue updating the the BB and of there
[30:04] um just before the the the live
[30:11] stream um Eric ping me and ask when will
[30:21] the team um yeah let say that team support in Juno ready
[30:28] and um we have indeed in the in the road
[30:37] map which is always a bit like yeah the dates are there but it's not necessarily what we're going to do but you see here
[30:44] we have sec collaboration which aims to bring the ability to have
[30:52] multiple developer person working on the same project it's not to happen in this
[30:59] semester schedule it for next but let's see
[31:07] but until then there is kind of a work around to to to do that
[31:16] anyway it's not really the same but kind of work around so maybe we can try to
[31:22] set that okay and basically the idea is that
[31:29] you you create an internet identity and what you do is you create
[31:36] an account on Juno and then you basically share that identity with multiple person it's
[31:44] like it's like having an email and everybody's knows the password except that there is no password so you're
[31:52] going to use Pass key but that's basically what we're going to do so
[31:59] yeah let's try to do that so I going to close a bit
[32:09] everything oh I should review that that's interesting
[32:15] okay so what we're going to do is we're going to go through the whole process of creating a l entity and so on as as it
[32:24] will be a new project SOI go to this and well you see I've done
[32:31] some test but let's create a new
[32:48] one okay so that's going to be my number yeah I don't care
[32:56] yeah and and I
[33:04] save and now I have a mission control okay so now what we're going to do is we
[33:12] go to identity. internet computer.org
[33:19] here and I going to sign in with this new identity that we just created that was a nice
[33:26] number okay
[33:35] and okay and now here I can set up my device recovery and so on and so
[33:42] on and here we're going to say that's D okay I just going to name
[33:51] the the browser in which I'm using it and now let's say that I want to make to share my uh my
[33:59] console with my friend so to simulate that I going to use another browser so I going to use
[34:07] Chrome here and what you're going to do is basically
[34:17] you call your friends and you tell your friend okay let's take five minutes and let's set up an additional Pass Key here
[34:25] so call your friend you do a session and and then I think you go to a new
[34:35] passy you copy the link and you give your friend the link and your friend open the link in their
[34:46] browser and actually no I going to do so that I
[34:53] don't have it I going to do here so they say yes I want to activate the passy in this
[35:03] browser no okay no indeed I have to open a new browser
[35:10] sorry so they say
[35:20] yes all right so not today I guess so I would need
[35:27] like another browser so let's try this
[35:41] one okay anyway so they activate the pass key and when
[35:49] it done here you're going to have two on
[35:57] trees and and then they can manage to use that pass key to sign in the console and share the same
[36:04] project right and if you need help it's basically the same flow except that you
[36:12] don't switch domain as setting up your internet entity on Internet computer.com it's
[36:19] basically the same flow except that you don't switch domain and just like you friend open the link and then
[36:29] they get a number and then you enter the number and then because you have entered the number then it's fine they are set
[36:35] up with a new Pass Key Okay cool
[36:42] so we still have a bit of time so what I suject that we do is we're just going to update that Bob
[36:51] there because the W are going to have trouble to sleep so
[37:00] so here we have hardcoded Bob but we actually
[37:07] want the name of the person that participant
[37:14] to the to the to the to
[37:23] the that answers the the form right so
[37:31] the do that's the notification collection key get Dock
[37:41] Store and what do we have here notification do we have a type for
[37:52] that answer data no events I'm a bit I'm a bit lost it's been a
[38:01] while since we did that yeah it's that answer data
[38:09] so we want this one right so here we
[38:17] got answer
[38:19] [Music]
[38:23] key oh but here we got the document
[38:29] that is triggered here so every time the document is set it's an answer we count and we send an
[38:36] [Music]
[38:37] email and here I think that in after we have the document right and in
[38:45] the document we have the data
[38:54] so we just have to build that which
[39:01] is like this so here we have answer key let's say
[39:07] answer data going to be the context
[39:15] data dot after data do after dot data at least
[39:24] there is enough data but that's the document afterwards and here does it takes yes here takes an
[39:34] answer
[39:42] [Music]
[39:58] okay so e okay then then here we're going to
[40:06] pass down this answer
[40:15] data Okay blah blah blah here in post email we're going to need this as
[40:25] well so e we going to pass that done and in the request we also want
[40:34] it so here we're going to do answer data and here in the answer data we
[40:44] going to use that it's the first name
[40:59] okay so let's go
[41:17] Bard yeah I forgot to that
[41:30] and let wait
[41:37] okay let's go every time I grade I forget that we
[41:50] want that I want to skip the the backup because I want it to be a bit faster
[42:01] funny so I don't have
[42:07] the the things open anymore
[42:16] so you I looked out before maybe here we have four anwers we're
[42:25] going to have one more
[42:35] yeah not going to use I was that close to use Bob so let's use
[42:42] David live hello t t let's
[42:52] go and let's see
[43:05] if yeah you see talk it out okay good success
[43:18] so use answer email use answer first name
[43:35] and
[43:47] super all right
[43:49] [Music]
[43:51] so I think we're going to call it a W for today
[43:58] so what we have seen we have fixed our transform function which was
[44:06] the something important I I going to have to to update the the various example in the rort and
[44:15] then we finish at the implementation of the email template that we started last
[44:22] week so I I will reference the previous episode in the description of the of the
[44:29] live and uh then we added the we replaced Bob by the first
[44:36] name and we also had a quick look about that pass key that didn't work it out because U I was on the same computer but should
[44:45] work if you use the computer with your friends yeah so that was for this week
[44:53] um if you have question for next episode just ping me and we're going to continue to eat
[45:01] so enjoy your week see you next time
