---
videoId: V0Jud5-Iy1A
title: Vibe Coding with Cursor + Juno
streamed: Streamed live on 7 Jul 2025
url: https://www.youtube.com/watch?v=V0Jud5-Iy1A
---
[0:01] Hey everybody, Isaac. Welcome in this new episode of Jun Live. I did not took my huge vibing glasses because otherwise I would not see anything.
[0:13] But um yeah, let's start this um special episode where we're going to try to
[0:21] actually vip code an application using Juno.
[0:26] And um yeah, so it's going to be a bit special. Maybe not going to work at all.
[0:31] Maybe it going to Let's see. Um, I started working last week on providing some LLM friendly
[0:41] documentation so that you can potentially buy coding, but also just use an LLM to better understand the Juno
[0:50] documentation when you do anything. So yeah, I'm going to show you how it works. So on the website, if you go
[0:59] there, you're going to find in guides a new AI section. So I'm I'm really like I'm iterating a lot those days about the
[1:08] doc and blah blah. I'm no expert but I understand it's basically like a sitemap
[1:15] XML or robot text state format for LLM and it's basically providing
[1:24] a markdown file where we say okay that's my name that's the description and those are the section and oh if we look at
[1:31] Juno or it applies is we have now on the website
[1:37] a file that links all the section and we also have like one big chunk of file
[1:44] that is basically all the documentation of Juno in a single file and if we if we
[1:52] have a look at the at the content for example if I take this page here if I add markdown at the end you see I
[2:01] will have the doc at markdown so that means that every pages that we have at the dock are not generated in markdown and we kind of have like a a shim here
[2:10] at the top that points to everything and although we apply that so let's try to build something in cursor so what we
[2:18] have to do is I go to cursor ah no I going to do something else I will create a folder
[2:26] first because I'm not a cursor expert but I always get lost and not in the right directory so I going to do
[2:36] jumlive and I will now open cursor from here.
[2:41] This way I can run the command from cursor and so on. All right. And here what we going to do is I do what's described here.
[2:54] So I go to the settings and there is like you see there is like a doc
[3:03] uh chapter and in that do chapter here there is scroll and index custom resources and
[3:09] developer docs. So what we do is I copy the lms.text
[3:16] here and I add it.
[3:22] You will find it. I give it a name that I can use to in when I do a query
[3:29] and then it indexes with the last deployed status. And here I will add also the full one.
[3:40] All right. And I just click refresh because I removed those before the call.
[3:46] So just to be sure. Yeah. You see now we have the time just index edit. All right.
[3:52] So now we are set up and we're going to start to prompt and
[4:00] let's do let's create a restaurant website where
[4:07] there is an admin section and I can login in the admin section and
[4:14] in that admin section I can enter the menu like the pieces of the money.
[4:22] Yeah, I started watching the the bear, so I'm like in a in a money mood. So, yeah, let's do some. So,
[4:31] I want to create a website
[4:40] for my restaurant called The Rabbit.
[4:48] I want to use let's use next GS
[4:55] and shad CDN which is like a a UI kit.
[5:02] I want to use Shat and I want to get
[5:06] started with a next GS official template
[5:15] for the platform I want to use and it's here where the the trick is really important is I
[5:25] should not just write Juno because cursor has absolutely no idea of what Juno but since we added Juno know to the
[5:33] dock and the links to the doc. Here I can actually type at and search for Juno and you see here we have the two
[5:42] documentation that we added. So I going to say for the platform I want to use Juno and Juno.
[5:52] Um, the website should have an admin
[5:58] section where I can sign in and sign out to
[6:06] uh to enter the menu.
[6:11] I serve lunch and dinner. No ID.
[6:18] [Music]
[6:21] Yeah, the website should really look great, of course.
[6:29] And uh yeah, let's go.
[6:42] Nice.
[6:44] Okay, so scaffold the next project, Integrata CDN. I'm not sure about the pronunciation. Set up Juno. Set up local development. Build the website structure. Implement authentication.
[6:55] Nice money management. Polish the design. Let's start the project. First, let's scaffold the new blah blah blah.
[7:02] Would you like to use npm yarn or pnpm or should I proceed with npm as default? npm as default.
[7:14] All right. So, uh Okay. So that's not related to Juno
[7:21] but she I think that is it is create next app still correct next year.
[7:33] Wait. Yeah it's still correct. Okay. So let's run that.
[7:40] Would you like to use a lint? Yes. Would you like to Yes. Yes. Yes.
[7:49] Yes. Yes.
[7:53] Yeah. And I'm V coding, so always answer yes. Right.
[8:01] Um, okay. Right.
[8:13] Uh the command was
[8:22] create. Okay. Install shy then blah blah blah blah blah blah blah blah. Would you like to proceed? Yes.
[8:34] Okay.
[8:40] So okay. So
[8:47] we run we install CDN should be good. No we install
[8:56] Juno core and here you see there is a mistake like it say install Juno CLI and initialize but there is no npx Juno in it.
[9:09] And that's a bit that's wrong. That's something I will have to tell him to correct. So check
[9:18] out the Juno doc.
[9:26] There is no CL command.
[9:34] I installed the CLI but
[9:53] okay great. So use Juno dev start to run
[9:59] the console UI configure create. So we create the file here.
[10:09] So did it did it or would you like me to setting auto or do you want to um
[10:17] I create the config
[10:32] Did he created the file or not? Yeah, here. But is not in the right folder?
[10:40] I think no. All right. Okay.
[10:48] But Okay. First let's focus.
[10:56] Okay. Open the juno. First let's focus on the front end.
[11:14] Right. I mean this five by the way is correct.
[11:24] So it's all good.
[11:28] And here it's still empty. So we it has to to generate that.
[11:33] I'm using the free edition. So I'm not sure if it's a bit slow because of that.
[11:55] Okay. Uh, I don't know what he's doing.
[11:57] So, we're going to stop and we're going to say
[12:03] yes. initialize Juno in my next GS app
[12:10] and set for the Oh, okay. So, it's doing that, right?
[12:38] Okay.
[12:54] Okay. Uh accept. Uh can you repeat the command to
[13:02] start developing uh to start locally the front?
[13:13] Okay. So blah blah blah for the emulator we run Juno start.
[13:24] Okay. Docker is not running.
[13:33] All right, this will launch the local eliminator at this address. So we go to this address
[13:43] and make sure has the correct local.
[13:50] So, I know the answer, but I still going to ask um how do I get a satellite ID?
[14:03] Okay, so we did that. We open this in our browser. We sign in with internet identity.
[14:16] Okay. In the console, we we create satellites. Yeah. Okay. It's lounge.
[14:24] Okay. We follow the prompt. Uh rabbit
[14:33] and we copy the satellite here. Nice. Really nice. Okay. So we
[14:42] take this and we go in the config and we put it here.
[14:49] Okay. Okay. And here I start the front end.
[15:01] It says that earlier right here.
[15:06] Okay. So
[15:12] okay that's and in admin we should have
[15:18] okay nice so
[15:31] the front end but I get Whoops.
[15:49] I think yeah, I know what's the issue, but I want to see if it finds what's the problem.
[16:03] It's weird that sometimes he just generate nothing.
[16:11] Okay.
[16:26] No, no, no, no, no, no. That's a That's a cursor bug.
[16:44] Yeah, that's better. Okay.
[16:58] Okay. So here it should tell us that we should install it.
[17:09] Okay, it says that it says that we should restart.
[17:22] That's weird.
[17:27] Ah, but yeah, you see is a bit I think it doesn't run the command in the right
[17:35] in the right folder. Is it possible
[17:59] Okay. So now it generated. So that function get session doesn't exist.
[18:18] Yeah, that's better. Yes.
[18:22] So basically he has to use old subscribe and by default he didn't use it.
[18:39] It's funny that he still use any juno that is deprecated but yeah accept.
[18:47] All right. So now
[19:04] yes. Okay. Finally.
[19:14] No, that's correct.
[19:22] Come on, pick the right one.
[19:40] No. Yes.
[19:50] Yes. Finally. So what he does he he went to to to read the GS doc and finally he can find what's the the proper name of the function.
[20:02] Okay. Blah blah blah. And now he's finally doing the proper flow.
[20:14] Okay. Okay.
[20:22] So, here I know it doesn't work because it did not use the plug-in to load the config.
[20:38] So I will take a note for that one and add some documentation for it.
[20:51] You see I'm still doing some stuff.
[20:59] Okay. Uh
[21:19] so here I give me give it a clue.
[21:33] Is that correct?
[21:47] It's funny that it always does the same typo. Kind of fun. So, run
[21:56] I'm not sure I run that in the right folder. So I will do it also.
[22:03] I will It's really buggy. Why? Why? Why you
[22:11] want to always do stuff in the in the in the window that is open? All right. Um
[22:19] yeah, you see it doesn't run that in in in the right uh folder.
[22:30] It's really funny.
[22:33] And okay, so
[22:56] Okay. Did it did it?
[23:16] Yeah. Blah blah blah. Do it.
[23:26] Ah. that.
[23:29] Why did it did that
[24:10] Yeah, I don't know if anyone made some curs and yeah, I I got a bit of a call since last week.
[24:31] Okay. Oh, sometimes I forget to click and stuff. All right. So, we are good.
[24:38] Start.
[24:44] All right. So, do we have a sign in? I going to keep that open because I guess it's maybe not the last one here. And we have the sign in sign out.
[24:55] Yeah. Okay. Super. So it's absolutely ugly. Can you make it beautiful using
[25:05] shot city and some cool style like Airbnb or whatever cool design?
[25:20] Yeah. Please.
[25:36] Yeah, I think he's is lost in the in the wrong folder. You're right.
[26:24] All right, let's do that. I going to close cursor because is on crack and I will open it again.
[26:34] Okay, we are developing a restaurant
[26:42] website with NextJS and SH CDN using the Juno
[26:52] Juno platform.
[26:59] We have a main website and an admin
[27:05] section where I can sign in and sign out to enter the menu.
[27:16] Make it cool.
[27:23] Create a fresh design.
[27:29] Okay. Blah blah blah blah blah blah blah blah blah.
[27:48] Yes. Oh, should I click what? Okay. I start redesigning the landing page on NB page with a cool monster and restaurant design. Yeah. Yeah, that's cool. Go on.
[28:06] Yeah, because that's not exactly beautiful.
[28:12] All right. Ah, but it did not have tailwind. So, shouldn't
[28:20] that accept all?
[28:27] Ooh. Oh, okay. Yeah.
[28:35] Freshka. Oh, okay. We are a modern modern Italian dining experience. Okay.
[28:41] The restaurant that's really important for me is the rabbit.
[28:51] Um, okay.
[28:56] So here I can sign in and sign out and we want to implement ad menu.
[29:05] Okay.
[29:16] Okay. We want to implement the add menu item now.
[29:45] Mhm.
[29:47] Okay. So it's it creates an interface and I guess he will start the form. I wonder
[29:55] if we will catch that he has to use it has to use the data store.
[30:02] Let's see. But we see that he already had set dock.
[30:08] So maybe he's going the right direction. Okay.
[30:22] What? The export collection was not full. Oh.
[30:52] Okay. Change this collection menu. Why did that so weird? Remove. Yes.
[31:03] Okay.
[31:07] And now I create the collection.
[31:21] Yes. Yes. Yes. Okay.
[31:25] Data store at collection menu. Okay. So we are good. So data store at collection menu.
[31:37] Okay, I did the connection. So,
[32:01] okay. So, what do we want the dish name? Spaghetti. I forgot the H, I guess. Description.
[32:10] Mama Mia. Price. Cheap. Really cheap restaurant.
[32:16] And here we're going to do add menu item. Menu item added. So if we go here.
[32:26] Yeah. Not too bad, right? Okay. Yes.
[32:35] And all right. Now, okay.
[32:48] Here we want to see the signature dishes, right? Accept.
[32:59] So, oh that's so bad in terms of design. Uh
[33:10] pizza napoli.
[33:14] Uh what do you say? Fabulous
[33:26] pizza price 250. All right. That's so bad. This is crazy. All right.
[33:35] Um on the home page, the signature dishes should list the money.
[33:48] Yeah, that's great. Yeah. Yeah. Yeah. It's awesome. Yes. Yes.
[34:13] I mean, both works at the same time, you know, like you you you have the when you have the front end, then you you tell it to
[34:22] to do the back end and I mean there he should be able to to add a list dog without problem. I don't know just a bit slow.
[34:31] I think the big problem that we had is that he was searching is the in the wrong folder at the first but now you see he picks list Juno and so on and
[34:41] I mean he just put everything in a single file for some reason but
[34:58] He forgot that he has to use use client and uh
[35:08] I mean here we have our two dishes. Okay. Um,
[35:16] when I enter a menu,
[35:25] oh, I need them in the menu. I want to
[35:31] be able to upload an image of it. Oh, that's bad English. But yeah.
[35:42] Oh, it's nice to see he picks that we want to use the storage. That's super.
[35:50] Yes. Good.
[35:52] Okay. So, spaghetti that was nice. Okay. Spaghetti.
[36:05] Oh, this one is better. I want this one.
[36:19] So spy right?
[36:27] So did he did it? Yes. Yes.
[36:43] profile result returns.
[36:52] Great question. I just added the GS doc this morning. Are you sure?
[37:09] Yes, but that's correct.
[37:23] If we have a look here, we should see download URL. You see, I added that literally this morning. So, you should have used that.
[37:35] All right. Accept. Um.
[37:41] All right. So
[37:49] when I'm logged in, there is no link to
[37:55] the on page
[38:12] If yet doesn't matter
[38:33] right okay fancy See? Okay. So, spot. Okay.
[38:48] Mia. Okay. Eight.
[39:02] Ah. Uh.
[39:07] But there wasn't No.
[39:11] So, I know what's the issue, but so this guy added an upload file somewhere.
[39:20] Okay, we need to fix that.
[39:33] Yes. accept.
[39:43] Should I create that collection image?
[39:54] Yes, you say the storage. So that's good, right? So, where were we?
[40:11] Right. And here if I refresh. Woo.
[40:27] You should not use image because that's not supported with the client mode which is unrelated to Juno, right? expect the
[40:35] fact that
[40:51] yes, I wonder if that's correct.
[41:02] I have no idea. Okay, let's see. Um,
[41:20] [Music]
[41:34] Oh, that starts to be really complicated.
[41:47] I mean,
[42:16] I will double check that I did double check.
[42:25] All right.
[42:26] So, okay.
[42:33] And what did he did?
[43:05] Okay. I I know what's the solution, but it's always interesting to see
[43:35] You see that's the proper URL.
[43:39] So,
[44:02] that's so annoying.
[44:26] Okay. So while doing that I will clean up everything.
[44:38] All right. And yes, yes, I don't care.
[44:53] It's not really really really Yes.
[45:10] accept. So upload file then it does that.
[45:16] Yeah, it's a bit I mean it literally gets the answer from here. So it's not but yeah I guess it's about
[45:25] it's about just making stuff happen, right? So here here we don't have dishes
[45:32] and if I go in the admin section
[45:48] All right.
[46:02] What's wrong here?
[46:06] Um, okay. That's might be a bug on my side, I have to say, because here it's the slash is missing.
[46:18] But even though that's incorrect. So what did he did?
[46:30] Huh? Yeah. The collection is missing here. You see?
[46:35] So
[46:53] I'm just debugging because I start I'm not sure if the issue is me or cursor and might be me.
[47:03] So
[47:20] yeah, the error is me. You see?
[47:30] Okay, we'll fix that afterwards. which is relatively weird, but at least I've got an example.
[47:40] So, all right. Um, do we have still time?
[47:51] Okay. Um, we're just going to try something to see if it works.
[47:59] Um, on the main page,
[48:10] uh, instead of the list of money, I want a statistic.
[48:22] Oh, can we compute those?
[48:34] Maybe we this function.
[48:46] Note next function but
[48:54] this function that's wrong Easy.
[49:45] So he's supposed to find um do you know the vinit right
[50:01] because he literally link it the proper
[50:08] page I guess this one
[50:19] here that's the command it's supposed to Okay.
[50:37] Oo, that's so bad.
[50:54] Wow.
[50:56] All right, let's try it for him because it doesn't seems to find it.
[51:36] is so dumb. No, I find it. That's so crazy.
[51:53] Funny that it worked yesterday and not today.
[52:03] I started writing the examples here. So here you have examples of front end for each apps.
[52:11] But I literally started today writing the the serverless function. So at some points we will be able to just copy paste the example here and say hey
[52:20] that's how you do it you know so
[52:47] Yes. Yes. Yes.
[52:54] Yes.
[52:57] Yeah. Yeah. Yes. Exactly. Yeah. It's not crazy complicated.
[53:04] Yes.
[53:20] Yes. Yes. Like you to fix it for sure. Yes.
[53:28] So, collection stats.
[53:52] What the all the way.
[54:00] Okay, let's talk
[54:11] let's help it since we have five minute left.
[54:19] So I wonder if I should not add a button
[54:26] like copy paste the dock or something for the for the LM. You know that you can just copy this and then go here and say up
[54:35] and this way should find the the documentation. Yes.
[54:57] Yes. I don't want to conf.
[55:19] So what do those list blah blah blah blah blah blah set do. Okay.
[55:27] If I think it will works once but not twice
[55:34] but I mean at least we can try once. So
[55:43] what should I do to No, because it should says that I should build it. No, no, no, no.
[56:12] No, no, no. He has trouble like here. That's for deploying the front end.
[56:18] Anyway, so um
[56:32] right. So if I go to admin
[56:42] and this
[56:53] That's great. So, it did not work out because
[57:03] because for some reason he filters something that does not exist. What did he do?
[57:14] Phys. No.
[57:19] So shouldn't you take
[57:31] right I'm I'm not too surprised that the serverless function is a bit bumpy because
[57:40] since the examples are not yet documented I guess it's a bit harder to find oh it works right but still I Yes.
[57:53] All right.
[57:55] So, maybe it's going to be better. Not sure. Suck. Tuck.
[58:05] All right.
[58:14] Still an error with symmet. So I guess that cannot read property image URL of undefined.
[58:24] I guess this Yeah, but it use any he should have declared types. All right.
[58:31] Right.
[58:34] I mean just few days old so not too bad nether. So
[58:42] the good things is it it managed to to find easily the the local development.
[58:51] It understands the data store and the storage. Of course here we don't have image because something is broken again.
[58:58] I going to need to to to fix that download URL.
[59:03] And we still have an admin where I can enter stuff and images
[59:11] and yeah all right so I'll continue to iterate and uh I will document this example field of one two
[59:20] things but I'm happy if anyone want to give end so that means that you use those
[59:29] llm txt the data whatever it is just to ask question or
[59:38] um or to uh to VIP code something and then if you have an error like if if if
[59:46] if the if the AI is not able to continue on it will be nice if you if you reach out and you and you tell me look that
[59:54] was my prompt I I entered this and that and this and it did not find it because it's basically what I do is
[1:00:01] I go through those prompt and I took note of what does not work and then I go through the documentation and I try to
[1:00:09] motivate the documentation to have like at the end the pass that is understandable for the AI. So enough content and a pass. I'm not an expert
[1:00:18] but I feel like it's always a bit better every time.
[1:00:24] Right. So yeah, we can try again next week. Maybe if you also have idea of stuff that we can try to code without
[1:00:32] being too crazy right now. Right. So thanks for having joy call. Hope it was
[1:00:40] uh funny enough and uh we see each other next week. Bye-bye.
