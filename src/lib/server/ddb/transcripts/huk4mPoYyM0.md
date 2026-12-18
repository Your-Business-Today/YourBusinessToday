---
videoId: huk4mPoYyM0
title: Mission Sputnik continues! 🛰️
streamed: Streamed live on 14 Apr 2025
url: https://www.youtube.com/watch?v=huk4mPoYyM0
---
[0:04] Hi everybody, how are you? I hope you have a nice start of the
[0:12] week if you had a weekend and uh welcome in this
[0:19] 34th episode of Journal Live.
[0:26] Um today we continue converting our serverless function for our ICP2 cycle swap from Rust to TypeScript.
[0:41] But before doing that, I was thinking that we can set up or refine the setup
[0:50] for the new local development environment because I don't know if you
[0:58] saw that I published it yesterday. I actually finished
[1:05] converting all the all that migration I did from having like an environment where you have a
[1:13] predefined satellites to an environment where you have like really like a production like
[1:20] um setup. So I shared a bit the why and this kind of things yesterday in a in a
[1:26] blog post and I also published the the the CLI, the plugins, the docker image and so on. And I
[1:35] also totally reorked the the section about the local development here on the
[1:42] website with a bit what you get in which image and what you don't get. added few tweaks, a bit of
[1:50] screenshots and I also added a new reference page where if you go to emulator you have
[1:58] Skyab which is the one that contains everything with a bit of conf configuration also you find where to
[2:05] find the console and you also got the satellites one which is like
[2:12] the one we knew right ultimately I hope to merge the the config iguration in
[2:19] both and a bit of infrastructure here. So yeah, a bit of talk but let's
[2:27] apply it.
[2:31] So if I should not have closed that was a
[2:40] mistake. This one I can close. So here is just our uh it's our wallet. We're going to need
[2:48] it but just going to keep it open. So here I start
[2:57] [Music]
[2:59] um the local emulator
[3:08] and here I start the front end. All right.
[3:25] So, as I said before, we were connecting automatically to a satellite that was
[3:33] automatically deployed and that was that
[3:41] ID here. But now we want to be able to use to or to have the same uh same flow
[3:49] as in production. So what we do is we go to the
[3:58] console, I sign in, right? And let's say we're going to
[4:05] create a new satellite. We're going to we're going to start from uh from um from scratch. So
[4:17] uh let's call it demo channel live sky
[4:25] labab and you see now here there is a new step
[4:31] and that's just for local dev. When you do that locally, it will automatically add a controller for
[4:40] that satellites for your emulator. And that cannot happen in production. That would not work anyway. And I also wrote
[4:47] some tests so that it never happen in production. But doing so our emulator now will be able to do
[4:57] the upgrade for example of our code because if we want to use serverless function we also want to upgrade. And if
[5:04] you go to setup you see here it created that um that uh controller and give a
[5:14] profile. By the way, if that's not documented, but just so that you know, you can actually query
[5:22] the admin server that is spin in the in the container to see what are the
[5:30] identities that the email letter is using. Okay. So there is one for the ledger or the mter for the ledger and
[5:37] that's the one that is used within the the container to orchestrat all those uh
[5:44] those satellites and module and so on.
[5:49] Right? So at that point we have a satellites.
[5:57] Now we need to tell our uh local environment that we
[6:05] want to work with that uh satellite. So what I going to do is I will start that because I going to change the the
[6:14] configuration and in cycle.watch watch. First, I'll start
[6:23] by converting this one to TypeScript because why
[6:29] not? And here what I will do is I will add this satellites as development.
[6:42] Right? So that way we know that when you loal with npm rundev that's the one that
[6:48] we want to use and I will remove this configuration because know
[6:57] that we don't use the auto deployed um
[7:04] satellites we have to do that manually in the console and last but not least in the docker
[7:11] compose Actually, we're not going to use for our container that def file, but we just
[7:21] going to switch to the production one. All right, I think we are good. Let me just
[7:30] check. I prepared that earlier today to be sure. I think that should
[7:36] do. Let me to be sure. There is no go config whatsoever.
[7:45] So let's start the emulator and I start watch so that we have like the live reload for our
[7:53] serless function that we are about to write and likewise I will restart
[8:04] the front end to be sure that we got the local environment
[8:21] Right. Okay.
[8:25] So, here we are here. And if I sign in now, I think I will have an error
[8:32] because I don't have created the the the collection in the data store yet.
[8:38] if it connects to the right satellite. Wait, let's uh start with a fresh pro cache.
[8:59] Yes, you see it tells that those collection does not exist yet
[9:06] in this satellite. So we can go on and we will define all those
[9:19] collection right here. Let's go there to the data store. And what do we need? We
[9:25] [Music]
[9:27] want bookkeeping which is solely accessible
[9:35] by controllers. We want this one that is managed.
[9:43] This one that is also manage and
[9:52] sorry this one and this one too. Right. In the
[10:00] future I want to have all those definition also in the config file. That way we can basically repeat and repeat
[10:08] the deployment of those uh those satellites. can be even handy if you have like multiple project
[10:16] right and let's observe canister so that's my controller and I will change
[10:23] to this one which I will run to observe
[10:30] it this way we know next week which one is it and here I will
[10:37] add the controller So that's particular to our test, right?
[10:49] And all right. And you see we have that um that that setup.
[11:03] So yeah. Oh, cool.
[11:13] All right.
[11:15] And now just to be sure that our serverless function also eat the the right um satellites.
[11:30] What we can do is here I will add a console log
[11:43] um our satellite ID and here what I call I call ID that's
[11:51] a function that is exposed by the Juno function
[11:57] ECCA and to text. All right. And if everything works well, this one should
[12:05] notice that there is a new version like with a debounce of 10 seconds.
[12:33] Maybe I should go to 5 seconds, but yeah, I'm not sure. And then it upgrades. And because the emulator is
[12:40] already controller, that should go through without issue, I hope. Yes, you
[12:47] see. So now if we do the
[13:02] test Oh, I inverted the port. Yeah, I'm really I'm really stupid.
[13:14] So, so this one is five and this one now
[13:25] is that. So, we have
[13:33] no So, we want What do we want? We want four, right?
[13:40] Four.
[13:42] So, five. And somewhere I should have this, I guess. This, right? And we want
[13:50] to go to four. Okay. So,
[14:03] again, I sign in the wallet.
[14:09] Okay. So, close that. Do it again. All
[14:18] right. We'll get some ICP. And here I should really implement like a a refresh or something.
[14:30] Okay. And here we do a request.
[14:36] So if we go to our and yeah you see here
[14:43] B2 us and if we go here it's
[14:50] uh B2 US and if we reload here assuming is able to load the version or it doesn't.
[15:03] Okay, maybe I got a small bug there. Ah, yeah, maybe I got a small
[15:13] bug. But you see now I have the version here. So 0010 is
[15:22] probably the version I have here. You
[15:33] see and those are the dependencies. So that's new
[15:40] like every module deployed on uh that will be part of the next release but every module deployed on Juno now gets
[15:49] like a kind of like a small package JSON attached as public data with really few
[15:58] information that describes what are the version and what are the dependencies
[16:04] and that's handdy because then in the console or in the CLI I it's possible to
[16:12] to define what features is available or not but we can also imagine that in the future for example instead of having
[16:19] Juno build satellites we have a Juno build core and if you just have core you don't have data store and storage and
[16:26] function oh yeah so basically that you have just a canister management app that
[16:33] would be possible to handle any canister or maybe someone does a particular feature I
[16:42] don't know like someone want to add like a SQL database to a to a let's call it template so in that case you will have
[16:50] juno builds satelli junob buildild blah blah blah as a dependency which is kind of
[16:58] nice and u yeah no I forgot the other things I wanted to tell but yeah basically it's
[17:06] what I Um ah yeah right. So here you see we have version 10 because it takes the app
[17:15] by default but uh let me show you something what you
[17:24] can do is if I remember correctly here you can add a tuno special tag. I think
[17:32] I'm function and here I can
[17:41] specify let's say demo whatever. So of course I need
[17:49] to compile and it needs to notice that there is a change. But if
[17:56] I'm if that's correct I think it will use like when it builds it will find that version and use it to pass it to
[18:05] the to the builder and then you get like your specific version for your u for your function. So you
[18:13] can you can specify something. You can also have your package JSON directly in your satellites folder if you prefer. I
[18:22] think and I remember that's something I should document.
[18:51] page to explain how to define a custom dev
[18:58] version when building a serverless function in host or JavaScript.
[19:08] But yeah, by the way, in rest just the version in cargo tunnel.
[19:15] Um, all right. So, let me refresh here. It's a bit slow. That's really
[19:23] weird, but yeah, I guess it is what it is. Oh, again I got a bug. That's also possible.
[19:35] Oh, maybe I got a bug. That's possible.
[19:38] I will review that I guess. And um yeah, so it's still not
[19:49] released. So something I need to do. And beside that
[19:58] um yeah one things to note is because of this
[20:06] the where have that
[20:09] [Music]
[20:13] the the field build version and version won't be needed anymore in the in the satellite. So we can remove those. So, we not going to rush.
[20:26] But yeah, like my wifi is terrible
[20:33] here. Yeah. Anyway, so
[20:41] yeah. This is the way I guess. All right. So, I guess we are fine with that.
[20:50] That's uh just the port the port and stuff.
[20:57] And what I going to do is I will let's continue here.
[21:06] So where are we? Last week we added this assert wallet balance so that
[21:14] when a query is made it checks the what balance it is.
[21:20] So if we know have a look to what we are
[21:34] writing. So we are assert wallet balance. So now the next step is to transfer from wallet to the satellite.
[21:44] So let's do that. I can remove
[21:51] this. All right. Okay. So what do we need? We need the two
[21:59] account. That's going to be again some from account here. like that but
[22:08] we're going to check so we have a transfer ICP from wallet so that's a
[22:14] function what it is it's the function that ah yeah because we had the approved
[22:21] so now we need to do the transfer from so let's implement that transfer
[22:30] from so in ledger IC we have RC balance off right so now We want to make ICRC
[22:39] transfer from. So export cost ICRC
[22:46] transfer from and what it takes the ledger ID. Yes.
[22:54] And the from account. Okay.
[23:03] So any returns we are we going to check that later. All right.
[23:14] So ledger from account. So we know that let's start
[23:25] easy. All right. So except that this one is called from
[23:32] account and we have to account and the amount to account and the amount and the amount.
[23:43] Do we have that here?
[23:46] Yes. The amount is a big
[23:52] int. Okay. And we have also the fee. Did we pass the fee here?
[24:00] Yes, we did.
[24:03] Likewise. All right. Okay. Okay.
[24:11] So, we going to need the transform arguments.
[24:18] So like we discussed last week, we need those types that are not
[24:28] exposed by candid which is annoying
[24:36] but what it needs right now. So I go to Juno GS. No, I go to ICGS.
[24:48] and I go to the ICRC
[24:55] ledger and we go into
[25:01] the types here. So we need we want to do a transfer
[25:09] from this one. This means that we need transfer from arg and transfer from result. So transfer from
[25:29] ar and IC right. Yeah. Ah, but because I
[25:37] took the types I guess from the ledger I see that also those that's why I got sub
[25:44] account with a capital A and not a lower one IC
[25:54] transfer from no same same all right what change
[26:04] here it's CRC token tokens. All right.
[26:10] Um and we need time stamp time st which is this one. All right. Okay. So not too bad.
[26:22] And what I say we need also the result to decode the result. So we add the
[26:28] result here. So the result will be as a robot
[26:36] index or the error. I love to to copy so much code
[26:44] that's so that's so sustainable anyway. So we are good here I guess. All right.
[26:54] So this means that we can actually implement the call.
[27:07] Okay, we call the ledger, right?
[27:16] And we call the method ICRC2 transfer from All
[27:24] right. And as argument we need to pass those transform arcs. So here. So that means that we need to build those.
[27:33] Right.
[27:35] So we need also we need also the interface here.
[27:49] And do I want to reimplement the wheel? A good
[27:59] question. Let's
[28:01] [Music]
[28:06] um it's not exposed. Oh, sorry. I'm I'm I'm just thinking if I if I want to copy the
[28:13] types or if I want to install the library and then kind of fake it. But yeah, at this point just maybe
[28:22] let's just copy. Um so here in Ledger 2 we have
[28:36] trans. It's really annoying.
[28:40] Let's try like
[28:58] that. All right. And here then what we do is we call it arcs I guess. Yes.
[29:09] box and here. Oh, I like that. All right. So,
[29:17] here we're going to import
[29:26] from but not the types. We go in disture here. Okay.
[29:40] And what does it say
[29:50] types? And then here I use this one like that. All right. And so on. Here we can
[29:59] define the type. So finally amount. What do we
[30:06] have? Amount from.
[30:10] So from is the from account does it. Then we have the two which is the
[30:20] two account. Not too bad. Then we have the credited time which I had set
[30:30] to empty. The fee we going to what does it
[30:38] expect? It expect a fee like this. So here we're going to use
[30:44] the our utility to convert n to those ar things.
[30:53] So fe and since I already have it then we can do like that to have empty memo I
[31:00] think we do nothing as well and spender account we also did spend sub account sorry all
[31:10] right so here we have that and then the result will be
[31:18] this but we saw that The result
[31:29] type result type is transform result.
[31:32] Yes. So here transform. So we do the same
[31:41] t. So here we do
[31:49] promise there. All right. And that should
[31:55] convert I guess I hope our transfer from that we had in R. So since we have it
[32:04] here now we can write the services because why did we do that? We did a
[32:12] service because we mapped the error.
[32:21] Interesting. But do we need that here?
[32:24] I'm not sure because it will throw an error
[32:31] anyway. So yeah, I mean we can do it just to to to keep the
[32:40] the same patterns but yeah I mean yeah yeah yes yes yes let's
[32:47] do that. So and it was called transfer recipe from wallet.
[32:56] So transferp from wallet like that. And
[33:03] here we're going to do
[33:18] with like this. Right.
[33:25] We can. All right, let's do
[33:43] that. All right. And then we return the Ah, there was void. Nice. Okay. So,
[33:51] let's Okay. And then uh it means that in the
[34:00] main stuff here we can do the call.
[34:09] So we need all those stuff. Tuck tuck. I guess ledger from account.
[34:20] from account request amount.
[34:24] Yeah. So request amount fee and we also need
[34:32] the two account and then we should be
[34:38] good. Maybe maybe not. So how do we do an account like this?
[34:48] So like that like this to account and two account and to account
[34:58] is where are we? Ah we want to transfer to ourself.
[35:05] Okay. So the ID is the
[35:12] satellite principle and this one gives a principle. Not too
[35:20] bad, right? And uh did we add a check somewhere
[35:33] that Okay, that's interesting.
[35:38] So maybe let's implement also that check uh to see if uh if the balance is uh is transparent.
[35:53] So we going to call the
[36:02] balance but for the two account a
[36:18] the balance of the satellites,
[36:27] right? And I think that he also did that. All
[36:33] right. Okay. So maybe just for a first
[36:42] test, I just going to put that here.
[36:52] before and we print the balance before, right? Before
[36:59] balance. Yes, just as a test. All right.
[37:09] So, yeah, should just wait that it picks the next build.
[37:25] All
[37:39] right. Yeah, you see it was super slow, but it's here with our demo version here.
[37:51] Nice. Really? Where? Why? Why it took so long? Right. And please here it's not written demo
[38:02] anymore. Anyway, um
[38:10] so we're good here. So let's try again.
[38:24] All right. So what does it do? So before balance was zero then we
[38:32] did the the transfer from it succeeded and now the balance of the silate
[38:39] is this one. Of course we don't see it in the in this one.
[38:50] very interesting and yeah you see we have the cycles and
[38:58] so on but we don't have like the the value ICP all right but it worked it out if we
[39:07] do it one more time back so 0.1 ICP
[39:20] Yeah, we had once we have 0.15 and now we have 0.25.
[39:27] So it works well. Cool, cool, cool, cool, cool, cool, cool, cool, cool, cool.
[39:33] So remove this and I will what do I commit?
[39:42] So I change here ah it's ledger. Okay. So here we I
[39:50] will just so ledger
[39:58] ICRC depend what what is it called?
[40:06] Um and here then we commit our
[40:16] uh transfer from. All right.
[40:32] No. All right. So, not too bad,
[40:41] right? Then what happened? So, we had transfer from. Ah, yeah. All
[40:50] right. So, let's do this one. So we want to keep an internal track of
[40:58] the transfer ICP like having a boot keeping if something goes wrong so that we can track and know if something
[41:09] happen. I just forgot to show you something really cool.
[41:17] Since now I will go back to to the things but since now that the local development use
[41:25] the satellites that we have here the cool stuff is now right we define our data here. So here we can see what we
[41:34] have done today. You see like here that's one of the last one but we can also go to the function and see all those print out that we do.
[41:47] Yeah, it works automatically and that's kind of it's kind of cool. I don't know.
[41:53] So, in my opinion, right? So, yeah.
[42:00] Nice. All right. So, let's do this one. This one is an easy
[42:11] one. We want to keep track. So, that's easy. save ICP. We put that in a bookkeeping
[42:20] service. I don't know why I could. Okay, let's let's use the
[42:26] same same structure. And here we have export this t.
[42:38] Do we get a key and that's a promise void to and
[42:47] here we're going to call it save ICB transfer it
[42:54] and all right we want to define our uh our data but actually because we are
[43:02] using TypeScript I guess we already we don't have that type come on. No, we don't have it.
[43:12] Funny. We have the settings. We have the services and blah blah blah. Data store request request data, but we don't have
[43:21] it. Well, so let's add it. Interface bookkeeping data. And in bookkeeping, we have a
[43:30] status. I'm not going to use any because I'm not a big fan. So I will just use
[43:39] submitted or failed. I'm not a mean fan like uh in in JavaScript. So like this.
[43:51] So if I go back here, we create our data.
[43:57] So con you know, I will copy that. That will be easier.
[44:09] All right. So, con book data bookkeeping
[44:19] data status transfer transfer from D.
[44:30] Ah, I'm Yeah, I'm stupid. I copied the wrong type. So, we have transfer from
[44:40] Don. What's better in like this? No, in types swap f. Okay. So, we
[44:50] have transfer from them. All right.
[44:57] Then because there is that mechanism of encoding or decoding, we should encode our data. So that's going to be an easy
[45:05] one. Encode do data. And that's going to be data.
[45:13] All right. And then we need to prepare the document update. So since it's a
[45:21] brand new document I think
[45:28] yeah set doc which is exposed by other function right so here we need
[45:38] data then that's it because all those old field are optional and we don't provide a version because that's the very first
[45:46] one and finally we going uh save this in the data store.
[45:55] So key collection bookkeeping for
[46:02] bookkeeping and we want a caller that's going to be
[46:08] ourselves. That way we act as a manager.
[46:16] And we need the dock. And voila.
[46:26] Voila. So if we go to the
[46:33] text, just going to pass the key if we have it somewhere. No.
[46:48] So context to the user
[46:56] just okay. All right.
[47:02] So let's deploy. Maybe maybe not.
[47:44] All right.
[47:48] So,
[48:04] boom. All right. I don't I didn't put a console log. So, let's go check in our
[48:11] database. We have a bookkeeping now. And we see that's the first version transfer from don and that's the the that's the ID right.
[48:24] So h I need to add a copy button for the ID. That would be nice or put the ID. Yeah. But here.
[48:34] Yeah. Anyway, so if we go in the request Yeah, we have it. But I mean just to be
[48:43] sure. Yes, that's our request that we just did. Time matches. So it's nice. So
[48:51] yeah, works fine. All right.
[49:01] So bookkeeping and uh do we still have a step to do? I
[49:15] guess. Oh, actually two steps.
[49:26] Yeah. Yeah. I think Yeah. Let's see. I'm not sure. Maybe I I will do that next
[49:33] week or either I do it or we do it together. But I mean it's going to be basically the same
[49:41] like the only difference is that here it's an ICP transfer not an IC. So yeah
[49:50] maybe we can do that together but fundamentally speaking it
[49:56] will be the same uh same stuff. It's like preparing the type and having to do
[50:04] those
[50:04] [Music]
[50:06] um that conversion that uh that that is annoying and that we should definitely
[50:13] solve that on the on the future. But the rest is just using call
[50:20] where you pass the target the method your list of arguments with stuples. You give the result for
[50:29] decoding and that's it. All right.
[50:34] So I guess that's it for today because I don't want to start doing those two that going to take some
[50:45] time. If you have any question as always ping me anytime. And uh thanks for having me join and enjoy your day. Bye bye.
