---
videoId: EBQS13cR9q4
title: Add Google Sign-In to Your Juno App
streamed: Streamed live on 17 Nov 2025
url: https://www.youtube.com/watch?v=EBQS13cR9q4
---
[0:00] Everybody welcome in this new episode of Chuno Live. It's been a few weeks since
[0:08] the last time and um the reason why is because I was building
[0:15] the Google sign in. So finding a way to integrate that without compromising on our values and
[0:22] bringing that in your container and uh yeah so the idea is today to show you how you can implement similar pattern.
[0:34] Um, we're going to build that against mainet production because why not and also because I still need to ship
[0:42] something in the emulator so that you can develop that locally. But yeah, that should do. Um, right. So, if you have
[0:50] question along the way, as always, ping me in the chat. I answer as I can or afterwards.
[0:58] All right. So, where do we start? Yeah, as I said, we want to develop against production. So,
[1:06] first thing we're going to do, we're going to start a container satellites for our today's uh experimentation.
[1:14] So, let's create one that [snorts] we're going to call Juno live stream
[1:22] Google, doesn't matter. And we're going to build an application. So I don't know if we talk about that but
[1:30] just for the the so that you know basically when you create a website your
[1:36] container starts with a configuration optimizing for delivering assets on the web. When you
[1:45] select application it starts with the configuration optimized with mixing everything having assets and DB and so on and so on. But you can always switch
[1:53] between the two while you are developing. So here I just going to pick this one because why not?
[2:04] Okay. And before the before I start this the the stream I created like a um
[2:14] a simple app with the template. Right. So
[2:24] I have it here in my browser. So everything is already set
[2:30] just to see the front page. So let's have it here, right? Local host.
[2:42] We see that we have it here.
[2:46] And I think the this one succeeded. So what we going to do? So I take the satellites ID and I go in my
[2:53] configuration and the Juno configuration and here I put that as my production
[3:02] satellites. Right? Okay. So what do we have here? We have the standard syncs and we want to implement Google and in
[3:10] the template it just tells you to go to the documentation but we don't want pass key and internal
[3:18] entity today. So I going to remove those. So I will remove this one.
[3:29] Not that I have to do but just to have something clean here. And we just want login with. All right.
[3:41] So I will close that because as I said we develop against production. And I open the documentation. So I go to doc authentication and here I have Google.
[3:53] I've reworked all the the the chapter. So now that you have every provider one after the other. So blah
[4:02] blah blah introduction the flow we're going to test it. So I don't have to explain you the flow but basically just like a normal flow. user
[4:10] sign in with Google then Google verify the credential they get back to u to the front end and and and then the the
[4:20] satellites verify everything is okay and then it establish the connection if I really have to picture it quickly just
[4:28] like let's take this user here
[4:37] So that's the app we build. There is a call
[4:44] back continue with Google. So the user clicks here. Then the user is redirected to sign into to
[4:54] the Google account and then
[5:07] after that yeah what it does it go backs here right and then when it go back to the front
[5:15] end the front end calls the satellites
[5:26] with a encrypted or with a Gvete token, JSON web token and the satellites verify
[5:35] that that particular JVI token was effectively signed by Google and
[5:44] also verifies that it was effectively provided by a user. The same that
[5:52] basically here we pass a nons and here we assert that is the same nons by comparing that the session and the salt
[6:00] works blah blah blah and then when everything works I give back a session. So you see lots of arrows.
[6:09] All right. So first we want to have our kon. So what we do, we go to the Google Cloud Console.
[6:21] So I going to go here to the API dashboard.
[6:28] Cool. Then I want to create a new project.
[6:35] So what I generally advise is to have multiple project like for example one project for development and one project
[6:42] for for um for prod or you can have one or you can have just one more actually
[6:49] you can have just one project with two credential. Yeah. Anyway like what I want to convey is you should try
[6:57] to not use your production credential to develop locally and so on.
[7:04] Okay. So, let's create a new project.
[7:06] Uh, I was here. So, we going to create a project that we're going to call Juno live
[7:15] um Google [sighs] blah blah in organization.
[7:22] Okay. And then we need to selection it. So, here we're going to selection it. All right.
[7:34] Then we need to configure the OO consent screen. So we go to credential.
[7:45] You see here it will ask me to configure the consent screen. So I go here and I do that.
[7:55] So app name call Juno live demo.
[8:01] That's the email I use here. External.
[8:07] I put my email that I used here and I agree.
[8:15] Create. Okay.
[8:24] And then then we are back. So now we go back to API and services.
[8:33] credential and we want to create credential
[8:41] of type o client ID and here we select web application
[8:52] so here that's going to be our production in that case live production just a name, right?
[9:03] And we will come back to this afterwards but or we do it right now. No, let's do it
[9:12] right now. So since the client ID that we will get is
[9:23] public, it means that basically anyone can snuff into an app
[9:30] and find that client ID. I mean as soon as it's on the client side, it's public, right?
[9:37] So we need a security way to tell yeah but that
[9:45] client ID can only be used in that particular use case and that particular use case is
[9:52] telling Google that when that client ID is used the mechanism to go back to the color app.
[10:06] This part here should only work for a special URL.
[10:12] So in our case here, we're going to say that's our satellites URL, right?
[10:25] Sorry. Okay. [snorts] But we want also to give an an extra pass
[10:32] and maybe we're going to have like multiple provider at some point. So what we can do is we can give like this
[10:42] one like saying okay when we go back there the redirect should be oh come back. All right and I create it.
[10:52] Okay, at this point the setup is ready. Again, it's really important to have an
[11:00] authorized redirect authorized JavaScript to have two different project, one for pro, one for dev or more.
[11:09] And here we're going to take the client ID and we're going to put that in our
[11:16] configuration. So I go in my Juno config
[11:25] Actually, I have two choice, but we're going to do it like this.
[11:32] So, I go here and I say authentication
[11:39] and in the authentication I want Google and you see here the client ID is mandatory
[11:46] like that. So technically I could just configure it in the console but the
[11:56] advantage of having it here is that when I going to build my application or run my application
[12:03] the the JavaScript code will automatically inherits it right so that's really an advantage and
[12:12] maybe we we don't want to have that ID because right now we are working a bench sprit we don't want to have it like when
[12:18] we do development. So what we can do is we can modify our
[12:26] configuration here to use the mod here and we say
[12:37] we can say something like yeah that's nice. Okay so
[12:44] if mode is production and only when production
[12:54] then we want the configuration this way when I'm in development I don't not going to have it right
[13:02] okay right so now
[13:12] we have two part we are the front end part and the back end part Right as I said because we are using the
[13:21] plug-in here you know like we have where is that in vit we are
[13:29] using the Juno plugin so the Juno plugin will automatically read our config and then we'll put that in as a process amp
[13:40] and we need to configure the back end so as I have two option.
[13:50] One option is I go here in the console
[13:57] in my authentication in the setup and here I enter the client ID or I do
[14:06] it with the CLI since it's a bit more visual. Let's do it like right now.
[14:13] We come back to the option letter and we submit it. This way the the satellite also know that client ID which is
[14:22] important for the verification right. Okay.
[14:30] Good.
[14:32] So we have done back end through the config and now we can implement the sign in. So
[14:39] I will go to the code and in the code we have a button called
[14:47] login continue with Google. So we don't need that show model because we're going to
[14:55] implement it for real, right? So what do we want?
[15:03] We want the sign in that comes from core.
[15:12] We're going to put a function called login. I don't know. I don't have like a good name right now.
[15:19] And here we're going to use it for our button. And here we do await sign in bloop sign in.
[15:29] And here we say we want Google and as the option right now the only method is redirect but soon I will add
[15:38] fed cm but yeah use redirect and here you see the important part
[15:45] we don't have to do the client ID as I told you it's automatically injected but we need to add that particular redirect
[15:54] URL which should match
[16:05] the URL we define it this one you see.
[16:10] So we windows location origin we're going to get that part.
[16:17] So now we need to add this part here.
[16:20] That way when we are in production Google will see redirect ah this
[16:26] here matches that and that's it for the login.
[16:36] We're going to see the option afterwards.
[16:40] Now that we have the login we need the other part which is what happens when we come back. Okay. So that all that mumbo
[16:47] jumbo can happen. So what we need to do is we need to implement that root and
[16:54] then when it eats do something. So because it's a it's a it's a kit app
[17:03] here. I took kit because it's a bit faster for me. So we have a first root
[17:12] that is called um
[17:19] then we have call back then we have Google and in one
[17:29] we want a page okay page
[17:36] and in that page We want to trigger this right and all
[17:42] the stuff that is required. So the Juno core library exposes a function to do that. So we import
[17:52] this part and when the root is mounted
[18:03] we just call the function any just write
[18:11] something like tight. Of course, like in a real in a real application, I can show you afterwards, you do that a bit more.
[18:19] Yeah, you check various states and this kind of things. But the the the idea is that you you just call that function without any parameter
[18:29] and u that's it. So
[18:36] let me check. We have created a project and a client ID at Google. We have specified
[18:45] a redirect URL in our application. We have configured both the config
[18:54] and the authentication. So the satellites itself and then we have implemented
[19:02] a sign in button that call login and a redirect page that should do
[19:09] the rest. So first let's build to see if there is no error.
[19:19] Okay. So we need to deploy. So to deploy I will
[19:27] Do I want to deploy locally or do I want to do that in the CI? Yeah, let's do it locally. Um,
[19:40] so I going to create a profile just for the demo. This way I can uh I can uh remove that controller afterward since
[19:49] we're going to see it here. So Juno live set like this.
[20:01] No.
[20:03] And I will add it here.
[20:16] So that's our live, right? And I just want to control the satellites we created for today.
[20:35] All right. So if I go back here now, we are logged in.
[20:41] So we going to do Juno hosting deploy is that profile and that should do the trick.
[20:57] All right.
[21:10] [snorts] Technically we can also develop against production but yeah let's let's go big.
[21:31] It's a small too so not too bad.
[21:43] All right. So, if I go back here and I take the URL copy link and I go here because here I'm logged in Gmail.
[21:55] So, we have our app, right? And we're going to continue with Google.
[22:01] So, here it calls that sign in. You see that here we have the client ID that we
[22:09] have specified and somewhere
[22:16] you see we find that redirect redirect URL that is so important and other parameter but yeah
[22:25] so let's sign in all right and Here there is an issue.
[22:36] What's happening? So ah you see like the Okay. So that's on me. Maybe
[22:48] do the page does not exist. Of course. Wait wait wait wait wait.
[23:01] Did I did something wrong here? Why this stuff does not take?
[23:24] So I want slashboard slashcallback/c.
[23:36] What did I do wrong? Let me check.
[24:02] No. Um, we want what? Call back Google.
[24:15] Do I need like kind of to add a layout otherwise it doesn't work? No.
[24:22] Really?
[24:46] I know why.
[24:48] I know. I don't know. Okay, that's my bad. So that has nothing to do with the
[24:54] implementation. Nice. Um, where was I? So we don't have it because here at the root
[25:04] I have a guard, you see.
[25:10] And yeah, so we're going to do that. So, we're going
[25:16] to have app and we're going to have uh let's call it
[25:25] whatever uh standalone. I don't know. And we're
[25:32] going to put this here, I guess.
[25:39] And here we want ah no, I want to
[25:47] So here we going to have we going to have uh let's do a page
[25:59] and in the page in the page
[26:07] I guess so we going to do this.
[26:21] It's nice. Okay. And on the contrary, in the main layout, we remove this.
[26:34] So now here is that broken.
[26:43] Oh, what?
[26:52] Why does it conflict the slash love conflict with each other?
[26:59] Come on. What?
[27:10] You're going to love It's because here I have a page.
[27:18] [sighs]
[27:21] I have a page two here. So that should work. Should not be an issue.
[27:28] And then here I have the single standalone pages. Right?
[27:35] So,
[27:52] beautiful.
[27:59] Um, me. So,
[28:17] what does it do if I do that?
[28:25] You're going to love I love SP kit. That was a good choice.
[28:32] So where was I? Okay, here we have this page and now
[28:44] we have that dark text.
[29:03] Okay, we are here. Okay. So, that's good. Um, so here we have a layout.
[29:13] Ah, yeah. Sorry, my bad. So, that was a bit dumb. So, we want that.
[29:29] I did not saw that. We had this one was conflicted with this one, not this one with this one. It's I'm a bit stupid.
[29:47] All right. And we don't have chicken. Okay.
[29:58] So, no, that's our all tight. And here I have the app. Okay.
[30:06] Let's deploy again. That's my bad.
[30:16] Yeah.
[30:18] It was the slush and slush up. Ah, the root.
[30:26] Yeah.
[30:49] Just noticed that my mic was not fully in. I hope the sound was good till here.
[31:00] been a long time since I did the last Juno live stream. See that I lose like uh the preparation.
[31:08] Okay, so let's rewind. So we are here.
[31:18] Cool. And we going back to all tight.
[31:26] And now because [snorts] what's happening here?
[31:33] Refuse to execute because it's my time. is not ex what?
[31:48] What?
[31:52] Oh, yeah. But we don't care about this one. Ah, no. You know what?
[32:00] I for I forgot that I commented here.
[32:04] [snorts] And actually let's do a function because I forgot something.
[32:24] Yeah.
[32:26] So once we have signed in and have a session, we still need to do something is
[32:34] we need to go somewhere because otherwise we're just going to stay on that page forever. So we need to do a go to and here go from the root and what
[32:43] we're going to do is we're going to replace the state. This way it will clean up the URL, right?
[32:50] And the error comes from in satellites because I did not set up
[33:00] that part which is not interesting for now. So we redeploy
[33:10] and I will open this part. So not forget this time. And here we can that once we are alive.
[33:57] All right. So, let's try again.
[34:10] Ah interesting.
[34:13] So now we reach that point
[34:22] but it fails because it's a I don't know which satellite ID to call and that
[34:29] happens because this is not finished.
[34:36] So we need a way to make this happen.
[34:42] So what I going to do is the following. I will take this part
[34:51] here which is not interesting for here and I will create a main layout.
[35:02] Wow. Let's even make that look really cute.
[35:08] So, we're going to kill this cape
[35:20] and and we going to call it satellite loader.
[35:33] We're going to put an interface where we accept children
[35:49] and we create something like let loading which is a state
[35:57] right and once it's loaded we say loading words.
[36:03] And here we do a if loading
[36:11] do nothing and if not loading then we render the children. Of course in a
[36:19] real world app you would probably do that a bit more gracefully
[36:25] blah blah. And then in our layout here where we have our children
[36:34] footer does not have something particular. So here we do the satellite loader.
[36:44] This way when this component will be mounted actually it will be through the children
[36:52] and in the satellite loader he will first do the satellites and once it's loaded we can call the children and
[37:00] we can even do that maybe more gracefully
[37:06] just a bit. Um I think we can use the the the
[37:16] yeah this button for example where you say
[37:30] no animation and here and this way this way we don't even need a state.
[37:46] What's that? Okay.
[38:06] There are other way like technically you can if you want I think or you don't
[38:14] no maybe maybe I can add some um some parameters if someone needed to have like that
[38:22] imperative that would be possible you just have to tell me like yeah
[38:30] I find this kind of okay because we assume that the satellite is loaded once is at the top.
[38:37] So, it's kind of acceptable. But yeah, wait.
[38:43] No, no strong opinion. Just tell me.
[38:55] All right. So, let's do it again.
[39:15] A small animation would be nice here to see something is happening or not.
[39:24] Oh, nice. So, what happened?
[39:28] Okay. So, actually it works out. they just like the the application that we are using except to have like collection defined this kind of things. So we're
[39:37] just going to put those like having like a collection nodes in our small database and having like a
[39:45] collection images in our uh in our storage.
[39:53] But if we look at here in the authentication, you see it worked out.
[40:03] So let's log out and log in again.
[40:20] Yeah, we are in here. If I enter something, I'm going to see in the
[40:30] in the in the console here. You see like I'm in here M Z Y and if I go here now I
[40:38] have a note that is linked to that user.
[40:43] And if I sign in and or out and in again
[40:56] then I have my uh my stuff right.
[41:01] So yeah, sounds good. Sounds good. A bit bumpy but yeah. [snorts] So here are the
[41:09] takeaways of the implementation before we have a look to the option. So
[41:18] yeah we had some fell kit stuff to to resolve because of the rooting but the the the things what was important is to
[41:25] have like a loader that loaded the satellites configuration before we
[41:33] use the redirect function. You can also call it twice, but you just like it felt like the most straightforward
[41:41] way to do. And the sign in there wasn't too much trouble there. It was just like
[41:49] calling the function sign in. But it's important to provide the same redirect as the redirect that is configured in the Google console.
[42:01] And um in the page here we call the redirect once the sal is mounted and
[42:08] then we go we go for a redirect navigation.
[42:14] This way we don't have the redirect stuff in the right.
[42:21] So that's for the the the the
[42:29] setup and just have a look at the option maybe.
[42:33] So by default
[42:41] the session duration is is a day because why not? So it means that your
[42:49] user would need to sign in again every day, right? So it's kind of like I think a tradeoff for security and this kind of
[42:56] things. But if you want you can push that to a week, two weeks and the max limit is a month kind of I hardcoded
[43:04] that because I thought I thought it was like make a meaningful uh max value
[43:11] really big. If you change the duration, it only applies to the next sign in.
[43:22] Doesn't applies for the user that are already signed in, right? Because every time they sign in, there is a session
[43:30] that is created and that session has a fixed set times and and so on, right?
[43:37] Then there is another things that I can show you with another um project.
[43:49] So let me check what I have here. Yeah. So let me put that back.
[44:02] Okay. So here I have a similar project. It's a test two.
[44:10] I'm going to sign in.
[44:18] And here you see there is like a a button that might or might not work. And that's a call to I think a ledger just
[44:26] to get the balance or something like that I think or or even just the metadata. Anyway, and you see it fails.
[44:36] And that's because by default or is that documented
[44:47] here by default?
[44:53] For security reason, the session the identities that are
[44:59] generated can just interact with the satellites that created those
[45:06] identities. I mean kind of makes sense like I think like if you sign in on Twitter, you don't expect to be signing
[45:14] in on on Facebook as well. Kind of that's kind of the logic and the security I have in mind. So
[45:23] if you want to allow other uh other uh other calls, what you
[45:29] can do is either you you go and say ah there is no restriction
[45:39] or you go to your setup and you say I actually want a custom rules and here I
[45:47] want you have to provide the satellites of course otherwise it can be a bit
[45:53] tricky and you can list those that you want like for example
[46:02] like this so here I want this this ID and this ID to be allowed
[46:10] of course it's the same as the session so you have to it applies on the next sign in
[46:18] So now here I will sign out and sign in again.
[46:31] All right. And if I try, you see this time it worked out, right?
[46:39] And you can as well
[46:45] set no restriction which is like call whatever you want. Okay.
[46:53] Right. And post configuration here can be done in
[46:59] the in your um in your Juno config 2. So that means that here you can also go and here I
[47:08] guess you've g is it here wait
[47:15] yes you have delegation
[47:26] and here you can set the session duration that's in nanoseconds right
[47:36] or the alloy target. So we're not going to do it but just that you know. So here you can have nanoseconds and allow it target.
[47:49] If you don't want any restriction you set n. And if you want to want if you want to have like a particular list like
[47:58] here you just put I guess yeah I guess it should be pretty clear and it's
[48:04] documented so right okay
[48:12] um before we finish maybe I can show you the implementation
[48:18] because what we have done here we actually also have it on the console.
[48:26] You see here I'm signed in and
[48:36] so I going let's try out I hope I don't have to open my password manager so I can sign in with Google.
[48:46] Great. And you see there's a small animation that tells me that it's loading and then blah blah blah. does the stuff and then I go back to my
[48:54] dashboard and here I got the the data right and likewise if I go here
[49:04] I also don't see those and those uh information you also get them in your app so if we go back to our application
[49:13] here so I will just remove that since we don't use it so we have the page
[49:23] uh and in the page we have the table. So let's have a look to second. So here we have example explore this things and
[49:33] that's the touch that's the entries I guess in syntable
[49:42] yes here. So we're going to do something like that. I will create a component user.
[49:53] All right.
[49:57] User and I will put it here.
[50:03] So you know we inherit the
[50:14] with the with the where is that with the
[50:22] [sighs and gasps]
[50:27] right um we have a user store and that comes from Juno, right? So, we get a user store
[50:36] here. So, in our user here, we can put like
[50:43] something like this.
[50:47] So, that's the user, huh?
[50:55] Okay.
[50:58] So the user can be sign in signed in with
[51:05] internet with web key with Google you don't know with what so I provide or there is a a call back that let us know
[51:13] if it's a Google user so let's say Google user and we're going to do derived
[51:22] okay so that's really bad AI and here we're going to do is Google user
[51:28] And that's a function that comes from u from the goil car. And here we put the
[51:40] do we have that? No. So and this is type as okay.
[51:48] So if the not undefined it all
[51:56] and not null and it's a Google user then
[52:06] we return it otherwise null and this then allow us to have like the the full
[52:12] typing on the user. This means that E let's P.
[52:25] No, no, no.
[52:35] Just something like that. And here we're going to do the if if
[52:46] there. So here the Google user and you see here now if I go to the data provider data then it's already typed. I
[52:55] already have like all the email and so on and so on. I don't have to um add some if to check if it's a if it's a
[53:04] if it's um Google or not. All right. So if we deploy that
[53:16] and by the way I added is Google user but there is also a is web o user. So if you implement a web o
[53:24] you can also assert um this this way it's kind of nice this way you don't
[53:32] have undefined on provider data and this kind of things or had a if and check and stuff.
[53:47] Almost there.
[54:14] All right. So You see
[54:23] here we have our Google user is Google user is defined.
[54:30] So we provide the metadata and yeah um maybe one last thing is as I told you
[54:40] in the redirect you might want to have that a bit more clean. So for example
[54:47] what I do is in the console I check if the user is already signing
[54:54] in and if it's already signing in then I I I show the the user uh like if I go
[55:01] here to O to call back Google you see you have already sign in so I handle those fact that I don't want to
[55:09] call the back end if it's already signing in and kind of things and otherwise you add a bit of animation where you display a message according
[55:18] various states and this kind of things but at the end of the day is the same.
[55:21] It's like call the redirect and go to so
[55:33] I hope that the explanation was kind of clear and the document help. If you have any
[55:42] question you reach out always happy to help to build that.
[55:46] Likewise if you have technical question about how it works more in data just ask happy to help.
[55:53] So thanks for having joined this call and enjoy your week. Bye-bye.
