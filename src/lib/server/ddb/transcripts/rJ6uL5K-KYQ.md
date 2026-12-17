---
videoId: rJ6uL5K-KYQ
title: What’s New in Juno – GitHub Actions, CDN, and More!
streamed: Streamed live on 23 Jun 2025
url: https://www.youtube.com/watch?v=rJ6uL5K-KYQ
---
[0:00] Hey everybody, welcome in this new episode of general live. I hope everything goes well for you and uh thanks for joining the call.
[0:11] If you have any question as always ping in the chat or whenever you feel to
[0:20] and yeah so today I wanted to go through all the feature that were
[0:28] released last week because it's not really breaking changes per se but it's kind of like
[0:35] a nice add-ons on um the existing tooling Right.
[0:42] Okay. So all the release features that were published here.
[0:51] Right. So in one and um yeah so that's basically what
[0:59] I want to do but we're going to have a look practically right. So
[1:08] this way um you know we are developing that um that
[1:16] project here um our puppy uh
[1:22] uh project right and I created uh where is it? I created
[1:29] a a satellite last week kind of like vessel to to showcase what we can do.
[1:36] So right that's good. So first of all here it tells me that my satellite is not up
[1:45] to date which is correct. Um so that did not change per se except
[1:53] that there is new and here the idea is that
[1:58] basically it will search for any changes when that work if that doesn't work.
[2:08] Yes. So you see here basically I have multiple satellites and for all my satellites it going to tells me if it's
[2:16] up to date or not and then I can upgrade from here.
[2:20] So we're going to skip that because I made some experiment last week and here it tells me what's the version if I have
[2:28] multiple version have the link to go to the version which is not newer and then I can upgrade right
[2:36] which I going to do and once I upgraded I have the
[2:43] necessary features to show you what going to comes next.
[2:49] All right. So, my Wi-Fi is on spot.
[2:58] All right. So, we have a snapshot is upgrading.
[3:04] And I think once we have that, we're going to try to do a deploy.
[3:10] So, let me check this. And here I will
[3:19] We going to re my application, right?
[3:30] So much warning. It's not finished, right? So we can still have warnings.
[3:38] All right. So that's something else.
[3:43] If I go to my satellites, I see now I have the version that was the release yesterday last week,
[3:51] right? And that's the satellite ID. So I just going to go to my configuration
[3:58] and I ensure that in production it's the right one. So okay, good. So
[4:07] I don't remember if I deploy the front end. Maybe not. So let's try. So
[4:13] one things that is you is until now when we were deploying the
[4:20] front end app it was always directly applying the change. So for example if it deploys index html it was pushing it
[4:28] and it was done and now there is like a system of batch let's call it like that. When it
[4:36] does a deploy, it basically puts all the assets in a in a queue, a queue of
[4:44] changes. And then once everything is up, then it tells the canister to applies it.
[4:51] So if we do a deploy now here.
[4:58] All right. Because I got like the pre-eploy to the build and then it starts uh doing the upgrade.
[5:11] So that since it's the first time I deploy it will deploy all the assets
[5:16] starting with the jzip file. After
[5:26] this deploy, I think we will just play and uh I will do manually some changes in the
[5:34] HTML. That way we don't have to redeploy everything every time and that will speed up a bit the experience.
[5:41] All right. So the JZip But for example, like as I told you, if
[5:52] if I take this particular URL, why it's deploying? Because it's not yet finished. You see, if I plug that here,
[6:01] it's still not accessible because it's still not there.
[6:05] Likewise with this one, which not going to be there until it's finished.
[6:13] So
[6:22] almost there. It does a batch I think of how many file do we upload at the same time? Five,
[6:31] 10, 15, 20 maybe at the same time.
[6:48] All right, almost there.
[7:10] So here I also added like a a small summary of what's going on and here we say there was a change that was
[7:18] submitted. So the change is like the whole package and that's the ash of the change because it includes all the files
[7:25] and their headers and so on and then it was applied and then it was complete. So apply it is the act of taking that
[7:34] change and make it it live and then everything is there. So if we check the
[7:41] file here no where was I here we see we have it and if I go to the root then it's deployed. Okay, great.
[7:52] Now, let's do that. Uh, in this index page
[7:59] here, I will um just manually change
[8:06] whatever I will just uh just going to have like a
[8:13] right. So now let's say I don't know that we want to deploy
[8:21] directly as it used to be because I don't know maybe here there was like 1 million files and because there is 1
[8:28] millions then maybe it fails or whatever. So what you can do is
[8:36] use the command juno deploy minus minus immediate
[8:44] And when you do this once of course to build
[8:52] no file skip yeah so let me redo that and here I will just remove the
[9:00] predeploy that way it doesn't build otherwise it my change gets overritten
[9:06] so I said immediate you see There it directly
[9:15] upload the file and
[9:22] once it's done you see here there was no change or
[9:31] whatever it just directly applied right so no
[9:39] right here we had the the the thing so you See it it goes straight to it. And
[9:46] another things is you can do the contrary instead of apply applying it you can do no apply.
[9:58] So what did of course no there is no changes. So I will
[10:05] redo here.
[10:11] So if we do no apply then there will be a change but the change will not be automatically committed.
[10:24] So basically then I get like a pending change that stays there and that someone
[10:31] needs to to to to to
[10:34] [Music]
[10:37] trigger. And the reason for that is that maybe you have collaborator maybe you
[10:44] are using another laptop maybe you are using in your CI and you don't want to end over a controller that can write
[10:52] data or that kind stops your satellites but most important part right so here it's like you can still have the whole
[11:00] pipeline that is build that is deploy but there is like that manual aspect effect of it. Actually, it's
[11:09] manual because you have to go to the console, but technically you can do that with the CLI too. So yeah, let's do it with the CLI first.
[11:19] So here it was not applied yet. So let's say someone else did that. So what I can do now here is do not changes.
[11:26] That's a new command.
[11:28] And I think I can list the changes that are currently pending. And you see I have like the ID3
[11:36] that's the ash and if I want I can apply it. So I can do juno. Oh just to show
[11:44] you if we still don't have hello one two three we just have hello. So now we can do juno changes apply.
[11:53] Um let me check the variable. So Juno apply minus id3 minus ash
[12:02] this and here you see it applies the update. So we you can have that two steps.
[12:12] Okay. And now if I refresh you see now we have the new text.
[12:20] Um the the keep target. You see here we we saw a step where it says deleting
[12:27] staged. The idea is that if you don't do anything the file that were in the queue in the changes are automatically still
[12:35] deleted to save some space, right? But if you really want to keep them for some reason, you can pass that argument minus minus keep stage.
[12:44] All right. Um, so now let's try to upload this. And
[12:53] this time we do a no apply, but we're not going to applies it with the CLI. We're going to apply it in the
[13:02] console because yeah, it's nice with a CLI, but let's do it in the console. And because I like when you have always two
[13:10] possibilities. All right. So in the same upgrade doc as we seen
[13:18] before there is a new tab changes here and if you go there you see you're going
[13:25] to see like four which is the
[13:32] this one the 383.
[13:40] So, it's the same and you can either reject it or delete it. Oh, sorry.
[13:46] Reject or approve. By the way, it's the same if if you go to Juno changes. I did not show you that, but
[13:55] you also have reject, right? If you don't want to to apply it. Oh, by the way, we can try here. If I reject it
[14:04] now, we're just gonna see that it doesn't work, right?
[14:15] It was rejected. So here we have still one, two, three. So no, I have to apply it again.
[14:22] And uh right. So once it's applied,
[14:36] right?
[14:41] So 5 9 E. So if we go here, I can close this one. And here I have a reload
[14:48] button. And I see 5 9 E. And here I can apply. I can also have those option here
[14:55] when I see clear ST assaet and I can also take a snapshot before applying it in case you want to roll back your front
[15:02] end. By the way, in I think they they increased the number of snapshots to 10, not just one. So, we're going to have to
[15:12] to improve that. It's going to be a bit more easy to switch between. But here anyway I take the default
[15:22] and all right you see it worked it out. So that's great right
[15:30] and as I told you the idea is that that's super handy for for working locally and
[15:40] so on. I think it's really handy if you don't want to hand over too much power to a to a CI.
[15:50] So if we go to the doc in the guides, everything has been updated and so on.
[16:03] You will find for example the references here for uh oh I did not add changes. So, that's a
[16:10] good one. I'm going to hide it afterwards. Oh, I forgot it. Funny.
[16:18] All right, it happens. But the the the dock is
[16:27] there. It's just not uh not added. So, if I go to deployment in the GitHub
[16:34] action section. So that's the same as before but the create a GitHub action has been split into three different
[16:43] topic and here we have the the the deploy front end. So
[16:50] we'll take this one and here we're going to have like a workflows plural or singular plural.
[17:01] Okay.
[17:02] workflows and here I will add deploy.
[17:20] All right. So here on every push we want to
[17:25] do a deploy and let's uh redo the npm run build here
[17:34] because this is required since here we have CI and deploy directly and
[17:40] here I will add no apply right and
[17:48] actually no let's do that um
[17:58] let's say we want to deploy our front end from GitHub but we don't want GitHub
[18:04] to be allowed to write directly right so first we're going to generate a new
[18:12] access key so controllers have be renamed access key by the way because it was a bit yeah it
[18:19] controller on the IC controls the canister and we add controller that are admin. Yeah, it was confusing. So as
[18:28] discussed we we renamed that to access key and we have that new role which is submitter and submitter is the one that
[18:35] can just propose things but cannot write. So I generate one and here I will go to I am already in the repo.
[18:47] So I have a secret. So I will edit it
[18:55] and we going to use that key.
[19:01] All right. Two seconds. I need my authentication code.
[19:09] So all right. So
[19:18] now what I going to do is I will just put the default here and we're going to set up this deploy
[19:27] deploy front end and
[19:38] in the homepage I just going to add like a Hello.
[19:46] Right. Otherwise, we don't have a difference. So, fit test. That's a nice commit message.
[19:55] All right. Um All right. So,
[20:02] I'm not sure if this starts or not. No, I should maybe commit it. All right. So,
[20:10] actually, I think we're going to work on main. It's going to be faster.
[20:20] All right. Uh let's commit it. And this way we can have a look. Doesn't matter.
[20:24] It's still a test. All right. So if we have a look to the deploy front end now that is running.
[20:38] Maybe maybe not.
[20:40] Right. So it pulls the image which by the way the that's a teeny things but the image now
[20:50] used in the image now used here you see is
[21:00] called main but actually the size has been reduced when you just deploy that's why
[21:07] that was really fast So here it's building
[21:17] and I actually accepted to fail at some point
[21:25] I think because we have let's see excited
[21:36] all right so uploaded Now it change it submit
[21:48] and and no error. All right. Ah no it finishes in error. Right.
[21:57] So where is the error? Why I don't see it?
[22:09] Oh, no. You see, so it was able to to to
[22:18] submit the the proposal. So if I go or proposal changes, if I go to my doc of
[22:25] changes here, you see we have six.
[22:33] So we have this one six and there but it failed at committed because we are using
[22:40] that um that submitter which doesn't have the right to apply right so what I going to
[22:48] do is here I will reject it and
[22:55] in our batch because I don't want to have the error in the console I just going to do deploy no apply Okay.
[23:08] Right. And this way I mean the end result will be the same. It's like you will build we make a proposal
[23:16] but at least the job in the CI will not end in error.
[23:21] So right.
[23:49] All
[24:04] right. So, we're going to do the same step again.
[24:13] Then you going to upload and then it will just submit the change not apply it.
[24:40] All right. And you see the job is green.
[24:46] And if I reload here, I have it. I can also paste it here.
[24:54] See? And yeah, we're just going to apply it to ensure we have it.
[25:06] All right. And we have it. Cool. So that's basically
[25:12] the the new new flow. Hi you know. So we have those new access key and then
[25:20] you can decide to batch everything and then apply to skip the apply confirm manually reject and so on and so on and
[25:29] that's cool and I did that also because I wanted to have the same experience for
[25:37] serverless function because I mean it's cool to build the rest and TypeScript back end locally but I kind
[25:45] personally rather like to build that in the CI.
[25:51] On the other end, I don't want to enforce anyone to have to use some web two infrastructure they don't like. If
[25:58] people just want to use the CLA, it's totally fine. So that's why I integrated that for back end. So let's have a look.
[26:09] Um here in this project I think I initialized the yeah we have serverless function
[26:17] they are in typescript right so what I'm going to show you works in rust too right okay
[26:26] um maybe to get started is
[26:36] in the juno help command there is still stop and start but build and eject have been moved to
[26:44] function and you can still call them by dev but they have been moved to function because I thought it make more sense to
[26:51] have like dev which is generally speaking developing and function which is generally speaking for serless function right
[27:00] and u because it's a bit uh kind of verbose you can use fn. All
[27:09] right. Okay. Then because it's TypeScript maybe to get started it
[27:20] oh sorry you see if I go for build here it won't
[27:26] oh it works you see but it generate the TypeScript file but it doesn't generate the WASM container that
[27:35] we need for upgrade right so I added a new parameter there
[27:43] and that becomes a bit complex but let's have a look. So
[27:52] yeah, should we Yeah. Yes. Yes. Do it. Oh, do we have another Do I have another project in host?
[28:01] No. Let's do that. So
[28:13] okay um Juno function build so technically I
[28:20] mostly integrated it so that we can it's all integrated in the in the in the
[28:28] axum but just to show you uh locally. So I need a cargo pass. So that will be
[28:41] um so what I need I need the source pass for uh for splutnik which is the
[28:53] and long type skip and I think we should be good like that. All right. So
[29:02] if you if you work locally and you have the im running, it should do everything automatically.
[29:15] Why doesn't work? Okay, so let's do it more easily.
[29:22] Restart the emulator.
[29:35] And I will build all right. And when it builds it should automatically output.
[29:44] Oh, you see I made some test. Let's do it again.
[29:57] So here we build my satellites.
[30:13] All right. And yeah. So
[30:24] all right you see here now I have the satellite. So before that release like
[30:30] if you build it with typescript or even with rust once you have that gzip file at some points you wanted to upgrade it.
[30:38] So what we used to do is you used to do jer upgrade and then do target satellites minus source then minus minus
[30:48] source then the past blah blah blah. I found it was a bit verbose. So what you can do now it's in function
[30:56] there is upgrade. So you can just go juno function upgrade and it will automatically look in that folder for
[31:04] the for the for the wasam. It will give you the ash. So if I go
[31:25] right here it's the same one and here it tells
[31:30] you the the target again. So if we go to Juno config
[31:38] same right and then you just do yes right and I think it's a bit more handy if you want to do that locally
[31:48] all right so prepare and
[31:56] just going to make a change in the file so that we have like uh something to test. All right. And here
[32:05] it's upgrading. So it directly upgrades the the syncs the WASM container in production.
[32:15] All right. So if we go now here I go to my satellites and I refresh.
[32:29] Well, all right.
[32:34] Maybe have me some. Okay, I going to have to check that.
[32:40] Where is All right. Um
[32:49] All right. Now, let's say that I build probability
[33:00] Right. And actually
[33:06] I don't want to upgrade directly a bit like the same as we did for uh
[33:14] with the with the deploy before where we say no apply and kind of things.
[33:21] What we're going to do is here we're going to use Juno function publish.
[33:33] Okay. And you see here it's going to do the same. So it's going to upload that satellites was
[33:41] to the satellites but it will not execute it. So we have the same things as before. Change submitted it blah blah
[33:48] blah ash. It's not the same ash because it's the ash of the change that also
[33:55] asserts that for example the http headers are the headers that we want. So
[34:04] if I go to the things here, I will not have a change
[34:13] because it has it has been already automatically applied. So
[34:21] let's another test here. I will build
[34:30] right. So I'm just going to check that is build here and we're going to do the same as we did for deploy. We're going to do no apply.
[34:39] This way I get a change right.
[34:47] All right. So here I going to do see same as before I going to do no
[34:54] function publish no apply. We we find a bit like the same uh same option as before.
[35:09] All right.
[35:22] Okay. Same one file size. And then if I go here
[35:31] now I know have a type function upgrade that is pending. I can check the ash here and then I can decline or reject
[35:41] same as before right and here we're going to apply. So you have all this information and what it does it it
[35:48] doesn't upgrade basically it takes the wasam and it put that in a subfolder of your web app.
[35:55] on in the satellite that act as a CDN and then when that file is available on the web with a secret token that way
[36:04] only those that have the token can access it you can either ignore it or continue and upgrade. So here I will
[36:12] upgrade and then you say yes and actually you see that part here
[36:22] is here but it doesn't work because there is like that secret token that I told you
[36:29] about right and yeah let's let's double check but
[36:36] let's h continue Sure. What's happening?
[36:45] My Wi-Fi is really tough. Doesn't matter. So, the upgrade doesn't work, but they are here. So, if you go to the
[36:52] satellites in function, you have a new tab called CDN.
[36:59] And you see here, you see all the changes. So, this one is the one I made
[37:06] for 10 last week. This one is the first one that I have run here
[37:14] without doing minus minus no apply. And this one is the one that we did with minus minus no apply. So here I can go
[37:24] and and here I have an issue that I going to need to fix. Ah nice.
[37:32] All right. So we just discovered the bug which is nice. So the issue is the following.
[37:42] I have added uh
[37:50] HTTP either that prevent the console for using it which is a bit weird. So if we have a
[37:59] look here maybe there Where is uh where is the CSP?
[38:13] You see console and here ah I know I know I know I know
[38:24] it's on my side. I think it's the it's the I need to open this one. I
[38:34] guess we have ICP because here you see we have ICP0.io O, but I don't have
[38:41] like an asterics which we probably going to need to open, right? So, I will do that afterwards.
[38:51] Funny that it fails now, but I didn't fail in Chrome. Anyway, okay.
[38:59] Um, where was I? Yeah. Another things interesting is now if we go to the storage here I going to disable that.
[39:10] Yeah, by default I will not see those file. And now there is a new option which is called show system collection
[39:19] where you can find those assets that are displayed right.
[39:26] So as the as this one and you can also go here and see
[39:40] your file you see like here we would be able to delete that uh that homepage
[39:47] right and uh yeah so it's kind of handy I think and it's it's really um it's
[39:56] useful when you go here because let's say that I don't Yeah, first maybe you want
[40:03] to save some memory. So if I don't want the one that I've uploaded last week or maybe one of the two that I uploaded
[40:10] today, this one here, I can delete the file.
[40:19] And once it's deleted, if I go to my function here, you see I just got to write
[40:26] Okay. And um yeah, so it's really convenient, but it's also really convenient because we can start
[40:36] building in the CI. So let's say we want to build the stuff.
[40:42] So here I going to go to the doc and here we have publish. We take this one
[40:50] and we want to build and publish or just build.
[40:56] Yeah, let's do both. So, let's call it publish.
[41:02] And because it's demo, I don't want to wait. So, we're going to do that or I just going to do Oh, no. It's fine.
[41:11] All right. So, what do we have? we have let's
[41:20] finish this way I can start it because it takes a bit of time and I can explain what's happening at the same time. So
[41:29] here we have publish and I just going to oh it's running great. So what does it do?
[41:39] same check out setup node node CI. So it's the same as in deploy but here you see first you will run function build.
[41:51] So it will run Juno function build and it will recognize that it's TypeScript.
[42:02] It will recognize that it has to generate a WM file and so on. I will do it and then here it will do the publish. So
[42:12] it will do that step publish and like before because it's just a submitter that submitter cannot start or upgrade the satellites.
[42:25] This should just do um propose to propose a change. Right.
[42:33] So here what did it do? All right.
[42:40] No such file or directory. Yeah. Life happened. So let me check if there is.
[42:49] Ah okay. That's a good it's good. It's good. So this this doesn't work out because there
[42:57] is a typo in the documentation which is nice. Actually
[43:03] in the joker in Juno doer there used to be just one image. Oh no
[43:11] sorry Juno action there used to be just one GitHub action but now there are two different.
[43:18] You can use main which goes to main and main is also slim which means that if you just need to deploy there is like
[43:25] a smaller action that way that goes fast. But if you want to build serverless, you need all that cargo
[43:33] whatever rust infrastructure to do that which takes like one gig or something.
[43:40] So there is like a new full image. You see like the full image is
[43:48] 600 but the slim is only is like really smaller.
[43:56] So if you want to build that I will correct the typo after the call.
[44:23] This will fetch the full action. And yeah, it's kind of I mean it's a bit a tradeoff, but
[44:31] the good things is make like the deploy really faster because the image used to be bigger and now it's really smaller.
[44:38] So that's nice.
[44:44] you see like it take a bit of time to to so I guess then we're going to need I
[44:53] mean we can improve this add some documentation about how to cach uh the
[44:59] action and this kind of things and um but just my idea at the moment is I don't want to enforce infrastructure and
[45:08] I want people to be able to build or they like and I think that GitHub is like kind of like a good trade-off. I don't have
[45:16] invasure. You can still have like a nice uh nice uh workflow. So yeah,
[45:27] what's important to me is that that that whatever infrastructure you use, you can decide if that infrastructure
[45:36] has access or not. And that's why here if we have a look to the access key documentation
[45:44] you see there is like a new table that show you let me show you that maybe it's a bit like so we have three types of role admin
[45:53] write and submit administrator editor submitter and they can all submit admin and write can commit which means
[46:02] that they can apply a change to the web like deploying your index htm ML or
[46:08] making the wasm available in the CDN which means they can deploy immediately
[46:15] but only the admin has the right to upgrade. So
[46:23] yeah, maybe you can have like a two Juno token in your repo and then you want to have a staging where you don't
[46:31] really care that much and you just put upgrade that way you continuously deploy your back end and your front end there.
[46:40] But then with right I guess it's the most common use case where you like okay I'm fine deploying my front end but I
[46:48] want to be a bit less memissive with the back end and you have that option which is submit where you like oh no I really don't want
[46:57] to give anyone the right to do anything.
[47:05] So where do we are? Okay. So you see here it outputed the file and now it publish and for the same reason as
[47:13] before here the commit proposal fail because it accept it act it expect to
[47:21] have like a right to be able because we did not put minus apply. So it's
[47:28] documented and I just thought by default I will show you see I would rather like to show the
[47:35] simple one and then explain that you can use no apply.
[47:41] So here apply okay and uh yeah let's apply that
[47:52] things. So, let's bypass the CSP. And here we're going to do CH change list. Yes.
[48:00] Was it was it 10? Yeah, 10. And that should be a C7 C7 and B. Okay. So, if we're going to
[48:10] apply this change, do you know my ID 10 minus a
[48:20] this And
[48:27] what I going to do after that is I will do the upgrade from here.
[48:32] So I will use Juno function upgrade minus help.
[48:38] And you see here in Juno FN upgrade there is minus CDN.
[48:44] And here it gives me all the file that are in the CDN which is the same as this
[48:50] one. Right? And we want uh the last changes here. Right?
[49:02] Again gives you ash and this kind of things and you can upgrade.
[49:08] So you really have like the same uh same functions on the CLI or in the UI
[49:20] and um All right. And maybe one last thing.
[49:35] Yeah.
[49:38] So one things that at least for me are are really uh really uh really handy is I
[49:46] have um upgraded the CLI to make it compatible with the local uh development
[49:55] environment. So right here we have our local environment
[50:01] that works right. So let's go in another browser. Why not?
[50:07] See, we have the local dev environment. I don't know if I already have like
[50:16] anchor and
[50:23] we can do the same stuff like here. So, does that work locally?
[50:38] Fantastic.
[50:41] All right. So, if I take this satellite, I just going
[50:53] to double check if that's my satellite ID for development here. Yes. So, let's
[51:00] see. Let's say we want to clear the local environment here. I can do local clear and I can always add minus minus development.
[51:12] Yeah. So it doesn't work because I'm not a controller. So I need to become one.
[51:17] So we're going to do a Juno. Uh how do I do that? Does that work? Oh,
[51:25] I need thought about that now. So that's a good question. Oh yeah.
[51:34] So here I going to go and uh no local
[51:42] I work locally. So I will add administrator. It's a oh the console is not up to date here.
[51:49] But I just going to show you how it works. So
[51:55] here I can do for example no say clear and here I development.
[52:08] No not my day. Can I do a deploy maybe?
[52:21] Ah yeah it's because I have too many account locally.
[52:29] All right. So this is my developer.
[52:42] So now I can finally do
[52:50] clear. And you see I can also do minus minus development.
[52:56] So that's going to work. And it will do the the deploy locally.
[53:09] It's a bit faster. Right.
[53:13] So if I go here. So it has been updated in the in the docker image. the new uh
[53:20] the new console. I just did not fetch edit locally. That's why I'm still have still on the old u old UI.
[53:31] But here we see that it works, right? So maybe maybe not. Yes, you see we have it. And yeah, I can also do all the
[53:40] fancy stuff I showed you today like also with the minus minus no apply
[53:49] and so on and so on. Right, I think that's everything that was packed in this version.
[54:00] Yeah, there is like one minor uh features is if you update your mission control
[54:08] uh when the monitoring the automatic monitoring does not work, it can send you
[54:15] up to once a day an email that is that is I'm mixing German in English today.
[54:21] It's really well. Anyway, it can send you an email to to tell you when there was an error and uh yeah, so we've seen
[54:30] that we've seen the upgrade dock function the thing. So there's a bit like
[54:39] packing changes all over the place, but the the upgrade should be spoo and everything has to do with uh with the
[54:48] tooling. So functionalitywise your app should not be impacted. All right. So that was I will
[54:58] improve the doc with the two typo and missing changes. We also check out my uh CSP error and yeah
[55:08] ping me anytime if you have question and enjoy your week. Bye-bye.
