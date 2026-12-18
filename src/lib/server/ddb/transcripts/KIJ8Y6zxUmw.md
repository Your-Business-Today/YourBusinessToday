---
videoId: KIJ8Y6zxUmw
title: Papyrs Reborn: Adding Image Support & Publishing Flow to Papyrs
streamed: Streamed live on 19 May 2025
url: https://www.youtube.com/watch?v=KIJ8Y6zxUmw
---
[0:03] Hey everybody, welcome in this new episode of Chino Live. I
[0:10] hope you started well the week and uh yeah, let's continue to work around
[0:19] our blog post editor that people will be able to fork and sell post on Juno.
[0:27] So I did minimal things during the weekend like finishing this uh cloud indicator
[0:34] that we developed last week right that shows when that are saved or not on on
[0:41] chain and I guess here if I reload I get the entry super and I also added like a
[0:48] profile page there is nothing right now but there is it's there and I also started working on a settings page where
[0:56] you can find your ID which is useful when you want to register yourself as a
[1:02] as an administrator. Since we decided
[1:10] that the collection to save document is um reserved for manager
[1:20] right we see here the content is reserved for controller. All right.
[1:27] So I created a feed write controller for my principal here.
[1:38] All right.
[1:41] So what I want to do now is yeah we have seen that we can do bold and this kind
[1:48] of things but I mean if we write blog post I guess at some points we want to add images. So, I'm not sure how we
[1:56] going to do that. I've Googled a bit yesterday or you can do that with steep tap, but I'm not sure if it's too
[2:03] complicated if we want to integrate that with an ICU. Anyway, so let's try
[2:10] to add an upload of images like uploading an image is not too complex. Uploading to Judo not going to
[2:18] be too complex. It's more like oh to integrate that with tiptop I know to do it with the dome but not with that too.
[2:26] So yeah let's have a look upload I
[2:33] guess image example image extension. So what do we have here? Image blah blah add an image from
[2:42] URL. No it's not what I want.
[2:50] Ah, there is a set. All right.
[2:55] So, one way to do that is we add a button. We start a busy spinner and
[3:06] then we integrate that. It's maybe not super user friendly, but that's probably easy to do
[3:15] to get started.
[3:22] Yeah. Otherwise, we can get do more fancy things, I think.
[3:32] But so that's what that's the same doc.
[3:36] Why I'm why I'm looking the same documentation again? Oh, no, it's different. All
[3:51] right. No, we don't want B 64. Yeah, let's let's do the simple way.
[4:05] All right.
[4:06] So let's install this. Okay. Then what do we have to do?
[4:18] Should we register that? I guess so. Here in the extension of tiptop.
[4:31] So I guess here we're going to put that image
[4:36] stuff and we have to add
[4:45] it as an extension. Well, I just installed it now.
[4:58] Ah, yeah. Maybe I should open the right project. That's going to be a bit easier.
[5:07] So, what I was looking for tiptop slash extension. Yes. So, here.
[5:19] And it's funny that they're not all the same. Anyway,
[5:26] all right. So, this gives us the ability to add this. So, now we want to add a
[5:34] button upload here, I guess, right? So, we have bold or something bold.
[5:43] [Music]
[5:45] statues. I will zoom here in my editor before I start coding like a madman. All right.
[5:57] So here we have our toolbar.
[6:13] And I'm not sure I want to Yeah. What is that use?
[6:27] So we have the header and the header is used in the
[6:34] editor and the editor I guess is here and here we have on update.
[6:42] So yeah I guess we're going to do the same. We're going to pass a call back to upload the image. This way we have like
[6:50] kind of agnostic editor and uh yeah something like that.
[6:57] All right. So let's call do like component called editor image.
[7:09] Right. Not too bad. Definitely going to need this.
[7:19] Right.
[7:23] And so here we're going to have editor
[7:30] image the editor and we add an
[7:39] action ah disability. We also going to need this.
[7:54] Mhm. All right. And
[7:58] [Music]
[8:02] um so let's have a call upload I guess.
[8:12] And we're going to pick that click on. So
[8:23] upload come on. Seriously, what's the proper
[8:31] path cloud upload? There's nothing better.
[8:42] Seriously, what's what's a standard record like this?
[9:00] So, kind of crazy this one. All right. So we get the
[9:27] SVG. It's an idea of my colleague Maxims. He pointed out that it's handy like to keep the source as comment. So
[9:36] you know where that comes from if you want to get it back and this kind of things, right? And here we're going to
[9:43] call upload.
[9:47] And in the text file we have B. So here we're going to upload
[9:54] image. Put an
[10:04] image. All right. So now we should have the two, right? Not too bad. And
[10:12] uh we need a wrapper for this because that's kind of is there a whole toolbar?
[10:20] Is that aside? Oh, so much question. Wait. Ah, it's already aside here. Ah, all right.
[10:29] So here
[10:36] style long I copied it from from my other project. That's why it that's why it has
[10:44] all those um tailwind classes. So display seriously display
[10:53] flex flex
[11:02] w and we can have a gap of yeah something like that. What does it look like? This.
[11:15] And if we if there
[11:25] is if there is a zillion button at some point. Yeah, we're going to have the
[11:32] flex drop. All right.
[11:37] Okay. So, we have a button. Now we need an input type Eden. So I'm not going to
[11:46] reinvent the wheel again. So I bet I have that here.
[11:54] So type file. You see? All right.
[12:02] So we want
[12:14] Next to this button, we want an input field that has an
[12:25] unchange. Yeah. All right. And on change has an ugly cast, so don't judge
[12:34] me on that. And we want the file.
[12:39] Okay. And we're going to have let's see what we do. Let's
[12:46] uh right now I will just uh make a
[12:59] con.
[13:01] Let's activate from here. And what do we have? Place
[13:08] order. No, not really. Opacity. Not really. Ah, accept.
[13:21] Uh, I think we should accept. They don't have that here.
[13:30] Accept image. Yeah, let's accept PNG and JPEG
[13:40] for now. All right. And
[13:53] um like this. But here no, we seen it which is
[13:58] ugly. So what we want to do is we want
[14:06] to offset it
[14:13] like visibility hidden opacity zero. So it's
[14:21] still here. But then at some point he
[14:28] will it gonna So what we going to do is we're going to put like this. Yeah. So we we always
[14:37] going to have it. So we just going to jump because once I tried with
[14:44] um I think you cannot have it like display would not work. You have to have it like this. All right. And here we
[14:53] need a reference. So uh
[15:03] input going to be a state HTML input element for undefined.
[15:13] And here we bind this I think.
[15:26] Yes. More P. Right.
[15:32] So now when I click the button, this one I'm going to keep it because we're going to need it.
[15:41] So when I click the button, I actually want to open the selector. So when I click
[15:52] this, it should open the input. Yes. All right. Super. So now we
[15:59] need an image. Let's save this image here.
[16:10] All right. So what accept is not defined common.
[16:20] All right. So if I of course do we want to accept
[16:33] SVG then we going to upload them and reference them as image so it's not too
[16:40] dangerous. So I guess what's the mime type SVG? Is it correct?
[16:52] Oh.
[17:03] Uh. All right. Okay. And here we have the file.
[17:10] So we are good. We get the file. All right. So,
[17:21] uh, what I wanted to check
[17:33] is Yeah. No, we are good. Okay.
[17:40] So, on upload image, right?
[17:49] or on image to upload which is a bit better. We're going to have a
[17:57] file and we're going to return the URL of the file. And because that's not that
[18:05] doesn't mean anything, we're going to do that. But it can also return an error.
[18:12] So we will
[18:25] return. What do I what do I did I use here as pattern result? Okay. Or error. Voila. So we
[18:35] going to return result. Okay. Or error. and
[18:43] potentially a new. All right, great. And so here we're
[18:49] going to have one image to upload. I will repeat this multiple
[18:56] times. So let's create a type. Do you have editor here? Not yet.
[19:05] So let's create a we're going to
[19:13] export interface on image to
[19:23] upload. And here we put this. Yeah, it's a bit cleaner. Tuck, tuck, tuck, tuck on
[19:31] [Music]
[19:32] either onto bar. Yeah, I going to need a context at
[19:43] some points, but let's just do that the ugly way for now.
[19:59] Okay. So I pass down the that uh that call
[20:06] back. So toolbar. No, we need it in the
[20:13] header. All right. And we need it in the editor
[20:19] here. This way we editor blah blah blah here blah blah blah.
[20:28] there blah blah blah no if okay do we want to show a warning if
[20:36] no file is selected no because because uh because
[20:42] because I guess we are fine with
[21:01] change. And here what we're going to do is this. We're going to let's go.
[21:12] And here we're going to pass the file but but but but but it's a promise. So we want to have that a weight and we
[21:20] want to get the result and this mean that this should be a
[21:27] sync and if this is a sync on change here. No it's fine. All right. So
[21:35] num where the editor is used is here. All
[21:43] right. We want to have a call back and we going to implement that in a service because otherwise it will be a bit clutter red.
[21:58] So what we call that
[22:03] [Music]
[22:07] Yeah, whatever. We can always rename later.
[22:11] [Music]
[22:13] So, image.services.ts, right? So, export con
[22:20] uh what's the name on image?
[22:33] Right. And here we have a sync. And here we have the file.
[22:39] What I give a type as just the return type. Oh my bad. My
[22:51] bad. All right.
[22:54] So blah blah promise. Okay. Blah blah blah. And we have a file. So now we want
[23:02] to implement the upload asset source storage development and we
[23:11] just want to implement this right. But we want to do that a bit cleanly,
[23:24] right? So upload file that's no question.
[23:29] And as the data I get, we're going to have the file and we want to thection
[23:40] images. So what we're going to do in that case is we create a
[23:46] collection images that only us the controller can write and also read.
[24:03] Okay. But then we want to make the images kind
[24:12] of private until they're published. So what we going to do is here we're going to create
[24:20] uh window random no crypto random
[24:26] UID we add the UU ID as token. This way
[24:34] only those who know the name of the image and the token can actually access it. Right.
[24:45] And if it works as expected here, I get a key and I say that I want the URL. So,
[24:54] do I get that full pass? The full password and
[25:01] pass name blah blah blah. Yes, the download URL. Well, I guess we can return that.
[25:14] All right. But if there is an error, I want probably to throw something. Something like that. All right.
[25:33] And something went wrong. Some Oh.
[25:46] Something went wrong while uploading your image. Yeah, it's not really user friendly, but at least it's a it's
[25:57] label there with the error. And in that case, we return error.
[26:09] What?
[26:16] Uh yeah, technically technically it can be better David. So it's
[26:23] either result okay and string or it's result error.
[26:37] Yeah, it's a bit it's a bit uh it's a bit nicer. So here we have no result.
[26:45] Okay. And in that case we need the all
[26:54] right. So now that we have that I think that technically speaking we can go
[27:02] here import that function and just pass it because it has the same name.
[27:13] Okay. Ah collection.
[27:19] Yeah. Buff. Yeah. Good work.
[27:27] Let's see. So here if we now try this what's
[27:34] happening? Nothing. Oh yeah. Ah it worked out. You see we have the image here that has been uploaded with that token as I told you.
[27:46] Now for example if here I don't proh sorry sorry if I don't provide the right token then it does not work. It's not a
[27:54] nice error but it does not work.
[28:01] So it's not too bad but what I want to do also
[28:08] is busy dot start. And here we're going to have a
[28:16] finally stop and blah blah blah. So we get the URL back. And if everything goes
[28:25] [Music]
[28:26] right, where were we in the component here, we should
[28:39] get. So if result equals error me that's not a good
[28:49] idea because I've going to do result
[29:02] yeah it's a bit dumb
[29:11] result. Yeah. Anyway, uh so here we have the URL, right?
[29:24] So then we can do that stuff we have seen here at the beginning of the
[29:30] call. This one and technically
[29:39] here why is it undefined?
[29:50] Okay. Uh because we don't have particular checks anywhere. Yeah.
[30:01] YOLO. Okay. So, what does that look?
[30:20] Nice. It's not perfect, but I mean at least it works, right? So, if I
[30:28] take for example, let's do a screenshot of something
[30:36] else here. I never sure if we should not my screenshot. So,
[30:44] here and here we do. That's going to be a usability issue that I have to fix because at some point you don't see the
[30:52] button anymore.
[30:55] So
[30:56] [Music]
[31:00] here nice. Oh, really cool. And I guess here if I copy the
[31:09] address. Yeah, it works. And if we go here in the storage, we have the images. We have the
[31:16] first image. We see the token. At some points here, I should had a button to regenerate the token. That would be
[31:23] nice. And here we see the second image. Yeah, it's really
[31:35] great. Wait, what do I have? Two times images.
[31:40] No. Oh, it's a bit I don't know.
[31:46] Why here I have images collection images. Ah yeah maybe at some point we can shorten that here but
[31:55] yeah anyway cool cool.
[32:00] So let's lint at least we can add a we can add an image. Not perfect but we can add one.
[32:12] So busy is
[32:19] okay. So here in this one here we have
[32:36] this. All right. So now that we have the bare minimal
[32:44] function, uh I wonder if we should
[32:56] start working on publishing if we are not even able to list those. Yeah, I was thinking starting working. Ah, but we
[33:05] need the metadata. Ah, yeah.
[33:13] So on one end we want to publish that so
[33:19] that it becomes public, right? And on what we want to do that we want to provide a title and a description for
[33:28] our uh for our blog post, right? because we want to add some metadata so that it's sea roof friendly and this kind of
[33:35] things on the other end we in addition to new we also want to have like a menu
[33:41] point I don't know like my post or whatever where I can find all my blog
[33:48] post and I don't know like edit them start editing from there deleting them and for that I also
[33:56] need a title and a description otherwise I just is stuff that are empty.
[34:05] So this means that we have to save meta data
[34:13] right and when we will publish I think we will allow to edit those
[34:22] data but we also want to generate those like
[34:31] Yeah, like this. Like the title. I mean, generally speaking, when you start a blog post,
[34:38] you're going to write a title and a small text at the start. So those two can become like the title and the description of the
[34:48] metadata. But when we save stuff, I think we just have like a
[34:56] plain. It's a string markdown. So yeah, we can do a reg x, but that's not really where I shine.
[35:08] And fun fact, we already saving metadata. So that's cool.
[35:18] Um, so as in the web worker, we pass the markdown to HTML.
[35:30] And then we pick the title if there is one and the first line if there is one to generate the
[35:42] metadata unless it's published I guess or no when it's empty
[35:53] when no it's a bit dumb laugh. No, no.
[36:04] And or we read the value when we synchronize data because the issue is that the web worker does not have access
[36:13] to tinfo.
[36:16] But I'm sure par passing HTM markdown to HTML as a
[36:27] cost. But yeah, we will need that we need that that at some point anyway. Ah,
[36:35] show. Oh yeah, this is a coast and it's relatively outdated.
[36:52] market.
[37:04] So, I don't want to introduce something that is too easy.
[37:19] Let's do it. Let's uh let's have a look.
[37:24] Um where are those metadata saved? So here we init. Yeah, that's
[37:31] right. We have set content. We have set a set. We have set metadata that is not used right now.
[37:52] Because we just do a set content. Why is that saved?
[38:14] Yeah. So every time there is an
[38:20] update we save the plane contest,
[38:34] right? Here we have the editor and the editor as a div and the content is an article.
[39:08] I'm not sure what's the best uh approach.
[39:16] So, let's just do it this way.
[39:21] And we can we can interact at the top of that. Uh
[39:32] Do do we really really want this?
[39:39] Okay. So, tail is document and yeah mixing those stuff.
[39:47] So, we're going to have
[40:14] Yeah, since it's just temporary or at least as long as I don't know, I will I will do it like savages.
[40:23] So brutal let's do like this article and in the
[40:30] article we will check if there is a H1
[40:46] right. So this and
[40:55] first paragraph. So CSS neighbor selector I
[41:05] never always forget. All right.
[41:11] So here yes. So
[41:23] uh here we're going to do with set metadata and what do we have in the metadata? Post
[41:32] metadata shima and title and we're going to give also a description. All right.
[41:44] So not empty string. Oh nine. No.
[41:51] So t dot what do we have? Uh element type. Oh, it's been a while.
[42:01] Uh that I did not do no type.
[42:13] Um, looks like
[42:30] I Yeah. So if not type
[42:37] and not empty string uh detail dot text content.
[42:46] Yes.
[42:50] What then we got title going to be tex content. Okay.
[42:59] And come on. And we do the same for the description. So first paragraph is an
[43:08] element and if it's this content like this. All right. And by
[43:16] setting this I guess that when there is a
[43:19] [Music]
[43:23] change we go
[43:33] now we have it right. But yeah fine.
[43:43] Right.
[43:46] Then a lot interesting.
[43:57] So in the worker ah who so fresh. Uh here we going to have
[44:06] the editable metadata and the doc metadata and here we have the metadata.
[44:13] Meta data
[44:20] funny. All right. So here I reload. All right. But I'm not sure we want to save the metadata every time.
[44:34] Like I mean if they are similar doesn't make sense
[44:48] to right. I mean if we have the same value if we have not the same value makes sense to
[44:57] persist them. But if they are the same doesn't make sense to persist. So let's do a small
[45:06] um a small improvement here. If doc if the document has already
[45:16] saved has already been saved in the data store
[45:24] and docata.t T description equals editable metadata
[45:38] description and the same for
[45:50] what there's a mistake.
[46:03] detail. I'm not that uh that that crazy.
[46:12] No, no, changes need to be resisted on the back end.
[46:20] [Music]
[46:22] Um what a doc metadata. Yeah. All
[46:39] right.
[46:41] Okay. So now if I change this that doesn't change, right?
[46:48] just the content that get updated. But if e would go and say hello
[46:55] world, this will be my description, then we're going to save that, which is nice.
[47:03] And on the other side, if we have an
[47:14] image, Then then then then uh I'm kind of
[47:22] surprised. Oh yeah. What?
[47:27] What? Why is Where is Where is my AI code here?
[47:55] M. So, so then in that case what do we have? Yeah.
[48:07] Right? In that case e we get what do we
[48:19] get tail key. So we see that's not the same.
[48:33] So if noneish and talkable and so here I should come here.
[48:47] [Music]
[48:56] Okay. And we save that on chain with the version. And then we update the mat which is correct.
[49:08] And then why why why why why
[49:18] so why so
[49:30] so for the coffee uh sorry this is my fridge
[49:42] I still got what what am I drunk? Ah yeah. All right. So you see
[49:51] here I I destruct the data which contain the description field
[49:58] and here I destruct the edit table which does not contain the district
[50:05] description field anymore. So we keep this one.
[50:10] So instead of districting here, we're just going to go for
[50:17] tail like this. So if detail and
[50:25] la then else
[50:42] undefined there there. And now I guess it should work. We should of course if I remove the console
[50:51] log then we see
[51:01] nothing here we have it yes you see because no I have not but if I remove
[51:08] it then we don't have it nice all right so this is like a nice step Because
[51:16] thanks to this metadata we will able to implement the list so that we can find our stuff and then we can start the publishing because then we have the what
[51:25] we need to start working on that. All right save title and
[51:34] description in meta. All right. So we're going to call it a day for today.
[51:46] We have built the upload assets which enrich our blog post and we have started working on the publishing steps and
[51:53] finding back our blog post by saving automatically the the meta data. Nice. Nice. All right.
[52:06] So that was for today. Enjoy your week. As always, if there is any question or suggestion, ping me anytime.
