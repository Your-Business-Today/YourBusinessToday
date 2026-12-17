---
videoId: KAi_neAOnw4
title: Papyrs Reborn: Web Workers & Cronjob Persistence
streamed: Streamed live on 12 May 2025
url: https://www.youtube.com/watch?v=KAi_neAOnw4
---
[0:02] Hey everybody, welcome in this new episode of Chino
[0:08] Live where we continue to rebuild Papirus but
[0:16] uh like self hosted kind of blogging platform and yeah I hope you are fine
[0:26] and as always if you have any question along the way just ping me anytime.
[0:33] Right. All right. So, I like to just have a brief recap.
[0:41] So, what we are trying to build is a
[0:49] um it's a web platform or like blog post. anyone can fork and then when they
[0:56] fork they have like a container and oh we don't have the UIX I going to need to
[1:02] draw that so let's go here so then they can run it and everybody going to have
[1:10] like an admin view and in that admin view it's going to be possible to sign in and in that admin view it will be
[1:18] possible to write blog post and then publish them right and Uh we are currently rewriting
[1:26] the editor part and we stayed I think last week we implemented
[1:34] tiptop to have the the editor right and also the function it's barebone but we
[1:42] we're going to improve that and we started implementing the fact that we want to
[1:50] create content and documents ments because when we save data in uh Juno,
[1:57] we're going to save that with documents, right?
[2:03] And um yeah so where we stayed last week is in that
[2:12] admin part you see when I initialize there is a new ID that generated and it's a new document and uh we did that in that edit
[2:22] uh I think edit no yes sorry project we did that in this
[2:31] edit service where we initialize the post and with if there
[2:42] was a root key in the URL then or if there was no root key in URL
[2:50] then a new document was generated and to do that we save the
[2:56] information in index DB And we also discussed the fact that have the same pattern
[3:04] in proposal. Because there is also here an editor, right? Uh if I go further and so
[3:12] we just not reinvent one the wheel and use the the same code. So what I did this weekend is I improved the index DB
[3:22] service where we're going to be able to save metadata and content. So this way at some points we might want to have I
[3:29] don't know like a title for the post that that way we can structure a bit our post and this kind of things or maybe
[3:37] like the publish date and so on and we want to have a content which is the the post
[3:44] itself and uh yeah so what I done I also improved that service so that when there
[3:51] is no root key like a new post is generated But if I reload the page, there is a key. So
[4:00] it tries to go and search that key. So what it does, it goes here and it ask the satellites that come from Juno, right?
[4:13] Juno to search for content and metadata.
[4:19] And if those are found then initialize the index DB and per extension DUI with
[4:27] those information and here as you see it does not work and that's another things that I also did this weekend. I added
[4:35] like the toast component. I added the buzzy component that we have a spinner when something is going on. And
[4:42] uh yeah probably also added to buzzy log. Yeah, it's basically
[4:51] ah and also uh resolve one to do we add that I had to rewrite the derivate store here for the root to swel v5.
[5:04] So can show you. Well, I don't even have the
[5:11] previous one. Yeah, it used to be like a
[5:17] readable store, but now I use a rune. All right.
[5:27] So here it does not work because there is no data that were saved in a in a in
[5:33] a in a satellite and there is no data is first because we I'm not yeah we have a
[5:42] satellite but we don't have the collection. So if we see here I think collection metadata. So we need to
[5:49] create that. So I go to my local environment
[6:03] console and here we have the satellites we are using right so if I look at in my
[6:12] config you see that's the one that we are using so what we going to do is here in the meta that in the collection. We
[6:21] cut a meta data metadata.
[6:27] No, the thing is we want to have like a self-hosted blog post that anyone can
[6:36] fork and only the one the controller that has that blog should be able to
[6:43] read and write data. So instead of using the typical manage permission or public
[6:51] permission, what I think we going to do is we are going to
[6:57] use a controller and we are not use going to use a controller controller. We're going
[7:05] to use a controller with read write privileges. This
[7:13] way. This way only the editor
[7:19] can allow itself, right? Okay. So, let's do that.
[7:25] And we also do the same for content because as we saw here we
[7:36] need we need metadata and content.
[7:42] So using the data store for the content as for effect that right now we're going to have a content limited to 2 mega. So
[7:49] maybe at some point we can switch to assets, but I mean 2 mega of markdown
[7:56] that that's already a nice markdown file without any assets in it. So yeah,
[8:05] let's do that for now. And also doing controller.
[8:12] Okay, so now we have the
[8:22] collection, but we still going to have the the issue because I have not yet
[8:29] implemented the save part. Here I initialize a new
[8:37] document in index DB, right? like blah blah blah doo set money but it's not
[8:45] because it's index DB that it's save in the in the in the container so we want to do
[8:53] that all right because otherwise every time
[9:01] I do this he cannot do the get dog right and every time I do that indeed I got new entry in
[9:10] index set DB, right? Where are
[9:19] we? Tuck. Here we have new post every time.
[9:29] But we see changes, time stamp, key, and so on. But it's not save. So what we
[9:36] going to do is we will implement the same pattern again as in proposal.net
[9:46] networks which consist of having a worker. So I will
[9:54] create what is it plural here? I will create a workers
[10:00] folder and I will create a worker ts. All right. And since it's on message
[10:09] then it's declared and we're going to need the types. So since it's the same pattern we
[10:18] just going to just going to copa copy the types here.
[10:27] So, what do we have? Busy store. Interesting. Let me
[10:36] check that. Ah, that's another store.
[10:43] Okay. Okay. I like it. So, let's take this and we're going to go to the
[10:51] stores. And here we have a busy store, which is
[11:04] So we going to do um what is it
[11:11] called? Wizard busy. So let's do uh wizard busy store and put that here.
[11:25] So this is a store that we will use to tell that the worker is running. This
[11:33] way here we will be able to animate that ultimately and also add a guard so that
[11:41] the user cannot close the window until the data are saved those kind of things.
[11:48] So, so all right. So, what do we
[11:55] have? We have a post message data
[12:04] request. All right. We have we have the UI and we have the web worker.
[12:19] And here we want to post a
[12:26] request, right? But basically what what we want to do with that request is we want to to
[12:34] tell start or stop this kind of things, right? Or busy or done. That's interesting. And we're not going to need that, but we're going to need the user.
[12:46] Interesting. The satellites ID and the container. And from the worker, we want
[12:53] to respond. We might tweak a bit stuff, but yeah, basically it's what we want to do.
[13:07] So, all right. And right now we just going to have a console
[13:13] log with the message in the data. Right. Great.
[13:22] And this will be bundled as a worker.
[13:25] But to do that we need to instruct the application for this.
[13:36] So let's do this.
[13:40] We're going to need a
[13:49] service to interact with it. So what do we have
[13:59] here? We declare an interface with stop and start.
[14:04] Then we have a constructor kind of a constructor like a function to initialize the worker that retrieve the
[14:11] worker create a class declare the the function to listen to the to the response from the worker.
[14:21] So basically here in the UI we have an on
[14:33] message that will get those information and when it gets those information it will
[14:41] put the value in it and it's basically will tell our UI if it's running or not.
[14:49] So this makes me think that there is like a small issue is those type
[14:56] because start and stop a request and I feel like those come a response.
[15:12] Yeah. Okay.
[15:14] And um then we have a start function that do start and a stop function that do yeah stop. All
[15:23] right. If we have a look where that's used. I probably did a worker. Yes. As
[15:30] usual. So I will take this one and put it
[15:36] in core. Yeah. Why not? All right.
[15:46] So, that's looks like some old school code here.
[15:56] Okay. Okay.
[16:01] So that's a
[16:09] state. Okay. So when this component is
[16:17] mounted which we need to declare somewhere I put it in the
[16:26] layout under Juno which is self towards the initialization.
[16:33] Okay.
[16:35] So in our case we want this just in the
[16:40] [Music]
[16:44] admin we have the old card. Okay, let's check what's Juno
[16:56] environment. That's interesting. But we don't need all the things. We just need
[17:04] the satellites ID, I think, and the container, right?
[17:23] Okay, let me just take a look. All right. Okay. So, what we want to do
[17:29] is we want an effect. And in that effect, every time
[17:39] it kicks, whatever is happening, we stop the worker.
[17:46] Then we want to check if the user is signing
[17:54] in. So I should have user signing in, right?
[18:03] So if user signing in. Oh, we even have not nice not sign in.
[18:13] If the user is not signing in, we do nothing. But if he's sign in, which is the admin,
[18:22] right? We are going to start our worker.
[18:28] And we can do that because ultimately even if someone that is not an admin going to start this, then it will be
[18:36] rejected. Yeah, maybe we can add a guard later on, but yeah, let's do that.
[18:42] So, we're going to do a work order start. And what do we need? Okay.
[18:56] So, it's convenient. So, we want the satellite ID. So, do we have that?
[19:03] Nowhere. I guess we have it. No. All right. We don't have it because when we initialize Juno
[19:14] here, by the way, I'm not sure we should do that there.
[19:18] Anyway, it inject automatically the the variable,
[19:25] but we can have that here it up. Yes.
[19:39] So it's going to be
[19:47] import satellite id and we want the same which is
[19:59] container. Uh we going to do
[20:12] I'm not sure what's going to be the value anymore. We're just going to print it. And here in our worker, we're going
[20:22] to do satellite ID container container. All right. Why does it complain?
[20:35] All right.
[20:39] So if uh satellite
[20:48] ID is empty
[21:04] that okay I Here the container boolean or
[21:14] string and here what do we have? We are string here.
[21:29] So it's not exactly correct but let's do this.
[21:39] What? Ah, it's because of N, right?
[21:43] Okay. Not exactly going to be correct, but let's do
[21:49] that. Okay. And here we can remove this. Okay. And that's bad.
[21:59] So enter props children sleep.
[22:13] Let's post right.
[22:25] What? Okay.
[22:30] Do I have what's wrong? H I'm done. All right. And we
[22:39] want to use that worker in the page
[22:51] here. Yeah.
[22:59] Okay, let's see what we
[23:07] get. Okay, string stop start. Not too bad.
[23:19] So, let's clean a bit things because it's a bit
[23:28] uh annoying. Let's do
[23:36] that like this. And in the types for the container
[23:47] uh we going to simplify
[23:58] and like this. Okay. So then here it's fine. All right.
[24:08] Great. So now we are at a point where here we have stop start and if I locked out I have seen stop briefly.
[24:19] That was really brief but I've seen it because there is a reload after uh after that right.
[24:34] So I sort of solved that. I don't know. Yeah.
[24:43] Anyway, okay. That's all those new.
[24:51] Okay. So, network. Now, what do we want to do?
[25:02] So, what we want to do is Where
[25:10] is Didn't I just draw something and it disappear? Or I draw that somewhere else? Yeah.
[25:23] Anyway, that's weird. Okay.
[25:29] Um, so we have the UI and we have the web
[25:37] worker. Is that the good? Yeah. And here on the UI, we have the
[25:45] user or the admin that is going
[25:53] to write text. So blah blah blah blah blah. So maybe they write text here and
[26:01] then they make a break and then they write text there and then they write text here and then they write text there. You see the point, right?
[26:12] And actually we don't want to all the time throw and save the data. What we
[26:21] want to do is I mean there are other way to do it but what I like to do is actually having
[26:29] a worker here that will periodic
[26:40] periodically check if there is something new to do.
[26:44] So like every few seconds it checks if there is something
[26:52] new and if there is something new then it saves the
[27:01] data in the satellite and then when it comes back up it continues and blah blah blah blah
[27:09] blah. And that's why when it saves data, it also tells the
[27:17] UI I'm busy this way. Here in the UI, you can say, hey, wait, don't leave saving and this kind of
[27:25] things. So to implement this part again, I propose that we do not reimplement the
[27:34] wheel. If we have a look at proposal.network, network. I got a worker sync. So, we just going to take
[27:44] and put it here. So, what do we have here? We have a
[27:52] class that declares barrier things
[28:03] and okay, so stop timer. We don't need to have it sync, but basically it stop
[28:11] the timer if it's running. And here we have a start timer which takes the the the option that we're going to pass from the front end.
[28:22] And then you see it will execute the function a function every
[28:28] seconds and or it starts it and then every seconds and when it starts if it's already processing then it does nothing.
[28:42] Let's modernize things a
[29:02] bit. Okay.
[29:11] You don't need to do that. It's just a bit of uh
[29:16] of opined changes. Let's call it like
[29:23] [Music]
[29:29] that. I like to use this because then I I I I I notice what is private or not.
[29:36] when I read the code and this doesn't exist. All right.
[29:47] So what do we have? So it runs the sync function which does nothing if it's in progress and if it's not in progress it
[29:56] get the last change and that last change is a function that the we pass
[30:06] from the con the constructor if and the idea is that it runs every second but if there is
[30:13] nothing to do then yeah it does nothing Then if the user reload screen and last changes were already processed. Okay.
[30:26] And then we also want to assert that there is nothing changing. And if there is nothing then we
[30:32] start. We tell the UI that we start doing stuff and then we get the information to
[30:40] build a satellite. We going to come back to this and we sync the data and sync
[30:47] the data
[30:58] is a function that we pass by the constructor and when it's finished then last time process it blah blah blah
[31:05] otherwise we stop the timer and we say in progress and we say idle to the front end. All right, not too
[31:14] bad. Here in the satellites, you see that there is
[31:22] two interesting or one interesting part is that here we use unsafe identity that
[31:28] comes from the Juno core. So it's unsafe because you don't know if the
[31:36] identity is set or not. And the identity is the one that exists through your
[31:43] login. And this is because when you initialize the satellites, when you do an init
[31:54] satellites, the library initialize everything, keeps the authentication in memory. But that's
[32:03] leaves on the UI side on this side and the worker and
[32:09] the UI side do not share any state or anything that's why in the worker we we
[32:18] need to read that identity and that's why
[32:27] we initialize it with unsafe final TT. All right, great.
[32:38] So now we going to go to saving metadata and content. So let's start with saving
[32:48] content. So look do the same. It's funny or you can just copy the exact same code
[32:55] and it works kind of weird. So what do we do in sync content?
[33:00] We get the content from index
[33:09] DB. So again what's sync content? Sync content is the function that is that
[33:16] will be called here each time there is something to do. So we get the content from index
[33:23] DB. We have the key. We have the content that was set by the administrator and we have the
[33:32] document that is saved in the container and set doc chrome from Juno. Right? So we have set doc collection content key
[33:40] blah blah blah tac and when we get back the doc we save it back in edex
[33:49] db. This way we can always have the last version that is edited. Right. Okay. And here we have sync metadata.
[33:58] It's going to be really similar except we don't need
[34:09] this. Do we have post metadata? All right.
[34:21] And at the moment I don't have much data except the title right in it.
[34:32] So so so so what we going to do
[34:40] is if noneish editor how we going to do that?
[34:47] Um h I will put it as optional right
[34:56] now. Okay. And then we save the metadata. We don't need the description
[35:04] if all right and it's save here and save the document. And
[35:12] let's take this one.
[35:21] So we initialize a worker sync with the metadata last
[35:31] change last and sync metadata. So last change metadata comes from index DB.
[35:39] So every time the administrator write
[35:49] something then in index
[35:52] [Music]
[35:57] DB you see we have a date here. So every time it we we update that
[36:03] date and get last job metadata is the same but last time it was saved I think.
[36:12] All right. And content sync is the same pattern. And then here we finally add
[36:22] this and I will probably add that for.
[36:29] Okay. Ah, that's why it was a sink.
[36:33] Okay, now I get it.
[36:44] So, all right. So, when it starts, start stop.
[36:50] Okay. So, if everything goes well, it should work. But we should still have
[36:57] some um issue because we are not yet a manager. So let's do
[37:05] that new document. But but but but but
[37:11] but here you see we have an issue. Juno cannot write. That's because we are not a manager. Mhm.
[37:27] which is correct. Oh, are we going to inform the
[37:37] administrator about this? So, as
[37:54] Yeah. Um, but yeah, our timer works, right?
[38:04] Which is nice.
[38:05] So, let's do this. Remove
[38:12] that. And here we just format. And we will
[38:21] Please save documents with workers. And what we
[38:29] want to do, we can think about the UI at some point,
[38:41] but you know, we we're going to have to think, oh, we're going to display that
[38:49] But right now, we're just going to make uh we just going to we're just going to
[38:57] we're just going to we're just going to we're just going to know it. So if I
[39:06] go here, I know this one is the administrator. So technically I should display it here in the front end. So
[39:14] what we are going to do is I go to the satellites in
[39:20] controller. I had this one and I say it's a controller with
[39:28] read. All right. So now if I refresh
[39:36] here, restart from scratch because we don't have data. We don't have an error.
[39:41] And if we go to data store now, here you see I have the first content that is
[39:49] saved with no metadata because you don't save anything. And here I should have the key
[39:56] 7A. That's this one, right? And if I refresh, you have it. But
[40:04] now I'm not sure if we have yet
[40:13] updating the markdown content. Yes, we are. You see?
[40:18] So this should work. So here we have this should work.
[40:26] And assuming the worker have run, if I update here now
[40:35] content, you see it worked out. So now we can really
[40:53] start. I mean That's another UIUX issue I going to
[41:04] have to fix. But if we have all the things here, we see it should be Per.
[41:12] And here if we update, I don't know why it's broken, but we see that it works out and with the bold as well.
[41:23] So, let's have even like a full test. I logged
[41:30] out. I logged in and it doesn't
[41:38] work. So, let's see why. Uh let's check why did did not
[41:46] uh why why why why so uh init user
[42:00] post. Okay.
[42:06] So that's strange. Okay. So it means we have a key. So technically we should
[42:15] be here. Okay. You see we have it right.
[42:25] And in it all right we return. So so log do we return the markdown content? Yes.
[42:36] So if return it but we don't use it I guess. So if let's see where we
[42:44] are. Yeah of course. Okay.
[43:01] So what do I looking for? I'm looking for
[43:09] content. Uh, sorry. Uh, h. So, what do we
[43:15] want? That's interesting. All right. So, we
[43:29] init allowed an error. we get not allowed if the user is
[43:37] uh nish. So if it's not allowed, we Yeah,
[43:44] that's good. We return we go to um to
[43:47] [Music]
[43:49] the if if there is an error. No, we don't want to do that
[43:56] because here we have to think about or we going to communicate that the user is not yet an admin on the
[44:04] first login. So here we're going to have to to do what to do in first
[44:13] login when user is not yet a controller.
[44:19] hit present and
[44:25] then if it's not allowed then we do that. I think that's makes sense because
[44:34] here it's a no. Yes. If the user is
[44:42] null we should not launch here. All right. So, but no return.
[44:55] Finally, we don't do anything with the metadata here. Okay, that's that's
[45:01] nice. All right. So, where are those metadata read then? That's funny.
[45:24] Because the data have been loaded, we can just read the data.
[45:36] What? Sometimes I don't remember what I did. Okay.
[45:45] Let me two seconds. Uh that's it. Meta data context. Ah here we
[45:55] go. Do we have that here? Do we
[46:05] [Music]
[46:07] have So we have a state here, right?
[46:13] And the state is the one we pass directly here.
[46:20] So does it means that e we can get the
[46:29] content content and we going
[46:36] [Music]
[46:38] assign the content of
[46:46] this. Okay. So
[46:48] [Music]
[46:50] maybe we have undefined
[46:59] and does the style here comes the styles come from here which is a bit annoying.
[47:13] [Music]
[47:16] So, should we just init with nothing and then do an update? Does that
[47:32] work? I'm not sure. Who doesn't look good?
[47:43] Yeah, it's because it's updated, but I need to remember how it works
[48:07] out. Come on.
[48:18] Um. Oh yeah. You see I don't render the editor unless until that stuff
[48:27] is loaded and I load the content from index
[48:35] DB. All right. And each time the store change I do an init which is the same.
[48:40] So let's put this to undefined
[48:48] and load it here. We're going to have a fade and uh no we're going to keep it like that.
[49:02] And here in the editor we will add a
[49:10] fade we will allow undefined.
[49:17] And here we do if non noulish content
[49:27] then like this with a fade
[49:37] effect. Okay. So let's start again. Tell your
[49:45] story. All right. And if we reload, we have it. Not
[49:55] bad. Super. Super. Super super. All right.
[50:15] So okay. And uh one more thing or one final
[50:24] thing is here in the cloud.
[50:30] All right. All right.
[50:34] So I want to know when it's busy or not.
[50:42] So here we have the cloud component is this component here.
[50:51] Right?
[50:55] So here I had that sink sinks but
[51:01] [Music]
[51:06] actually which is nice which is nice in it pending.
[51:16] Now we have a bit two times the same things. We has wizard breezy. And what does that do?
[51:31] It returns
[51:38] if the metadata or content is
[51:52] busy. Okay.
[51:57] Ital but we don't really
[52:03] have the notion of error. So maybe that would be
[52:14] interested maybe like to
[52:22] have busy or either.
[52:31] Okay.
[52:34] [Music]
[52:48] And oh, because we stopped the timer.
[52:51] So, so I think it's important that we we stop the timer in progress
[53:00] [Music]
[53:02] folds. Okay.
[53:07] So, we going to move this one
[53:14] here. And we're going to put this one there.
[53:22] And here we
[53:26] [Music]
[53:30] going. I think I will remove that sync store
[53:38] or rather rename this wizard buzzy in sync store because I like the name.
[53:54] Okay. So, what do we did? We see we add that.
[54:03] Okay. So, let's make things a bit cleaner. We going to have like a
[54:13] type sync which what did we add? We said we
[54:30] add Okay. And here is going to be this which is cool.
[54:37] And then here we're going to have for each of those
[54:48] uh two seconds sorry.
[54:51] Um so we send error and we say there is an error for that worker ID. So here we
[54:59] going to also keep this and
[55:08] I don't know why it's called start stop. So instead we going to do something like that doesn't matter.
[55:22] So here where is the sync store? We going to delete this one.
[55:36] And here we're going to rename this one in sync store.
[55:44] Okay. And now let me check what we
[55:55] have. Come on. Uh somewhere we had on message or something.
[56:04] No. Yeah. So, if I get busy but I don't get busy. What do I
[56:17] have? Yeah. Busy error eidle. Okay. So, if we get busy, I'm going to going to name it busy.
[56:28] We're going to name it idle and we're going to name it uh
[56:36] error. Okay. And writeable, right? So here it's
[56:45] idle e per default and when this one kicks in. So busy it's busy.
[56:55] It's idle. And here we also going to have
[57:04] error. Okay. Error there. And here in this busy and
[57:15] error. Okay. T. That's good. And then in
[57:21] uh few we have few component to update sync
[57:31] store I guess sync sync sync yeah that's
[57:39] this so
[57:51] Think sync edit sync store. Let's call it sync
[57:59] store. Why not? And this is
[58:05] sync store data. And this
[58:11] is sync store and user. So why do we use this one if it's dirty?
[58:23] Okay. So let's do a
[58:35] store and we're going to have uh sync 30. Let's call it like that. And
[58:45] here we have sync store.
[58:50] And here we have sync store dot content dot
[58:59] equals busy sync store metadata is busy. Okay.
[59:12] And here we have this
[59:22] right. And uh where do we have another issue
[59:29] here? It's the same. So sync and here finally we have the sync store.
[59:44] So, okay. Okay. Let's do it like that. We're going to need to refine,
[59:52] but let's just do it on content right now. And I will refine that offline. So
[59:58] if error blah blah blah and here it's going to be
[1:00:06] no here that's going to be busy. And we do the same here.
[1:00:25] And here we still have the label. All right. So just to check out I still have
[1:00:32] does not export sync.
[1:00:42] What where worker service?
[1:00:56] Uh it's because it's sync store. Okay. So
[1:01:11] now at least I try.
[1:01:14] So let's uh
[1:01:26] just so idle and idle we have content that is busy and
[1:01:34] syncs but somehow it doesn't change. Ah yeah
[1:01:41] because the sync label should be derived I
[1:01:50] guess. Yeah you see now it works and now we can have like a nice animation that pops ups when stuff is
[1:02:00] happening which is nice. Cool. All right. So that's it for today.
[1:02:09] Thanks for having joined the call. Um, next week we're going to continue to iterate on this, but yeah, we are
[1:02:16] actually not too far away, but for the addition and then what we're going to need is of course later we're going to
[1:02:24] need the publishing because what we are writing should be called the HTML page,
[1:02:31] right? Okie dokie. Enjoy your week. See
