---
videoId: LuDnFz9QnDw
title: Sputnik: A First Look
streamed: Streamed live on 7 Apr 2025
url: https://www.youtube.com/watch?v=LuDnFz9QnDw
---
[0:03] Hey everybody, how are you? I hope you had a great start of the week
[0:11] and welcome in this very special episode of Juno Life
[0:18] today as we are about to discover two new features.
[0:26] It's not fully finished, officially released, and so on and so on, but I just wanted to give you a sneak peek.
[0:32] The first one is one I've been working on since almost a month, I think, which is called
[0:40] Sputnik. And the second one, which actually just dropped yesterday evening at 10 p.m. or
[0:48] something, which is something more new, which is called Skyab.
[0:53] And since we are here to do a sneak peek, I going to show you in the context of what we have developed in the
[1:01] previous episode where we have tried to convert an app and add an ICP to swap things. So yeah, let's do that in that
[1:09] context, right? All right. If there is any question, as always, you ping me anytime.
[1:16] So we have developed that
[1:18] [Music]
[1:21] um features on cycle.watch and while
[1:28] it's finished and we also took the time to see your assigner work.
[1:35] So what I propose is since we are ready here and we know the code and so on we're going to merge that on main and
[1:43] then we going to have a look of what we can do with Skylab on that. So let me
[1:50] merge the pull request. All right. And now I will open
[2:00] it and Check out
[2:12] main. All right. And I will just maybe close it to
[2:19] be sure that it really clicked correctly. And I will close this one. All right.
[2:26] So you remember when we did that that project had kind of like to fake the
[2:32] environment like had to start the the the console developer
[2:39] environment because we also needed the NNS governance canister and so on and so on and this is now all solved thanks to Skylab.
[2:48] So skyab is a new docker image and also the new or
[2:56] will be the new developer environment on
[3:02] Juno. It's basically the same base image as we had before but there is a trick.
[3:09] It comes with more services. So there is also like the CMC and so on inside and it comes with the Juno console in it. So
[3:18] it's like we're going to be able to have everything Juno locally which is kind of nice because
[3:26] then you can really work as you would do on mainet. So let's try to set up that in the in the project.
[3:38] Um yeah I already prepared a pull request.
[3:44] So here of course I will have some conflicts which is a bit dumb. So I will go in the
[3:53] branch pool and I will try to merge branch and see if it
[4:02] works. Let's see. All right. So here I want to accept
[4:10] mine. Here I want to accept mine here too.
[4:15] And here we want to accept mine. And here we also going to accept mine.
[4:24] Right. Right. And here I will I saw that I have a console.log. So we're going to remove that. All right.
[4:41] Okay. All right. So, let's do that step by step
[4:49] locally. So first of all, you remember because we had that weird environment where I had to fake stuff,
[4:58] we had to art code some ids to use services and know that everything is provided. We can
[5:07] actually just inherit the defaults and go like we don't need this and we don't need that.
[5:20] 10 because it work with a docker container we
[5:27] need docker compost file. So as a matter of fact I started bumping all the juno
[5:35] templates before the call and we're just going to copy one of those docker compost file here. Right.
[5:46] So because it comes with some comments. So let me put this one
[5:54] here. So let me make a new
[5:57] [Music]
[5:58] file. All right. I going to put this everything in it. I just need to
[6:07] check I want the GS file. Okay.
[6:14] No, that's not what I want here. Ah, I want TypeScript.
[6:20] Okay, then we're going to need a configurations file. So, that's
[6:27] not new. It's still the same like previously, you know, like you had that configuration file to
[6:36] develop your satellites locally and this is still the same. So, here I add this and
[6:44] I prepared the configuration. So nothing new still the same like a config file
[6:51] where you define your data store the collection that we need and so on. Right?
[7:02] And now we're going to need two things is one I will update Juno config.
[7:13] So if I go here, I will update Juno config and I will also update the
[7:20] plug-in because I also released those today to support that new
[7:29] environment. All right, great.
[7:35] And last but not least, since I'm here, I will also update this
[7:47] And one things we can do is in the
[7:55] configuration I will remove the development that's something we added for our development and without ID it
[8:03] just mean that I want to use the default satellites that comes with the environment. And last but not
[8:15] least, instead of aing around here and defining my satellites and my container and not I just going to do init
[8:25] satellites and it will takes all the default parameters that are automatically injected by the plug-in.
[8:32] That way I don't take care of anything.
[8:36] And uh lastly in the config here yeah you see default. So
[8:46] basically I use the plug-in default load stata and no it's really like a default mode.
[8:54] All right.
[8:57] So, let's do that. I start the local environment as I
[9:06] always do. If I don't forget to start Docker,
[9:14] of course. All right, let's go.
[9:19] You see it launched the emulator and and uh let me I will give a special
[9:29] name because I made a test before we call it that. So here call it let's call it demo since I made a test before so
[9:36] that we have like a clean state to get started. So let's do it again. All right. So it
[9:44] starts that's normal with to do but now the tricks comes here is here is mounted
[9:52] the console UI so now as of now we have the whole Juno front end stuff for your management that is running and then it
[10:01] will proceed and it will install all the modules that it always does but it also installed the NNS governance and
[10:10] the cycle minting which is really useful ble to top up or create new canister or satellites. You see here that's all
[10:17] those modules that comes out of the box and there is a bit of configuration that is painful but that is done. Press here
[10:24] now it uploads the modules in the console that way you can spin up also new module right.
[10:36] So if we open now our application so
[10:45] far, right? So far no change, right? I mean still the same application
[10:53] should start I guess unless there is an issue. No. Yes.
[11:00] And then still the same we can create an NRT blah blah blah and remember so that
[11:06] application is meant to observe other modules or other canister.
[11:16] So just going to check that I don't have error. Yes. So now I need to attach one and to attach one canister I need one.
[11:27] So what we're going to do is we actually going to create a satellites that we're going to monitor with this app. So
[11:35] basically we're going to use a satellites to monitor another satellites which is a bit meta. So let's go to
[11:45] 5066 which is now the port for the Juno console that runs locally. It's
[11:52] a bit slow. Maybe I will be able to do some some improvement on the first boot because I just use dev, right? So I
[12:01] guess that I should preu something. But anyway, we should be good. Yes. And now you see when I sign
[12:11] in, I can already use the same identity that has just created because it's the same replica and everything works locally in the container.
[12:19] And here I got really like the same same experience as on production and I can create a new
[12:28] satellite here. Of course there is just one subnet. So I cannot for example select another subnet and this kind of things but it's the same limitation as
[12:37] when you develop the the console and uh yeah so you see we have the satellites with all the function as
[12:45] on production and now we need to add this controller here. So we go to setup
[12:54] [Music]
[12:59] controller. So I have it and now here I can go like attach
[13:07] it and yeah you see it works. So yeah it's pretty pretty pretty
[13:15] pretty cool. And you know we can always even say like stuff like let's say here I I
[13:23] uh I sign out and say okay that application I want to to connect it to
[13:31] this satellite use this satellite as a back end. So what you can do is
[13:38] you take the satellite ID, you go in the config file which is
[13:45] here and here you say for development I want to use that particular
[13:52] satellites. So here I going to restart just to be sure that it picks the satellites ID. Here I do a refresh. Oh,
[13:59] it auto refresh. So it's fine. And here I sign in and
[14:08] you it did not pick it. All right. So that's interesting. Maybe I missed something.
[14:17] So let me check. So here we have ID development this number and here
[14:26] plugins. So let's try again.
[14:34] And here in constant let's put a console log of the
[14:43] satellite ID. What do I get? Yeah, we are the satellite ID. So here if I sign
[14:53] in ah it's because it's in the
[15:00] cache. Yeah it's because in that application I use index db and it reads the value from index db. All right. So
[15:10] yeah and you see now I got errors because for example this collection does not exist. So now what I can do is I go
[15:19] to the admin and as I would do on production I go to my
[15:25] uh satellites and I'll go to my data store and start
[15:33] spinning the collection. So nothing uh nothing new, right? But still, it's
[15:41] kind of really fun to be able to do everything locally as you would do in
[15:51] production. All right. And here if I refresh, you see everything is fine.
[15:57] Super. And I guess here even even if I go here, even if I go to my data here, I gonna see that I got some settings. And
[16:05] here I going to see that I have a user that is logged in, etc., etc. So yeah, it opens some new possibilities. I think
[16:14] it still needs some iteration on the tooling because right now only the default uh satellite ID supports uh live
[16:23] reload and being able to develop serverless function against it. But we can imagine that you can start also having like
[16:32] um one skyab locally and then you got many project and they all use the same skyog. So you are really like in your
[16:41] own little kingdom, right? So here for today's demo I will sign out close this
[16:50] and here I just going to remove this and I will Kick that.
[17:00] And here let's make a fit sky lab.
[17:07] Right. And here we're going to make a pull request called let's maybe format first just to be on the safe path.
[17:20] this. I redo that. Let's call it what did I say?
[17:29] Setup Skyab July. All right.
[17:37] And I will count this P request here. I
[17:51] will close this one. Replace it by this one since we did it
[18:02] together. All right.
[18:09] And here we are. Good. So I commit that. All right. Of course, it has
[18:18] been added to the I will add that to the tooling. I will add that in the in the documentation and so on and so on. But
[18:25] again, just wanted to give you a sneak peek of uh what's going
[18:32] on. All right,
[18:40] so that's for Skyab.
[18:51] Then we also add dot dot other
[18:59] uh topic to discuss which is Sputnik. So remember like in the previous weeks like
[19:06] all the Juno live in March we implemented that function that you
[19:12] can in that dab connect the O wallet which is here represented by a demo
[19:20] wallet right and in that demo
[19:26] wallet I get some ICP and I'm just going to refresh the
[19:34] connection. So here I get the balance and then I can say I want to top up that
[19:41] canister from this wallet with so much cycles and we do that by doing here an
[19:48] approval and then it's actually the back end that basically does a swap. It gets the ICP and then transfer that to ICP.
[19:57] So it was like a bit like a funny way to experiment with serverless features and we developed this serverless features in TypeScript right?
[20:08] Oh no you see already revealed what it is we did that in Rust. So we developed
[20:15] all those serverless function here in rest and that's basically our flow you know like on set do and we dig the data
[20:24] blah blah blah blah blah blah but as I just said yes there is something new here if
[20:33] you go to the forum it's not fully finished it's being documented and the SDA still need some features but if you
[20:41] go to that section And you already see that now you have rest for the serverless function and now you're going to also have the TypeScript.
[20:52] So if we go to the documentation I started documenting that if you go to function blah blah blah that's the
[21:00] same. But the cool thing about this new solution is that basically you know we have all
[21:09] those uks that kicks right. We have like the for example the onset docs that is
[21:16] an asynchronous call that is fired when a document is created or updated and then when that document is created or
[21:24] updated you can register a function that do something right and the cool stuff about this is
[21:31] that is the same logic so whether you use rest or you use typescript it will works the
[21:39] same Then of course as always there are some trade-off and so on and generally
[21:46] speaking I made a small table here and small explanation I think trust will
[21:53] remain the best choice like if you want to build yeah it will be more performant
[22:03] and cost less cycles and there are more function and so on but I I mean
[22:10] Typescript is interesting if you are more familiar with that language and also if you want to prototype even quicker or if you just want to have a try and so on.
[22:22] So my idea is the following. Here we add those serverless function that we have wrote in R.
[22:31] Right? So what we going to do is I will delete those and I delete these two.
[22:41] Right? And do I have another host file? No, I think is everything we have. Okay.
[22:49] And really to show you that you don't need trust anymore, I will even delete the
[22:57] target. I will close this editor. I will go to webtorm with does
[23:06] not support trust and we will act around here.
[23:13] So my idea is that what we have done in rust we're going
[23:21] to transfer that to typescripts. So let me zoom here and let's create a branch.
[23:32] Let's call it sputnik. And here we're going to do hit
[23:39] rewrite serverless function in tight script.
[23:47] Okay, great. And let's create a pull request. This way we have
[23:53] a canvas and way to to compare. Okay, so
[24:06] If I go to the current setup, you see that right now what we do here in uh in
[24:15] R is we have a collection on set do or we have a collection request and just for that collection request we want to listen to document changes, right?
[24:26] So let's go to the development guide and we want an onset doc and we want to do an onset doc in typescript. So what we
[24:34] do is in our satellites folder I will add a new typescript file index right
[24:43] let's say I need to be fancy and I will do that manually.
[24:49] So I will export a function called onset doc that define
[24:58] the uh that define nothing because I have not yet installed the new
[25:04] JavaScript library called Juno function.
[25:12] Okay, better if I don't do typo.
[25:20] All right. So, back to the editor. Yeah, you see we have oops.
[25:27] And that oops takes a non set doc. Uh I think like that, right?
[25:38] Yes. All right.
[25:41] So, we want to on the collection request. So similarly here you're going to have request and we want to define our oak.
[25:52] So here on when it runs we want to do something. So let's get started
[25:58] with console log.
[26:05] Okay great. So now what I going to do here I will do J
[26:13] build this compiles my JavaScript function and
[26:24] generate a GS file here right it's my bundle and then what the container do is the container should
[26:33] notice maybe h not sure it notice it because I deleted did the target after it started which is a bit different. So let's start it again. So that's my bad.
[26:45] I should have started it afterwards. As I say, it's still uh in
[26:59] development. Just waiting for things to be up.
[27:13] All right. All right. All right.
[27:15] So, yeah, it upgraded. But let's do it again. So, here I going to have this one so that I have a change. And here I
[27:24] build. And now here you see the container. Notice that there is something new. I should remove that. Oh, no.
[27:34] That's nice. And then it will basically what it going to do is it will generate a satellite wom because we are running
[27:42] wom right and once that was generated it will upgrade the satellites as you would do if you would write serverless
[27:51] function in rust. Okay. And uh yeah.
[27:57] So now if we go here
[28:04] and let's do that. So here I connect the wallet and when I click submit it will generate a request once I approve.
[28:16] Right. All right. So here it has generated a request and you see here we have our hello world. Kind of cool.
[28:26] now and um yeah so that's a start and because I don't like
[28:32] to build what we going to do is I will stop the container
[28:40] again but this start I will start with minus watch this way I don't even have to build the the container will
[28:48] automatically notice if there is a new version and then when there is a new version it will build and I mean it will
[28:56] still be a bit slow because it takes a bit of time and
[29:03] la lots of error here finishing all right but let's
[29:20] see does it notice it or Not yeah you see here it noticed the
[29:28] change then it builds the wasn't and right now I think it has a
[29:35] debounce of 10 seconds but there is also a command to reduce that and we we can adjust and technically it should update
[29:44] if it works does
[29:52] Yes. So now I have three exclamation mark. So let's
[30:06] see. Yeah. So exclamation mark. It worked it out. Not bad. All right.
[30:13] So init function. Okie dokie. So now if we have
[30:22] a look the first state we did we did uh we defined a request data right
[30:30] actually and that were in the types okay and then so let's do the same
[30:39] so you know like data are encoded so we need to decode them to encode them again if we want to save and this kind of
[30:46] thing so we can do the same here. So let's do that.
[30:54] Con data equals decode doc data and here we need to pass the
[31:03] context. So we have that too text here which inherits the type from here. It's an onset do context and
[31:12] we can do context data what was it data after and data right it's a bit verbose
[31:20] and here we need a type and the cool things is since it's typescript too I can just use the
[31:28] types I already have defined for my front end I mean typescripts right so I have that
[31:38] now Uh, request data. What do we have it? Request. I don't have something like
[31:45] that here. Request data. So, here we just going to do boom. And
[31:52] voila. We put a type here. And oh, I'm not sure about that, but let's see. And here we're going to do console.
[32:06] Data. So again here.
[32:13] Interesting. Ah yeah that's something I should still solve. Right. So we going to stop this.
[32:25] there is something um it's still in progress and I should handle the fact that when there is the the auto watch
[32:32] that runs that if there is an issue that it doesn't stop the the the container.
[32:38] It's just like a I need I need a try catch in the container that I did not add it yet. So we're going to just build stuff manually.
[32:50] So let's do something like my data. And here the cool things to know is like
[32:57] when you do that the the object will be uh that will be a JSON
[33:02] stringify and is my service fully done or does it come backs to
[33:13] life? Yeah, it come backs to life. Yeah, I'm really looking forward to not use the local replica anymore in that container.
[33:28] Anyway, and here rebuild LA. So that's a bit annoying like it takes few seconds
[33:36] and yeah, it's almost a bit slow slower than rest more. Not too much slower but just a bit because there are a few more
[33:44] steps. All right. So if I
[33:54] connect and here I make a request and here I
[34:03] approve. You see here I have the stringy file and you see for example principal
[34:10] and big int are uh encoded inside the the the JSON in a
[34:18] specific way because principal and big int are not native features but it's supported it works same encoder as in
[34:25] the front end right so we got our data we going to do that
[34:35] We want the amount. So we should be able to do that right here. I should be able to have con request
[34:44] [Music]
[34:45] amount and my amount is in big int but because it's
[34:52] JavaScript so I can just do that and the
[34:58] fee is some or optional. So if we should be able to have that swap. Fee, right?
[35:07] And because it's JavaScript, then I can start doing a bit like some fancy
[35:19] thing. I mean, come on. All right. And yeah, you see, then we want the target canister, which is in target canister.
[35:30] So here I should have target canister ID super target canister
[35:37] ID and we want the ledger ID. So I think
[35:44] that comes from a n
[35:50] and that's something I can I can I can improve that because when we use the
[35:58] sorry I'm I'm thinking at the same times that uh that uh that we are coding when we use the vit plugin for the front
[36:09] end right uh the Juno vit plugin. This plug-in inject the satellites ID but it
[36:16] also inject the ICP ledger and so on for the front end in process or vit import meter. So what we can do we can
[36:24] technically do the same and inject you know like being able to do process ledger ID. That would be nice.
[36:32] It's not yet the case but that would be nice. All right I'll do that. Okay so let's do that.
[36:47] const.
[36:49] Okay. And we just make a console log request amount target
[36:58] canister ID that we have afterwards.
[37:07] Yeah, let's let's try to get the balance for today.
[37:25] So, all right. And that balance we add that
[37:33] in a class called services. So let's do that here week flat
[37:41] services and we want a function that is called export cost assert wallet
[37:53] balance. All right. And you see, oh, before we do that, just to be sure it
[38:01] works
[38:14] out. Yeah. You see value target
[38:21] ledger and there is no fee I think not
[38:31] possible we will check out it's possible all right um
[38:38] yeah the one things I wanted to say is here you see this one is a sync
[38:45] So we need to set it as sync but that's not an issue because onset docs can be set as a async. It's fully asynchronous.
[38:55] So no worries with that. So what do we need? We want so here I going to use an
[39:03] object. So that's slightly opinionated but I think it's a better value in JavaScript because then kind of gives
[39:10] some sense of types to your uh to your um to your object even without types
[39:19] kind of. So from account we're going to need that but I'm not sure yet what's will be
[39:27] the type. We're going to have to put a no for now. We need the amount which is begin and we need a
[39:36] V which is as begin or I think right and what do we do here we do a nice CC
[39:46] balance of so let's check that
[39:54] so to make an ICRC balance of so this is in ledger ICRC
[40:02] another another text file. All right. And here we're going to
[40:09] have export first ACC balance
[40:17] of T and here we're going to return not. So I guess we're going to
[40:25] return a promise P in not sure. And we want to make a call to the ledger ID.
[40:36] So ledger ID and the account that I don't know
[40:49] yet the type. Okay.
[40:58] So doing a call we got a function for that.
[41:04] So let's call it let balance equals call
[41:09] and that calls come from that juno cdk function and here I want maybe just
[41:18] explain briefly. So my ID with that CD key is that in rest you have the SDK
[41:27] which are the stuff that you Juno gives you for example set do you have the utilities like the decoder and you have
[41:35] the ICDK which is a CDK for RO that is developed by the definitity foundation.
[41:41] So my idea is that we have SDK for Juno with the SE doer and so on. We have the
[41:49] utils for Juno but we also have like kind of like the one to one mapping of
[41:55] what we need from the CDK and call is one of this function that we would need.
[42:01] So basically my idea is that when you develop those serverless function in Typescript you kind of already learn how it
[42:09] works with Rust and you kind of learn the same logic. You don't reinvent the wheel.
[42:17] So cool cool cool hope hope it makes sense. So ID
[42:25] ID and uh ah sorry I saw your question. No. Yes. Yes. The same can be run locally.
[42:33] It's already spinned in the in the in the in the container that we have
[42:41] and it just spins canister within the same subnet as the local environment that we have
[42:51] here. But worth to note that to spin the CMC you need the governance and then to have the governance you need a proposal
[42:58] and then you need the proposal for the CMC. This is kind of like a It's not the like the most pleasant way to spin
[43:06] stuff, but yeah, it's possible. All right. All right. So then method. Okay. So as a method, we want
[43:17] what did I want? I see off. Okay. Here it complains because the type is not principal. So no worries.
[43:28] We're going to do principal dot from text. So we can use the principal
[43:35] from the definitity principle. That's no problem. And we need to pass parameters.
[43:41] And here it's where it starts a bit to to let's call it like to to
[43:49] sucks. So I'm glad glad you you you like it. I can't. Yeah.
[43:58] If you want to know which parameter you need, so the NNS governance is not up to date. So it's just answering about the
[44:05] same because they are changing the types like in two weeks you can spin this governance with uh with candid and not
[44:14] proto as no but just in case you need it. If you go to juno. In the CLI under
[44:21] module, you have the governance and the CMC. And in each package, you will find
[44:28] what you need to install it and what you need to post install it. Basically, because you need to spin the canister and then s do something else afterwards,
[44:37] otherwise it doesn't work on the local replica. Typically here for the CMC you need to to pass a proposal to the
[44:45] governance and that's why you need the governance right
[44:49] [Music]
[44:51] um yeah I was telling that it sucks a bit so it's because now the thing is
[44:58] like we enter a world where you need the candid types and
[45:06] that's a bit pain but Yeah. So, we'll see if we can make that easier in the
[45:15] future. But, uh, at the moment, the best way is to, for example, here I need a place to
[45:23] search for the SRC balance of. So, I need that those exist in ledger.
[45:36] So, all right. So here I going to search for
[45:42] this. All right. And I go to the GS and so I
[45:49] need the account. That's the type I need to make the call. And I have to copy
[45:58] that, which is a bit painful, but uh yeah, let me just copy that and I answer
[46:07] your question about EDL. So here we
[46:14] need EDL from
[46:20] SLCID. All right. So, uh I don't know actually about the the
[46:31] the cycles ledger because I never used it, but I would guess so. I don't know
[46:41] if it's documented or you can spin it, but I can imagine that if you have the CMC, then you should be able to spin it
[46:49] since I guess so because the CMC say you can initialize it with like a flat rate for
[46:57] the for the conversion ICP to cycle. So maybe it's the
[47:04] same. Yeah. Go on. And while you are asking I will just
[47:12] look for the sub account here that we need which is this one.
[47:18] Right. So here I also add the sub account. All right. And uh yeah.
[47:27] So we need to pass the account. Yeah. Tell me your other question on this thing.
[47:38] And what was the name of the call? Yes.
[47:42] So here we need to pass the account. So that means that
[47:48] here as arguments we going to have to
[47:57] pass. Where's the
[48:08] type we're going to have to pass the type and the value. So here that's the type and here that will
[48:16] be the value right and in here we going to
[48:26] need this one basically that we're going to
[48:37] implement I cannot really understand that question because I don't use the fix. So I don't know
[48:44] about the fix generate create bindings so I cannot tell you about that. The thing is here in that particular case is
[48:53] that we we do need the bindings but the issue is that those
[49:02] bindings are not exposed. You see we we need the the type declar not the type we need
[49:10] really like the the JavaScript object and those object are hidden within the factory that's why we have to copy those
[49:17] but in the in the future we will I mean I don't like that so we will find a way to have that
[49:26] either we will provide some more libraries to do that easily or yeah that's not an issue I just want to reimplement what we have done so that we
[49:33] can do Right.
[49:39] So, nevertheless,
[49:41] [Music]
[49:43] um we also going to need the type uh account.
[49:49] So, I going to do like that is here. I will install the defininity. I should have done that from the start.
[50:01] I need to let you hide here. Who actually no? Yes. Good question.
[50:13] So I want the type account from here. So let's see. So here this one is
[50:22] of types account. And where can I import this one? Did it did it take it? No, it
[50:32] doesn't. It don't want. So, import account
[50:37] from defininity slash ledger slashcond
[50:45] listid slash here. All
[50:52] right. Okay. And here we know that uh we got an account. No, that's that's dumb.
[51:02] Um, where was I? Balance of okay, it returns tokens
[51:11] and tokens it's not. So, we take that here. And here we also need to declare
[51:18] the result which are tokens finally. And here we get a big int. So, what we're going to do here is this.
[51:30] Actually, we can even go like
[51:38] that. All right. And I will take this and in the services here. No, we going to replace that.
[51:54] And if I remember correctly what we had here, we add balance. So let's let's start there. So what we're going to do
[52:02] is here we do let cost
[52:09] balance equals where is it? IC balance off.
[52:19] And what we do here is we need the ledger ID and the
[52:26] account. But it's better if I use those. Okay.
[52:35] And here from Chrome account and here we just do
[52:43] balance. Might not work at all, but yeah, let's see. And here if we had a look what we pass said we pass it the
[52:51] ledger ID. So here we're going to do await assert wallet balance and we have
[52:59] ledger ID from account
[53:07] request amount which is the request amount and we pass it also the fee but then we need the from account and from
[53:16] account going to be here. Where do we add it? We add it after
[53:23] data. And let's take the type
[53:32] account. And we have an owner which is the data wallet owner. Data wallet owner.
[53:42] Data.wallet owner.
[53:48] and sub account. We don't use a sub account, right? All right. So,
[54:02] um, let me build an answer. So, it's hard to tell. Like, I've been using Jet Brains for a long time,
[54:10] so I'm kind of stuck with with it. I think it's a really it's really super especially rust rover because if you do
[54:18] rust and front end you can do everything in rust rover which is really nice and I tried viscode few times and I'm
[54:26] just used to the g integration in in in in in jet brains and also like the the refactoring function of of jet brains
[54:35] are really really awesome like you can just run it move stuff around and everything just works magically
[54:42] and even So there is maybe not like the the best um AI integration and this kind of
[54:52] things. I think like it's really function that I that I like and I'm faster with it. But
[54:59] then just stick to the one you are the most comfortable with because at the end of the day it's maybe the speed of
[55:07] execution that that matters the most. But yeah, right.
[55:17] So maybe it not going to work. If it doesn't work, we try to debug next week, right? Because it's already an
[55:23] error. But I think you you see the point. Yeah, it's too beautiful. You see, it works out.
[55:36] So I'm I'm almost surprised.
[55:40] So to summarize what we did, we did like uh we said it as we decoded the data then we declared the data as we did before.
[55:51] do here we have a console log because it works and in the assert wallet balance we just do JavaScript stuff and the only
[56:01] a bit part that is not elegant at the time is the fact that we have to copy those object but beside that we have able to
[56:10] do like a call like we would do with the rest serverless function and yeah we have
[56:19] already privile And a good part of our project of ICP swap two
[56:28] cycles with serverless function in Typescript.
[56:38] Yeah, that's it for today. So what I suggest is in the next week and maybe the week after we
[56:45] [Music]
[56:46] continue rewriting those uh function those ICP to cycle swap in TypeScript
[56:53] serverless. That way we we discuss a bit if you have question and uh and um yeah
[57:01] I will continue to iterate unless I make it public but I guess like in the next two week should be definitely public and usable. And thanks for the question. Uh
[57:10] it's cool to have some question during the live. So I'm glad there was some interaction and uh yeah hope you
[57:18] enjoyed Sputnik Sky Skylab and have a good week. Bye-bye.
