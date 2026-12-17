---
videoId: TFJOCgCH7zE
title: Papyrs Reborn: (Re)building an Unstoppable Blogging Platform
streamed: Streamed live on 28 Apr 2025
url: https://www.youtube.com/watch?v=TFJOCgCH7zE
---
[0:04] Hey everybody, welcome in this new episode of uh Gino Live where
[0:14] we start new series today where we going to
[0:21] try to reorn Papy Roose.
[0:31] So for those who don't know, Papirus was a blogging platform that I've built like
[0:41] um three years, four years ago, something like that. So it was even before
[0:50] um before Ojuno and originally that um that blogging platform was built with swelt
[0:59] for the front end, a lot of TypeScript, a lot of web components and for the back end it was built with Motocore and some canisters.
[1:11] And uh as I was looking for a new city for for Juno and
[1:18] um we need some materials. So I thought yeah we can rebuild Papirus with a new concept and on Juno of course.
[1:30] So in this first episode of the series, I was thinking at discussing a bit the
[1:38] new concept, having a look at what existed in
[1:43] Papirus and story start, right? I would not jump into
[1:55] question like if we want to compress text and this kind of things at this point. I think right now we really want
[2:01] to have a look at the at the main general idea of what we're going to build right and then have a look at what
[2:10] existed before. All right. So as in previous maybe we can start by uh doing some
[2:19] drawings of our architecture and what we want to achieve in this uh in this new
[2:27] series. So previously like the original papus was
[2:34] um canister based architecture. It means that as long as you remember I had like
[2:42] one canister for the front end, we're going to say blue is papirus, right? And we had like one canister for the back
[2:53] end. And each time a developer, no not a developer that that
[3:02] were user, right? Each time a user made an account through signing in
[3:13] with two. They each got two canisters themselves.
[3:29] So one was foring the data like editing the post and so on
[3:42] and yeah exactly we're going to we're going to make everything. Yeah. So at that time so imagine it was like four
[3:49] years ago and that was one of the first project I built on the IC. So I really had no idea how it worked out and I learned what I was designing stuff and
[3:58] we had like one custom asset canister that was made for the for each
[4:06] person and also this was in Motoco and then on some points I rewrote that stuff from
[4:13] Motoco to Rust. Yeah, that was a really long story. Anyway, my point is
[4:19] like at the end we had like lots of canist stuff and those were
[4:27] controlled by the back end but also by the users.
[4:35] Anyway, if we now would rebuild this with with
[4:42] uh with Juno, we we we we could I I thought there was two potential concept.
[4:52] The first concept is we go all right we want to have the same concept maybe one canister less maybe two canister and we
[5:00] build a platform where basically each
[5:06] user let's call it like that go to puppy dot papyus do something still
[5:16] find an name and then we got the we got the back end and then they edit their post there and they publish there and we basically build the platform right so
[5:24] that's the option one but actually after thinking of it is
[5:35] like I'm not sure me personally I want to switch and build myself like a monstrous platform again and I'm not
[5:42] sure nezar that I want to have to administrate all that complexity that comes with
[5:49] this And another thing that is really important for me is that people own their content.
[5:59] So I came with another ID which is
[6:06] basically self-hosting and that's what I think we should build. Who? Okay, let's do it like this.
[6:18] So this one is the one I think. So my idea is the following
[6:23] is we build a project that is
[6:30] papirus that is one container.
[6:37] Okay. And um this
[6:45] container. So the source code we make a repo with that right a repo template on GitHub.
[6:59] Okay.
[7:02] So that project report template let we will find the name contains two things.
[7:09] One things it contains what user see when they read
[7:16] blog post. So let's call that user facing post. So
[7:32] basically we have the owner and editor that
[7:39] owns the container. And here it's more like
[7:54] all the people that read the blog post, right?
[8:04] And on the other side, the the person or the the owner
[8:11] here going to need to be able to administrate or to edit the blog post because we don't just want to have like
[8:18] some markdown file statically in the in the in the in the editor.
[8:23] So, what we're going to do also is we're going to add like
[8:30] a going to add an admin
[8:40] root which contains an editor where the the the person
[8:47] can write administr and so on the blog post, right?
[8:52] And once that person has forked the container, so basically I go to the repo, I fork it,
[9:01] then they can develop deploy that on
[9:10] a going to deploy that on a Juno satellite.
[9:17] And the cool things about that is if they do that then they have all the
[9:23] administration tools like I don't know like giving a name being top up being able to monitor the satellites
[9:33] and even had analytics to get to know how many people read the post and so on.
[9:39] So since we all have all those tools and Juno and uh we can also finish the
[9:46] implementation by adding I don't know like a buy me a coffee button where they get paid on their wallet on Juno and so
[9:55] on and so on. So yeah, I don't know if it's a bit too abstract but uh that's that's that's
[10:02] where I want to go. I hope it kind of makes sense.
[10:06] So my idea would be really like to have like yeah you can basically just clone the template you go you open
[10:15] a satellite deploy boom you have your own blog post that is live and that blog post that blogging platform is yours and
[10:24] contains the front for your readers and the admin route for your
[10:30] editors. So that way you can edit post everywhere and uh yeah hope hope it makes sense.
[10:41] So let's have a look if there is no question at what we are
[10:48] right. So that was the website. So back in the day I had like an
[10:58] organization. So uh yeah. So today we we discuss the concept of um of what we
[11:05] want to do and we have a look at what existed in Papyus and then we start the new project
[11:13] basically. All right. So it's again it's a series where we going to build every PC one after the other until we have
[11:20] like that blogging platform for every person that works out. All right. So what did we add here?
[11:29] Here we had the main repo which was the the editors, right?
[11:38] So, oh yeah, we still have like those stuff blah blah blah, but we're going to start with a new concept. It was even
[11:48] hosted on Flick, which is funny. So if we have a
[11:57] look. All right. I can not start it because it's so deprecated that I even have to use a deprecated version or null
[12:05] version of node. All right. So that's what we
[12:15] had back in the day. So that was the editor. Right here I was able to type
[12:22] stuff. I could add detail and so on and so on and various
[12:31] services. And for this part here, I think that instead of using the tools we
[12:38] have here and which I had built on my own tool, we rather going to use the same editor as I have in proposal.
[12:50] Because you know I build also that platform.
[13:19] So, you see like I suggest gest that we use like the same style of editor with the buttons at
[13:28] the top and yeah maybe we yeah that could be that could be really handy and maybe I
[13:36] had like a markdown and HTML switch but yeah we're going to replace this here
[13:43] and
[13:57] So yeah, that's a good question if we need an admin.
[14:02] Um, maybe not. But I was just thinking since since the same application will
[14:10] have both the static HTML content and the the the the editor. We we might need
[14:20] like two roots because otherwise Yeah, let's see. Maybe we can
[14:28] we can manage to have both. That's a good point. Let's see. Let's see when when we when we get uh when we get
[14:35] there. That's a good idea. Zunder and uh no I don't it's not qu. So originally
[14:43] here as I said this one here was developed by my own. It's a library I've built which was called Stylo and it's a
[14:52] web component library that I that I that I built but it's a bit buggy and I would need some more development to to finish it.
[15:01] And yeah, I don't want to start another project where I fix more stuff. It's basically duplicated. So instead of that, we're going to use the proposal
[15:09] networks here. And here I use tip tip tap.dev which works really really great.
[15:17] And I mean it's like there are thousands of downloads of these tools and it's really it it's really well. It just the
[15:26] the cool things about that original library it was like really really super lightweight so it was really good for
[15:35] performance but um aside from this tip top is really great like it's like yeah
[15:41] they have like zillions of star and a big community and aside from this oh we we
[15:50] we we're going to keep those beloved uh styling uh signing things
[15:58] and of course here the the the sign in won't work out but regarding saving the data I think we
[16:06] will we will use the same approach that I had here and that I have in uh in in
[16:15] proposal networks the the fact is that when I edit text
[16:22] the the actual save is different to a web worker. This way the UI is never
[16:31] glitchy. So it's always smooth all the time. So I think we will we will keep that that approach and in the web worker
[16:39] we will push to to the Juno satellite basically and uh I think we going to save the content in markdown. Let's
[16:47] let's see I have to to I don't remember. All right. And when we will be
[16:54] finished then we will need uh publish that doesn't function here because I I'm
[17:02] not locked right in. And when we going to publish I think the tricky key part that
[17:10] we're going to have is that we're going to have to generate static pages. But uh because yeah, we want to have a blog
[17:19] that is so um friendly. But yeah, I mean we can manage that.
[17:29] And yeah, then some administration like being able to edit the name of your blog post or deleting a blog post, this kind
[17:38] of stuff. And like we said before, like a uh buy me a coffee button, which is kind
[17:47] of nice, right? If it sounds good, I think we
[17:56] can start by cutting a new spelt kit project. I will keep spelt
[18:05] kit because papus was built with it and proposal. works is built with it Juno and so on and so on. So it will just be
[18:14] easier for the the iteration because I will most often have like a piece of code somewhere that I can
[18:22] copy and uh yeah. All right. So if there is no more
[18:30] question let's do that. So I don't we going to start working with
[18:39] um with uh work in progress name because actually I tried to build uh to to buy a
[18:47] new u domain name over the weekend and the DS was not able to be registered. So I'm
[18:56] waiting for some answer of the of the support of the of the provider to get to know if we can have
[19:05] it because yeah papus is deprecated. I used to use puppy but no puppy is
[19:13] registered so we cannot get it back. All right. So
[19:20] appla and we go to kit. Uh and I think because we still
[19:30] have some improvement to do in the in the serverless function in Typescript on Juno. I think that we not going to use
[19:39] Rust for the serverless function but that we're going to have that we're going to use TypeScript this way.
[19:46] While we are developing the project, we will have some issue which I will need to improve on the side which is like a win for for Juno. Likewise, we we
[19:56] probably going to need more GitHub action. So I will develop those GitHub action. So in in turn Juno will also
[20:04] becomes better. All right. Uh why it should not be I just want to copy stuff. All right.
[20:15] So let's do puppy rs work in progress. Okay.
[20:25] So we want typescript. We want prettier.
[20:29] We want slint. Yeah.
[20:35] Probably we probably going to want playright on some point. Tailwind
[20:41] we that would be a new project that should be reused by people. I would start Tailwind because it makes easier
[20:49] to share project. But since we have going to basically clone the existing style which was not made with Tailwind,
[20:57] I will skip it. If that makes sense. Here we will use uh blah blah blah blah blah.
[21:06] Okay. I use npm
[21:22] Okay.
[21:25] So, IP and open web store and I think I prepared the repo.
[21:39] And we're going to do an initial
[22:02] commit. All right.
[22:06] So since we going to
[22:14] use Juno, we need the static
[22:26] adapter. All right.
[22:29] And we What did I
[22:37] do? Oh, yeah. I think I should.
[22:53] Okay. Yeah. It's not my day. All right.
[22:56] We we are live and um know that we are
[23:04] here. Okay. What's that? Oh yeah. So in the kit ignore we going to that's annoying.
[23:15] So let's go to the template of Juno and we
[23:24] going copy this stuff which a bit better.
[23:37] Right. Right. Okay.
[23:47] And so v in vid build that's we need to do a tsc
[23:55] otherwise we might fail at noticing error when we build and do we need something else?
[24:09] No. Right.
[24:14] Okay. So that would be for the setup. I guess here we should be able to build
[24:23] now. Ah in the src we need to add a layout. I'm going to remove this one.
[24:36] And in the layout we need to set up the static and pre-rendering stuff. Yes,
[24:44] like this. And now we should be able to compile. Okay. So here we
[24:52] have build spelt static. Okay.
[25:02] Then I'm a bit opined on the on the on the aslint rule and I think it
[25:12] would be nice if we have the same rules for everybody as we have in Juno and in noisy. So my my colleague does a great
[25:19] job at building lint library that you could use that gives
[25:28] you all the style for example that are applied in the in noisy or in juno. So it's kind of yeah I like it. So what we
[25:37] going to do is I will go here and I going
[25:45] to Remove this. Remove
[25:54] that. Because all those are already embedded. Felt kit. Tuck
[26:07] ta. I think club will also be. Let's see. Not sure. Wow. Maybe not.
[26:20] is okay and we installed the
[26:29] plugin. And let's have a look. Oh, it's configured in Juno.
[26:44] Come on. Yes.
[26:53] So as lint uh sort by name as lint
[27:02] here. All right. We use the plugin and we take the v test config the spelt
[27:08] config here. We ignore not fail kit package blah blah blah example pimp yarn where we're not going to have this.
[27:18] We're not going to have that coverage.
[27:20] We're not going to have this. All right, let's go. And oh, what? Now I need to fix that.
[27:38] Okay. So now should be able to
[27:54] lint. All right. So we need also this file here that's explained in
[28:03] the in the in the
[28:16] remeate okay I will resolve that offline but I mean we are on the right path
[28:23] so setup yes link And one plugin that I like to that we
[28:33] might that I want to add is the prettier plug-in organiz. I
[28:41] think it's it's pretty cool to always have like the imports in the in the in the in the same order. This way when you when
[28:48] you do a pull request, it's easier to just compare what's new and not new and this kind of things.
[28:54] So yeah, just adding it prettierc. Do I have a prettier RFC
[29:02] here? Yes. And we add the organize import. By the way, I also use in Juno.
[29:10] If you use rust, there is a prettier plugin tol that organize rust. That's that's alo pretty cool. All right. So then we are good.
[29:25] import.
[29:26] [Music]
[29:30] Um and um maybe we want to have Juno running. That would be nice.
[29:38] No. So um I can I can just So here I have the
[29:50] front end, right? And here I can just do juno dev start I think. Is that Oh me.
[30:01] Sorry.
[30:02] [Music]
[30:03] Um let's remove that package lot. And yeah I temporarily downgraded my node to launch the old project. But we we should
[30:12] use a node LTS not like something that comes from the past.
[30:21] So
[30:22] [Music]
[30:26] using all right. So I was saying here we have the front end and here we will start the local developer environment.
[30:35] Ah we need to start docker. All right. So we want the full experience.
[30:48] Yes. With the console and everything. And uh we want the configuration file.
[30:54] And the output folder is build. Nice. All
[31:03] right. And yes, we want intellisense. So I installed those. Okay. So right now it will just
[31:13] mount and we we won't see anything but at least now we have the configuration that is
[31:20] here and Juno is set up so we know that we are fine if we want to start saving document and this kind of
[31:28] things as you see and we have the ledger and CMC and so on. So we are good and
[31:39] technically I should be able to open Juno console deployed locally. Yes.
[31:46] And we can create an NT share. And since we are here, we also
[31:55] going to create uh local satellites for our Juno, for
[32:03] our
[32:14] papus repair. And we're going to configure this directly in our config as
[32:21] the development satellites ID. This way we are already set with everything Juno.
[32:29] So setup Juno. All right. Okay. So we have a
[32:39] setup. No, we need the layout. Yeah, that's a good start.
[32:49] So, I think what was a bit weird in this project is
[33:01] that I think I had like some library
[33:11] somewhere. Let me let me check that.
[33:22] It was really like super abstracted with zeons or library and I don't know what
[33:29] and we don't want that complexity. So yeah, we have really
[33:36] little UI component here. I guess it's because
[33:45] the
[33:55] Tim Where was the Tim? So all those stuff that we're not
[34:04] going to need. Yeah. Yeah. there was like a papyrus UI library.
[34:16] So here I guess I had a UI library kit and in that UI library
[34:25] kit, yeah, we had all the icons. I don't know why. Yeah, we had
[34:33] like the the component And I guess we add the styles, right?
[34:41] And that was done this way because if we go back to the drawing
[34:48] board, since every user has
[34:57] own asset web uh canister, this one was providing the
[35:07] blog post and this one was providing the editor and course but here you should think that I
[35:14] don't know how many how many people there was at the end like thousand uh canister or something I don't know so
[35:21] you should think there was many of them and the front end and all of those needed like the same style so instead of
[35:29] having like code duplicated everywhere I had made that U library that was here and
[35:36] here and In our case
[35:50] here, I kind of feel like it's easier to have everything within the
[35:57] same repo because let's say a a user fork that project then they
[36:06] will see ah there is that new version, new version, and they just get all the new stuff. So maybe it's not too bad.
[36:14] And it's also maybe easier to if someone want to tweak the style or tweak the the behavior, it's easier to have the
[36:21] source. So yeah, maybe let's put everything in it, right? Okay.
[36:30] So we need s
[36:41] Okay. And what do we have? We have the buttons, the cars, blah blah blah blah blah blah. Lots of styles. So, what
[36:50] we're going to do is I take this one. And where do I put that generally?
[36:56] Do I put it under component or at the root? I put it at the root. Okay. So we go to our
[37:07] new repo and in liary I had the styles. Yeah, we might have some warning
[37:16] and stuff that I will need to fix. But uh yeah, it's a good start.
[37:27] And so we add the styles and I guess in the
[37:35] repo here we had global that was imported somewhere.
[37:41] Yes. You see here we had the cell that was
[37:47] imported and mixing main. Oh yeah. All right. So now what we
[37:55] need is to do the same things in the
[38:04] Okay. So we take that and we put
[38:15] it where do I put it in layout? Yes. So here we add the layout
[38:25] file and in the script.
[38:38] Um huh. Good question. How does it work?
[38:46] children snippet. Yeah, because we will need
[38:53] to to upgrade. Don't tell me that it doesn't use file.
[38:59] Yeah, we need to
[39:28] All right.
[39:32] So it's funny the number of things that you have to to configure when you start a project.
[39:48] So ah you see we already have the background which is a good sign and we
[39:54] also have the font now. So I guess that do I have a font? Yes, I use Jet
[40:04] Brains Mono and I guess it works because I have Jet Brains Mono installed on my machine. I know. Oh, look at that. I had
[40:14] like a um a CDN. It's funny all those stuff.
[40:21] So we want to self force the phone too.
[40:25] So what we're going to do is we going to go to static
[40:34] fonts here. We add fonts and what do we have? Mono regular.
[40:44] Yeah, it's the same. So check Latin italic. Same stuff. So here I should
[40:52] have also font faces and we can just update it like that and we should be still good.
[41:03] Okay. So that's good good good. We have our
[41:13] things. So those warnings I will need to convert them. It's because
[41:24] plus. Oh, let's let's convert that right away if I can. Okay,
[41:31] so setup layout and style or no, just style and
[41:40] fonts. And let's have a look at this duplication here. I think they are
[41:50] blah blah blah. No. All right. Uh I will I will
[41:58] fix that offline. We can leave it. We don't have to spend too much time searching for that right now. All right.
[42:08] And we want the layout.
[42:18] So I guess here in Papirus. So we add a
[42:28] slot those that we're going to need. but later.
[42:33] And if I look at the main page, it had a toolbar and the editor and the models.
[42:42] And the toolbar was implemented here with the cloud blah blah blah. And we
[42:52] needed we need the old user. Okay.
[43:06] So yeah, we can set up the the authentication. I guess that's a that's not too bad.
[43:12] [Music]
[43:14] So let's go in the cuno and I guess here I
[43:22] have the authentication. All
[43:33] right. All right. Okay.
[43:38] So we install Juno
[43:49] core
[44:03] and Okay. And then
[44:08] [Music]
[44:11] we I think it's good to have this one this user
[44:17] store with the user option. Okay. So that's the user that kicks when you sign
[44:26] in in Juno. So here we add some
[44:44] types.
[44:51] But you know what? I want to use Zod. This way we have a strong uh strong types since the beginning.
[45:08] I guess it's important. Yeah. Yeah.
[45:11] Because we're going to we're going to write we're going to have to write some back end and in the back end I will use Z. So let's go.
[45:24] Uh, how do you create a type from from from from a type? What does it
[45:33] work? Uh, honey. No. What is it
[45:47] called? Anyone know with a type three pin surface I should
[46:06] use. No, I want to
[46:21] I don't want to redclare the object. All right, I'm going to have to do that. All right, I will add that to
[46:30] the to-do list. And uh yeah, so let's continue.
[46:40] Then we need a store. Yes, we're going to use a store.
[46:48] So, in here we create
[46:52] [Music]
[46:54] stores and in the stores we add the stores that will contain the the user and undefined not loaded null and so and so.
[47:06] Okay. And
[47:08] [Music]
[47:11] um should we add the login on the main page? Yeah, to get started we can do
[47:19] that. We can move everything on the admin roots later I guess. So let's do that. So
[47:53] Right. And
[48:09] All right, we just need this. But uh we also want to
[48:16] register the call back. I guess if that's why here we
[48:22] do. Yeah, I could have just start with that template, but yeah.
[48:27] [Music]
[48:49] Anyway, I see. So, I'm I'm I'm what I'm currently
[48:57] thinking is do I want to have like a wrapper that takes care of the
[49:04] subscription or do I want a readable store that automatically takes care of this?
[49:15] And
[49:16] [Music]
[49:18] maybe maybe I just want a readable store because Or do we have some contents that will
[49:27] need a guard? Actually, yes, we will have on the admin page. We will need this. So, yeah, we can do that.
[49:38] So here we going to go back to the project and we
[49:46] do we rename this one and we add like a new component and we're going to call it
[49:54] guard because I like that. Right. And
[50:15] going to rename this one
[50:22] login out will do later. I'm a bit surprised that Yeah. All right.
[50:33] And oh okay, we can have like also a derived folder where we will
[50:44] have the same ND features here that takes the the
[50:55] the star and derive if it is signing in or sign in out because I guess we will need that. So we have this. So
[51:05] children and subscribe auto sign out. We'll implement
[51:11] that to do implement a toast to display when signed
[51:19] out automatically. We need to implement this. And here we're going to have the
[51:28] login and If we take the
[51:39] login. Yeah, it's all right. So, at least it's not much work.
[51:58] So, okay. And here we click login
[52:12] again. So, we're going to need international session because I guess not everybody going to speak.
[52:27] and
[52:41] E. All right. Almost there. So here we have
[52:47] [Music]
[52:49] input. All right. So we have this and why does it
[52:57] ah that's good that's good. So what we need to do is we cannot sign in because
[53:04] I did not initialize Juno yet and we can do that
[53:10] by doing a minute satellites. It should be somewhere. Yes.
[53:18] And we're just going to put that in the layout. So at the
[53:26] top just at the top.
[53:34] And didn't need something else. I don't think so. All right.
[53:55] Oh, interesting. Satellite is not configured. Juno cannot be initialized.
[54:03] Um I'm in npm rundev and ah
[54:14] yes we need the vid plugin otherwise the the the the configuration is not injected automatically.
[54:26] So we need this. It's all the stuff that you get in the in the in the template. It's kind of
[54:34] funny. So, I just going to take this and in the
[54:44] config what's what are that?
[54:48] Ah, all right. That's for test. So, let's not copy everything but let's copy
[54:55] this. H the the worker part we will also need it like
[55:03] that and this
[55:15] one and we say we don't need TypeScript uh Tailwind
[55:26] Right. Yeah, that's normal. All right. All right. So, we're going to
[55:35] call it a day. For today, we are able to sign in. And we have set up the project.
[55:43] So I guess next Sunday what I will do is I will finish the sign in because we still need to or we can do it quickly.
[55:51] Yeah, they could do it quickly. One things that is missing is the fact
[56:00] that is it here subscription? No, it's here. the session expiration. I think it's important
[56:09] that you get notified when when when the session is expired. So we can set that
[56:19] by we had a post install to the library or to the
[56:27] project and that post install when run. It copies a script that is pre compiled here automatically.
[56:41] So here we're going to ignore what's in static
[56:57] slashworkers. Okay.
[57:04] And good. And one things that we still need
[57:12] is that we need to add
[57:19] that so that we have the event. This way when we have a look
[57:28] at the code here somewhere we have the event that kicks and when it kicks we can implement that stuff. All right.
[57:40] So let's call it a day for today. And what we have done is we have defined our concept. So we want to
[57:48] build like a one repo project that can
[57:53] be for configured and launch as your own blog post or own blog.
[58:04] both showcasing your blog but also providing you an editor to edit your blog post. And this can be then hosted
[58:13] and launched on on Juno within a satellite because then
[58:20] you get all those administration tools that already exist like monitoring analytics and so on and so on which
[58:27] going to work well and we don't have to rewrite the administration and then we started um developing the swelted app we
[58:36] have set up as lint juno blah blah blah we have the login button I will try to finish the CSS part and
[58:45] the login. This way next week we can
[58:50] start working on the layout I guess and
[58:57] start yeah layout or or let's see if I got time and then the next part will be starting working on the editor. Cool.
[59:10] Yeah, if you have ID or uh if you have better suggestion, ping me anytime and enjoy your day. Bye-bye.
