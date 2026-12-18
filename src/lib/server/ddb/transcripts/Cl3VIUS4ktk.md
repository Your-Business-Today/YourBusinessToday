---
videoId: Cl3VIUS4ktk
title: Papyrs Reborn: The Path to Publishing 🧙‍♀️
streamed: Streamed live on 9 Jun 2025
url: https://www.youtube.com/watch?v=Cl3VIUS4ktk
---
[0:05] Hey everybody, welcome in this new episode of Juno Lab. Yeah, it seems we are
[0:13] live where we continue to build our blogging platform. Right.
[0:23] So, let's do it.
[0:26] Right. As always, if your question along the way, just ping me whatever it's now
[0:34] or after the chat. So, let me close a bit like my zillion of window. I was
[0:42] working on the next version of Juno, by the way. And yeah, I'm not sure I will
[0:49] manage to finish until next week, but hopefully in next or two weeks, we will
[0:57] have like a journal live where I show all the new features because it's going to be quite a new quite something in terms of
[1:06] um release workflow. Let's call it like that. It's going to be cool. All right.
[1:15] So, let's start that. I have to say it feels a bit weird because I'm at home
[1:21] today and like talking alone kind of feel
[1:28] like strange. But yeah, anyway,
[1:34] so I think I work a bit on on the on the project Saturday or Sunday or something
[1:42] like that. And um basically I resolved all the to-do we
[1:51] I have left in the previous video chat or video live or whatever. And
[1:58] um this way we can continue to work out on our flow. All right.
[2:08] So, so we were there right here. It's sinking. All right. So, we add the publish and we can set a title, the
[2:16] description, a slug. The slug being the pass name where the blog post will be published, right?
[2:26] And uh we have the publish service. We did that last week. Where where when we publish we update the metadata of the
[2:36] post by setting that we want to submit it and we want to save all this information. And we
[2:44] also want to upload the HTML that we are going today to package and ship.
[2:53] And here is something wrong that I noticed now is we want to
[3:01] trigger syncs when when the metadata ready.
[3:13] So you know like because we're going to trigger like a backend function. So we want that everything is ready when we
[3:21] call the backend function. And if I keep like that, I don't know if I get the metadata or just the upload. So what we going to do is we're going to do that
[3:30] sequentially. There is like a promise promise something sequentially.
[3:37] I don't know. I should check that you know like two spare two lines like this. This way
[3:46] when we reach this point we know that the upload of the HTML has worked out.
[3:53] All right. Now we want to do stuff on the back end.
[4:00] So if you want to do stuff on the back end we need serverless function. Right. All right.
[4:13] So is that well documented? That's a good question. So yeah, kind of. All right.
[4:23] So technically I know I can do more stuff with Rust because sorry. So we can do serverless
[4:32] function in Rust and in Typescript on Juno and I know that it's no problem and that I can do everything with Rust
[4:39] because Typescript is fairly new and it's still kind of beta-ish alphaish and on the other
[4:48] side this goal is about building with Juno and improving Juno but also at the
[4:54] end if people going to fork the blog post they might want the easiest past and the easiest path past is to not have
[5:02] to install cargo if you are a web developer. Even though as I said the
[5:10] release pipeline will be improved soon. Yeah, let's go with TypeScript. I think it's a it's a it's a good example.
[5:23] So I eject and we want to use TypeScript and I want to install the
[5:40] function. Yeah, my laptop is not like all right. So if we have a look, I will
[5:47] commit this
[5:57] And here we going to
[6:06] initless function. So what do we get? We get an index
[6:15] html that has the default things that we're going to clean up. And here, why is it
[6:23] complaining? Import on user set are only users type. Oh, you see there is a typo
[6:32] here. Oh, all right. So let me just two seconds to fix that in the CLI otherwise
[6:39] I will forget about it.
[6:48] Um no here there type right. All right.
[7:04] So fix template. Yeah. I
[7:11] mean fix function template missing type right.
[7:22] This way it's will be fixed in the next version of the CLI which is great right so let's go
[7:32] back to our work so you see here we have
[7:38] all all the function okay
[7:43] so init serverless function
[7:56] Great. So now let's start coding. So we have all those
[8:03] function but the one that we care about is this one right is when we update the
[8:09] metadata so that when this kicks in we want to do stuff in the back end. And this one is
[8:18] a onset dock. So what we're going to do is in our function I will delete everything except the onset talk.
[8:32] Right. All right. And then we want to do something only when the metadata change. Right.
[8:45] So nice. We go to blah blah blah blah blah
[8:55] blah. Where is that? I'm not sure if I put
[9:05] that in typescript. No, it's in the guide.
[9:12] Yeah. So I'm looking to trigger it by hooks define a setter.
[9:20] Yes. Disco generate. Now let's create a hook. Blah blah blah. Yes.
[9:26] [Music]
[9:28] Assertion validation. Ah here.
[9:38] So technically I can just drop a switch and say okay if my collection is
[9:47] metadata then this and that. But there is this pattern that I really like where I can define a
[9:56] con with the collection and then create a record for those collection.
[10:05] And then the cool stuff is in the
[10:12] run. We can kind of declare or we can even put that outside but yeah I keep it scoped.
[10:23] So basically here function is for type on set is for
[10:36] type. So so then here we can have you
[10:47] see this and have the function that is called which is really nice. So here
[10:54] let's create uh oh we're going to publish service
[11:02] right let's call it like that and here we're going to create uh
[11:12] publish post or create blog post up create or update blog
[11:20] post post. And here we're just going to put a sync for now. And here we're going
[11:27] to add this function. And you see
[11:33] right what collection is
[11:40] [Music]
[11:43] ass. Yeah. So I going to add a suppress here. All right.
[11:50] And this makes the code really nice because then every time we add a new fun collection we can just declare con
[11:57] collection and then the the function that is used. So you find that in the guide here only multiple collection anyway.
[12:09] So ah but here what I forgot that's the nice
[12:18] part the constant is used here as well that way you really don't repeat the keyword metadata except here which is kind of nice.
[12:30] All right. So when the meta data is updated, we
[12:38] want to do something. So onset context contest. So here we're going to
[12:46] go get the onset context which is a type right. Okay.
[12:56] And then when we get the onset content, we want to
[13:03] decize it to get the value. So what we going to
[13:10] do is that all right so we decode the data and
[13:19] we're going to get one set data. All right.
[13:24] [Music]
[13:27] Um, we want the meta data which has of type post
[13:36] metadata, right? Post metadata stores data. Oh, beautiful.
[13:45] So, here we do this. And here what do we have?
[13:57] after right dot data.
[14:01] Okay, here we're going to have the uh post
[14:10] data. Just going to print that out. All right, great.
[14:16] Now we maybe want to check out this, right?
[14:22] So I will boot this. All right.
[14:27] And here it's building and it should live reload the back end.
[14:41] Maybe maybe not.
[14:49] Nice. Takes a bit of time because it's like a two-step like it builds the JavaScript then the JavaScript is
[14:56] packaged to a WASM and then the W was upgraded. So it's um yeah it's not the
[15:02] fastest but it does the job. So now if we if type
[15:10] something you see it works right here we get the new content with the description. That's the title. That's
[15:19] the description. But here if I do that I think I won't have it because we don't update the title or the description. All right. Cool.
[15:32] So one things that I was thinking when we were doing that is we are using
[15:40] zod to declare the post metadata. Therefore what we can
[15:46] [Music]
[15:48] do is the following. We can create
[16:01] Wait, what is
[16:11] that? Why is it so slow? I hope the the
[16:18] the stream doesn't like too much. Wow.
[16:44] Cooler. Okay. So, let me shut down everything here and we're
[16:52] going to try to to get some RAM back because Everything seems
[17:01] really like
[17:15] dead. My machine is also super warm right now. All right.
[17:22] So is it
[17:40] better? All right. So, let's go back to
[17:47] the to where we were
[17:59] and I need more RAM. All right. So, I was saying that it
[18:08] would be nice to have an assertion because we are using Zod after all.
[18:14] So let's create an assertion in
[18:25] the main serverless function here.
[18:34] If web store is coming back. All
[18:42] right, we're going to do the same. We're going to add the collection here.
[18:53] And we are going to
[19:09] add right and my machine is dying I think.
[19:20] [Music]
[19:23] Um, all right. So, this should be good.
[19:25] This should be good. It's just webtorm that is uh correct. And here we're going to do I
[19:33] think the same for that. So, except that's not going to be run function is
[19:42] it assert function maybe.
[19:51] So here we have run. Yes, it's assert function.
[20:18] All right. And here we have on No, that's probably incorrect.
[20:24] So that's probably on the collection, I think. H No, it's just because I call it this
[20:32] that way. All right. So let's call it No, it's fine. All right. And if
[20:38] that's wrong then that's going to be I guess it's assert set context probably.
[20:50] So there right and here that should not
[20:58] be nothing function but that should be an assert set synchronous
[21:13] function and
[21:22] set post. Yeah, why not? And here we can call it like this.
[21:32] And then we can do the same as we did here except that it's not a read. Right?
[21:40] So this way when a post is set there will be an assertion and here we're going to use
[21:50] Z. All right. So shall I try to start to again
[22:01] right still running. Still running. So we're going to build in the meantime. All right.
[22:32] Do it again just in case. But I think he has a bit trouble starting up.
[22:50] [Music]
[22:51] Nice.
[22:53] [Music]
[23:10] I don't know if it will work or Yeah, you see like everything seems corrupted.
[23:15] My machine is cracking everywhere. I don't think I'm not sure
[23:26] this will work. Still work. Yeah. You see like
[23:34] The whole state is corrected like my machine went
[23:41] banana. So lovely. So that means that we have
[23:46] [Music]
[23:51] to. So I ignore target first.
[24:13] And all right. And here we're just going to commit
[24:20] that. So this function and
[24:29] I will let's start with a new state.
[24:43] So stop. So I should have sky lab. Yeah.
[24:58] So, let's delete this one. And while I'm here, I will do a bit
[25:06] of cleanup. And here I
[25:16] will do this. All right. All right.
[25:25] So, let's start with a fresh image.
[25:58] My machine is so warm. It is like having the just the pants on it. I feel like it's like
[26:11] 50°. Come on.
[26:18] All right. So here let's start with a print new
[26:26] tab. Wait for everything. Ah the console is deployed. So I don't know if if this is mounted already. Not yet.
[27:21] All right. So here that's correct because we don't
[27:28] have yet created that um that satellite for our project.
[27:36] So here we're going to create it.
[27:41] And because it's deterministic, the first satellites which will be created will have this ID, I
[28:03] guess. Yeah. You see? So here if I reload we are good but but but but it
[28:13] will not work because it's ah cont collection content not found in the data
[28:19] store. And speaking of in the future before we finish this project I want to
[28:26] have the configuration probably within the config file. this one anyone that fork the the
[28:34] repo will don't have to create those stuff.
[28:39] So here and we said uh what do we said controllers controller right if I remember
[28:45] correctly and is there another collection we have content in the data
[28:55] store is it is that right? Ah yeah yeah yeah.
[29:12] Uh all right. And now if we reload we should have another error
[29:20] because you say ah but you are not a controller. And that's what we want because we want this one
[29:28] here to be a retry controller which going to be renamed to access key in the next version. That's another
[29:37] story. Yeah. All right. So now we
[29:50] are all right.
[29:53] So, let's
[30:08] build right
[30:32] kind of interesting. So where did we stand? We
[30:43] had the assertion here. So while it's redeploying, let's uh let's do stuff. So
[30:50] we said
[31:03] that where are those post metadata? It's a bit dumb to call that
[31:10] Juno when it's just post inside. So we can probably rename that
[31:25] What the
[31:44] heck? All right.
[31:50] And what are my
[32:03] gosh? Don't even know what is what Webtor is doing there. I had that the whole day like it just do stuff for no reason. All right.
[32:18] Um, so we want to use this, right?
[32:26] So to go back to where we stand, what we can do is here we can
[32:33] just do a pass
[32:40] of the data that we are decoding that are potentially of
[32:47] type
[32:49] [Music]
[32:53] prom potentially. post metadata, right? Okay.
[33:06] Because if the shima does not match z will throw an error and if it throw an
[33:13] error then the assertion field why is
[33:19] it I doubt that's
[33:28] required what yeah my
[33:36] makes absolutely no sense. That's a
[33:47] shima. All right.
[33:52] But when we are here, yeah, we see that the assertion is
[34:03] running. Every time something is changed, we see that the assertion kicks in. Question is why Webtorm is
[34:10] complaining here, which really makes me wonder what's happening.
[34:42] H my you see that it webtorm does not import it but does not validate it.
[34:51] So that's annoying.
[35:00] We need the same import here but for decoder. Oh, come on
[35:10] there. So then we have the data and here is just
[35:19] like just on crack. Here we can remove
[35:27] this. So we have this, we have this, we have that, we have this, and here that's
[35:35] totally incorrect. I'm
[35:41] sorry. All right. So
[35:59] All right. So, back to our publish. Once we reach this post, we
[36:08] have the metadata and the HTML. And look at that. So, hard to work with that tool.
[36:32] So first of all is
[36:40] status if the status is not submitted here at this point we don't want to do
[36:48] anything. Uh what's the other status
[36:51] [Music]
[36:55] again? Publish it.
[37:01] Yeah. So if it's submitted, we want to retrieve
[37:10] the the the HTML content, right? So I'm not even sure that that is
[37:17] already implemented. It's a good uh good point. So ah thanks for asking. So we
[37:26] are working on um making so that's a blog post editor that anyone can fork and we are working
[37:34] on the publication so that when people have written their own blog post that
[37:42] they can go and then publish and then it will be for example here it's hello so
[37:49] then when it's published on the platform it's going to be available at that Nice. Yeah.
[38:04] So, let's check the documentation. So, we ah interesting.
[38:17] So, we have get asset endler, get asset store. So this one will retrieve will allow us to retrieve the
[38:26] asset that is uploaded and we have the get content shank store which allow us to retrieve the blob.
[38:38] So that's what we need. So basically now when I
[38:47] kick
[38:56] Here we want to find the
[39:06] asset, get its HTML
[39:15] content and build the blog post
[39:27] page. Publish the blog post page.
[39:34] Right? So basically what we want to do is we get the asset, we get the HTML, we put everything together and then we put that available on the web.
[39:45] So what I wanted to check is here I have rather like large
[39:53] testute where we can find examples of
[40:00] this man. You cannot work with with with jet brains product when when when it's warm.
[40:27] Um, it's in fixture. My
[40:35] bad. All right. You see, we want to we want to do
[40:42] that. We want to get the assets. We want to get the encoding and
[40:49] then the chunks, which is nice. All right.
[40:55] So, let's do that. When we
[41:05] publish here, we upload the
[41:14] HTML with the
[41:16] [Music]
[41:19] key. file name is the key and the full path
[41:27] become slashcontent /key.html. So first we
[41:34] need this collection. All right. And now that we
[41:44] have it, we going to do the same thing as here.
[41:49] So let's start like that. Uh right. So in our publish
[41:56] process here we're going to have a con uh like get asset. Let's call it like
[42:13] that. Right.
[42:23] Right.
[42:25] So do we want to pass everything for the caller? We are the
[42:32] function. So we can say we are the admin and the admin is
[42:42] ID. See here. And we want from the collection content we have seen that that's the
[42:49] collection that we just created. And we want a full pass that is the one equals E which
[42:56] is this one.
[43:06] So technically I could create a util that would be cleaner. That way the front end and the back end can share the same utils. Right?
[43:16] So to do kat utils for building full
[43:25] pass and here we need the key.
[43:45] So here. Okay, great.
[43:51] Then we're going to implement some assertion. So that's a
[44:01] check. Technically we can log but since every aer has automatic loged so that's
[44:07] fine. And here we going to search for identities. So identity is because when
[44:14] you can upload for example JZ and so on and so on they all have a different types and here we are interested in
[44:21] inertity which is the one that we upload without any encoding right and
[44:30] here no it's actually plural right and that would
[44:40] be the code to get the chunks, but it's a blob.
[44:57] So, what does it return?
[45:04] Okay. So technically I
[45:14] think we can concatenate not
[45:20] everything to get one single blob. Is that possible? I think so.
[45:34] So here it's going to be ah what did I do? That was wrong. So let me delete
[45:43] this one and cut a new one just is it unstable? Ah yeah it's unstable. Right.
[45:52] All right. So uh where was I?
[46:07] chunk index.
[46:11] Okay. So we can do something like con
[46:19] chunks equals encoding dot map.
[46:31] And actually we can even do a reducer I
[46:40] guess and and so when we get the encoding so for
[46:50] each of those we want to
[46:58] return this encoding will be the
[47:07] one. What's uh what did I do?
[47:27] Oh no. Sorry. I'm a I'm a I'm a bit like uh I don't know what I'm doing. Um let's
[47:34] do more simple chunks blob
[47:43] blob and I can always be beautiful that later. And we do encoding for
[47:50] each encoding. And here we're just going
[48:00] to do a con.
[48:05] And here we're going to take e. And here we're going to do int
[48:13] e. And here we're going to We're going to have
[48:20] this like that. And here we're going to chop push
[48:38] check. Why does it Ah, okay. Okay, now I get it. Oh la.
[48:51] So it's because that's a tuple and the second argument is the the the the asset I guess
[49:00] right. So this returns a tuple and we want this
[49:05] [Music]
[49:07] one. So why is it complaining?
[49:15] That's why here we want encoding one.
[49:18] Oh, that's this table is so
[49:28] confusing. Oh, but that's just one chunk. Wait.
[49:46] All right.
[49:53] Okay. Uh here we have blob or undefined.
[49:58] [Music]
[50:01] So I will redo that because that's not really clean.
[50:09] But yeah, and this is a news. So
[50:48] Okay. So here that's just a console blah blah. So here I will
[50:55] just let's pass it. I'm not sure that will work.
[51:04] Honestly, I don't not sure what's maybe some issue
[51:11] here. But let's see what's what we're going to have here. It's because I think that this
[51:20] should not be in line. That's the reason. All right.
[51:27] So, yeah, the temple nightmare. Wow. So we want to we want a single blob I guess. So we
[51:37] don't want an array. All right. And this will
[51:52] definitely it's too warm to sink. Um.
[52:00] All right. So, we have the chunk and can we
[52:08] just reduce that? Will that
[52:19] work? Yeah, there is something off in my in my uh in my logic.
[52:29] Um because we want a blob which is it's the term that is
[52:39] confusing. It's a unit with unit 8 array. Can we just
[52:47] concatenate? Does that work?
[52:54] Like and Can I just do that or does it complain?
[53:33] Okay.
[53:41] So that's what I want to do, right? Even though that's also an array.
[53:54] So united array united
[54:01] array it's really hard to debug when you have the the okay so let's do more simple
[54:10] so con I
[54:19] need two array of number. Okay. With the check. So then here I got an array of
[54:30] number and here we're going to do an array of number.
[54:42] So that's an array of number. That's the rough number and
[54:50] not attack.
[54:55] So check just a bit and here we want
[55:03] this. So we got an array of number and here we're going to do
[55:11] array of number two, right? Yeah, that's the kind of stuff
[55:20] that I should correct when I going to be offline with a laptop that is
[55:29] not going leak on memory. But yeah, let's have a try. might not work at all.
[55:36] Yes, particularly not going to work if I don't call the function.
[56:03] So okay one more time.
[56:09] So technically it should automatically kicks in once it's deployed because I think that there is like kind of like a
[56:18] a build deployment queue if I remember correctly.
[57:14] I mean If even opening GitHub is slow, let you figure out how powerful this machine
[57:26] is. Come on.
[57:38] Seriously. It's kind of crazy.
[57:48] Let's try to get a bit of uh processor and RAM back by closing my editors.
[58:02] But uh why is webtorm using like 2 gig of
[58:24] memory and e
[58:33] going to close for your folks as
[58:36] [Music]
[58:40] well.
[58:43] me. Three minutes and when we started it was 19 seconds. I mean, come.
[58:58] Seriously, it's like I don't know. This machine is about to
[59:04] [Music]
[59:13] explode. Yeah, it's most probably something with the the the heat of the of the laptop. It's really It's really
[59:20] really warm. And uh my my flat is also warm but since I'm in the cold I can go and open the window and this kind of
[59:28] things. So yeah, but was to note that the the the Docker image is running like
[59:36] a full local replica and one of the things I will do in the next week is hopefully modify it to use Pocket IC and
[59:45] I hope that it becomes also a bit lighter and therefore a bit more prone of this kind of situation to to work a bit better hopefully. Right.
[59:55] Um, honestly, I don't know if anything will work at this point, but let's give it a try.
[1:00:10] Right. So here it processed and here ah we just have the
[1:00:18] to-do because it was one build missing for the for the publish but that's not a
[1:00:27] problem. We can publish again. I see it was already two minute faster.
[1:00:41] All right. So, let's try again.
[1:00:50] Ah, we have it. It worked out. Woohoo. So yeah, it's a
[1:00:59] bit I'm not sure the the loop works because a payload of a chunk is
[1:01:08] one comma n and in any case we are currently saving the document when when I edit I
[1:01:17] save it to the data store which is also limited to one nine. So basically in the
[1:01:24] current setup I will always have just one chunk. So yeah I I I can I might as well
[1:01:34] skip doing the loop here and just saying let's get the first chunk and that will
[1:01:40] be also a bit more performant. But save is nice
[1:01:49] like so here it's save it and there if I publish we got the preview and here it
[1:01:57] will build and then in our serverless function we should be able to get that HTML back. You see we have
[1:02:07] it right. So I think we're going to let's try to ask G5 in a canister.
[1:02:20] Yeah, you you you are already way way in advance of of of what I can do.
[1:02:29] Um when it comes to the to this papirus, I will work a bit to to move forward and then we can do more stuff. And the other
[1:02:38] things that I'm working on again, I will try to to show you that next
[1:02:45] week. I'm I'm building something where basically my idea is that we
[1:02:52] should have a way to not build and have like CI that does it without compromising on control and kind of thing and integrate everything in the in
[1:03:00] the in the console UI. So yeah, going to be great. Cool. Cool.
[1:03:09] So, thanks for having joined the call.
[1:03:12] It was a bit bumpy due to the lack of RAM and this kind of things, but uh I hope it was still interesting. And uh
[1:03:21] yeah, enjoy your week and see you next time. Bye-bye.
