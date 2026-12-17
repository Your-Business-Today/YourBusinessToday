---
videoId: Fjl0w0kpqSM
title: Papyrs Reborn: Summoning the Publish Spell 🧙‍♀️💾
streamed: Streamed live on 2 Jun 2025
url: https://www.youtube.com/watch?v=Fjl0w0kpqSM
---
[0:00] Hey everybody, welcome to this new episode of um Jun Live as we continue to iterate
[0:10] on our um blogging plus platform. No, not platform blogging self blogging whatever. Yeah,
[0:18] our solution so that that anyone can fork to create their own blog. Right.
[0:26] So, as always, ping me if there is any question along the way or afterwards or whenever you feel
[0:34] too. All right. So, I didn't what did I do? I did a bit of clean up yesterday.
[0:40] That way I was able to merge the the pull request that we started last week so that we can start
[0:49] with a nice uh comic setup today.
[0:57] Right. So I decided to go on with the
[1:04] the tiptop editor for the preview. It's maybe not the best weeks and we can probably tear out afterwards but yeah
[1:13] that was a leftover that I had to decide on. So for now that going to do the tricks.
[1:25] So we stand here, right? I can edit blah blah blah my blog post,
[1:33] right? And so on. And um when I go and I publish now, I have
[1:41] the title, the description. We're going to come to the slug. And here I have like a preview, right?
[1:51] So maybe the canonical URL is still missing but at least we have all the fields that I can edit before
[2:00] publishing. And now we need to implement this
[2:08] part. So so so all right. So we're going to need different things. There will
[2:17] be the publish itself. There are the assertion and once it's published there
[2:24] is the composition and so
[2:28] [Music]
[2:29] on.
[2:37] Right? So we have various option right now.
[2:47] Because ultimately what we want to do is we want to public a blog post. So that let's say that's my root, right?
[3:01] And maybe I want this not to be able in admin, but I want that ultimately this
[3:07] blog post going to end up in blog slash this blog, right?
[3:16] So as
[3:25] we we publish this, you know, like we can publish all
[3:34] the content and so on from the front end, but I kind of think
[3:44] like I'm see I'm I'm I'm I'm kind of thinking at the same times that uh that uh that I click on the screen.
[3:54] So right now we have the content which is like uh the markdown and we have the meta
[4:03] data right.
[4:12] So what we can do maybe is that's one solution but we can
[4:22] update upload this HTML content from H1 to P
[4:36] as an asset that we sanitize, you know, like having in the
[4:45] storage here of Juno. Here we have images, but maybe we have post.
[4:53] Let's
[4:54] [Music]
[4:59] um maybe we can have a collection
[5:09] storage that contains we have to decide what's the
[5:16] key but as content it can contain something like HTML and here we have our
[5:26] uh our uh our blog post as as content
[5:34] etc. And then we do a serverless function that
[5:41] actually take this and transform
[5:47] that into the effective HTML
[5:55] page with all the meta tags for
[6:04] co the image preview and this kind of things.
[6:15] Uhhuh. Maybe I mean we can always change our mind. So in the metadata what do we
[6:22] have? I have a key. So this key would be the same key as here
[6:32] right. Okay. So that means that when we publish
[6:42] here we we upload the
[6:50] HTML and we update the meta tags with some flags. I
[6:58] guess there will be some assertion but I will comes later.
[7:03] So yeah maybe we can we can start with that. Ah it's even what I have written here. All right.
[7:16] So let's do something like that. Okay. Okay. Okay.
[7:35] edit. All right.
[7:40] So where are we? The publish edit is using publish which itself is the model.
[7:52] So, and here we have the submit. All right. And here we have the submit event.
[8:03] Okay. Uh I going to All right. Some stuff that we can improve.
[8:13] But now here we probably want
[8:17] [Music]
[8:20] to we want to pass all the information maybe. So as
[8:28] we bubble things
[8:48] Yeah, we can I can or we pass the event.
[9:00] Yeah, let's uh let's make a a type.
[9:13] So export interface
[9:18] [Music]
[9:21] on submit publish. Okay. And
[9:27] here we give the event. We're going to keep that one. We're going to have a
[9:38] title, a description. We want the
[9:45] slug and the HTML which is a string, right?
[9:57] And where do we want to validate this at this level? Yes. Okay. And here nothing
[10:07] is optional. Everything is mandatory on submit event. All right.
[10:21] So here no in this one we pass this. Okay. And
[10:34] in we're going to have that. And now actually here this one
[10:43] will be define it because we want to do the
[10:50] the Yes. All
[10:57] right. Okay. So then here this one will be a sync. So it's
[11:06] okay. So what we do is on
[11:17] submit publish.
[11:27] Mhm. Here we have submit event and then here what we do is we
[11:34] call onsummit right here.
[11:40] with all those information. So, description slug and
[11:48] HTML and the event. All
[11:54] right. So then here we can start doing some validation.
[12:05] So technically tit cannot be incorrect, description cannot be incorrect, slug cannot be incorrect. At this point the
[12:13] only validation that I will need to do it's the HTML
[12:22] which I can do here, right? Yeah.
[12:32] So that's going to be cleaner.
[12:42] this way here. I don't have that.
[12:49] And we going to even call this publish
[12:56] data. Nice. So here we can do
[13:02] data and uh here then we can remove this one. And here we
[13:11] need an if empty string is empty string HTML.
[13:21] So, we need a
[13:42] toast. So, uh empty post
[13:54] Unexpected error. The content of the blog post
[14:00] should not be empty. Another really I don't never had
[14:08] really like Bryant crazy ID when we do those chat. All right.
[14:19] And good. So then when I click this wall will be click and here we're going to be
[14:27] here. And uh so at this point I
[14:37] know that we going to be good. So here I able to do step in progress. Okay.
[14:48] And so now just for testing, if I go here, I do that, click here, then it have in progress here, which is nice.
[14:57] And we're just going to need an animation or something. But yeah, let's uh let's let's leave with that.
[15:07] And let's create a publish
[15:16] service. Yeah. Where we get to publish the
[15:23] data. All right. And I guess here it will be interesting to success.
[15:49] Right. Okay. And so two thing we want to update the metadata.
[16:01] We want to upload the
[16:09] HTML. Okay. So that will be a promise all right. And uh there will be two
[16:17] functions. So cost update metadata. Yeah.
[16:37] and con
[16:40] [Music]
[16:45] uh upload HTML.
[16:53] And here we're going to have a try
[17:02] catch like this. And here we're going to do with promise
[17:09] all update metadata upload HTML and here return result success.
[17:20] And here return result error with the error. And here what we going to do is
[17:27] await publish. We pass the data and I guess we don't really care if it's
[17:36] an error, but we do care up for the steps.
[17:48] So if result success we go to the success step
[17:55] otherwise we go back to we go to error which is equals to in it in our setup.
[18:03] Nice. And why is it uh complaining here?
[18:15] Ah right. All right.
[18:21] [Music]
[18:22] Um yeah but if there is an error we want to show this. So here I guess we going to show
[18:32] that or do we want to showcase that? No. No. Let's do that. Uh, didn't
[18:40] we just add a toast somewhere? Yes. Here.
[18:51] So, by the way, that's dumb.
[19:12] Um, what's the contrary of successful uh in the
[19:27] hole. Yeah, we really going to need to review those those levels.
[19:38] Um failed any All right.
[19:45] um update metadata. Let's start with that. Yeah, because if we just for the
[19:55] fun if I click this success, right? So,
[20:28] Uh it's called this. All right. So for the
[20:36] metadata, we want the data data, but we don't care about the
[20:47] HTML. All right. So
[21:03] We basically want to do that, right? With a
[21:23] flag. All right.
[21:26] So um we need the edit table
[21:32] data but that's really let's say get metadata.
[21:46] Yeah. It's really actually the same like assuming that we save the data
[21:52] in Yeah. But there is the flag. I'll think
[22:02] afterwards. Yeah. Let's uh let's go. Let's go. Let's
[22:16] go. All right.
[22:20] That's the current metadata. Okay. And here as a search
[22:33] key here I going to add assert nish because I expect that it cannot be null.
[22:40] And then we have key editable metadata which we don't really care about but we have the doc metadata. Great.
[22:51] So then we're going to prepare the metadata for the
[23:01] update. So it's the doc metadata and we going
[23:08] to what do we have here? This but that looks weirdly similar to
[23:20] this except ah yeah
[23:29] so that would mean that the publish metadata are the z post
[23:37] metadata but non
[23:39] [Music]
[23:40] optional and the html right
[23:53] So okay I will do that
[24:07] later. All right. So that means that e
[24:18] will I can basically spread that and
[24:29] um we want so we want a flag right to know.
[24:39] So we have or do we want to use another column? No,
[24:50] it's kind of nice to have the same column.
[24:57] And what do we want? We want a new
[25:18] Oh, do we want the cube of document? No. No.
[25:28] Um yeah, we can have something like
[25:53] We can have something technically that should be draft submitted published I
[26:03] think is that what did I All
[26:24] [Music]
[26:28] right. All right.
[26:32] So, so technically we are status
[26:40] like that.
[26:45] And here we would reset the status to submitted.
[26:53] But I guess now we should have somewhere
[27:00] errors because we just added that that
[27:06] [Music]
[27:10] um ah here. All right. So sync metadata we are in the worker. So if I
[27:18] edit the changes then the status become draft. All right.
[27:34] Um blah blah blah. And uh then I just going to do that and this
[27:46] Yeah, it's really close.
[27:51] So, refactor code with worker sync. I can do that after the call.
[28:02] And no, we don't need the satellites because we are we are on the on
[28:09] the client side, not the worker side. So everything is initialized and we should have the
[28:18] version at this point. So this should work. And then here we update the
[28:24] metadata which is fine. Tuk tuk
[28:31] tuck but the issue will
[28:38] be no there is no issue. That's nice. I think
[28:47] because when we update here the title
[28:56] automatically. Yeah, it's great. That is a feeling. Yeah. Yeah. You see that was a
[29:04] good idea to do that because
[29:05] [Music]
[29:09] now this is failing which is nice
[29:16] because we should read the metadata because here it's a set not an
[29:25] update. Ah here we have update metadata
[29:31] do update content dot get metadata which is the
[29:41] key I want to break free. I want to No, seriously.
[29:49] Uh, where was I?
[29:57] Yeah, that's good.
[30:37] What I mean is if we update the metadata which are those
[30:47] set metadata. There isn't really an update, but that would be nice, I think, because then it would be
[30:56] uh it would be it would be
[31:03] uh atomic, which is nice. But here it's a set.
[31:35] Set. Get set money. Get money. Update.
[31:40] That's one. Delete. Delete money. Yeah, there isn't really like a update money. So, we have to do a set.
[31:50] So therefore we going
[31:59] to blah blah. So we going to do our get metadata the famous
[32:13] one here. All right. So now I start being annoyed because this function takes too
[32:21] much space in a in a component.
[32:32] So let's call it here we're going to call it edit. Ah there is already edit. And
[32:39] what do we have here? You need user post. You need new
[32:56] post. Yeah. All right. So here export and we
[33:05] want update title and description. Why not?
[33:18] And what's that? It's an element. So here we want to
[33:26] get the article
[33:33] right like this. So here we can
[33:41] have like that and then we can delete that. So it's a bit Yeah, it's a bit cleaner. I
[33:54] mean and uh blah blah blah. So here puff puff puff puff puff we have the get meta
[34:03] data. All right. So the title we going to update
[34:10] it anyway. The description here we update it anyway.
[34:15] And then here that means that we have nonish
[34:27] value. We going to update status going to
[34:35] be value stat. No no no no no no no.
[34:53] So all right.
[34:55] So existing metadata nullish
[35:05] value and give a nonish value one because that's the second element here in the in the the field.
[35:17] All right.
[35:19] So like this and
[35:28] here value it's a bit
[35:36] ed data yeah it's a bit so if we have existing
[35:44] metadata then the status is execing All right, let's do like
[35:54] that. If we have existing metadata, then we can use existing metadata. Else we
[36:01] need a status which is draft and what spread type may only
[36:09] created by object boolean because if it is is
[36:16] [Music]
[36:20] nonish all right so t and if it's not nish then We take this
[36:34] element otherwise here we take status craft. What did I forget?
[37:03] What?
[37:06] Okay, great. This way when we edit the detail and so
[37:14] on if it's draft. No, actually maybe. H that's a good point.
[37:27] If yes, you know what?
[37:39] If existing metadata. Okay.
[37:48] If existing metadata status
[37:55] equals draft yeah but that's a bit
[38:08] dumb or
[38:21] Actually, if I edit the title, if I change it, I want the the document maybe to go back to
[38:29] draft. So, what we want here was correct.
[38:39] Yeah, we can iterate, I guess. So, if we have metadata, we want to use those.
[38:44] Otherwise, I just put draft. Yes. Uh, all right. So, we have our publish of the metadata, right? I guess.
[38:57] So, now we need to upload the HTML.
[39:03] And here, honestly, I'm not sure anymore what do I have.
[39:11] So let's uh let's let's let's go to publish was a publish edit. Yes. And
[39:21] here I just going to inspect the HTML because I don't remember what I
[39:28] got. If we go here, yes, we have the the content.
[39:36] So what we going to do here
[39:44] is upload asset or upload blog. What?
[40:00] So, we want
[40:02] [Music]
[40:03] to upload an asset.
[40:13] Okay. All right. So, we go to publish here. We're going to do that. The
[40:20] collection going to be I propose that we name the
[40:24] [Music]
[40:27] collection content post maybe content for um since we have content
[40:36] here it's markdown maybe I can remember yeah anyway so let's call it
[40:43] content we put that as controllers
[40:49] [Music]
[40:51] Actually, what do we have here? Yes.
[41:07] So, okay. So, here there will be content profile and here that's going to be
[41:16] funny. So, what do we want? We want clean. We want a clean HTML. So we
[41:22] sanitize the HTML, right? So that's a function that I added that use dump purify to to remove
[41:33] everything and clean and
[41:43] then actually it's going to be
[41:50] HTML content HTML I think
[41:58] And let's add language. And then oh, do we want to
[42:08] transform the HTML to blob again? Uh, you do a
[42:17] blob and then Oh, where do I have that?
[42:27] Yes, I have that somewhere in Juno because what do I
[42:35] need? I need update
[42:42] blob. Yes. And update blob
[42:48] takes storage. So, we want the blob. Don't tell me I don't have that
[43:14] somewhere. Sometimes I feel like I forget things. crazy thing
[43:20] too. Um, I should do a file reader, I No, that's
[43:29] like it's most probably like the simplest stuff on Earth. Yeah, it wasn't too complicated.
[43:49] So HTML and the main
[43:56] type, right? So we want text HTML,
[44:04] right? And here we're going to have the blog. And then in addition I think that
[44:10] we should not expose this on the web.
[44:16] So but I guess we did the same with the upgrade asset right
[44:29] file. I don't know why. Yeah want to do that too. All right.
[44:42] And we need a full pass. No, I
[44:51] guess what's missing the file
[45:02] name? Does it need a particular file name? Not really.
[45:13] and the full path. So the pass must contain the collection and the collection is
[45:20] content. So that's going to be content and then it
[45:27] needs here. So technically it's easy to find but
[45:33] ah we want a unique one. So we want to
[45:40] use this one should be unique. So here we want the key and here. Yes. Yes.
[45:54] Yes.
[45:56] Right. So here we have file name and here we want file name.
[46:05] So it means we need the key. So if we want the key, we need to add the key to the publish
[46:12] data,
[46:27] right? So key pick and
[46:37] key. This way here we can have key.
[46:43] Nice. We don't really care about the result. I think maybe just to print
[46:54] out and uh this most probably is crashing
[47:01] because here we need the key, right? And here I need to omit the
[47:11] key and where public is used.
[47:16] I'm going to need the key in the publish
[47:32] here. Here we are reading the edit table post post key. Why? Why is not the same order?
[47:43] Yeah, I'm ready. I'm a bit stupid
[48:03] sometimes. Okay.
[48:06] [Music]
[48:09] So, not too bad. Not too bad. So if we go here
[48:17] now okay demo deote test
[48:25] check okay we wait to save and go to publish
[48:32] and here the slug All right.
[48:46] So if I go to the data store here, let's start by
[48:54] updated. We see here we have a title description and the status is
[49:01] submitted which is what we want with the slug. And in the storage now I have an entry.
[49:09] Uh I broke something in the So the full pass is incorrect
[49:18] but yeah I broke there is something really broken in that link. What did I
[49:25] do? Download URL looks super weird. Why do I have content
[49:36] content? Uh, what did I do?
[49:44] Ah, there you go. All right.
[49:49] So, let me delete this one.
[49:58] and eo update. H that's not practical but
[50:12] yeah.
[50:19] So I need to close the popover when reload is finished. Nice.
[50:31] That's not the final form. I mean, but it's cool to have it there with a unique
[50:39] ID. So next week we can write a serverless function
[50:47] that takes that uh basically where was
[50:54] I that takes that's our what we just uploaded right let's put it like uh
[51:02] this and so what we're going to do next week is this one here will be packaged in a bigger HTML page
[51:10] That way we have the layout blah blah blah and transform it to be made public you know
[51:18] [Music]
[51:21] like this. But in addition to
[51:28] that, we get also like a
[51:35] header with some uh midtime information and we also get the nice URL that use the slug so that we end up with our
[51:44] domain whatever slash blog slash slug. Cool, cool, cool.
[51:56] So t I'm not going to merge it, but I will just commit
[52:04] publish and we will also need to start adding some assertion in the back end and we're going to use the
[52:11] TypeScript serverless function. But uh yeah, I mean it's a good step. So I will do a bit of cleanup.
[52:23] and notably on the types and so on. I merge that and we continue next week.
[52:32] Cool. All right. So, hey, and thanks for having joined.
[52:42] Uh I hope it was interesting. It's still a still a roof on the edges, but it's cool that uh that we go in to the steps
[52:51] where uh things are published, right? See you next week and enjoy. Bye-bye.
