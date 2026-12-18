---
videoId: B_86chlDVCw
title: LLMs.txt in Action
streamed: Streamed live on 14 Jul 2025
url: https://www.youtube.com/watch?v=B_86chlDVCw
---
[0:00] Everybody welcome in this new episode of Geno Live where we once again as last week going to try to vip code something.
[0:12] So last time we tried to build like a restaurantish reservation
[0:19] application and uh this week the idea is to try to
[0:26] build um an event manager for kids activity app.
[0:32] Um before we start that's why also I wanted to v code again just wanted to mention that I have made
[0:41] several iteration on the website this week like few changes in the guides and rephrasing
[0:50] and those kind of things but there is also like a new example chapter and in that example chapter you're going
[0:58] to find all the front end examples like NexJS and so on and those examples
[1:04] always relates to their counterpart as a as a template, right? And you always
[1:10] have the structure, what's what, where, the data structure, how to run it locally and so on and so on. You also
[1:18] have like the list of function that is that are used. And I also did like a bit of more work like I rework all the rest
[1:28] examples. So those four examples here if you go to the examples on Juno they are up to date and you have like a guide how
[1:37] to start it and then you have all the steps that's the same I reviewed the code and what I did also is I took three
[1:46] of those rest example and I converted those to TypeScript example that means that you have like the same example in rest on your TypeScript is the same blah
[1:55] blah blah you got all the setups and so on you can start the app. You have all the steps and
[2:03] that's good for the reader and hopefully also good for the for the AI because obviously all that doc is then generated in our L&M file, right?
[2:16] Okay. So let's try that. So I going to go I
[2:25] created a project in kids activities here and let's go to cursor.
[2:35] I still use the the free tier. So let's see what that work. So
[2:42] I want to build an event manager for app for kids.
[2:53] activities.
[2:55] For the tech stack, I want to use React.
[3:03] For the front end stack, I want to use React and SH CDN
[3:11] and Juno for the platform.
[3:20] The UI should design should be kids oriented
[3:30] like with balloon fun colors and clone etc. Yeah.
[3:41] All right. Let's see what it say from here.
[3:47] I still use the the the auto Auto auto AI. So yeah. All right. So what does it say?
[3:59] New event. Yeah. Super fun and colorful text front end Juno.
[4:05] Okay. Tailwind. Yeah. Initialize the project. Use V. Turn next for React.
[4:13] Okay.
[4:14] So that's not too bad, right? Configure tailwind.
[4:25] Okay, so let's do that.
[4:39] Okay, so we have it. But that's a bit dumb.
[5:11] Okay.
[5:19] [Music]
[5:20] Okay.
[5:22] I did not know that uh that chassian was just for next. All right. So, let's do
[5:29] it again. So I going to copy that. I going to close cursor.
[5:35] Actually I going to remove that stuff. And let's try again.
[5:50] I never use next or react. So that's why for I want to use next.js. No, but I
[5:57] want to use react and tailwind. Let's do that. Oh, stop.
[6:07] We can work in this f in current folder.
[6:28] H it's a bit better.
[6:30] Okay. Initially the project with react until win blah blah blah. Yes.
[6:39] Actually they should had to boot on and just say yes or no. That would be a bit faster.
[6:46] So here it creates create project.
[6:55] Okay.
[7:06] Okay. It's where that use post CSS but yeah.
[7:14] Okay. Okay.
[7:50] Oh, you test this. It's really funny.
[8:10] Crazy. Okay. Uh where do we react somewhere? No.
[8:17] What? What? What year is this?
[8:21] It's crazy using Okay.
[9:06] Let's check if it works. It's crazy.
[9:21] That's not even That's not even a good layout. All right. Um, let's say it works. Cool.
[9:54] But oh man, it's kind of crazy.
[10:10] Maybe it's because I use a Yeah.
[10:21] Okay.
[10:23] Maybe it's because I use like things, but anything?
[10:34] Yeah. All right. Uh, next
[11:15] Okay.
[11:30] Complicated. It is generate a page with two buttons. Crazy account. Nice.
[11:39] Let me see.
[12:18] Yeah, go full fun.
[12:27] Yeah, whatever. Super.
[12:41] Yeah. SVG super
[13:13] Okay, after that we're just going to It's crazy. I mean, just I mean
[13:29] So, what was the next step? Because I think I'm not going to too much on this.
[13:43] What? Oh, yeah. Coming. Yeah. Going somewhere.
[13:56] Yeah.
[14:00] What is
[14:16] I mean except those three balloon service is pretty fun. I mean, funny enough, at least
[15:10] Why there is conf what is trying to do?
[15:37] It's not real. screen
[15:52] up line to delete. That should be possible.
[16:01] I just should just delete that and maybe the CSS that goes with it. Congrats.
[16:16] Okay.
[16:19] So, we want to add the navigation and uh
[16:37] first and then we add the event manager.
[16:45] Oh yeah. Okay. Is that still actual? I have no idea.
[16:54] Okay.
[16:56] I wonder if this Oh, yeah. Still looks doesn't look like fresh, but still.
[17:07] Yeah. Bridge to React 19. Nice. Oh, yeah. That's nice. Okay.
[17:13] Yeah. Share home events. C events. Yeah, that's awesome.
[17:31] Okay, we going to keep
[17:53] Yeah, I No, we want to test you know, but I also don't want something that is not not at least a bit cute.
[18:16] Okay, let's revisit.
[18:26] Maybe remove the white line and make the background of the card.
[18:38] I'm vibe code. So, I really I'm full fun and gradient and stuff.
[18:57] I mean event should be clean.
[19:12] Let's go like that. Okay. No,
[19:24] let's move on to let's move on to events manager features.
[19:32] Display list of events data page class event page state management.
[19:39] Yes. do everything. Ah, you already do.
[19:49] Oh, he's waiting for me. No, he's do it. Yeah. Go, go, go.
[20:00] I guess we smoke that. Mhm.
[20:19] Let's do the create event for okay
[20:27] every time it's like a list create event and stuff. So,
[20:58] it's it's funny that every tweak we have
[21:04] contrast issue. It's like those cursor does not understand dark mode or
[21:10] something and like every week I mean why why can't he just compare like the color
[21:17] and you see oh it's in the spec or not it's kind of weird like um
[21:26] the text and the place order of the create events form and list are not contrasting.
[21:38] It's white or white. It's very weird.
[22:04] on create even form is still not contrasting
[22:11] this way. Maybe they have a bug or something.
[22:23] Okay. Okay.
[22:34] the view page as well not contrast
[22:44] the navbar is also off I mean why does it take so much space suddenly anyway
[22:55] cool what's next blah blah blah blah blah blah Uh yes.
[23:04] Okay. If you want to connect to Juno for I can guide you through that setup. Or if you want to Yeah. Juno. Yeah. Juno.
[23:14] Juno.
[23:24] So it's funny. I we we tried it out earlier
[23:30] with a colleague and That was the same error. Like for some
[23:37] reason it always says install that but that doesn't exist. Does not exist.
[23:54] And I mean when you look at the guide explore blah
[24:03] blah blah and okay it's with a template. Mhm.
[24:10] And then you say set up the SD card. Nowhere we talk about Juno build react.
[24:18] That's really weird.
[24:21] Okay. So,
[24:42] okay. Are you sure about the initialization?
[24:49] I know it.
[24:51] check out the because that's yeah that work but it's
[24:58] not what we want like that would mean that we will not
[25:05] need to add our satellite ID our ourself and it's not what we want
[25:16] that's correct we want to use init satellite Okay. Yes.
[25:23] Yes, please.
[25:57] only signet in user setup.
[26:05] In addition, only signet in user should have access to create event.
[26:21] Mhm. Subscribe is correct.
[26:41] Oh, subscribe. Yeah, I wonder if I should not had like a like a short end because he he always make that mistake.
[26:55] Okay.
[27:16] and it's consistent and I don't think I have that in the documentation.
[27:21] Let's have a look. You know, like if I would have a typo somewhere subscribe.
[27:30] No, I don't have that. But I have
[27:33] [Music]
[27:34] subscribe. But maybe just like not a good idea to call that old subscribe anyway.
[27:42] Yes. Yes, please.
[28:14] Okay.
[28:36] Oh. Ah, I'm really happy because for once he suggest the plug-in. So that's right. So nice. So let's install the plugin.
[28:47] Why? Why? And it's correct, which is nice.
[28:58] Now add to your vid. Yeah. Yes. I want to do that. That's ah and it's correct which is nice too. Apply.
[29:23] Okay. And then
[29:34] so here we're going to create uh No,
[29:47] I'm such a dumb user.
[29:54] And we want to add this. So here
[30:01] accept
[30:22] Yeah, that's it's really pity. But yeah, let's do that.
[30:42] go to Ber that steps once he once he understand it I'm really happy because it's it every
[30:51] time he it managed to give the proper step like run
[31:00] open the console that's really like that's really nice so looks like that those steps are really in place which is uh that's cool.
[31:11] Sign in front satellite which is really nice and uh
[31:19] and um noted listed satellite ID.
[31:29] Okay, so I got my satellite ID.
[31:35] If you test can use the satellite is running and I created a satellite.
[31:53] Okay. Accept. Oh, you see that's wrong.
[32:02] But yeah, let's hold with the flow.
[32:06] And it says
[32:08] [Music]
[32:11] here what is it?
[32:16] I was already here. What?
[32:44] Let's
[32:55] go. Um,
[33:06] so Wow, really clever.
[33:24] Okay, so I'm impressed.
[33:28] So the the issue was that the Juno config was a GS file and not a module file. And I actually had that error when
[33:36] I had a talk, no a workshop at uh
[33:45] uh
[34:15] So yeah, I went to um to Blox last year and I did a workshop and I had the exact same error and I was like why it doesn't
[34:24] work and it took me hours to find it. So yeah,
[35:18] No, wait for me. I'm not going to do it.
[35:42] Okay.
[35:46] Okay. Okay. Seems okay enough. No, but
[35:56] Okay. So, that's stuff here. We're going to fix it.
[36:03] So I tic t I'll do project I'll do this and here we're going to do
[36:10] there I don't know what my okay so okay we got events
[36:19] okay here I cannot click I don't know why so let's try sign in
[36:28] okay so this one I going to need to document it because it happens every time and hopefully someday I think in a
[36:37] gi v3 that will be solved because that's a bit painful and that's not related to Juno.
[36:54] Yeah, it's because Juno usgs that need some global and stuff.
[37:02] Yeah. Yeah. Do that.
[37:22] Yeah. Okay. It's ugly, but we are locked in, right? And so
[37:30] I'm signing in but I cannot access event.
[37:46] So you want to do a cont.
[37:49] [Music]
[37:51] Okay. the go logic.
[38:09] Yeah, fundamentally it works out.
[38:14] Oh, okay. And you see he added a console log. So yeah, maybe I should refresh. So sign
[38:23] in, sign out. Okay, he just added a console log for debug and then he removed it.
[38:31] That's fun. Okay. Oh no, he added just to that page. So weird. So party.
[38:41] Okay.
[38:43] Um
[38:57] yeah, except so
[39:06] I want to save the event in the not data store. No,
[39:21] I don't know what's one but name events.
[39:27] Okay, that's not sure it's a good idea because isn't that a reserve keyword?
[39:45] What was just a Okay, then it's fine.
[39:53] Uh oops. Oops. Sips and we have a collection
[40:00] and then update your code blah blah blah and take out with your app save. Let me know if you want both or just the start.
[40:10] I created the collection. Please do the code.
[40:31] I feel like it's a bit better than last week.
[40:36] Yeah, he did that mistake to use Juno build react which doesn't exist.
[40:43] But aside from that, like in terms of Juno stuff
[40:50] doesn't look too bad coming events. Let's begin events.
[41:00] So big party
[41:09] location ID birthday.
[41:19] Okay. Event cuted. Oo fancy.
[41:24] Nice. That's seriously he used like a time stamp bus key. Okay, that's a bit uh presentuous.
[41:33] Um but yeah, why not? Uh but I
[41:41] think that if I sign out, he won't work anymore, right?
[41:46] Okay. And that's interesting to ask if he knows if it knows why
[41:53] it works. But if I sign out, I don't
[42:02] Yeah. No, but it's it's right. We want that.
[42:07] Actually, I just want to see my own events, right?
[42:14] Probably. Yeah, we can say so.
[42:27] when I sign in the events. Oh, not fit.
[42:43] Do it. Whatever.
[43:12] does feel good. Okay, let's try since I know sign in.
[43:21] Okay.
[43:23] Okay, it's not too bad. What can we add now?
[43:35] Um, would be nice to add something like U.
[43:58] Let's try to add an assertion with serverless function
[44:09] that uh oh no maybe first I want a delete button. Okay.
[44:16] Uh I want a delete button. Delete.
[44:25] Yeah. Why not?
[44:41] And then maybe we can do an assertion that rejects deletion of events in the past.
[44:52] Why not? Yes. Does that work? Okay.
[45:02] Oh, interesting.
[45:19] Yes. But I don't think that the issue, right?
[45:39] Where? Where is that in? He puts it puts everything here or um where do we have delete?
[45:59] So
[46:11] can check the Juno do for delete Okay.
[46:51] Yes, why not?
[46:56] So the thing is like the version is missing because otherwise
[47:03] you can use the app on two devices and one devices delete the other entry while you are updating it on one entry and so
[47:11] on and all right
[47:19] okay just checking is that stuff still
[47:27] Okay, great. Okay, nice. Um, well, that's going to be short, but
[47:37] let's try. Uh, I want uh
[47:43] I want to develop a card that prevent
[47:51] uh events to be deleted if there
[48:03] is in the past.
[48:08] I want to develop this with so function in typescript.
[48:27] I'm not sure if it blah blah. Yeah, you see that's a great ID. Great ID.
[48:34] Uh, okay.
[49:05] No.
[49:11] Okay. Uh go to I need service option
[49:29] to do so.
[49:46] Okay, that's Yeah, that's fun.
[50:07] It's interesting. Ah, you see you see.
[50:19] Yes.
[50:32] Keep. Okay. Uh
[50:41] So we do yes type script. Yes.
[50:50] And the command and
[51:00] was scful data.
[51:06] So here it should not do a he should do it should understand that he should do a define assert.
[51:14] Okay I think we want a define assert.
[51:28] What the
[51:52] He's like is incorrect.
[52:03] Use Why is this empty?
[52:14] Whatever.
[52:29] Ah, finally. Nice. Cool. Cool.
[52:52] [Music]
[52:55] Yes, you should understand that you should pick you should use decode data and weirdly enough he doesn't understand that.
[53:12] Check out the documentation for
[53:20] the fine asset.
[53:44] Oh, you see nice he understood now.
[53:47] Okay, do it. So, it seems that sometimes you have to to make a refresh like, hey, check out the doc again. Hey, check out
[53:55] the dock. But that's not too bad because that's the goal. So that uh those LLM file can answer question.
[54:23] [Music]
[54:25] Ah, that's really interesting because date should not be saved as date object.
[54:54] He's doing something or you wonder why he goes in.
[55:20] Okay.
[55:24] We still have few minutes so I will do it. So I take the code here and I had the import.
[55:33] So, you just need to add an insertly.
[55:57] It should find that it's not concept data but something like conext data
[56:03] proposed because it's an assertion
[56:53] H interesting.
[56:58] What do we
[57:18] You know what?
[57:25] Huh? I think it I think actually it was right for the start like
[57:35] funny. I think you were right. We have to use the find.
[58:02] Okay. Accept. So let's see. So that's interesting. Take code.
[58:12] What do you Yeah. But
[58:25] that not going to work.
[58:29] Actually, what we should do Actually,
[58:51] we should retrieve the
[58:57] the corresponding documents and Then decode
[59:05] its data and then check the date.
[59:40] Mhm. Mhm. Exactly. Mhm.
[59:44] It's kind of interesting that he knows what to do and
[59:53] do it kind of understand the code.
[1:00:09] And I think we will need we going to need
[1:00:19] going to need this get store I think but I'm not sure if you will
[1:00:26] if it will find it.
[1:00:33] So slow. Come on.
[1:00:42] Okay. So let me accept. I will make a bit of clean up here.
[1:00:52] Okay. Um, is it get
[1:01:02] in serverless function?
[1:01:09] Is it really talking function?
[1:01:18] That's something maybe I should document because I'm not sure.
[1:01:23] I have example but not Yeah, you should use
[1:02:04] Exactly. You see? Let's do it.
[1:02:22] Yes. Color is missing.
[1:02:35] He should find it should find that he should use the ID.
[1:02:42] Oh, nice. Yeah. Cool.
[1:03:18] Okay.
[1:03:20] To deploy the function,
[1:03:40] we are over time. So, we're just going to correct that. Uh,
[1:03:52] Juno deploy is for the front end. So, doesn't seems correct.
[1:04:32] Okay.
[1:04:34] So, okay. Did not find that.
[1:04:46] I'm just going to do that.
[1:05:03] Just checking if he agrees. Yes. Okay.
[1:05:11] So, um I'll create an event in the future.
[1:05:24] And I had an event in the past.
[1:05:36] Okay. So this one I should be able to delete it technically speaking.
[1:05:44] This one I should not be able. Yeah, I mean not too bad.
[1:05:53] Yeah, I think kind of makes sense that it did not find
[1:06:02] directly or to do this because there is no example of that
[1:06:11] in the documentation. There are references. There is description of the function but there is no link
[1:06:19] aside from this. Yeah, I did not find how to build it.
[1:06:26] Can maybe double check that from the rest it was not too bad. Yeah. So still feel like I'm a bit more positive than
[1:06:35] uh than than last week. feel like it went a bit more smoothly and we did we didn't mean we didn't meet did that much
[1:06:44] more but I feel like it was a bit you better understand the those LM so again
[1:06:51] if you want to give it a try go to Juno docs guides AI you plug the
[1:06:59] LMS LMS text or LMS full text in your code cursor or whatever and then and you
[1:07:06] reference it and you ask question and you see if it works or not and if it doesn't please share the prompts you have used that did not answer that way
[1:07:14] we can improve the doc enjoy your week and as always ping me if
[1:07:21] you have any question bye-bye
