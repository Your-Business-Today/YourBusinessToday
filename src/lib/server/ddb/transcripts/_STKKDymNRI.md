---
videoId: _STKKDymNRI
title: Juno Live 13
streamed: Streamed live on 28 Oct 2024
url: https://www.youtube.com/watch?v=_STKKDymNRI
---
[0:00] all right hey everybody we are back and as usual I'm not sure if my
[0:09] live stream is working so I'm checking on my phone to see if the stream works or not
[0:17] particularly as OBS just crashed so I'm waiting to see if it starts or
[0:27] not I hope everyone is great it oh yeah looks like we are live and
[0:36] I oh I'm frozen which is kind of bad oh no it's fine all
[0:43] right so let me know if you hear me out if
[0:50] not please just scream and yeah let's start so
[1:01] here's the thing um you know I proposed you know
[1:07] who become a d through SNS sales. fs and
[1:14] following that it was a bit unclear to me what would be the next step for
[1:21] Juno I could have gone for another SNS but I was not sure if that was the right
[1:28] time I could have tried to AR a bit more or I could
[1:34] have kind of Juno or depra Juno as I always tell I would do if the sales
[1:41] wouldn't complete so that were the option and um after few days
[1:50] actually long story short the definity foundation reached out and they opposed
[1:59] to support the project and fund the project for a
[2:05] year after giving it Soo and be sure that it was like um no string attached agreement like
[2:14] that it was really just sponsoring the project and not expecting anything else than discussing the road map and this kind of
[2:21] things I accepted the proposal which mean that we going to lots of stuff on Juno
[2:29] that and furthermore I going to soon start to work 100% of the time on
[2:36] Juno so yeah I'm really exciting about it means that uh yeah it's going to be
[2:44] super fun uh I still think that ultimately Juno should become a DA
[2:52] because it's a bit aware that we promote full control for the developer that each developer
[3:00] as a wallet but that ultimately I'm the one that control the front end or I'm the one that provide wasm just a bit
[3:08] like yeah I don't know something doesn't hats up but maybe let's see how it goes maybe later on we we do that again we
[3:16] try again to do a d but long story short Juno is Sav Juno goes forward and
[3:24] so do I and so we are so yeah that's great news I will communicate that once the call is done but yeah I hope I
[3:34] hope you find it cool too great so meaning that we go forward
[3:41] means we start Juno live again and um to continue what we have started with
[3:50] building that um you remember that do the like application I was thinking that uh to
[3:58] start again a bit slowly let's say like that we can spend the call today trying
[4:05] to build some n to testing with uh a satellite and
[4:14] uh the the with internet identity because at the foundation we have some
[4:21] tools that helps make that uh easy and also last week in Internet and they
[4:29] remed the need to have a capture when you sign in locally which is pretty nice
[4:38] so yeah I try to do that all right let's go so here we have our Juno
[4:48] calendar app right and I going to start it locally so I
[4:54] start my let's let's Zoom a bit like I always forgot to Zoom before starting
[5:01] the call yeah way better so we are
[5:10] our and let's start our front end and we are our application
[5:21] so nice all right so if here I wait for the
[5:29] back can to be up I can't sign me okay so as the first
[5:37] step maybe what what we can set up is just being able to test
[5:43] that our app sign in right so to do that
[5:49] we going to set up some play right test all right play right is a n to test
[6:00] tool that supports most or all browser which is really nice and uh if you have a sp app this
[6:10] comes by default but we can do the installation anyway so let's do
[6:20] that and we install the latest PR right here I want to put my test in end to end
[6:29] uh just things I do but also because here I going to follow up like a setup I already have in in another
[6:38] app uh other gab action I answer no install PR browser I'm going to say no because we're just going to use
[6:46] Chrome and it failed why
[6:55] then oh I see all right okay so there was also like a new version
[7:06] of ofs that was Rel recently so let's clean a bit
[7:14] things in our app all right so let me check what we
[7:22] have do we have any definity we're going to C things a bit
[7:28] because looks like it's a bit a
[7:39] mess okay so let's remove also
[7:49] this all right now we have a clean stat to so let's install those last dependencies
[8:10] right and this
[8:21] one right so let's try again to set up the right end
[8:30] and no no nice all right
[8:37] so we have installed play right so you see we have a a demo test
[8:46] here an example actually we have two test which is nice what do they do
[8:53] that we have end to end end test examples all right and here we have a play right config Pig
[9:01] okay and yeah I going
[9:07] to overwrite that with a configuration I have in this project
[9:15] because I know it works for spel
[9:22] so let's take this Left Right config so I go in my
[9:29] right and let start it so just going to do commands going to be
[9:38] inuse sport doesn't matter so what do we have in our config
[9:46] we have a web server that runs npm rev if it doesn't exist yet we want to run the test in end
[9:55] folder which are these we had the huge B out we going to have a look to that
[10:02] later and we want to use Google Chrome all right
[10:07] so that's good and I also going to
[10:17] add this so if I go height okay so we
[10:26] add just a end to end that starts the play ring so now if we do npm run end to
[10:34] end our test should start exactly all right you see and it has ear the test
[10:42] okay great so I don't know what it's that I going to remove
[10:49] it and I'm going to move that e of yeah let's let's let's make a a pool
[10:57] request
[11:19] all right come on all right so here we have
[11:27] a full request to set up the N testing I'll put that in main all right
[11:37] so now we have our
[11:45] test but what we want to do is as you see when I run the test it
[11:55] runs the test again the play right because that's a default code and we know that in our case what we want to do
[12:03] is we want to go here open that page and click sign in okay and then of course if
[12:10] I click sign in then there is that all flow that we need to to test because I
[12:17] want to create a new identity but I most probably don't want to do that like I
[12:25] don't want all the developer on on the IC to have to to to build that flow so what we're going to do is we going to
[12:32] use a plugin that the foundation provide which is called internet identity pite
[12:42] that takes care of all the work when testing with internet identity
[12:51] so we take this plugin we install it
[13:01] okay right and we can start using it so if we go here we going
[13:09] to see that let's do like that I'm going to assume as
[13:17] usual okay I going to remove this test and I going to set up uh let's call
[13:25] it uh authentic ation dopc dots right that's going to be our authentication
[13:33] test and we import that
[13:42] plugin what we do we're going to take this one so what it does it adds all the
[13:51] logic of working with two it going to sign in with two and going to create a new
[13:57] identity when I call this page so that's good the only thing that I need to know which is
[14:06] maybe yeah it's documented here you see it's going to search for a button called login
[14:13] button and it uses attribute
[14:20] selector so that's why in our config we had the test attribute things
[14:27] that is called Data t ID so if I go now to my login
[14:34] button uh I guess it's somewhere called sign in yes right so that's our button
[14:41] right so here we had data T ID which is called login
[14:49] button and see here
[14:54] now I have the data T ID there all right
[15:02] so if I start the test again it fails nice
[15:12] why wait until load ah all right so let me check
[15:22] that this so let's maybe check this repository
[15:29] should have some test to
[15:38] log that should
[15:46] work but I have before each all right
[15:53] let let me check one more time
[16:05] not navigate to invalid URL now we got waiting until load
[16:13] um so e dot all right
[16:20] and oop sorry there
[16:30] okay so technically that should work just gonna take
[16:38] that I know what it is just going to explain it if it's the
[16:45] solution but I doubt all
[16:55] right so he still had trouble doing that so does that mean that here I should do
[17:03] something like that oh yeah oh all right
[17:18] nice okay so let's clean that here we going to say
[17:25] once URL or no let's say up URL t t all right
[17:33] and I actually going to remove this for no and explain you later so what do you have done here it's
[17:41] like I use that function that comes from the plugin I go to the root of the
[17:48] application and here I just sign in with the new identity so here if I do that
[17:55] again sign in which is
[18:03] nice it's super and then maybe we can let's let's add a
[18:10] test uh let's say we want we check if that
[18:17] button is present
[18:24] so give it a t ID let's call it
[18:32] uh create event okay and E we going to do let me check
[18:41] my test yeah
[18:56] so when I sign it up I would expect that on the page there will be a button
[19:03] called what y that is visible yeah I don't know if it's a it's
[19:12] a super test but it's a
[19:23] test ah you see now he has waited and another things that we can maybe do
[19:33] screenshot let's maybe let do let's do it later anyway so we're going to commit
[19:46] that setup it's test setup to
[19:57] login nice test
[20:19] set okay so I going to mer that and now
[20:31] what do we want to test so if I sign up now with a empty or new
[20:40] user we have nothing here but what's faster ah here I got an
[20:48] issue which is okay I'm going to try to fix that one
[20:54] another time so yeah what time is it um no let's let's
[21:05] focus on something else first all right
[21:12] so we are we have our test running but now it will be nice to have
[21:19] those test that run every time I do a pull request right so that I ensure that I don't break
[21:27] anything so the good things about that is that
[21:32] since Juno use Docker there is not too
[21:39] much configuration needed to do that basically we need to make a g action
[21:46] that does a check out build and start stuff that's basically what we have to
[21:52] do and something I need like other things we did in the the call is something thing I need to to to document
[22:01] out as well which I will do so what we do is in my project I
[22:10] add folder
[22:19] workflows and can we SC that yeah that's nice we're going to call it end to end
[22:27] test. okay and let me check what does it look
[22:34] like or if it's too complicated or this
[22:43] one it's not too bad all right so let's do that we want to have n
[22:51] to test that runs every time a pool request is made or when the workflow dispatch I man man start it I run it
[23:01] with ztu and we start by a
[23:09] checkout once the checkout is done what we want to do
[23:22] is we set up node 20 I'm good and and I install the dependencies so it's basically
[23:31] like installing the dependencies right once the dependencies are
[23:39] installed so we don't care about that we don't care about that set up and TW do I do anything
[23:46] particular here yeah so we're going to have
[23:54] this I want to install the Juno CLI globally in my gab action because I
[24:03] going to use that CLI to start the the local replica actually we we could also not do
[24:13] that and and and just use uh Docker but just going to do it
[24:20] because for because it's fun let's call it like that and if we going to cash our
[24:28] Docker image so blah blah on there Docker
[24:35] and all right once that is
[24:43] done we can run the test
[24:51] so think that's maybe not the easiest
[24:57] way internet not
[25:06] right so that's what we done here it's the same all right so I think it's at the root folder we
[25:16] start the Juno Juno Dev start it's the same as I do here
[25:25] locally except that I start here in any L mode and I don't wait for the
[25:32] completion and then I run a new command which is nnci that I going to add
[25:39] here so because we don't want to run uh play right with the with the with
[25:46] the window we just want to run it in an headless mode
[25:52] so here I going to have this one that does play right test and Report
[26:00] HTML all right and blah blah blah blah where was
[26:13] i t t t second so here oh that's too complicated we don't
[26:22] need all the stuff I think at this point we just want to run the test and that's
[26:28] do itally it yeah oh we need this
[26:37] and we need to
[26:43] there all right so check out setup Noe 20 install
[26:51] dependency install Juno CLI cash Docker image might me something in terms of the
[26:59] of the docker cach probably need to review and then here Z Dev start npm run
[27:05] NCI so let's push T the main not sure it goingon to work we have
[27:15] to try and if I go back to
[27:21] my S here no we should have run and to test and here I be able
[27:29] to maybe all right
[27:39] so let's
[27:46] see okay pmci which is good
[27:58] installing the Juno on I have the proper yl file I
[28:07] should provide that similarly to what we have on the website for uh for deploying
[28:13] I can have a recip just for n to testing
[28:31] not the fastest installation ever huh all right so it pulls
[28:39] uh P Chrome and that's the good thing is like if you use other browser then you have
[28:48] to install those but you just pull play right then it's fine ah
[28:58] right ah good now that's excellent that's excellent so everything worked out
[29:08] but our test failed because the test starts by going to the page and try to open internet identity and here it says
[29:16] Ah but I couldn't sign in and the issue is that you see here the the replica is
[29:23] starting but maybe the replica is not yet mounted so what we have to do is tell our test wait until internet
[29:32] Identity or thing is ready so that we can start doing test and that's what we're going
[29:38] to do in our test so if I go back to the I think it's even the recipe I hope
[29:47] I did not forget it yeah I have it here but it's the same
[29:54] so I take this piece of code and I go back to to our
[30:02] test so what it does it's with that URL which is our doare and
[30:10] that's the anister ID of Internet identity with that this is ready and when that it's
[30:18] good then proceed with the rest so test wait for two
[30:33] okay so now where was I here if I set to pool request the test
[30:44] would start right
[30:51] yes let's see what it does
[31:19] I got an issue with the docker cache but that's not something something I can have a look when I polish the the
[31:26] solution for the website
[31:36] you see this error it's because the the test is trying to to access Internet identity but it's not yet
[31:45] there and now it's there and it should start the test everything is configured
[32:05] great yeah and here we are that's why that's why there was the eror with the with the
[32:14] cash before but the test went through so once the
[32:21] cash is done we have that setup that is already ready
[32:36] just going wait a bit but let's prepare another Pool request here where
[32:48] we let's say in another po request to try to crash the the test I remove that
[32:55] that partic c and things STI yeah
[33:17] whatever just going to wait for the cash
[33:30] okay meanwhile what can I say no there is not much so this plugin for p really
[33:39] does like you can sign in with a new identity but if you get back the identity here it Returns the number if
[33:48] you save it then you can follow up and do sign in with the same identity that's possible you can also provide your own
[33:56] selector if for example you use another things that the data THD and if you have
[34:04] an old version of two locally that still require a capture when you sign in you can set it to true
[34:13] so that the the plugin will try to to create the the a capture all right
[34:23] so here I should have me merge to that works right
[34:32] maybe maybe not yes we got good and
[35:10] okay so now let's try to make let's say we have make a pool request that contains an error and we want to test
[35:19] that and this it should not be possible to merge the P request or at least it should answer an error I don't know how I
[35:26] configured my right
[35:40] and from there the the cool stuff is that there isn't much more complicated
[35:48] things or setup that you need like let's say you would like for
[35:55] example to set up this form and change the setting you you don't have any configuration because already is already
[36:03] available you know like we do
[36:14] a bad name it doesn't matter like if we have like should set user
[36:22] settings here we go we sign up then we going to click settings I guess
[36:31] so guess it's settings so we're going to say
[36:38] it's put settings so we GNA what's it called
[36:47] again I guess it's click no yeah
[36:55] so we're going to have page get what do I call it
[37:02] settings cck and once we are there we want to enter your email address enter your address going to
[37:11] be it's going to be input field email so it do
[37:19] [Music]
[37:22] field ah by the way you see here it failed because that button was not not present so our our pipeline
[37:31] works and this is in error which is nice right
[37:41] so left right field I never I
[37:53] never so where was I here so here we're goingon
[38:00] to do a p was it called input
[38:08] email fi test
[38:14] test.com and then we're going to click save which is
[38:24] e put on save settings
[38:34] so settings and yeah that should
[38:56] do oh did
[39:03] I remove the but on in my Branch oh no all
[39:10] right ah yeah it's a bit it's a bit
[39:22] unfortunate let me that
[39:43] again so if we want
[39:49] this that looks good I think let me check so here we have the
[39:59] twoa T ID here test and that's so if we do it
[40:14] again we have a test that test that the login works and we have another test that should enter the settings
[40:28] yeah super and yeah and so on and so
[40:45] on all right uh I don't think we're going to make any longer because we have
[40:52] discuss and seeing what's need to be
[40:59] so yeah that's it for today's Jun live um once the call is
[41:07] finished I will announce what I told you before I've prepared the blog post and we spread a bit the
[41:15] word and if no one has question you know you can always ping me anytime and uh we see
[41:25] each other again next week because yeah Jal live is back all
[41:32] right thanks everybody for joining the live
[41:39] stream and have a nice week
