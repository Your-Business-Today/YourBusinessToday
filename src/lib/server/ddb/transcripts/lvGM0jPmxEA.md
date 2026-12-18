---
videoId: lvGM0jPmxEA
title: Passkeys Authentication Is Here
streamed: Streamed live on 8 Sept 2025
url: https://www.youtube.com/watch?v=lvGM0jPmxEA
---
[0:02] Hey everybody, how are you? I hope you have a good start of the week and sorry
[0:08] for the few minute late. I had like some technical issue with npm podman and so
[0:15] on. But I think we should be good to go through this new episode of Juno live if
[0:24] uh the live stream starts. Yes. So last week I've published a new way to
[0:34] sign in for your apps. So now you can use pass keys in addition to internet identity and uh NFID.
[0:47] So I wanted to show how you can implement those new
[0:56] way to sign in or it works explain a bit it works underneath too maybe and yeah this kind of things.
[1:06] So if there is no other question I will go ahead and
[1:15] here I have a Juno template that had a bit of issue to downgrade but it's like the let's say
[1:24] the previous Juno template that
[1:30] only contains the sign in with two right okay so let's say it's our application
[1:38] our application works blah blah blah but now we want to add pass key to this uh
[1:44] new um to our application, right? So, I'm not
[1:52] sure if it's documented, but I guess to be clear,
[2:02] there are some breaking change and some deprecation because since we were there, I also cleaned a bit the uh
[2:12] the the IPI, right? So what we're going to do, we going to first upgrade the dependencies.
[2:20] All right. So I want to do that cleanly.
[2:22] So I going to remove what I have of Juno in my application.
[2:35] So we want to remove the config. I don't we don't think we need to remove the plugin but I just going to do it since
[2:44] we are here and then I will remove
[2:53] the core here the warnings here as expected it's
[3:00] because I I faked the the the Don't I I prepared a downgrade to
[3:09] upgrade right now kind of. All right. So we install the latest version of core which should be to something.
[3:24] Yes. To something. And we reinstalled the config and stuff.
[3:35] All right.
[3:39] Now I going to try to build because as I told you there are some breaking changes. So let's try to build.
[3:49] And it works which is surprising but let's see.
[4:00] All right. So if I try to sign in with internet identity here, I
[4:09] accept that it won't work. You see there is an error. That's because as I told you, we clean up a bit the API and
[4:19] because now there is this new basi features that is an addition. there wasn't really like um
[4:28] I mean to some extent why having internet identity as the default and not the other. So
[4:35] now when you use the sign-in function that comes from the core, you have to specify what
[4:44] uh what provider. And in the past, we used to do that through an object. But now
[4:52] it's a bit like the the same approach as with uh with other configs. For example, if I want internet
[5:00] here, I just going to have internet and in the object here I would have like
[5:07] option for example the what can I what do I have? I have the option and in the option I can say
[5:15] yeah I want I don't know I don't want this feature for example which is doesn't exist anymore and know
[5:23] if this works I can sign in again with internet
[5:31] before going to Pasi maybe two other things that are listed here in this
[5:39] uh explanation you also find that in the blog post that announced it
[5:45] here. But there are some there was a change in the sign out.
[5:54] So if we sign out here, which I just did,
[6:01] the library will automatically reload the screen because it's kind of like we discussed that
[6:10] briefly on on um on um on discord and we thought that's maybe like a common
[6:17] common things that framework do or pop because it clear the state and so on. So
[6:23] just to show you
[6:29] we are signing out. All right. So when I sign out now
[6:38] I expect the console lock to be printed and then reload and then the console lock should disappear. So here you see
[6:46] it disappeared. So if you don't want that automatic
[6:53] window reload, what you can do is as an option you can pass window reload and
[7:00] set it to false. And if you do that you see there is no reload. Okay.
[7:11] And um one tiny thing it's like a soft deprecation. We used to use o subscribes
[7:20] to get the call back that always provide you the user if it's logged in or not logged in and so on and so on. And um
[7:29] for consistency with what's done in other by other cloud provider. This was
[7:36] renamed to on old state change. So you can just rename it. There is no rush.
[7:43] I'm not going to delete that soon. But um just so that you know.
[7:50] All right. So let's go to the pass key.
[8:02] Okay. So maybe before we start or
[8:09] should we implement it and I show you or should I? Yeah, let's do that. So
[8:21] unlike internet or NFID and so on to implement pass keys we need actually two
[8:28] action. We need a chat, a sign up, and we need a sign in. That's because
[8:37] when you use the web API for creating and managing pass key, you
[8:46] have one function that is there to create that key and one function that is there to sign. And
[8:55] when you do a sign up, basically you want to create that pass key, then use it to sign the identity that you're
[9:02] going to use on on on Juno and the internet computer. Save that and then use it. And then when you just want to sign in, then you can just retrieve it.
[9:13] So that's why we have both. So let's uh
[9:19] let's add a a create pass key button. So we going to do we have login.
[9:31] So I will do sign up.
[9:41] Where is the pass key sign up? Okay, key sign up. We add that in the screen.
[9:53] And here what we're going to do is like create a new bus key. Okay.
[10:06] And here we going to do sign up
[10:14] maybe with pass key and here instead of sign in we're going to call sign up
[10:23] here and here you see we complain we say ah but you cannot sign up with internet because internet or ID doesn't need that
[10:31] you are always sign in so we're going to take PI Uh, no. I think it's web because that's the technology underneath. All right.
[10:43] So, this right. So, now that I have the button here,
[10:51] you see when I start it will ask me to create
[10:58] a pass key. So this action will basically start or create a pass key. And here you
[11:07] see as a name by default we we we can tweak that it will use the Juno React
[11:15] template example which is the name of the of the of the screen. So
[11:23] now this things here basically comes from uh MDN
[11:32] credential clear. So that's from the web authentication API
[11:42] and basically that create and you give a challenge and so on and that's what's
[11:50] triggers this first screen. Okay. And here you see it's it disappeared. It's because
[12:01] there is like a nort controller to not wait forever. So if you want to tweak that in the option
[12:10] you can add I'm not sure if I added an option actually. Ah maybe not. That's maybe something I can add. I forgot about it.
[12:22] All right. good demo. Anyway, so let's do the create
[12:31] and then once it once it's created, we have the pass key somewhere in our
[12:40] wallet. But we don't have yet the session to interact. Not we don't have yet the identity. That's why we are
[12:48] asking another time to sign and that will sign the the the identity and
[12:55] that's just the first time that we create it. So here I create it
[13:03] and this set up a user and then I'm fine. I can use the application.
[13:08] Right. So to show you what the second try here did a
[13:16] navigation get. So basically navigation create create the pass key in your doies
[13:22] wherever you want and get going to be used to retrieve the information so that
[13:28] we can sign the that public key and if we have a look here.
[13:38] So that's the console the local console right and that's the satellites we are
[13:43] using for the for test you see here that's this one because I did a small
[13:50] demo before uh the before the the stream right okay
[13:59] now we want also to have like um a way to sign in again as I told you
[14:06] it's two step. So what we do is
[14:20] we add a sign in action.
[14:25] Okay. So here we're going to do key sign in.
[14:29] Sign in. This one is the sign in. Sign in as sign in right with web on to. And here we call it sign in.
[14:41] And here we do sign in with your pass key.
[14:49] And if we put that on screen.
[14:56] Now here you see I've got the sign in with my pass key or with your pass key.
[15:01] And when I do that here then I have a list of all the pass key that matches that domain
[15:10] and because yeah I did some test and here we say it took the name. So it was Juno React example.
[15:18] So somewhere I should have yeah you see here we have that Juno example.
[15:23] Here I have the get once and it works. So
[15:34] maybe to show you really in data is briefly how it works. I can show you the library.
[15:43] So what it does is let me find the web provider.
[15:56] So when you sign up
[16:03] here it does one it create the pass key two it create a new delegation for on
[16:12] your client side then we make the call and because you make
[16:20] the call you're going to have to sign that. So that means that it's the second time that you have to accept it on your authenticator and then we save the entry
[16:29] for the user in the satellites and the public key. I I will come back to that and then we are good. We can use that
[16:38] that identity and we can process. We load that we we set everything fine in the in the app as a state and then we
[16:47] can go on and when you sign in what it does is
[16:55] it get the pass key but and then we want to sign a session and to do that
[17:03] we need a public key. That's why when you create the pass key, we will save public key as a public entry in the
[17:12] satellite and then for that credential we get the public key. So just that you know that there is like a public key that is saved
[17:20] somewhere and that's also why when you sign in here
[17:27] it's basically I think it's one more call for you in
[17:34] terms of cost than signing in with internet identity because you have that key that needs to be retrieved.
[17:43] All right. Um so going back to our option
[17:51] we have seen it's it's maybe not the most user friendly to have a Juno React
[17:59] example right so what you can do is
[18:09] in your front end we're going to do it like that in two you can for example have like a
[18:18] con usern name set user name state
[18:26] oops and
[18:34] uh all that work again let me check I just going to copy the code that will be faster
[18:40] [Music]
[18:56] So here we have an input and set username value username.
[19:07] So what what we can do is funny that it's so contrary.
[19:18] Ah it's because I did I I put that in sign in. I should put put that in sign up. My bad.
[19:32] All right. So what we do in signup
[19:41] we add an input field and then in the signup web o option
[19:48] we have a pass key and here we can select the user and say for the user I
[19:56] want the display name which going to be my username here right So
[20:04] here we can do Davidid for example blah blah blah welcome to this new app do you want to create a pass key blah blah blah
[20:12] and what's your nickname and David demo live and you see if I create a new pass key
[20:20] now here you already have it All right.
[20:32] And uh yeah, same then just going
[20:40] this as a marker. If I sign in, you see somewhere ah we have David Juno
[20:49] live right and I can sign with it.
[20:57] All right.
[21:00] Um another interesting things maybe but that's fine tuning is
[21:08] pass keys are scope to a domain. So if you use subdomain for example then by default let's say here that would be
[21:17] hello.word.com then by default you will use that uh to create the pass key. But what you can do
[21:26] is you can set word.com and that will work for the main domain and all the sim
[21:33] domain but it doesn't work on another name like that the same passing not going to work on juno.com or whatever
[21:41] it's really like scopeed to sub and do and if you want to do that here you have the option with app ID
[21:50] where you can specify another ID to do that which is basically the name that we have seen, right?
[22:00] Okay.
[22:02] Another uh maybe goody I would say.
[22:13] Exactly. Yeah, that's correct. So basically instead of going through internet create there a pass key you can
[22:22] just create a pass key on your application directly. That's a good question but as always it's not like
[22:31] there is cons and pros and uh I've tried to document that and we can maybe I'll have a look.
[22:42] All right. Here you see you have choosing a provider. So that's a bit my point of view but yeah
[22:49] let's see. So the advantage of Pasi I think is like
[22:56] with the time people going to start to be used to Pasi. So that will be familiar for them. So they just know that they click they get their face ID.
[23:06] It's also good for the UIX because depending how you put your button on your on your on your uh website then it
[23:15] can be really handy because then it can be maybe just one click or two
[23:24] which is a bit mid annoying I think is the fact that the user has to decide if they want to sign up or sign in because
[23:32] you cannot know in advance If that's an existing user, yeah, you can kind of
[23:41] save in the local storage if they were here before or not. But with the web API, you cannot know that.
[23:51] Then there are two things that to know is like when I create a pass key here because I'm on the Mac it will ask me if
[23:59] I want to save that key in in the Apple wallet. But if I do console then I can
[24:08] also just save that or just create that pass key in my browser. So that means that if someday so let's say I create it
[24:18] in my browser and if someday I in I uninstall the browser then the pass key is not there anymore
[24:25] and that's something you don't have for example internet identity because the pass key is there or is linked with
[24:33] with internet identity you have you have for example you have mechanism to retrieve your your identity where here you don't have
[24:42] and Um, of course. Then if here I create a a a
[24:51] pass key and then my my my private key is saved in in iCloud, then I should trust iCloud on the security. So of
[25:00] course, yeah, exactly. That's the thing is like if you
[25:10] this identity that we created earlier the one like David demonson I created it in the Apple password and that syncs
[25:18] between all my iOS devices and so on. So that's fine should just trust Apple. The
[25:25] thing is different if you don't want to create it in Apple but just want to create it in your Chrome
[25:34] browser or in your Brave and so on. Then internet.
[25:44] It's really a good fit if you want something that is fully decentralized and privacy preserving identity, right?
[25:54] It's also like have a strong uh but it's a bit with pasky but it's also you cannot track anything. You cannot track
[26:01] the user which in terms of UIX is a bit the same.
[26:07] It's like if Pasi has the advantages to remain in your in your front end with identity you have that context
[26:15] switch where you have a model or another app that open and so on and so on. So depends I would say that also outside of the
[26:24] internet computer I would say less people know what's internet
[26:30] is so they have to learn to and uh yeah the fact that is linked to your domain it's a bit like once you
[26:39] know it works it's it's all right but it needs a bit of onboarding while with your pass key you can just put the main domain and then all your subdomain use
[26:48] the same pass And um with NFID it's a bit the same.
[26:52] You have also the context switch and the so on and it's a bit even I would say with due respect less known that
[26:59] internet identity. So that's also another on boarding. So yeah.
[27:12] Yeah. I mean so with internet what I like is that it gives my login cachet
[27:19] some which just pass key. Yeah. I mean,
[27:30] so when you sign in with pass key, what it does is you have a private key and that key is either saved in your browser or is saved
[27:40] in your password manager like Apple password and then your satellite and and
[27:47] so on. Just know a public key and a session. So it's fully anonymized and
[27:53] they don't know who owns that basky or whatever. So in that sense
[28:00] the the anonymity is preserved. It's exactly the same.
[28:06] And uh when it comes to uh to to the friction like I said like I think it's a bit
[28:14] annoying because you have like the sign up and sign in and maybe not all the like I don't think my mom knows the term
[28:23] pass key but my mom knows that she can unlock her phone with her face. So
[28:31] at at some points I think users will be aware of just using phone
[28:37] or fingerprints to unlock things. So yeah I mean at the end of the day the the you don't have to choose you can
[28:45] also implement both I would say like pass key and NFID
[28:52] or PI and internet computer. Yeah whatever you want.
[28:57] Um, one things I wanted to show too is
[29:05] you see there is this different step when you sign in with pass key.
[29:11] Yeah, exactly. Yeah. If they don't have a if the if their doies don't support Pasi, then it's a bit a bummer. Yeah, for sure.
[29:20] Um, yeah, like there there's different steps. So in the in the IPI I added
[29:28] something which I kind of find it's it's kind of handy.
[29:35] So here in the option you have a nonp progress
[29:42] and this callback box uh gives you
[29:52] a sign progress that gives you a step and a state.
[29:57] So here you get a step and a state right
[30:05] and with this step and state you can know what's the status of the
[30:15] of uh of the of the progress and if you want to go a bit fancy so I will copy paste
[30:24] some piece of code that will be faster or no, we going to do it. Yeah, let's do that. So,
[30:43] okay. So, two seconds. So, you got a step here. So, we're going to put that in a state again.
[30:51] Uh, sign up step. Set sign up step.
[31:08] So that's an enum, right?
[31:14] So here we going to save it.
[31:21] And once you got that, you can basically
[31:31] animate your screen. So here I will just remove that like this. All right.
[31:43] Okay. So what it does is when it kicks it give you a step and it give you its state like if it's running if it's if
[31:52] it's uh stop finished or if it's failed and then using that you can use it basically to show on your screen like
[32:00] what are what are the steps. So let's have a look here. If I create ah
[32:08] sorry I need to put that in the div
[32:19] is text dark text white.
[32:26] All right. Okay.
[32:29] And we're going to do a P because that's a bit nicer.
[32:33] And we're going to do Yeah. All right. So,
[32:40] let's try again. Just potato code. But if I create, you see now you say okay cing user credential. So here I create
[32:48] the credential and then you say ah validating user credential
[32:56] and then you get registering user blah blah blah and then you see you can have all the steps
[33:04] that happen. So concretely here it's a bit u it's the it's the
[33:13] create demo app. It's the template that you get when you do uh npm kad juno blah blah blah right so I will start this one
[33:22] because I think I did not touch it and it use the same things
[33:30] all right no
[33:37] it's not a good one let's do that so npm create juno latest latest name and we will have Juno live pass key UI.
[33:50] So I take React demo. Yes. No. No. No.
[33:57] Okay. And I go in it.
[34:01] I install the dependency. I open it at the same times. And just so that we use
[34:08] the same project I will where were we?
[34:16] It's the one that we coded. Yeah. So I take the this one here. This one I close it. And
[34:26] here we have our UI. So I connect to the same demo. All right.
[34:33] So we are good and I start it right.
[34:42] So you see now here we have the same application just a bit more polish pol polished right and
[34:50] sorry more polish. So when I continue here then I can offer the two option either create or use and if I click
[34:59] create then I can a bit polish my UI and say okay it's a new user then I ask the user to
[35:09] to to enter something and then when it create now you see it's a bit it's the same progress things but it's a bit more
[35:19] how you say a bit more user friendly I'm still not sure about the about the
[35:26] the UX UI because I kind of feel like it would be nicer to not have a popup.
[35:34] And uh I plan to um to uh to implement Pasi on the Juno
[35:41] console as well. And I guess there I will try to to to to improve a bit the UI. And then when I once I've got like
[35:49] something that I rather like, I will try to to put that together. But yeah, it's already cool. Like so if you want to
[35:57] give it a try, you can uh you can start with a with a template and
[36:05] then if you have Docker or Ponman, you can develop locally and you don't even have to uh to to to deploy on on mainet
[36:12] and you can just have fun, right?
[36:16] And um so yeah the template have been updated the documentation has been updated so
[36:25] you have passi then a bit of scope what's an identity what's passi what's internet a bit of recommendation
[36:34] then what we have seen regarding the providers and then in the development you have now sign up and sign in
[36:43] with all the option And uh yeah sign out has also been
[36:50] extended to uh with the live reload we discuss and uh this has been renamed and
[36:58] yeah so I don't don't know like because in internet identity you can sign in with
[37:07] um with uh with Google and Microsoft which is nice. know with the new ID.ai.
[37:15] So once they bring back that to internet identity, it's going to be fine. And also as I said like the the advantages
[37:23] there is like you have those uh those way to retrieve your pass key if you ever lost it.
[37:31] So yeah. All right. And um as a closing note, I wanted to show you
[37:39] two new things I have unrelated, but I going to show you that I've made this weekend and I will post it later this week, I guess.
[37:50] If you go to the Juno console,
[37:58] so there is a new hidden feature that is the quick access. So you can start it on
[38:05] Windows and I guess Linux with control K or with uh command K. Sorry, excuse my
[38:13] French accent. Control K or uh command K. And if you do so then you have a
[38:21] quick access navigation that comes here and you can go to the launchpad. Okay, we are already on the launchpad to your wallet
[38:29] to your satellites and uh and so on. So here you can even type. So let's say I want to go to um to
[38:38] the data store. Ah does not work. That's interesting.
[38:43] Okay. So I want to go to Astro. I got it here. And here I can jump to it. Or I want to go to my preferences.
[38:52] And here I can jump. I can go back to the launchpad and I can even toggle the T.
[39:02] So yeah, it's kind of an ND features to navigate quickly in the in the in the console.
[39:13] And another things I added which is like literally one hour ago. Uh
[39:20] let's say I want to go to
[39:24] [Music]
[39:28] to this satellites here.
[39:31] If you go to the dots here, we used to have satellite name, edit names, but now it's called edit details
[39:40] because if you go there, there is a new flag that you can use to specify if this
[39:48] particular satellite is for production, staging or test. Right now just those flags. If you need those flags, just say
[39:55] it's it's strictly a display. So in that case I will tell that's a test environment
[40:08] and you see now I have a test badge here like why here it's test and if I go back here you see also here I got the test
[40:17] badge so it's just the only way particularly if you have like I don't know like a staging and a production for
[40:25] the same uh satellites or actually you have two satellites then you can flag which one is production and which one is
[40:33] is a is a is a
[40:40] is test I just use test as a it's everything is mainet here it's more like a like a flag depending of your of your
[40:48] workflow you know so yeah so yeah that's the two and if you want to remove the flag then you just go here and put specify again.
[41:03] So, yeah, two uh new things in the in the console that hopefully makes
[41:11] things a bit uh handy to use.
[41:21] Um how easy is it to port existing Cister to Juno? Is that possible? No, not yet.
[41:29] So, I mean, technically that would be a bit of work and it's not like it would not
[41:37] be possible, but uh it's not in my plan currently.
[41:45] Right. So, that was it for today. I hope I explain it relatively
[41:53] well enough. What are pusy? what are their advantages and disadvantages or you can integrate those in your app.
[42:03] Uh there is the dog, the templates and of course if you have question you just ping me anytime
[42:10] always happy to help and as the next step I will try to add pass keys to the
[42:16] console UI itself and uh yeah so that's it for today.
[42:27] Thanks for having the the stream and uh Thanks and thanks for the for the question. That's uh really appreciated.
[42:37] It's cool when when there is a bit of an exchange. So, thanks a lot. So, bye-bye. Enjoy your week, everybody.
