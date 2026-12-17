---
videoId: hSgacUA-ubs
title: What's New in the Latest Release
streamed: Streamed live on 18 Aug 2025
url: https://www.youtube.com/watch?v=hSgacUA-ubs
---
[0:03] Hey everybody, welcome in this new episode of Juno live and uh yeah again there was a new release with some new improvement.
[0:16] So I was thinking to show you how it works and also explain why it works maybe
[0:25] and uh yeah so join along and if you have question just ping me along the way
[0:34] right so there was this new release that basically do two things is like one there is a new
[0:44] encoding for your front end up which you can use proly. So we're going to have a look why and what's the difference with
[0:50] JZIP and there is another option that uh allow you to
[1:00] win time when you deploy and actually there is two things that help you win time. One is there out of the box and the other is like an option.
[1:11] All right. So, we going to play against mainet because that's more fun. And then we have real matrix.
[1:20] So, let's have a look. So, here I have um it's kind of like a playground where I have different stuff that I use to
[1:28] deploy and crash things. And I have this application here that is already upgraded that I use to you know just
[1:37] like I sign in to check that I can sign in.
[1:41] I have a counter within which is a bit slow. I don't know why but I have a counter and uh it's like a static
[1:50] website default website from of Astro which is a bit old but it's interesting because
[2:00] I can use it to check for example that my redirect works. You see like here
[2:06] uh if I type redirect then I should be redirected to first.
[2:15] Yeah. And these examples leave by the way in the Juno or in examples you have front end and here you have the Astro repository.
[2:26] Anyway, so first let's deploy it
[2:33] with the the new CLI and uh before doing that I want to have a clean deploy. So I
[2:42] will had a pre
[2:52] deploy step that's the default node is which going to do minist
[3:00] and an run group this way every time I deploy this to command will be run and
[3:07] um let's open need I going to zoom maybe.
[3:15] All right. So, first of all, I need to become a controller of uh my controller. I need
[3:24] to be an admin of my uh my my satellites, right? So, I will do a login
[3:31] using a profile that uh that we just going to use for the journal life. This way, I can delete
[3:38] it afterwards. and and that way I don't have I won't use a password.
[3:45] So, Juno login minus minus profile.
[3:50] I don't want to encode it because it's going to be a demo, right? And that's my default browser. So, I just going to
[3:57] come here and so it's called Astro, right?
[4:08] So, I will deselect everything and just going to control this one.
[4:14] All right. And if I have a look here, no, you see I have it here. All right.
[4:24] For Okay. So, if we do a deploy like no particular option, right?
[4:38] What does it do? So it builds my application and then what does the CLI is it goes in
[4:49] the this folder and by default for any HTML CSS JavaScript file it generate a
[4:57] JZIP file and then I end up having an HTML file and a GZ file and
[5:05] all right I was speaking while he was doing that so we're going to do it one One more time.
[5:11] You see here the there was two different icon. That's because
[5:18] first it tries to upload those gzip file that has been automatically generated
[5:26] and then it upload those that are the source. Right? So here we see for
[5:33] example we will have the index html or yeah you see. Okay.
[5:40] And then that means that we seen my uh on the e memory.
[5:52] I don't know if I see that here. Maybe not because that's that's uh
[6:00] yeah, I don't see that here. But basically, you should think that in the e memory.
[6:07] know I have both for that entry for index html I have both the
[6:15] source file and the gzip file and that's useful because not in the past at least not all the the
[6:24] browsers could read both file but nowadays that's not the case anymore. If
[6:31] we have a look to the website deployed You see
[6:39] the index html is delivered uh with the encoded JZIP. So I just get
[6:48] the JZIP and same for for example where do I have the do I have a JavaScript file here? Yes, the same I get the JZip
[6:56] file too. So while those source HTML and JavaScript file exist, they are not used here, right?
[7:06] And I don't know if I would do a curl. If maybe
[7:14] if maybe maybe All right. So here I'm not sure.
[7:36] Okay, that's good. So, we're going to try that later. But if I don't get compressed, I will have a compressed answer. But since
[7:44] here we have the G the HTML file, it can find it, right? Okay,
[7:52] great. So, that's for the current status. Now, what
[8:01] what it used to do and where we win um
[8:10] time with this new new version is because it introduced new end points.
[8:20] If I have a look to to my uh satellites,
[8:30] you see here that was like a singular commit function for asset
[8:36] and a singular init.
[8:43] So what it used to do, it used to
[8:52] to just to not batch the opening of the proposal, but for every single resources
[9:01] make an initial call uploading the CH committing. So if there was like 25 like
[9:08] here then it would have made um 20
[9:16] through three. So basically you would have done let's do that excal.
[9:29] So let's do a new file here.
[9:32] So if we have index.html HTML, right? So, what it what it used to do in the in the past, it
[9:41] used to do uh it used to do init
[9:51] upload upload all the chunks
[9:59] commit and that's a batch, right?
[10:05] And then if if I would have had like whatever JavaScript file, it would have done the same.
[10:12] And now what does that that new u the new CLI and thanks to those new
[10:19] endpoints what it does is basically it is in it
[10:28] upload for batch.
[10:34] which is so here it going to include index html and uh index gs. So that makes just one call
[10:43] and then it does index html upload all the chunks
[10:51] index js it does that in parallel upload all the chunks and when it's
[10:58] finished for a batch then it does commit all four batches. So this way you see like
[11:05] imagine here we would have 20 calls and here we just going to do two. So
[11:11] basically for 202 we spare 80 18 calls already. So thanks to this change I
[11:21] think we were already able to spare something like 15% or 20% of the time.
[11:27] And um you even have an option for that. Now here it's called batch.
[11:36] So for example, let's say you say yeah it's going to be fine. Uh the default is
[11:43] 20 but maybe you say no no but my network is really good. I see works really well today. So you do something
[11:50] like batch 100 and you say ah in a batch I can do just 100 and then here
[12:03] you will open the proposal and here we just have one batch and here in and the commit instead of two batch we're going to have just one because he's able to
[12:11] take the the 21 file here and of course if you do uh like a small
[12:18] batch For example, if I take five,
[12:35] you see now it going to do like five by five by and so on and so on. So yeah, depending what you need, you you can kind of fine tune.
[12:46] Um, yeah. So, I just going to close it because we don't need that. Um,
[12:55] one thing maybe to say is like here I'm I'm I'm using clear, right? Because I want to display or it uh or it upload
[13:04] each time. But if I don't use the clear option, the the CLI compares the the SH of uh of
[13:13] the file that are available and those that are locally and if your app is reproducible, no new changes are pushed,
[13:22] you know. So that's kind of really nice like if for example now I would let's
[13:28] just make a small change depends how it builds. Let's say I just do a change
[13:35] here in that 404 and I do a deploy
[13:43] depending how it builds I should upload less file like I'm not going to upload
[13:49] again the fonts for examples right you see so here I just upload
[13:58] the 404 all right So yeah, so depends what you
[14:05] need, but this is nice. So you need to upgrade your satellites and upgrade the the CLI
[14:15] then um thanks and um
[14:24] yeah so let's have a look at uh what do we have the pre-ompression so
[14:33] I will deploy so now we say we HTML and JZIP.
[14:41] So we going to take a few screenshot to see um to see a bit the pair. So where is it? Here.
[14:52] So what things we going to do here?
[14:54] We're going to do I guess for a small website like that there won't be much changes but
[15:02] yeah I guess we we're going to get the idea.
[15:06] All right. So yeah, you see it's already super performance. So I don't think I don't think the it will
[15:16] I should put a big image or whatever or more JavaScript to have something smaller but uh slower. Sorry.
[15:24] Yeah.
[15:30] Anyway, so yeah. All right. But let's have a look
[15:40] like that. So if I refresh,
[15:49] let's see. So our index page is 29
[15:56] 53 length. I guess it's bytes. And if we have a look to the to this JavaScript
[16:05] file, it's Android five and this one here.
[16:12] So all in all
[16:20] over the wire we have downloaded 412
[16:27] uh 100 uh yeah that's good 185 kilobytes right jzped.
[16:37] So now what we going to do is we're going to switch to the new algorithm
[16:43] that is optional and see the difference. So here you have a
[16:51] new option that is called pre-ompress and in the algorithm I think undefined
[16:58] is wrong. That's I don't know what is that. Oh no it's correct. It's optional.
[17:03] So we're going to pick broadly. So here because I changed the algorithm, it's important that we do a clear because I
[17:11] want to have like a um yeah, it's either JZIP or broadly. I don't think it's super both maybe. I'm
[17:19] not sure. Anyway, so I do a clear to be sure that I just have this encoding in the in the
[17:29] in the the the satellites. But maybe we're going to already see that here. Before we had 32 files, one comma 77 mega.
[17:45] And now what we going to have?
[17:58] Yeah.
[18:01] Same same, right? Um so maybe it's really like for a small website like that but yeah you already
[18:09] see here that we have broadly files right and um so let's um let's look what we get.
[18:22] Okay that's interesting. So here you see we already got 166 kilobytes transferred
[18:28] where before we had uh
[18:34] where before we had 185 so it's already 20 kilobytes. Um see I don't think it's
[18:43] like that much but yeah it's still 10% less. I mean that's not nothing even for a small website
[18:51] like that. So it means that it's already faster than before. And if we have a look at each file then it's I guess it's
[18:59] it's smaller differences but here we have 2 3 42 and what we had we had 2953
[19:08] so and this one was the index astro. So here we have 8 87
[19:20] and before we had 105. Oh okay. So we win a bit more on the on the JavaScript
[19:26] part, right? So yeah, you see it's like maybe maybe JZip is better for your
[19:34] website maybe broadly but if particularly I guess if you have like a static website like my own website or
[19:43] whatever I think it's interesting to give it a try like uh you can get an extra uh extra
[19:54] extra extra boost right and Um so a bit less data to upload a bit less data to
[20:01] download then right that's not new but there is a
[20:08] pattern like maybe I guess it's it's it's really rare rare I guess
[20:16] which make me think if I did not forget something. Let me just check something.
[20:26] Okay, I'm going to need to fix that afterward. Um,
[20:33] yeah. Uh, what I wanted to say is
[20:40] maybe you don't want to apply um the the the encoding on everything or maybe there is
[20:49] something else that you want to to encode. So you can use uh pattern here.
[20:56] And uh what did I use here? Just the CSS. All right. And by default,
[21:03] why it should be documented on the website.
[21:11] And if it's not in the doc, I'm a bit surprised. Maybe just my uh my editor I do that.
[21:27] Yeah. Ah. Oh yeah. So yeah.
[21:39] Uh configuration I guess.
[21:43] Yeah, by default it's CSS, GS, MGS and HTML. So you can expand it or have it less and it support globe, right? So
[21:51] just to have a a look if if we do the same things here.
[22:00] I not I just going to cut it stop 20.
[22:05] Yeah, here. But if we have a look now here you see I don't have like any brley file or whatever but
[22:14] okay so there is no CSS file so of course it's not a super example so let's
[22:21] uh use just right
[22:34] so we you see now I have the broadly for GS but I don't have the broadly for the index page which is nice but for today I
[22:43] going to keep it this way and now uh hey Nikos um
[22:52] coming to the last or cherry on top
[23:01] so as I said in the start it's like you have that HTML pi HTML file or JS JavaScript and next to it you have the
[23:08] JZip and the and the Brley file depends what you choose
[23:15] but maybe you don't need that because most browser
[23:21] nowadays support gzip and or botley if
[23:27] the response provide the correct u where is that
[23:35] the correct correct correct correct header or support the header I don't remember which one is it uh
[23:44] accept range and is it in the request yeah because here you see it request
[23:52] jzip or prote so what you can do actually is to say
[24:01] but I just want to upload the generated file and not the identity. So
[24:10] in the pre-ompress section you have a mode which is both by default but you can select replace.
[24:19] So again if you tweak that uh replace option you need to redeploy with a clear uh with the clear option. But if we do
[24:28] that now
[24:37] same same but now it uploads all those broadly file that we have generated
[24:45] but here you see in initializing I don't have the index html or I don't have the javascript file so how many five did we upload before I think it was 21 Right.
[24:59] No, it was 32 file for 1, 77 mega. And now we uploaded 21 for that.
[25:09] So if we have a look oop,
[25:16] so that's 42% less. So yeah, 42% faster deployment.
[25:28] Is it correct? Or 42 less slow. Yeah. Anyway, it's like almost twice faster.
[25:35] And if we have a look to the to the app, I mean, it still works because I'm just
[25:42] returning that uh that uh that encoding, right? And uh that's where I wanted to check.
[25:50] No, maybe my Oh, no, it still works.
[25:53] Okay, so I'm not an expert in curl command, but I think if you on HTTP
[26:00] P for example, but it looks different, which is interesting.
[26:07] What's that? Foam. Wait, wait, wait, wait, wait.
[26:17] Ah, no. You see, that's good. So actually here now I'm asking the curl
[26:24] for this command but because it does not find the identity file then
[26:33] it fails here but I guess that if I do what was the option that we see minus compressed
[26:42] maybe it will work. I'm not sure. No it does. Yeah. No, no, it doesn't work neither.
[26:49] Again, I'm not an expert in in in cur, right? But yeah, that's the thing is like it works on the web, but
[26:59] depending the I don't know if you need to query that with a terminal or something like that.
[27:09] Um, maybe not. But yeah, I mean
[27:19] depends your use case. But for example, I think I uh
[27:29] I deployed let's have a look.
[27:36] Um I think I deployed proposal.n network
[27:43] here uh with this option, right?
[27:50] So let's have a look.
[27:55] Yeah, you see replace and broadly. So let's uh let's ensure um
[28:02] let's say the Twitter bot can crawl still crawl our website even if we don't update the the HTML file. So
[28:12] to be sure what we going to do.
[28:18] [Music]
[28:23] Okay.
[28:25] Um let's just have a look. I'm not sure it
[28:36] going to work because sometimes Yeah, but even those it has a cache. I'm
[28:44] not sure it's a good idea. Anyway, um yeah, what we can assert is you see here it still works. And if if I want to
[28:51] check u check um Twitter card validator.
[29:00] No, that's not the Twitter card validator. Where is it? Did it move?
[29:07] Anyway, just going to test the first one.
[29:10] But here we have a bot and is able to fetch it and I never use that. Anyway, okay.
[29:18] Right. So, yeah, I think that basically that wasn't like like a a huge but yeah, there was
[29:27] also a fix for the redirection, but uh yeah, that's basically it. So
[29:38] you can just upgrade and in your anything particular but if you want to play you can
[29:47] play with this pre-ompress section where you either use brley or jzip and you can
[29:53] use mod replace. Don't forget to do a clear if you do so because it needs to to have like the the correct setup.
[30:05] And if you want to go a bit uh have bigger batch, you can use the
[30:11] option batch here to Right. So that's uh everything for today.
[30:22] Uh if you have any question just ping me anytime as always and um yeah thank you.
[30:32] Bye-bye.
