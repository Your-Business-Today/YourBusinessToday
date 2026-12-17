---
videoId: 7hPR7KxqvFU
title: Sign It Like OISY: Add Signer Support to a Wallet
streamed: Streamed live on 31 Mar 2025
url: https://www.youtube.com/watch?v=7hPR7KxqvFU
---
[0:03] Hey everybody, welcome in this new episode of Juno
[0:09] live. I hope you are all well. Started well the week and ready for some more
[0:18] development which turned out this week that it won't work out. Yeah. So
[0:26] basically I prepared yesterday today's episode and I noticed that the outcome actually has a an issue or would require
[0:36] some more work. Anyway, so I propose that we iterate we do as if it would
[0:43] work and along the way I explain why ultimately the solution we wanted to build cannot work.
[0:53] Right. Great.
[0:56] So as a reminder last uh few episode we we're
[1:04] building that swap right where we where we do we are in the app and we
[1:12] as the permission blah blah blah and last week we said all right so instead
[1:18] of using the oy wallet we can try to build the same ser within Juno and make the Juno wallet
[1:26] become the signer. And we were almost finished. There was two more calls and it's what we need to adjust today and
[1:35] what actually not going to work. All right.
[1:38] So, let me gear up and start all the stuff we need. So, here I'm
[1:47] launching the emulator, the Juno console. Here I'm
[1:53] launching the DAB client and here I'm launching the sudo wallet
[2:01] right maybe yes
[2:10] so if I sign in in the app we have developed uh last uh few weeks
[2:22] Right. So that's the flow we accept, right? It's like E, I have a canister that has
[2:29] 19 cycles and I want to make a top up with Oy. So I connect
[2:37] my Sudis wallet here. I accept the permission. I made a bit of styling this weekend.
[2:46] It's really shiny. And here I want to top up with four and I approve. And then it goes it
[2:55] all flow where we approve the back end and then the back end does the stuff and blah blah blah. And if I refresh here, I
[3:03] guess I have 20c, right? So that worked well. And now we said, okay, we want to do the same stuff with the juna wallet.
[3:12] So last week we added Juno here and we started adding the signer root in the
[3:19] Juno console here. I did a bit of design this weekend. So here I can sign in and you see it's the same like here.
[3:31] No, I going to accept the permission. So that's new. I made a bit of styling again. Refresh. And if I approve I end
[3:40] up is the same floor here. And what I added this weekend is the fact
[3:48] that Juno respond with two account. And I going to select the second one because the second one as ICP and now we're
[3:56] going to land on the issue. So let's say I want to make that approval. Same
[4:05] flow here. You see up it failed. It says the sender must match the owner of the signer. So what's happening here?
[4:20] The o wallet serer library that we are using
[4:27] to add the signer capabilities to Juno. actually throw that exception that says approval blah blah the sender must
[4:35] match the signer. So if I look um I have the code here that is check it
[4:43] out. So we're going to search in the in the source
[4:48] code. So what's happening it's here it says throw this error and when does it
[4:58] throw this error is when here you see so in the serer
[5:05] service there is an assert sender function and this is called when it prepares the consent
[5:12] message and basically what he says he says if the one that request test that
[5:21] call is not the owner of the account that is targeted through an error
[5:29] and while potentially I can maybe let's say okay I make a for the library and I remove that
[5:37] check the thing is like on Juno we are not using the
[5:46] identity that is derived saved in the platform when we sign in because that's not the wallet of the
[5:54] developer. The wallet of the developer is the mission control. That's a smart contract and it's done that way because
[6:02] the developer has the control over the wallet and me the provider of Juno has no control of
[6:11] it while to some extension I have some control on the signing in.
[6:21] So if even we would change this that will not work
[6:28] because if we look at here my
[6:34] wallet you see here my wallet ID is not the same
[6:42] as yeah as my developer ID. It's like um I think we have that in the
[6:50] architecture somewhere. So my developer ID is here.
[6:58] But as a developer, my wallet is my mission control here. So even if we would approve and execute the the
[7:08] call, we would need to be here. So yeah, long story short, that cannot work. So one way
[7:17] would be to implement something where I derive an inert just for the transaction
[7:24] base blah blah blah or within the wallet we implement kind
[7:32] of the same IPI as the approval but that would mean
[7:39] that every client that want the approve has to do that. Yeah. Long story short, it's so much work and maybe not
[7:48] something we want right now. Anyway, what I suggest is since now
[7:55] I have in this mask added the two accounts, we continue
[8:03] to build with the first. We just do the adjustment so that it has
[8:10] ICP and Then in that way we see oh you can fully
[8:18] implement assigner and we keep that for uh as a draft for later in the future
[8:24] where we implement it right okay so if everybody is agree what I
[8:31] going to do first is I will transfer ICP to my developer ID that way
[8:40] we can work locally, right? All
[8:50] right. Another thing I've transferred some ICP, but here I see less, but I that's not a wallet on in June. So,
[8:59] let's uh retry here.
[9:10] Let's retry. All right. So, here we see we got we have some. And now if I do that, I
[9:18] will have or at least I hope I should have another error. Yes. Or I don't have an error. I
[9:27] have nothing because here now we are
[9:35] effectively requesting the approval and here we are there
[9:45] right we have not yet implemented the the UI so of course if the UI is not
[9:53] implemented then yeah nothing is displayed clever when I want. Um, so let's do
[10:03] that. And I'm not going to reimplement the wheel. What I will do is I will look
[10:11] at O source code and I assume that there should no I don't assume I have implemented it
[10:19] myself. I know there there is a there is
[10:26] um ser there is like a ser consent message
[10:31] right and when T7 is
[10:38] triggered it display a loader or it displays the consent message
[10:47] right if We where can I do that? Yeah. All right.
[10:58] So, let's do that in uh Juno in the front end
[11:09] application component signer. We're gonna even create the same name. That way we're
[11:18] really on the same path. All right. And I
[11:27] will take this like that. Here we are to do.
[11:37] And I will remove this because we're going to do that. All right. So I've changed that
[11:47] this weekend which means that we are now using the same store strategy as uh as
[11:55] um as oy but we will change this because I'm using B5.
[12:06] So like this we just got some states which basically the same right
[12:15] but I don't know just my machine that is slow which is good I guess. All right and what do we do here?
[12:28] Here we are. All right. And actually you see
[12:38] it's where it's wrong. So here we need a derived because we get this
[12:46] from the payload that comes here. So we going to do this.
[12:55] So if noneish and the payload is result
[13:02] then I'm not sure. Oh yeah it's a store otherwise undefined.
[13:13] Okay. hell. What does it says?
[13:33] It's really hard to work sometimes with this super zoom screen.
[13:45] So, ah yes. So, here it's going to be approve. All
[13:54] right. Great. So now let's do the same for
[14:03] reject and let's do the same for consent info. All right there.
[14:12] Okay. Then here that's a state for sure. And here we have another
[14:25] state. All right. Then that's going to be the same.
[14:31] So when we going to see that and e we need an error message. So right now I just going to do that.
[14:39] So toast error text and we will just print this
[14:51] as such.
[14:56] No, let's stay the same. And ah here it's interesting. So when the payload kicks in, we want to do something with the payload.
[15:07] So for context this is like a there is a bit of logic but it's a
[15:14] store context and in the store context it listens to
[15:22] the message precided by the client. You see for example here we have signer
[15:29] register consent message and if the consens message receive it push that in the store. So in the component we can
[15:37] hook on the store. So when the store kicks in we want to dispatch the
[15:45] information. So that's why that
[15:55] [Music]
[15:56] invol like that. All right. And then that's a
[16:03] text and that's the be the same I
[16:12] guess. What does it do? Yes. So here we going to do a text is there. Okay. So what we're
[16:21] going to do is derived and we put that in
[16:31] it. All right. And then on approve that's the same as before to do
[16:38] error. Take this like this t with a
[16:47] todo and so same
[17:00] same all right so what's happened so far is here I take
[17:06] the store context I derive the approval, the reject that are the function that we
[17:13] should manually call if the user says approve or reject and the consent info is what we want to display and when we
[17:21] get something we just do a bit of um splitting the information and here there is a
[17:29] loading because we take the consent message. All right.
[17:36] So if we go back to our application
[17:47] t so now here I should display a todo ah no not yet because
[18:01] um signer consent and
[18:07] message. Yeah, you see we have it right.
[18:20] So, okay. If it's loading, we want to display something. So, let's do
[18:29] that. when the consent message is
[18:39] loading. We want to display a text. So what we going to display? We can use this component here
[18:49] that just display a spinner and a text. And
[18:55] here just put that like this so that we know All right.
[19:04] So, yeah, we don't see much, I guess, at this point.
[19:13] But if it's fast locally, I don't think we necessarily going to see
[19:23] something. Yeah. You see here, we see we we saw briefly the loading, right? All right. And once the consent message is
[19:32] loaded, we split it, which is
[19:39] nice. We add a form with the title. Why
[19:49] not? Right. I going to take the field option for a smooth uh for smooth
[19:56] display. And am I using tital ear? I don't think
[20:06] so. I think no.
[20:13] So, let's just see what's happening. and E prevent default doesn't exist anymore
[20:22] in uh in in spelt v5. So what we have to do we have to do that and here we have to
[20:30] event and here we have to prevent default like
[20:36] that. Ah you see we have it motor is another address to nice.
[20:47] Okay. So, that's the tug. Okay.
[21:00] And I guess what did I do here? Yeah, I don't have a tail per say.
[21:08] I think what we do, let's just do a for now. And then
[21:16] what they do is the content or they what ID ah we display the origin. So we want
[21:25] to do the same. So I think I have that component already. Yes. So we can take this. I
[21:35] added this this weekend. So it's really important to display the origin because otherwise the user can be tricky you
[21:42] know like if you don't display what where it comes from like
[21:50] you can you really trust the the request if you if you don't know where it comes from and
[21:59] then ah display warning tuck back.
[22:09] Okay. Ah, yeah, I see. Okay. So, that's something really specific. It's
[22:19] because the serer if we target
[22:27] uh a ledger that does not support IC21 the the serer library will try to
[22:36] generate the message on the fly. So it's important to show the user why. And by
[22:43] the way, ICFC 21, I guess it's interesting to know what it
[22:53] is. Here we go. So, ICRC 21 is the standard that
[23:05] defines what messages or response or consent
[23:12] message. Yeah. Or what API a target canister should expose to provide those consent message because again we don't
[23:20] want the code to go through automatically. It's always defined as that a
[23:27] client request something then the signer display the consent message then the user approve a project but only if they
[23:35] approve then the calls happens and the consent message to be trustable must come from the target canister with an
[23:43] update call because that way it's a consent message that has been certified. So when
[23:50] the user read it, they can have trust in it. All right. So that was there. I hope
[23:59] my explanation makes sense because I I did them quite quickly. So yeah. So blah blah blah. We going to
[24:12] make interface and we're going to transform this into
[24:19] Yeah, maybe I can update O afterwards because we are no O has now been negated
[24:26] to SWB5. So what we do here is basically yeah I could potentially reject that and the same here. So that's
[24:35] a derived that's a nice
[24:41] exercise. All right. And uh we want to have a warning. So I think I should have a component for that now.
[24:58] Warning. So I have a component called warning I think in Juno
[25:04] here right and just take a text. So we will use
[25:11] that text and just to test it I will put it outside here and where was
[25:19] I here we're going to force the display of that warning.
[25:27] So you see here I would have a warning.
[25:30] Of course it doesn't look good because I don't display text blah blah blah but here we would have a warning just in
[25:36] case. All right. And uh that warning again happen only if the IC the consent
[25:46] message is generated for a ledger that does not implement consent message yet. So, it's really it's really
[25:55] specific and uh yeah, nice. No, the markdown
[26:02] uh do I have a markdown renderer? I don't think I have
[26:10] one in Juno. I have a JSON renderer, but yeah, I don't have
[26:19] markdown. All right, so we're gonna skip that. We just going to this. Let's
[26:28] [Music]
[26:30] do something like that
[26:38] too. Let's go mark down. And here we add an article code.
[26:51] And here we pass the content. And yeah, something like that, right?
[27:00] It's not going to be beautiful, but or it's not even beautiful at home. I think I should have something
[27:09] better. Warning code. No, JSON code. What do I use?
[27:21] Does that do the trick? JSON code. What does it take?
[27:31] JSON. Let's see. Maybe. Oh, yeah. For now, that will do.
[27:41] So, and here that's the message that we get. Of course, we should make that a bit more beautiful. And finally, we need
[27:49] the buttons to approve or reject the message, right?
[27:55] So, I guess I had two buttons. So, we're going to do the same. I take this
[28:04] and I going to put those. So,
[28:12] huh. If I click reject blah blah blah, if not defined, it's an error.
[28:17] Otherwise, it calls the reject that was
[28:26] derived from the payload and if I
[28:34] approve then it will effectively do the call.
[28:40] Right? So here now I should have two buttons reject and approve. All right.
[28:45] Going to reject
[28:57] Okay. Where is it? What happens? Why?
[29:03] Why again?
[29:12] So connection
[29:22] 20. What did I did wrong? Let's check. Let's debug this. So
[29:34] does it means that this text here remains undefined.
[30:10] What if he is my uh
[30:22] Oh, am I is it closing all the time my
[30:30] uh my stuff here? It's annoying. All right. Maybe we don't come
[30:38] in. Yeah, of course. If we don't come in it, then it it works a bit less uh less well.
[30:48] So, so we just going to check that we indeed comes
[31:04] here. Yes.
[31:06] And uh we also want to check that we comes E down. All right.
[31:19] So let's try
[31:30] again. All right. So we have markdown and defined payload. Then we have the payload. We recite you see loading. Then
[31:39] we received it with result with the consent info that is provided by the
[31:46] targeted canister. But we don't come back to payload to markdown. So this
[31:53] means that this derived text does not work. So it does not work because
[32:01] display message
[32:08] because V5 I don't know let's uh put a
[32:15] display message here to see if we set the
[32:23] value it's maybe because maybe because it's encapsulated in a function and I should use an
[32:30] effect can be So
[32:50] again, what what What? What?
[33:02] What? So, consent info. Wait. Ah, no.
[33:11] Sorry.
[33:13] What did I write some code here for some reason? Yeah, I'm drawing.
[33:25] So what? So consent info message. What do we have here? You should have.
[33:39] Okay. What? All right.
[33:56] It's a bit
[34:07] [Music]
[34:10] weird. So here we have undefined and undefined
[34:30] Interesting. Yeah, especially when it when it reloads, it works. So, I don't believe there is much
[34:38] uh not really a big issue. It's just a bit annoying to debug since every time we have to retry.
[34:46] But let's see that. All right.
[34:52] So we have the payload but the consent
[35:02] in ah you see why.
[35:08] So basically my error is
[35:18] that here I'm using consent info but I start the hook with payload.
[35:25] So it's that derive here happens after the payload.
[35:33] So here in that function that spelled V5 stuff if we derive if we run the effect
[35:39] only on it we should we cannot assume that the the the derive has been done.
[35:45] It's interesting. So it means that
[35:53] here I basically have to do that I think. And is that consentive for use elsewhere?
[36:02] If not, ah, it's here. All right.
[36:12] So, it's a bit annoying. Uh, let's do
[36:25] that. Not consent info, right?
[36:30] And we do that from
[36:39] the I guess.
[36:43] Yeah. Yeah. For those hate double. So here we're going
[36:52] to do this. All right. But then I need the
[36:58] types of the payload. And the payload is of type
[37:07] this. All right. And the consent info is of type
[37:14] that. So here we going to do. You know what? I think I'm even more
[37:23] dumb than that. I think here I forgot to derive. So we can
[37:29] assume it's Yeah, we cannot assume that I know what I'm
[37:37] doing. All right. So now it should work. Yeah. Oh my
[37:48] gosh, that was a small typo, but a nice one. Um, all right. So, it just because it was a state, so it was assigned once
[37:57] and not derived. So, that's why actually I do not have to reinvent the wheel.
[38:07] Yes. All right. So, we have our consent info and we have all the button that are ready. So I just going
[38:16] to format the code. We
[38:22] will do that and then when I going to approve it will effectively run the
[38:28] code. So I guess that what do we do in noisy? I guess we issue an animation.
[38:35] Right. So right. So what this component do is
[38:43] it show an animation when it's processing and when it's finished it either say ah everything went all right or oh no it didn't work. Okay. So we're
[38:52] going to do the same and then we are finished.
[39:03] So message. All right.
[39:08] And let's create a signal canister here.
[39:17] So let's go and here we do the same as before. I take the
[39:24] code and there is no particular properties here. So that's the same as
[39:34] before. I take this toast dot
[39:45] error, right? Oh, we have some det.
[39:49] That's nice. Okay. Yeah, we need to change
[39:56] this. It's the same as before.
[40:03] like that. All right. And we are
[40:12] good. So, no. Come on. Text. Ah.
[40:34] And uh yes and now what we want to do if the status. So when
[40:43] uh what does the serer library
[40:51] do when a cool canister is running here is you register that and
[41:01] basically the serer will emit call the prompt the first time say ah it's running then it calls the prompt
[41:08] a second times with oh it went out or it no it went out it it was okay or it was not okay. So
[41:18] that's why here we can just listen on the status.
[41:37] So error. Okay.
[41:41] And I will take the same paragraph stuff that we are before this one.
[41:51] And we're going to do let's do that consent
[41:59] message and here we will
[42:07] say executing code right and we're not going to be really fancy. Do I have a fade here?
[42:20] Ah, not even. That would be nice to have one. So, I think here I should have a fade somewhere.
[42:31] Yes. So, let's do just minimal
[42:41] success and otherwise error.
[42:51] And um yeah, I guess that's a Nikico and we
[43:02] don't need that. So let's try it. So if it works fine now when I going to
[43:11] approve it should display executing and after it executed it should have success. So I approve.
[43:22] Ah yeah it worked out but I forgot I did the same mistakes as before is I forgot
[43:29] to use the new component uh cold canister. Right.
[43:36] So, let's try
[43:45] again. Homes
[43:56] cut. All right. Reject. I want to be sure to have it clean again. Ready? Executing.
[44:07] Success. Bada boom. And if we assert the cycles just to be sure that indeed it works out.
[44:15] Here we have 32.
[44:19] So we top up with four. Here we have a concept
[44:30] message and success. And go here 36. Woohoo. All right.
[44:41] So that would be for that solution that does not work.
[44:51] So I will a bit summarize what we implemented right.
[45:02] So to add the signer capacities to an app like the Juno console or Juno wallet, you install that library called
[45:11] definity oy wallet signer. When you have that
[45:17] signer, either you go for the same implementation as in Oy where you
[45:26] have a store and in that store you create a context and then you kind of have like a you you add some logic in it.
[45:37] Otherwise, you just declare the serer somewhere in your app. If you want to work locally, you
[45:44] need to pass a host with the replica address. And you need to implement a
[45:52] disconnect. By the way, in addition to disconnect, I implemented that
[46:01] yesterday. No, you implemented disconnect block.
[46:06] Then you have to register what is called in that library prompt. And in prompt is just like you
[46:14] have to register callbacks because when the signer becomes a message from the message it defers the responsibility of
[46:24] treating that message to your D. So you have to handle the request for permission which
[46:32] is say can I view your account? Can I do this?
[46:37] the request for accounts which is the one that we use when here it's called
[46:44] then it give that list of account right and then you have to implement
[46:52] consent message which is the one that we have implemented today that displays a title and a content so that
[47:01] is the message that the user is supposed to and to acknowledge or not. And finally, you
[47:10] have a last prompt which is the call canister which allows you to implement
[47:17] an animation and a success message or an error. And once you have that, you have
[47:24] your serer that is implemented. Right?
[47:29] So I will keep the branch as a draft because on one way maybe I will bump
[47:36] cell V5 in O but also at some points we will implement it in
[47:45] the Juno wallet 2. I just need to figure out how I want to deal with the fact that
[47:52] the wallet of the developer is mission control. And
[48:00] before we actually finish what we started last few weeks, the ECP to cycle
[48:08] swap, I propose that next week you jump in the call and we actually have a look to the new secret
[48:17] projects Putnik that have been developed last few weeks and we going to actually rewrite what we have really quickly what
[48:26] we have done last few weeks. with stuputics. So a big chunk of code with change and that would that going to be a
[48:34] nice sneak peek. All right. So, as always, if you have question, ping me anytime.
