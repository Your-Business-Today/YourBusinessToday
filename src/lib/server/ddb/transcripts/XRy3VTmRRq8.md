---
videoId: XRy3VTmRRq8
title: Build, Fix, Ship & Repeat
streamed: Streamed live on 11 Aug 2025
url: https://www.youtube.com/watch?v=XRy3VTmRRq8
---
[0:00] Hey everybody, welcome in this new episode of Gino Live at home today and
[0:08] um yeah, so no particular agenda except of coding. So I thought we can
[0:17] continue to work on Papirus that we restarted a few weeks ago.
[0:23] Um if you have question just ping me anytime I will check the
[0:30] messages and otherwise let's uh have a look.
[0:34] So it's been a few weeks so let's have a look where we stayed.
[0:41] Um, maybe I would say
[0:50] we're going to start by by updating a bit our G, right? because
[1:00] there there was um rallies actually even two
[1:07] and there were several libraries that were upgraded
[1:15] I think. Yeah, you see there are some changes. So let's start by updating that. Right.
[1:23] Okay. So I like to use NCU NCU NCU I guess. Yeah.
[1:34] And I just do that and then I will hold back what we don't want to upgrade.
[1:40] So can take that.
[1:47] I guess we can upload this.
[1:51] Not going to hurt. That's not going to hurt.
[1:56] I think that's probably safer to stick to TypeScript. And here that's going to
[2:03] be right. Right. Right. Maybe tip top another day because that's a breaking change, I guess.
[2:13] And uh Oh. Um I think we need
[2:23] um we need
[2:32] let's take this one right and
[2:40] we keep that one. So we're going to update Lint Juno
[2:49] [Music]
[2:51] pretty stuff and that should not be here by the way and
[2:59] all right so let's I will try
[3:16] [Music]
[3:18] Okay. So, I going to remove this one and we do it again.
[3:28] Not bad. We install it again.
[3:39] Okay. And we're just going to check if that stuff starts.
[3:48] I cannot directly open window. That's done.
[3:56] Okay, we are still live. So, let's assume it's fine. And maybe
[4:06] this right.
[4:12] So of course I do that because it's still in progress. So we are fine with those changes. Right.
[4:21] So all right. So
[4:29] again, so dependencies and that's format.
[4:52] Yeah, because the new way lint library organized the attributes.
[4:59] Okay.
[5:02] And while we are here, I noticed something incorrect.
[5:07] So this one here should be a text dependency.
[5:29] Okay.
[5:31] No, one things that was cheaper here was the
[5:39] fact that the configuration has been
[5:46] improved and we can define a database. So
[5:55] I think we're going to use that option because
[6:02] I guess we have set and this kind of things right
[6:09] this collection. So what do we use? So we use
[6:16] content metadata
[6:24] images in the storage and here for some reason we did a constant but not for the rest. Okay.
[6:37] Okay. So let's do that then.
[6:46] Okay. So we want a collection meta data.
[6:56] So that's here we're going to have in the data store
[7:07] collection name metadata with read I think it's managed
[7:16] for probably managed as well and
[7:24] memory this table, right? And then we have a collection content which is probably the same content.
[7:36] And what did we have? We have a collection images.
[7:41] So we going to put that in the storage
[7:54] and keys.
[7:56] constable and
[8:06] this collection here we also have one collection content ah yeah to upload HTML okay and that's a
[8:17] service okay yeah I don't remember exactly where we stand let's See, let's have a tour of the words. Okay.
[8:28] And extract that.
[8:41] And do I have a type for this? That would be interesting actually.
[8:57] Does that work? Nice. Is it exposed?
[9:04] Oh, nice. Okay.
[9:11] Okay.
[9:13] Now I think the prediction is not live. So
[9:21] we can command that a bit like like I do in the templates.
[9:33] Where do I do that here? I think yeah I use that keyword.
[9:40] So let's do that. And for the satellites we are going to use
[9:48] I'm not sure it will will work but let's try we will use not the full image but the one that has no UI.
[10:02] So because it has no UI just want one single satellite with a fixed satellite ID like this.
[10:14] So when it starts we will have one satellite that is
[10:24] mounted. Yeah. All right. So let's try that.
[10:29] What's uh why is it complaining here?
[10:50] Where are you drunk? Ah, yeah. All right.
[10:56] So, yeah, my machine is never really fast when I stream and it's so hot outside.
[11:04] So, let's see how it goes.
[11:06] All right. So, here I start
[11:15] could use Podman, but I'm not sure I have the image and I don't want to spend time downloading it.
[11:22] So, just going to use it and how we start the back end.
[11:43] Maybe. Ah, I'm dumb.
[11:51] You know what?
[11:54] So, that was stupid.
[12:01] Um, I forgot something.
[12:12] So, first we're going to clean up my mistake here.
[12:24] And now what is missing is actually I told you that we want to use this satellite blah blah blah because it's fixed but we need
[12:32] to configure it. So we have to tell that we want to use the emulator with the runner and that we want to use this one.
[12:48] See? All right. So, let's try again.
[13:01] Maybe here I should print the name. That would be helpful. Wow. On the other side, we notice it.
[13:17] Okay. So now this one is mounted and I can also start the front end.
[13:31] All right. But of course now when I going to sign in
[13:42] it will fail because the database or the data store is not configurated.
[13:50] So what we but the configuration is all right right. So
[13:57] what we should do, we should take ownership
[14:05] of that um local
[14:12] satellites and I don't know if I documented that in the release.
[14:21] Yes, we need to do that. Right.
[14:28] So we need to do this and because I want to
[14:36] have a dedicated file for it for for syndicity I going to specify a profile puppy yes like this.
[14:51] Okay. And then I don't want to encrypt it because it's development.
[14:58] And now we should be a controller of it. So now that we are
[15:05] here, I can juno config and this should
[15:14] take this config with the collection and apply it.
[15:20] All right. So now if everything work and if I reload.
[15:27] Yeah. Right. Fair enough.
[15:33] Okay. It works. So now we see we can save and my story etc. And that works.
[15:46] Super. Okay.
[15:48] So the good things about that is that when
[15:55] we will describe the readme, right? And we're going to put the instruction.
[16:07] We're going to be able to say to deploy locally to the following.
[16:17] We're going to review it, but basically we're going to do
[16:26] clone. You're going to go city puppy with VIP npmci.
[16:34] And once you are there, you going to do juno def start in a terminal.
[16:43] And in the other terminal people will do this and then join a
[16:51] config there and npm run there and that's it.
[16:58] No configuration or whatever everything going to be applied which can be also interesting to run job in the CI and this kind of things.
[17:10] Okay.
[17:14] to image and config store configure.
[17:23] Okay. And here. All right.
[17:36] Okay. So, what we add? We add this. And then if I reload, I still got my stuff, right?
[17:45] Does it work? Ah, yeah. That's interesting.
[17:50] So, if I sign in again, I should retrieve my data, right? Okay.
[17:58] And now there is this new option that we can
[18:13] that we can allow it colors only. So technically
[18:22] do I have somewhere my here I got my my ID right.
[18:28] So technically I should be able to go
[18:36] in my satellite authentication and in the authentication I have rules
[18:45] now and here I got a list of allowed color.
[18:52] So, if I apply this configuration, ooh,
[19:03] maybe I did something wrong. Going to need to review that authentication.
[19:12] What was the error last week? So, that was something that was not up to date.
[19:24] But I fixed the issue.
[19:37] That's that's that's a bit my cell is up to date
[19:48] problem. But we fixed that last weeks.
[19:53] That's surprising.
[19:58] [Music]
[20:02] Yeah, I'll look afterwards.
[20:07] It may be the satellites that is not up to date, but I have it anyway.
[20:18] Okay. So,
[20:39] okay. So, here. All right.
[20:49] So let's go to publish. What do we have here? We have like that ugly uh things
[20:59] here the t and so on. And if I publish I guess we have a publish service
[21:08] and the publish service. Where is it?
[21:18] Upload HTML. Upload metadata. Upload HTML.
[21:24] We're going to sanitize that blob. And we upload the blob key to full pass.
[21:35] Okay.
[21:38] I don't remember what we were trying to do. What was the ID?
[21:44] So
[21:51] ah yeah so that's the content okay and that's the meta data right and
[22:02] when that's uploaded I guess we have the
[22:11] onset here
[22:19] with few left over. So, okay
[22:28] text my machine is already super laggy.
[22:42] All right. So,
[22:56] I'm rebuilding the serverless function and it should deploys it.
[23:31] Okay. So if we publish Yeah.
[23:42] All right.
[23:43] So we land on that ear. That's the
[23:51] not sure why I have this.
[23:58] Ah yeah. Okay. It's just row and here we map the content. Okay. Because we decode it. All right.
[24:06] Okay. So here that's our content. Okay.
[24:13] So now what we want to do we want
[24:22] okay find the assets get HTML content build the blog post page right
[24:32] so now what we want is
[24:39] basically we want such a page.
[24:49] Okay, so we want the template and put that in it and then
[24:56] boop boop push it, right? Except that we don't want that. So
[25:03] we basically want
[25:30] Okay, here there is an interesting flag which is called editable
[25:40] but it's just style right so
[25:48] all right so technically let's call it
[25:56] template right I'm not sure we're going to keep But I just want to test it.
[26:02] And we call it page.
[26:08] And in third page
[26:19] we will just um
[26:37] what's this Copy his display use anywhere.
[26:54] Mhm.
[27:03] So, let's just have an article.
[27:08] with nothing inside placeholder.
[27:15] So yeah.
[27:32] Okay.
[27:36] But I want to have that static, right?
[27:47] So
[28:08] Wrong. I guess it's correct. No.
[28:17] Wait.
[28:20] [Music]
[28:25] Two. Three. Four. How come that? Ah.
[28:35] It's because I'm here. So that means that one two three.
[28:49] There you go. Okay.
[28:55] Okay. Okay. So that's our template. And now
[29:01] I going to let's put some stupid on like this. And
[29:10] actually okay there is no outflow. Okay. So now
[29:22] if I build the app,
[29:42] Right.
[29:55] You going to going to lower?
[30:03] Yeah. I'm not going to debut that now.
[30:06] And this can be removed because we updated V
[30:41] What again? Where? Okay.
[31:15] I need to buy water cooling system I think.
[31:23] And the young gig from
[31:32] Yeah, there is an error but something I can fix some.
[31:42] All right. So, if I go to the boot folder now.
[31:54] Yeah.
[31:57] Okay, we have this page and
[32:04] it's always annoying that it does not pre-render.
[32:15] Why did felt not pre-render the HTML?
[32:18] Isn't suppose what's what's the static adapter supposed to do?
[32:38] Yeah. So annoying.
[32:46] Where did that went?
[32:53] They did not they put that in a JavaScript file instead of pre-rendering the HTML.
[33:06] Spend more time fixing to get that.
[33:21] I mean true SS false.
[33:29] Um,
[33:39] let's try to bring it one level up to see if that helps.
[33:53] If not,
[34:48] No, it doesn't want that. Six.
[34:58] six. Um, excuse me French.
[35:20] I mean,
[35:38] There is literally nothing else than
[35:45] an article in this page. I mean crazy
[35:54] that it does not do the job.
[36:44] Yeah. No That's what we do.
[37:25] Yeah, it's lame. Um, I guess there is something in the
[37:35] layout that blocks it. Yeah, probably the init here.
[37:40] So, let's try something.
[37:45] Uh, we're going to have like a
[37:57] app and we're going to have like a part
[38:05] which going to be the blog and in the blog
[38:14] I put the template, but all the rest I put in up, right?
[38:31] Okay. And then here I will this.
[38:37] And so, okay, we have that now. All right. So
[38:45] which is nice. So if we compile
[39:12] I don't know what he does that every time. Whoops.
[39:17] like walking with those swords time.
[39:55] I wonder what it's going to hurt.
[40:17] So yeah, it's really man it's really useless. It's crazy.
[40:29] I mean there is literally no JavaScript on the way.
[40:42] Okay, I just going to call and
[40:58] speed. Okay.
[41:04] And static template because that's what we want.
[41:23] Okay.
[41:28] And here just for a test I'll
[41:38] delete up. So now we have literally just a layout page as a
[41:48] preunderer true SSL false and then just one page that basically have no
[41:56] JavaScript just a placeholder and some CSS.
[42:00] So if swed kit works, I expect the HTML page to be just HTML, not just whatever JavaScript file.
[42:31] Oh man, that's ridiculous.
[42:39] Okay, let's go even further and
[42:49] I will just keep style here. So I will literally
[43:00] delete everything.
[43:39] Okay.
[43:53] This to get a bit of resources.
[44:36] That's Yeah, I'm not sure. I will really use SW kit once to build it. Seriously, it's crazy.
[44:48] There is literally nothing on the way.
[44:58] literally still
[45:04] pre but yeah. All right. Um,
[45:19] so I'm not sure what we want to do. So we
[45:26] can have an HTML page static. I was just thinking in term of maintainability here being able to generate the template with
[45:34] the same code allow us to use the same style. And because we use the same style then we can just upload the template in
[45:41] the satellites and then parse it and yeah we are good.
[45:47] But if we need to start to read one template, one JavaScript file and then
[45:55] also that's really lame to have.
[46:09] I wonder if SW kit is the right tool for this.
[46:21] Right. So yeah, let's think about it until next for next week. So the goal would have been just to show you what we
[46:29] wanted to do is like I wanted to generate that page and then add like a NodeJS script that push that in memory
[46:38] so that we can regenerate the Oh, we don't even need to. We just deploy and
[46:44] my idea was that in our satellites that we that we here
[46:55] so hot template for the blog post
[47:08] right and then that's not what we have done Here here we would have read the template.
[47:18] So we would have have something like get assets and get content or something like
[47:25] that for this asset. And then we would have have bar
[47:33] log into the template, right?
[47:41] And then we would have publish
[47:48] the paret blog post to the storage collection
[47:56] tab. This way it becomes a real post online.
[48:03] All right. I will look a bit if we can uh go further with SW kit or
[48:14] if we should not do that basically.
[48:19] Yeah, I mean there was a bit of Juno today about the config and configuring yeah configuring the emulator the
[48:27] collection and so on and then updating the library and so on and then a bit of spelled kit debugging which is
[48:36] weird. All right. So, hope it was interesting enough and see
[48:43] you next week for a bit more of coding, iterating, fixing, publishing and so on.
