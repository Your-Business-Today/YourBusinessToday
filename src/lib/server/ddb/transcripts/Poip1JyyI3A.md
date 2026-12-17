---
videoId: Poip1JyyI3A
title: Sign It Like OISY: Add Signer Support to a Wallet
streamed: Streamed live on 24 Mar 2025
url: https://www.youtube.com/watch?v=Poip1JyyI3A
---
[0:03] Hi everybody. I hope everything is all right on your hand and that you have as always a great
[0:13] start of the week and thanks for joining this new episode of Juno live.
[0:23] Um yeah so in previous episode or last few
[0:29] weeks we have built um nice CP to cycle
[0:37] sudor swap features and for that features
[0:43] we used what is called the serer standard which basically consists of being able
[0:52] from an application to open a wallet and from that wallet being able
[1:00] to communicate with the application that started it. So there is like a communication between
[1:08] those two window and be enabled then to request something that needs to be
[1:14] granted in the wallet. And in that case here we used an approve and then when the approve was made we implemented that
[1:23] swap and then in the swap we extended ICP blah blah blah and all this stuff.
[1:28] So basically we focused on the client part
[1:35] last few weeks again and this will already work out. I mean we could ship
[1:43] the the solution in production and we use and that's super but uh since there
[1:50] is also kind of like some sort of learning feature in this series and also
[1:59] because ultimately that's something I think that would be cool to add to Juno.
[2:04] I saw that now that we have implemented the client part we can implement the other side like implementing the ser
[2:12] part and we can implement that in Juno and my idea is
[2:20] that you know here in our application here I think it's
[2:27] cycle.watch watch. So, let me zoom out of the ways. Here we have connect wallet, I
[2:38] think we call that. And here we have. So, my idea is that here we can
[2:47] have Juno. Here we're going to add another recon, but that here we have also Juno. That would be kind of kind of um kind of fun.
[2:59] So yeah.
[3:04] Um why not? So um I going to do maybe I already have like an icon here which is nice.
[3:17] So yes, this way it's going to be even a bit more clear what we want to do. Juno
[3:26] here. So here we're going to juno. Maybe, maybe not.
[3:35] Yes. So yeah, the idea is that here we have Juno. So here it would open a window and so on and so on. And here we would open.
[3:48] So basically what we want to do is we want to implement the same features. The volume is a bit low. All
[3:56] right, I going to top it up. Let me know if it's better. Thanks for uh for
[4:02] singing in. So yeah, we're not going to reinvent the wheel. I'm not going to reimplement
[4:11] everything from scratch. We going to implement the same features as in Zuno means using the same library because
[4:19] when Juno implemented the ser compatibilities
[4:27] we build that features in the library which can be reused by everyone. So even you if you have a wallet you can add the same function to your app.
[4:41] So let's check out this library which is called Aussie wallet
[4:47] signer. I think I already spoke about it and yeah it has two parts. It has a
[4:56] clearon but what's interesting us today is the usage in a wallet and it's called
[5:03] a serer because that library receive a message and the user approve it or not and when
[5:12] it approve it it signs the message and it transmit it to the IC
[5:19] right okay and basically the serer has a few steps There is like an
[5:27] initialization the disconnection register some prompt we're going to see that and
[5:35] approving consent message blah blah blah till going to the call and my idea is
[5:42] that we go through all this step right I hope it's a bit kind of clear
[5:52] so if we Have a look to what we just did here. Here we have connect ID. So we want to have a connect
[6:01] juno button. So we're going to add connect
[6:12] juno and here it's I'm in the I'm in this application. So I want to register a client.
[6:23] So you see like each wallet has a URL.
[6:26] So for example, o use oe.com and Juno is console.juno.bu. So here we're just
[6:34] going to work locally and locally my juno console work on
[6:42] 5173. So what I going to do is here I going to change the port.
[6:49] Okay. Right. And the rest of the logic will be the same actually because
[6:56] getting the permission and so on and so on standardized. So what we can do is here I will
[7:03] actually create a function connect that takes an as parameter. Let's do that.
[7:14] This way we can actually
[7:22] do a connect this and
[7:29] for we can do that. All right. So now if I go in
[7:37] the application here, you see we will have a 404 because that URL does not exist
[7:45] yet in this application. So what we should do is create a new route.
[7:55] Okay, so far so good. I hope so. So what we do is in
[8:01] Juno in the front end of Juno in the root uh we have I have various template and
[8:11] so we going to take a standalone template and we're going to call it sign. I think we can use the same uh same pattern.
[8:25] This is not required in our case. We going to need a layout page.
[8:32] That's correct. So I will copy this one here. So what do we have? Children a
[8:42] color. We can I can review that another day. And here I have a title and so on.
[8:50] So I can review that another day. And let's cut the
[9:00] page to do implement signer. So at this point here now you see we have a page
[9:09] right and this come from the layout. So I will change that for
[9:16] now and we're going to call it sign. All
[9:23] right, not too bad. So if we have a look at the let's let's have a look at the at
[9:32] the real implementation of of oy. If I go for example to
[9:39] Kong and here I click connect, you see here you
[9:45] have a a splash, right? because you are not signing it and here it's going to be it's where we currently stand.
[9:55] Okay.
[9:57] And yeah, so let's connect
[10:03] wallet wallet. I think I have that. All
[10:11] right. So far so good. I hope now we going to need to implement a sign
[10:21] in button because of course if the user is not sign in nothing should happen and if the user is signing in then then we are agree to uh use the wallet.
[10:31] So let's have a look here.
[10:39] So that's really particular to the to the code of uh of the Juno console.
[10:45] [Music]
[10:47] Um we don't have those. So we're just going to put a guard at the
[11:01] top. Right. And
[11:15] Yes. And if we are not signing in, we going to
[11:23] ask the user to sign in. So here I just going to copy what we have for signing in with the CLI. Right?
[11:38] So, okay. So, what does he says now? It says sign in to set up blah blah blah.
[11:45] So, we need to change the sentence. So, let's clone what they say
[11:52] here. What they say say Oh, it's funny. There isn't like really
[12:02] a call to action to explain what we're going to do. All right.
[12:08] So, we're just going to use this one for now.
[12:14] So, access your Juno wallet. All right.
[12:19] So, that's where we stand. And then if I click sign in here, I
[12:27] can sign in in my wallet. And because I'm signing in, I don't have text. No, it's it's empty, right? All right.
[12:40] So, let's continue. If we have a look
[12:47] here, you see we have a mission control guard. So I will take this
[12:56] one and put it here. So what does this do? That's again really particular to
[13:05] uh to um to the Juno console.
[13:11] So and here we have hello world blah blah.
[13:19] So basically it's in Juno you know like
[13:28] your wallet is a smart contract the canister but it's also the one that
[13:34] orchestrate all your work and this one that mission control is the same as the
[13:43] wallet and every time you sign in then Juno knows nothing else than
[13:50] just the match between your unique anonymous user ID and your mission
[13:58] control. So that guard just ensures that the pair has been done and that your mission control has been loaded. That's
[14:05] why here there is a guard for that. And once we have signing
[14:13] in here we would be able to become to start doing stuff basically right.
[14:23] So if we go back to the
[14:32] library. All right. So first to get started we have to install that because we have set up the page now and we can
[14:40] start uh we can start actually implementing those sor capabilities.
[14:47] So that's uh the juno console and here I going to install that library.
[15:04] What I going to do next is the following. When I use oy here,
[15:13] you see that I have the same mechanism where I should sign in and then stuff happen. So we're going
[15:23] to see all that one is working out. All right. So this one is
[15:38] here. Okay. Oh, right.
[15:46] So you see we don't have those guard and so on and so on. But the interesting part here is that we have a serer object
[15:56] and the serer is either connected or disconnected right or in it or
[16:03] disconnected. And if we have if we check out the documentation we see that's the step
[16:09] one. Once the application is ready, what you have to do is to sign to init the
[16:17] object with the owner and the owner. Oh, that's going to be a
[16:27] fun one. The owner is the one that can
[16:35] approve message. Okay. So, basically it's the one that has signed
[16:42] in. So, we going to take this
[16:49] on and yes. And what we going to do is here so that we do not start like a big mess.
[17:00] What I propose is that we create a new folder here.
[17:08] in our components that we call for example
[17:21] ser instead of just having all the code at the root and so on I propose that we
[17:29] put that like in a loader or guard what do we call
[17:37] that. Yeah, it's not important at this point, but let's call it uh let's call it gu. Why
[17:46] not? Does it do something if it's initialized or not? Not really, right?
[17:53] Okay. Loader. So I create a component like sor
[18:02] loader and in that component I will basically copy the same code and just
[18:08] have the children. So interface probes children
[18:17] snippet that's five stuff right. So
[18:24] lets Oops. Right like that. I
[18:32] think here import this one. All right. And here we add a render
[18:40] to render the children that we pass to it. And what we're going to do is we're
[18:48] going to declare that state
[18:58] Okay, actually this one will be called ser. Let's call it just signer.
[19:07] And in this ser we add the same effect because I think I should use the same term.
[19:20] So I guess I have the contrary or not signed in. So if we are not signed
[19:29] in, we force the signer to disconnect. If for some reason I I guess
[19:37] it's more a guard than anything else.
[19:45] If for some reason
[20:00] the my machine need much more. I need to invest. All right. If for some reason
[20:09] the identity is null, we disconnect to and then if everything is
[20:17] fine, we initialize. And here we can pass a property to um I think it's
[20:26] called yeah if we develop locally we can we can pass a property with the local replica developer environment so
[20:36] that we don't eat mainet right so I guess I probably have something
[20:43] somewhere
[20:58] Yeah. So what do we have here up constant?
[21:10] No. Oh yeah.
[21:15] this one. Seriously, I don't Ah, yeah, I'm not going to do that. But
[21:23] uh someday I should uh avoid having like the same
[21:30] uh same address replicated 20 times, right? So, let's just art code. Okay.
[21:42] And now what we going to do is here we going to load our
[21:53] signer. Uh yes and here we can implement the
[22:01] field. So if I have a look here not going to look good I guess but
[22:11] what did he say? Yes you see here we have we can implement the feature. Okay it doesn't look good but you know where we stand.
[22:19] So if we give a try here I think that if I click this I should already have you see we already have that part.
[22:31] Uh I don't know if I sign out we have the same uh the same experience right like if
[22:39] I click Juno then access your wallet then I sign
[22:48] in and I'm in you see and we already have that part where it's the same size and so on and it reacts to it and if
[22:57] everything is fine here you see we we we have no error.
[23:03] So, okay. You you may maybe it doesn't maybe it's doing nothing, but I like to think that it works and it just like no
[23:11] errors in the console. All right.
[23:17] So, we have an object, we have initialized and so on. The disconnection
[23:23] we have done that since here we are disconnecting when the
[23:32] authentication change. Basically we are listening to the authentication and disconnecting when
[23:38] needed. And then here we come to um let's say a bit an opinionated part
[23:47] of the library so that the library can be used to hand it up.
[23:55] So if we if we have a look to um to the flow
[24:03] like really in a in a let's let's just
[24:11] draw like really from a eye level not going too much in in data and so on. Right?
[24:21] So if we have a client,
[24:32] right, actually that's a DP, but uh
[24:37] yeah, let's put it client and we have the wallet.
[24:48] So what we what it what we do in our scenario is this one
[24:56] open the wallet when I click and
[25:03] then we seen the wallet. Oh no we're going to do it like this. Here we have internet identity.
[25:17] So what we do is we sign in and when the sign in is good it come
[25:24] backs here and when it come backs here then this one tells the client I'm ready.
[25:32] Okay. And then the client can can automate or not the process but the next step is
[25:40] like requesting the accounts. But before being able to request the account, that one should request some
[25:49] permission. So basically here what you going to do? You're going to request permission, right?
[26:00] And our wallet is using a library. It's
[26:10] like we have an app, we have a library and basically all those things that happening here is on led by the library
[26:18] but the library needs to kind of also discuss with the wallet, right? So
[26:26] because it get the message and because it get the message you do something in the wallet, you come back and so on and so on.
[26:35] So to make this happen the library as a mechanism of prompt I
[26:44] don't know if it's the the best name but it's we call it like that and you register prompt. So basically
[26:53] what you do as a consumer you say I want to register a call
[27:00] back for this type of message and when this type of message you basically the library going to run a
[27:10] call back and then when the call back is done then it moves on. It's kind of like registering a showstopper which
[27:17] require and something in the wallet right? Okay. Hope hope it's kind of clear.
[27:26] So I think we can we can try that.
[27:32] So if we go to this one, we're going to have the permission,
[27:40] right? So that's the the the the first step.
[27:46] So let's
[27:47] [Music]
[27:49] uh let's implement something like that. All right.
[27:55] So where we add the serer where is
[28:04] it I use the same conf permission. Let's use the same
[28:11] wording sign confirmation. All right.
[28:30] And okay.
[28:33] and E we're going to have the sign
[28:43] confirm permission right. So I guess that should
[28:56] be right. We have confirm permission which is nice.
[29:00] But we in that confirm permission if we want to do something
[29:08] we we need the signer right I mean we cannot do anything if we
[29:15] don't have this one.
[29:21] [Music]
[29:30] So So what we going to do is in Oy wallet to to clean up this
[29:41] part. I've made a context. Oh, let's call it permission.
[29:46] It's nice actually. Um but here I will keep it slim. So I just going to pass
[29:53] down and up the the
[30:01] serer right
[30:08] and I think that I don't even need to put that in the we're going to do that differently
[30:16] here. We're going to we not going to pass any children I
[30:25] think and here we put the signer permission right
[30:39] and since the gu since it's guarded above Yeah.
[30:48] And here inside this one, we're going to create props. Let's see. I'm not sure if we if
[30:57] we want to have it always define it or not. So, let's just put it like that for
[31:10] now. All right. And here we pass the sign. Nice. Okay.
[31:22] Then what we have to do? What we have to do? Ah, you see it's the same same same logic. So it's
[31:29] nice. So what we have to do? We have to register an effect.
[31:40] Yeah, I think I we can copy that.
[31:45] So that's really nice. So what it does
[32:00] it's going to do this one in a bit.
[32:08] What we're going to do is if we have a ser object, we want to register a call back
[32:15] for the request permission. That means that if a client adapt communicate with the junal wallet and ask the wallet for
[32:24] permission, we want this payload to start. And here I
[32:33] just imported some types that are exposed by the library. So nothing particular to do. But what we want to do
[32:41] is we want to save the payload that we get. So to do
[32:50] that we going to define those. All right. So what do we get?
[33:03] We get scope and we get permission confirmation.
[33:15] That's right. Okay. So what do we get?
[33:21] Confirm is
[33:22] [Music]
[33:24] actually a function something like that.
[33:30] I think that here you just pass approve or deny. So basically what you do
[33:38] is when this kicks you display something to the user with a button approve or deny and if it
[33:46] approve you click confirm approve or you do confirm disapprove and the scope
[33:54] is the list of permission that the client wants because there are different permission and right now the
[34:03] permission supported are asking the wallet to provide the list of
[34:11] accounts and asking the wallet if the client is allowed to submit some call that should be forwarded to the IC.
[34:25] All right, I hope it's kind of clear until now that we have those two, I think we can
[34:33] implement the reset. Yes,
[34:43] which here. which makes those
[34:52] two back to to to to their to nothing.
[34:58] All right.
[35:00] So I think here we can implement the request but we going to do
[35:10] that. I think I want if we when we ask the permission here you see okay log
[35:22] out when we ask the permission here. Yeah, of course I already have the
[35:33] permission. So So it's not a good uh good example. So let's put that here.
[35:50] In this example when I ask for the permission I can select a subset like
[35:57] here I will be prompted for permission and here you see I can select if I want just to accept the
[36:04] account or just the call canister but that's more like like a kind of like really
[36:12] test test environment. If we have a look at what's
[36:19] my myity here if I really connect O
[36:30] here maybe maybe not. Yes. So if I connect OC here
[36:53] You see, I'm not ask about about selecting the permission.
[36:59] I'm just asking ah that's the permission. Do you want to approve it or not? It's kind of it's a bit in in any case if you
[37:09] accept you're going to need both. You know, you're going to need the wallet address and you're going to need to approve. So, yeah, maybe maybe we maybe
[37:18] we we use this pattern. All right.
[37:25] So, let's see what we do in noisy. Nice. So what we do is there is a
[37:35] form and then in the
[37:37] [Music]
[37:42] form we have this and this is the request account permission. All right.
[37:52] And those are the scopes. Yeah. I will I will do that another day. I see.
[38:01] So let's just take that. So we're going to take a form which I
[38:09] put here. All right.
[38:14] And I going to put this if is important because if we don't have a scope, we don't
[38:22] want to display any request. Okay. So here that's just to be
[38:31] a bit fancy and here. So if we have some
[38:39] scopes, we have this I don't that blah. So
[38:47] wait just going to decloud on submit.
[38:56] Right.
[39:02] And let's just list the scope.
[39:12] Okay. And we're not going to have as I say, let's skip that and we just display
[39:19] the the request. So if we go back to our
[39:26] test when I click Juno here if I sign in you see here now I have
[39:33] already the the request for the permission. So basically this one here is asking to the wallet if we want to
[39:41] accept accounts and callister. But yeah I don't have the the the call to action now. So let's implement those. And here
[39:50] I think that's a bit better here. So here we have two button. We
[39:56] have on click reject blah blah blah submit. So on reject going to be
[40:06] this I think I like I like I like this solution. Ah
[40:13] please there is a a small comment. Okay, let's uh let's take this piece of code
[40:21] here and uh let's try that. So, what do we
[40:28] have on approve going to be our form
[40:33] submit? So let's put that if and call
[40:41] that on what ah wait yeah of course see
[40:54] inside and let's have a look so when I will approve what it going to
[41:02] do is If there is no function to approve the message, I mean, yeah, it's possible.
[41:14] So, we going to show an error to do error.
[41:22] Yes. So, let's do that.
[41:36] So what I going to do because I don't have the the message I will just pass this as a
[41:45] text right and we can have a look later we don't have an error but if the call
[41:54] back here has provided us a confirm we can confirm.
[41:59] So what's scopes? So let's have a look what
[42:07] scopes scopes is the IC
[42:14] scope. Yes. Okay. And in our case I guess the scopes is E. What do we say?
[42:27] uh scope is pos. Okay. So for simplicity reason what we're going to do is this
[42:35] might review it. And here what we going to do is since we approve all the
[42:42] permission we map over those that were requested and we say we accept those.
[42:50] Okay. And the confirm again is the call back that we get. So we could just say okay we approve everything and then we
[42:58] reset because we go to the next step. If we ignore again
[43:07] if the confirm is not set we're going to throw an error. Otherwise what we do is we
[43:16] confirm nothing. And here you see there is like a a an explanation. Basically
[43:22] what we want to do is we don't want to reject all the permission and then next time the the the user comes to the
[43:30] wallet they are blocked because they rejected the permission and it's over for a week. What we want to do
[43:37] is basically I don't with when the user reject it basically says I reject for
[43:45] now basically and that's why it said empty and then reset. So yeah. All right.
[43:53] So I guess I use toolbar. Is it possible? Yes. Yes. Yes.
[44:01] Yes. Something like that. We want. Okay.
[44:08] And so here we want on reject.
[44:19] And oh, what were
[44:21] [Music]
[44:24] the what were the call to action that we use here? Oh, no. That I have What was it? I don't remember.
[44:38] No. Am I ask again? No, I guess. No. Yeah.
[44:45] So for now we do have project I guess no. So we going to say project
[44:55] and I don't have approve ne so I close
[45:05] this doesn't look too bad. So what we do is we click here and no. Ah you see we have it.
[45:16] So we can reject or approve the request for permission. It's really great.
[45:28] So again here nothing happens. We just going to assume that it works out.
[45:38] and we're going to implement the next step that way we will be one step further here and that would be enough for
[45:47] today. So once we get the permission so in that case here we answer it
[45:56] with approve or reject right assuming we approve. If we approve
[46:06] then the client here will request the
[46:15] account. Yes. And it will request the accounts because in the permission one of the permission was can I list the
[46:23] accounts and so since we answer yes you can list the accounts then we do request accounts. So I guess you understand a bit
[46:31] now how it works. So since we want to answer the accounts the same
[46:38] we going to have like a prompt that is trigger red when trigger red you answer
[46:44] blah blah blah. So what's it called in
[46:51] uh this in o we call that signs which is nice. So let's do the same here.
[47:06] sign your accounts. All right. And yeah, here it's really like all the time the same stuff.
[47:16] So blah blah blah, right?
[47:32] like this. And here in the serer, we're going to have ser
[47:39] [Music]
[47:44] accounts and in the accounts.
[47:50] So that's a good point. So yeah, sorry.
[47:55] I was I was thinking is actually you see if if I look at that component here, I don't have uh anything yet. I just have a slot.
[48:08] If I look at the implementation in the demo here, if I go
[48:15] to confirm accounts, yeah, I got like a small animation, but I don't have anything particular nether.
[48:25] That's because in all those wallets right now we just have one account
[48:31] and so so the the wallet answer automatically but technically in the
[48:38] future for example in noisy if he noisy someday there is multiple accounts maybe you will be prompted and then it
[48:47] will open the window and then in the window say okay you have the right to see this account and that account but not the other account which can be like
[48:54] uh uh I think a interesting use case I hope
[49:05] so let's check the let's take this one so it's
[49:12] the same we have an approve a reset and a
[49:17] [Music]
[49:19] register okay so let's do
[49:28] Okay. So, we got the signer. We have a state that is the
[49:35] request. All right. When everything is fine, we reset to null and then we say the same stuff.
[49:44] Is the serer uh does the signer exist? No. Then we reset. is the signer exist. Then we
[49:53] register a prompt that should answer to the accounts and when we get
[50:01] prompted we want to set the payload and here as I said we just want to answer
[50:08] all the time. So what we do
[50:15] is we take this one and we
[50:22] register an effect and this going to be a bit different in our case and this is for
[50:32] the the animation. Yeah, maybe we can have that.
[50:37] I mean it doesn't doesn't have to have it.
[50:43] So going to explain in a bit. Here we are feed right. So I can take this one
[50:50] here as well and this one.
[51:06] So in this particular use case, the account is the same ID as the user ID,
[51:15] right? But that's not the case in in in the Juno wallet. In the Juno wallet, the ID is the mission control is the wallet, right?
[51:27] So, we should not answer with the identity. What we want
[51:36] is the mission control ID. And that's why at the top, you remember like 30 minutes ago or something, we added this
[51:44] squad here for the for the mission control. So, what we going
[51:50] to do is we're going to use that one. I think it's the one I use
[51:59] everywhere. Is it possible? Technically, we can even
[52:09] You know what? We We going to even pass it down that way. That way we know that we have it.
[52:18] So, let's put it here there. But then I it needs
[52:27] that in the serer. So that's more like a pattern on a singy that something related to the the implementation,
[52:36] right? So here we pass the mission control ID that we're going to pass to this one. And
[52:45] then at the root
[52:55] level right so at the root level here I think we can probably do the same things. Yes, something like that.
[53:07] So here because we know it going to be loaded when we are here we can add this one it's kind of like more for
[53:16] TypeScript that for other thing and here we can add mission control ID
[53:22] equals this one. So this one guard the mission control to be loaded. Maybe maybe not.
[53:44] All right. If it's loaded then here it's never new. It's more for TypeScript. And here we have the mission control. We
[53:52] pass it here. And then we pass it to the accounts. And here we know that it's defined. So here we can remove that part
[54:01] which is nice. And here it accept the text. So we can have mission control ID
[54:09] which is type of principal dot to text. Okay. And we don't have a sub account right now.
[54:21] So if everything goes fine here when I
[54:30] connect of course it doesn't goes fine.
[54:36] Ah all right let's check
[54:46] that. Oh yeah, I had like a because there is auto reload the it was trying to use Juno but with the O
[54:54] and blah blah. But you see here we already have like the the response here which is a
[55:01] [Music]
[55:03] GUI 4. And if I go in my mission control you see that's the
[55:10] one cool. So I think that's going to be it for today. But you see we are already like in a phase where if I close
[55:18] everything like really we have like the whole flow already where all right so I sign in in this tab
[55:27] with my account and then at some point I say oh I want to top up my canister here and to top up my canister I want to use
[55:35] the junior wallet. So it opens the Juno wallet and here I can sign in with my account. So that's my wallet and then
[55:44] you're going to say okay do you want to grant the permission to that DAB to read the accounts in cool calendar and say
[55:51] yes I'm agree and then it already pass the account and the the
[55:59] balance yeah right so that's it for today next week we
[56:06] continue with the two remaining part of the flow which is display displaying a consent message.
[56:17] So it's like the the message that you show to the user in the wallet before they approve or reject the effective
[56:25] code and then the effective code. So it's two more prompts and we already have the Juno wallet with
[56:33] the signer standard. All right. So thanks for attending. I hope the the volume was
[56:41] better later. And um as always, ping me if there is anything and enjoy your week. Bye-bye.
