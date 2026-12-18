---
videoId: gI-0C5S8urc
title: Alternative Frontend Origins
streamed: Streamed live on 11 Nov 2024
url: https://www.youtube.com/watch?v=gI-0C5S8urc
---
[0:00] hey everybody how are you I hope you had a good start of the
[0:08] week and that the sound works out we are live 4 15 already
[0:18] 50th episode of and
[0:25] um I was thinking that today we continue to work and now calendar app
[0:33] clone and that we use the time to have a look to two things one things being
[0:41] detecting when a session expire so that we can provide the
[0:47] user at least an acceptable user experience and then that we try
[0:57] to arive the same user ID or principal for two different domain because yeah as
[1:06] you okay all right
[1:12] so let's uh get started doesn't really
[1:20] matter oh I going go to your project
[1:28] and start the local
[1:39] environment hi right so we are light
[1:48] I since it supports no Technologies as
[1:57] well and here just checking in the still works all right so you know when you
[2:07] when you sign up the user get a session and that session Leist for a certain amount of
[2:16] time um I don't remember exactly what's the default on
[2:22] [Music]
[2:24] Juno uh default all right on on Jun know the the default
[2:32] is four hours so if you don't do anything that session is valid for four hours but once
[2:41] it's finished if your uh user come back to the application then there is a a
[2:49] call that is made and it will ends in error because the session is not valid anymore and
[2:56] um what's what's important to know is that there is is no mechanism to renew a session if I if you want your user to
[3:05] have a new session you need to log them out and then they need to sign in again so if you don't detect if that session
[3:15] is over you cannot sign out and then you cannot kind of force your user to sign
[3:21] again so what we want to do here is we want to
[3:30] make this happen so as a as a first step maybe what we can do is we try to set up like a short
[3:37] session so that I I I show you what's What's happen if we if we if if the
[3:44] session is dead so let's try to figure okay so here we have our sign in so in our sign in we going to have like a Max
[3:53] time to leave I going to set up that's for hours right
[4:00] so what we're going to do that's one hour okay so that's one
[4:08] minute and we're going to make uh let's
[4:15] say 20 seconds or let's just say yeah 20 seconds
[4:25] so if I sign out here and yeah that's going to be long let's make 10
[4:35] seconds so if I sign in now once I in I got a delegation that
[4:42] least 10 seconds so if we wait few
[4:45] [Music]
[4:46] seconds two three four five 6 7 8 n yeah
[4:55] I'm counting really well in English so ah I'm already sign out because I
[5:04] guess I've already implemented what I want to show you is
[5:11] that of course so let's assume you have not implemented
[5:18] what I want to show you today so again we wait one two three
[5:29] 4 5 6 7 8 9
[5:37] 10 all right and if I refresh
[5:43] [Music]
[5:45] now that's not my day inserted it somewhere else
[5:56] no delete that and here I will start with a fresh
[6:03] screen and we're going to even put like five seconds so that as one
[6:25] wa if if no I try to do something because you know like the time is elapsed let's say I want to try to
[6:34] create an event because the delegation is not valid anymore I get an error right you see here blah blah blah
[6:44] delegation has expired and either I display the error to the user
[6:52] or or yeah kind of I need to inform the user that they need to sign in again so
[6:59] of course here if I if I refresh my screen then the user has to sign in but I kind
[7:06] of have to detect the state and inform the user about this so what
[7:16] you can do to do that is in
[7:23] Juno there is a you see session expiration so
[7:30] Juno provides you a tools that take care of checking every seconds in the
[7:37] background in a web worker if the session is expired or not so what you
[7:44] can do is in your package
[7:50] Chon yeah I already copied that but you take this line here and you use it as a post install so what it does is it does
[8:00] a copy of what's
[8:08] in build here you see you're going to
[8:14] get say build web worker and you copy that to your static folder so if I run
[8:22] it here this will run when you install libraries right
[8:31] and here you see this runs and then it adds that worker that is already aund
[8:38] for you in your static folder and then when
[8:47] you initialize your satellites what you're going to do is you tell that you want to support
[8:56] these features by saying okay for the worker first I want the authentication Checker
[9:05] and at this point it doesn't do much or at least you don't notice it in the
[9:12] sense that you're just going to sign in and
[9:19] then when you sign in you have that job that that will start doing stuff for you like um I guess that here I'm not sure
[9:29] if we see it here worker you see here you have the the worker that is mted and in start
[9:38] doing stuff for you but what we want to achieve is we want to be able
[9:45] [Music]
[9:46] to catch the information of the front Ed so that we can inform our user so what we're going to
[9:54] do is already it's already implemented so that's why it works out
[9:59] we can have a n listener now in our UI
[10:08] so you see here I have like a SP window which is the same things as doing
[10:16] document. add event listener right and I listen to this
[10:24] event and what I do is I just
[10:31] catch the sign out so here I do a console log but what we
[10:38] can do is for example I think we have alerts
[10:45] right uh where do I use it yes let's do that what we're going to do
[10:56] is do have have ER so let's call error and we going to your
[11:03] session is expired please log in
[11:10] again so let's try that sign in and then after five seconds
[11:19] or something like that I should be sign out and I have the message okay so if I
[11:28] draw you what's happening that's our app
[11:38] right and what it does it's in the in a web
[11:48] worker
[11:49] [Music]
[11:53] every let's say every second I think
[12:04] it checks if the
[12:12] delegation delegation is alive so every second it check it check
[12:19] it checks and when it's not checks it clean up that delegation so
[12:27] that the user can be signed out and it also s an
[12:37] event that you can catch in your front end
[12:48] with and here that way you can do and sign
[12:56] out face fly okay and yeah so that's basically it for
[13:07] the sign out um you can find all the documentation in session experation and
[13:16] if I'm not wrong I think that all the
[13:19] [Music]
[13:21] templates comes with this function active per default if I have a
[13:28] look here here I'm not sure if I have
[13:36] the you see yeah they come with that function per default all right so that was for
[13:46] signing out okay
[13:52] so in my case I will what we going to do
[14:01] I will keep this and I will revert that part since I don't want to have like five seconds but here we're going to
[14:08] just push that it's like those on sign out
[14:19] okay now the second part that I wanted to discuss today
[14:27] is the derivation origin or alternative origin it's kind of like the the same
[14:35] uh same same same thing Where Do We
[14:46] Begin let me think um maybe we can start by by deploying
[14:56] our application in uh in production right
[15:07] so we have a satellit live and we have a domain that is uh that is configured it's this
[15:16] one right and is it initialed in junal config let
[15:24] me check yes we are good so
[15:32] ah I'm gonna be fancy you know like we we had a look the
[15:39] other day about uh about those precon figure so we can we can we can configure
[15:47] that I think we did that last week or two weeks ago I don't remember so here I should be able
[15:57] to do a PR deploy right and in that predeployment
[16:18] [Music]
[16:28] the N2 test NCI doesn't
[16:38] matter CCI okay we should be fine I
[16:47] guess deoy it's build on prepo
[16:54] yeah okay so
[17:07] we're going to set up um a GitHub action to to deploy the project that way I
[17:14] don't have to uh to open my password manager to deploy locally
[17:21] so what we going to do we going to follow the documentation
[17:29] all right we go to Jal console we select our satellit that's already done on the S we navig got to
[17:39] settings and we click add controller and we generate a new
[17:46] controller with read right which is nice new controller read right because
[17:53] we don't want an admin okay and then we're going to go to our her and add a
[18:00] secret so I go to my repo and I go to the
[18:09] secret and I add a new repository secret which going to be
[18:20] one yeah that's not safe because of course I'm live streaming the secrets but I can remove it at some point and it just like
[18:29] a demo again here okay and now that we have the
[18:36] secrets I can create a script to deploy so we're going to have a deploy yaml
[18:43] file here
[18:50] yes and we're going to copy this deploy to Juno Branch me uh
[19:00] okay attack set up node 20 ah by the way we
[19:06] should soon uh jump to 22 because no uh 22 is LTS we don't need this since we
[19:13] have a predeployment
[19:18] [Music]
[19:29] okay let's see what's
[19:55] happening okay we're going to wait uh for the deployment and then I going to sign
[20:04] in and uh we're going to have a look on the user that are generated and then we we're going to we're going to
[20:12] try to adapt this
[20:38] nice of course it's the first deploy so it takes a bit
[20:51] longer okay almost there no don't have a look at that's
[20:58] something interesting
[21:10] after okay all right so we are good with
[21:19] that I go to back to my satellites
[21:26] if I don't have user yet or I have a user because we made some test or whatever but
[21:34] if I steiny know on the canister ID
[21:43] oh I'm not sure what's going to happen here you see he want to connect
[21:51] to this canister so if I sign in unless I already signed one I should
[21:59] get a new user in the in the in the authentication right so if we go here no
[22:07] I should have a refresh button but we should have two yes we have two now
[22:16] if I go to the custom domain that we have set up and I sign in with the same anchor
[22:29] because the domain is tight to the to where I sign in I will
[22:36] have another user even though I have signed in with the same
[22:44] same uh same identity so what we're going to try to do is we're going to set
[22:55] up an additional custom domain so that when we sign in on that new custom domain we get the
[23:03] same principle here okay so what we
[23:11] do is we go to hosting and we add a
[23:19] new custom domain with that e do XYZ so
[23:26] you see we create one here we have https Pier XYZ so we add the vvv S domain
[23:36] right if I continue then here I will be asked by
[23:41] [Music]
[23:44] Juno if I want to use that domain
[23:52] as main domain for all the sign in or if I want to continue to use that
[24:00] original domain so yeah the phrasing is maybe a bit cumberstone I'm not a pull request to improve the the uix but
[24:09] basically you answer yes if you want to use that one or no I want to keep the original one so here we're going to keep
[24:17] the original one then I got the DNS entries and if everything is fine I did those entries
[24:25] yesterday so I hope it's popular and that we going to be able to set up that
[24:34] domain on the Fly the is it's always always live
[24:44] coding isn't it all right so we have the pending
[24:56] order and oh you see this one is not align I should I should fix the AL alignment
[25:05] here should be nice so we going to we we order we we talk with the boundary node
[25:11] to to to have the certificate and what while it's doing
[25:21] that I can explain you on the spec what what's this so if you go to internet
[25:29] computer.org you should find something called Al native
[25:39] frontend origin here is that well
[25:48] explained so it's not what I was looking for see
[25:55] internet specification yes so basically you have two things you
[26:04] have that's for example my D on Dat Pier
[26:13] doxyz you have the same D on W.D pier. XYZ but maybe you have the
[26:21] same D on euro.com doesn't matter it's all your app that's your
[26:29] domain and what you want to do is when you sign in with internet identity
[26:41] here we always want to sign in using date pier. XYZ regardless which
[26:49] domain is used okay and this me relas the same person as it
[26:57] if you were using the D this so if I'm not wrong this is what we call
[27:06] the derivation origin and those are the alternative front end
[27:14] origin so it's still running
[27:22] here what you can do to achieve this is your satellite smart contract canister
[27:32] needs to expose a file called two alternative origin and because you are using Juno
[27:39] and uh everything is automated if we have a look this file
[27:46] here is generated for you when you when we were in the in the console and you said no we still want to
[27:54] use dat by Speaker blah blah blah then it was did all the configuration and among those it generated that Json file
[28:02] and you see here in the gener sorry in that Json file you have alternative origin which is dat Pier V
[28:11] or the canister ID yeah we can we can make it here so that it's a b more clear like this
[28:20] right okay so so that when you sign up in Internet identity internet identity will ping
[28:29] your satellite and search if this and this is present in in that file and if
[28:36] you canister answer with an update call and say yeah that is I think is an update call not even sure no certified
[28:45] call is is is is secure then you are allowed to sign in
[28:51] so if now we open this in another browser so you see I'm on vvv
[28:59] right when I sign in with two nothing will happens it's still vvv
[29:07] okay so because there is like a small bit of code that we need to
[29:14] add but just to show you if I sign in here I going to have another authentication because it's still using V
[29:24] right so here now I should have four at some point I guess yeah you
[29:31] see so what we still need to do is now we
[29:37] need to in this SC here we need to
[29:45] say hey sign me in with dat picker do XY
[29:53] Z and that is done on the frontend side okay
[30:01] so we what we going to do first of all I think it's not yet
[30:09] documented it's on Tulu if anyone want to contribute with the pool request you are most wellcom but here's what we're going to
[30:17] do so sign in
[30:26] therey login yes uh do I have that in
[30:35] the I think I might have it in not sure in those
[30:42] examples let me check
[31:06] we have like not really okay so we're going to
[31:13] do it um so what we need to do is here in this
[31:21] signning we going to need to provide that derivation origin okay
[31:31] so basically what we need to do is if we are the logic
[31:41] is if we are on v.d pier. XYZ then we want date Pier
[31:51] doxyz basically but I think we just going to code it right now for the demo purpose
[32:01] if I'm not wrong so let's try that
[32:10] F miss or because of course that doesn't work then if I want to run my my my
[32:17] things locally but just as a test and then we can have a look to the code of O for example to have like
[32:26] something a bit more polish
[32:35] so here that should be a
[32:47] deploy that should have been cast Okay so installing dependency blah
[32:57] blah blah
[33:00] [Music]
[33:19] all right so
[33:29] I'm on Dat picker XY z i sign
[33:38] in yeah of course of course I forgot to put the
[33:50] https I guess let's do it again six
[34:11] is it specified in the spec blah blah
[34:27] yeah I yeah
[34:42] anyway should be there again
[35:00] already oh fast um no ah no yeah the build is done
[35:07] is
[35:16] deploying all right so let's try
[35:22] again they have a smaller Das so
[35:31] all right so you see when I sign in here to connect ah but I'm on vvv so let
[35:40] me first I'm not on vvv all right I sign out I'm not on BBV and I'm going to do a
[35:48] sign in and because we said that did picker XY Z it got that so I going to use that test
[35:56] identity e here so I going to use another identity so I should have another user in any
[36:04] case all right so now if I go here it was five I
[36:13] think yes you see I got a new user okay yes now I going to sign I I even going
[36:23] to had like a a data so that we we see that we're going to have the same data if the the
[36:29] login work so here on my dashboard I have an event so if I sign out now sign
[36:37] in again oh sorry go to
[36:43] vvv and sign in again you see now I have to connect to VV blah blah blah but here
[36:51] if I open this box I going to see choose the that connects to V and did picker XY
[36:59] Z the spacing is a bit rare but yeah so if I pick this
[37:11] one you see I have the sry and if I refresh here I don't have a new
[37:20] user it's the same user so that means that now regardless if I sign in on V on
[37:28] where where did I add the the Shima here regardless if I sign here here or here I
[37:34] always get the same user ID or principal for the same
[37:42] identity and uh yeah let's let's make that code a bit more uh more more
[37:50] polished so since I I use the same code everywhere so I not I'm not going to reinvent the wheel right
[38:01] so again that's some things that can be automated so what we're going to do
[38:11] is we're going to we going to stall those two pieces of code which at
[38:21] some point I I can integrate in our library so in new we're going to call it oh
[38:28] sorry we're GNA call it
[38:34] utils okay and we're going to need this
[38:43] okay so we're going to do we have constant yes
[38:51] so uh alternative origin
[38:59] the list I guess I guess it's a list
[39:07] so alternative Origins going to be our what did we compare we compare
[39:16] origin so
[39:34] so we compare your origin that contains https okay so we
[39:42] have https blah blah blah and we also have
[39:51] this one which is what is it comma separated
[40:00] list like this yeah but it's a bit dumb I can use an array here
[40:13] sorry okay and then as an alternative origin we have this one uh derivation
[40:21] origin okay so here that's an array of string and so forth for so non
[40:28] alternative origin is this we can remove
[40:36] that and as derivation origin uh
[40:44] that's this one so don't think we going need this
[40:53] one and here is alternative origin like this
[41:00] okay read what we also don't want to we don't want to run this when we are local
[41:11] so I think that we are and pod is that pod is it called
[41:20] the the felt constant I don't remember
[41:50] oh right okay so
[42:01] so this I guess
[42:12] so ah hold all right
[42:20] so in our constant we going to have like export equals this right
[42:27] and E we're going to add OD okay and
[42:34] then final piece sorry so if we go to the login instead
[42:43] of doing this we going to do
[42:51] that so what it does when there is the sign in go here let me say okay is it an
[42:58] alternative origin is the origin of the current
[43:04] window V that or is z and is it prod if
[43:11] yes then it has the derivation origin variable with the speaker where that way
[43:19] for example if no is it still running no
[43:25] if all right I test locally
[43:38] maybe right you see here it doesn't use still use local so we are fine
[43:47] okay right so let's deoy this so here I going to make a pool
[43:55] request so
[44:12] very
[44:23] boom right that sounds too bad and yeah maybe we
[44:35] can maybe we can automate this in some form like in the Juno JavaScript
[44:42] library maybe we can expose to sign in like allowing the consumer to pass an
[44:50] array of the alternative origin and uh accept also the or
[44:57] but some extension that would be even more beautiful if that would come straight from the from the
[45:07] configuration you know that um that here in my uh oh no sorry here in in our
[45:15] project that we would be able to say he so that's my satellit and I don't know like here that we had
[45:23] derivation origin blah blah blah and that that can comp figure that on at this level that would be that would be
[45:30] maybe fancy yeah let's see anyway um the test are running are going to
[45:39] skip it and we're going to redeploy speaking of hard
[45:52] deploying that's interesting okay
[46:00] so here is a small tips not really related to what we did today except that
[46:07] to some extension we have deployed and we have seen that every time we deploy it it it it redeploys all the JavaScript
[46:16] files and that's because currently my my my SP bundle is
[46:23] is really U is not really reproducible each time I going to build I going to have new
[46:30] chunks and that's not really the the spirit here because we want to only publish what really
[46:40] changes and this happens because in felt every time you build it
[46:47] injects a time stamp in every javascrip file so of course then every time you
[46:53] build you get a new time step and if you don't want
[47:01] that I think it's on the
[47:09] exactly what you can do is in the kit in the spel configuration oh sorry
[47:18] spel configuration in the kit you can SP
[47:28] specify a version field and for that version instead of having the time stem you can override
[47:35] that with some constant value and because you still want to to
[47:45] update any potential Javascript file when you do a new version what the
[47:53] things I generally do is I read the Json
[48:02] file when I build so I do that in all my HS so I
[48:13] read the Json file the package Json here and then in that package Json I'm
[48:21] searching for the version that way instead of using a type
[48:27] stamp I use that version as a needier for the bundle and that way it will it
[48:34] will generate less uh at least it becomes reproducible on
[48:40] on on my machine in the sense that if I don't make any change the Javascript file will always have the same
[48:49] Ash maybe maybe I can show you that quickly you see without this
[49:00] I build locally right so I've bit locally you
[49:09] see I have alert store B and Kaka blah blah blah if I
[49:17] build again
[49:27] yeah of course it's the demo effect yeah
[49:38] anyway not sure what it does ah you see here there is like a chunk that change which one is
[49:49] it at this one you see entry is baa lq and here if I if I compile again
[49:58] then this one change but I did not change any anything in my code
[50:06] right so now if I add the version so it will change once
[50:16] of course so we have entry something BP Z but then if I build again I should still have the cry
[50:27] you see nothing change anymore it still generate the same Ash because we did not change anything in the
[50:34] Cod All right so that was for the for the small small
[50:46] tips okay in the meantime is being deployed and we can just check that our
[50:55] final implement ation here I got an error yeah of course because I did not extracted the the back end
[51:04] but so did picker XY Z we are good have an
[51:13] entry I'm on V now
[51:22] okay nice so vvv
[51:29] and ah no it did not pick it up all right so I've made like I've made a mistake in my
[51:36] code uh let's check this
[51:39] [Music]
[51:46] again so
[51:55] reset Dr T sign in is it the P that does not work no
[52:03] come on
[52:13] slash at the end just in yeah yeah
[52:22] just uh hook mistakes you see e if I do let's let's let's just deploy
[52:31] F uh out if I
[52:47] uh if I have a look at the origin it's
[52:54] without slash and here had a slash so when it CES here it say uh Does it include and it was n no it
[53:03] doesn't include it because there is like a there is a slash I
[53:10] guess so
[53:32] oh you see it's already a bit nicer it it just a bit less JavaScript file where
[53:44] uploaded nice so let's try again I'm on vvv right so
[53:58] h no you see I have it again and I should have
[54:06] the the event that we created before right we are good and if I lo in
[54:14] with not really
[54:26] w super so that's it for today uh what we
[54:33] have learned we have learn on how to set up that uh web workers that checks every
[54:40] second if the delegation is expired and send us um an event so that we can f
[54:48] sign out our user to ask them to sign again and we have set up a an alternative front end origin dation
[54:56] origin that allows our user to sign in with the same ID on various domain I think it's
[55:05] limited by the way to 10 I think or eight eight or 10 different custom
[55:13] domain and uh we also have quickly had a look on how to set up
[55:21] reproducible kind of yes reproducible build force fed kit
[55:28] so yeah that's it for
[55:36] today I hope you enjoyed and enjoy your week bye-bye see you next time
