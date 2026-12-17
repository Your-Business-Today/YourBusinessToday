---
videoId: buKIEfusCzM
title: Papyrs Reborn: Adding TipTap & IndexedDB Persistence with Web Workers
streamed: Streamed live on 5 May 2025
url: https://www.youtube.com/watch?v=buKIEfusCzM
---
[0:02] Hi everybody. I hope you are good and you had a nice weekend and you
[0:11] are starting well the week. So, welcome in this new episode of Juno Live where
[0:20] we're going to continue to iterate on refurbishing or
[0:27] reworking the blogging platform Papio with the goal of making it like
[0:34] a self not self-hosted like kind of self-hosted but the solution that anybody can fork.
[0:44] So yeah, let's see where they are. So I did not much just a bit like Saturday
[0:52] and I wanted to have like um a bit old
[0:59] the you know navigation and this kind of thing in place since we are restarting from a not
[1:06] from a blank page but we have to rewrite all the components that already exist.
[1:12] So what I did is when you start the template no there is
[1:21] nothing because as we said we will have like I think I still have that that's a good
[1:29] point we will have like a userfacing part of the application where
[1:38] basically anybody going to see the post that the one that has the blog publish. But we also want like to
[1:47] have an admin. We might discuss if we want it or not, but we want to have an admin part where we can ourselves sign
[1:54] in and only only us can sign in. So only the one that owns the blog post.
[2:01] So I did this by just making nothing here and a nonmin root. So if we have a
[2:08] look to our code, I added like there is and there is like an admin root and in
[2:15] that admin root I added the the sign in button. And here we also have sign in. And this one does nothing.
[2:25] But we probably going to have to hide it when not signing in. And if I sign in
[2:39] here, then we got a page, right? Nothing here right now, but we got like the
[2:46] canvas and here nothing. That's going to be when we save the data. And here that's going to be the user. Maybe at some point we're going to have like a
[2:54] profile image and this kind of things, right?
[2:58] So, not too bad. No, if you was here in the previous
[3:07] episode, I say that we want to use something different that the original
[3:12] Papirus for the edition. So when I originally
[3:19] stylogs released papirus few years ago, I also developed my own uh library that was a web component where you can write
[3:28] and then you get that uh notion style of adding things here.
[3:36] But yeah, this library has some flaw. I did not maintain it in few few years. So it has advantages for sure because it's
[3:43] super small and it just works with the dome which makes it really fast but like I think there was some bug in the in the
[3:53] in the undo here it works but sometimes there are edge cases anyway I think it's better to not use that library because I
[4:02] don't maintain it and instead we can use tip tap which is used by a lot they probably
[4:11] have like zillion stars on uh on GitHub I guess. Yeah, they have enough stars
[4:17] and also use it in um in proposal.net networks which is also a spelt app. So
[4:25] we can basically migrate the setup and the code from there. That's just going to be easier.
[4:35] So today I propose that we set up tiptop tab by just going back and forth from one app to the to the other. Right? So
[4:44] if we have a look to
[4:53] proposal.network just for Yeah. All right. So tip top. Okay.
[5:04] You see, we going to need lots of uh different libraries here. So, we going to need the tiptop core and we going to
[5:13] need some extension because why not? But if we have a look
[5:20] to their explanation, I guess somewhere there should be like an explanation of how to install
[5:27] things. I think it's relatively modular in the sense that You create a project. Then you install
[5:36] core PML starter kit and then in a component you make one editable
[5:45] basically and then it becomes your uh your element right and then you can add also some uh some action.
[5:56] But if you want for example I don't know like to highlight code or to have some uh styling for the table then you need
[6:05] some extension which we're going to install. All right.
[6:11] So let's do that. I will have this one like this here and here.
[6:21] W not going to be excellent. So let's do that. Okay.
[6:30] So here I mean my papus reborn. So we are
[6:38] Oh we had core
[6:47] pm starter kit. We start with that and then we add all those
[7:05] extension. Okay.
[7:08] And then this this one
[7:20] seller whole typography and
[7:29] underline. Typography and underline. All right.
[7:37] Good.
[7:40] Then let me check if I had some configuration somewhere. I think there was because I
[7:50] have a Stack Overflow issue about it that is
[7:58] popular. Where do I see my answer?
[8:08] can see here.
[8:12] Top. Yeah. So, we installed that. Uh, we're going to need to import the
[8:22] extension. But that's done. Okay. Nice. Okay. And blah blah blah blah blah blah.
[8:31] Okay. So he actually had the good idea to
[8:39] make a constant for the editor which is nice because you see when you
[8:48] [Music]
[8:50] initialize what is it an editor you provide the element extension
[8:57] blah blah blah and here I already did that. So that's going to be really
[9:05] really useful for us because we're going to be able to just take this over and we have our
[9:13] article and it can be cool, right? Okay. So let's try that. So here
[9:20] I take the constant I move it to
[9:32] to right add. So we want a start
[9:41] block tip top markdown. Ah yeah that's a good point.
[9:47] when we going to good afternoon when we going to save the
[9:55] document. So here we're going to start writing text, right? Blah blah blah. No, it's not editable. And then we want to
[10:03] save that in our back end. So in our satellite and we don't want to save
[10:10] HTML, I think because we will have all the formatting and stuff. But we we want to save
[10:19] the old doc and it will be also really useful if if we can manipulate that doc
[10:26] and maybe the best format is having markdown and I think it doesn't support
[10:33] that tip top natively but it has like a plugin called tiptop
[10:42] markdown. Kudos to the one that has implemented that even though it doesn't has been updated in a while. But if we
[10:51] use this then we are able to convert all the things automatically to markdown.
[10:57] That means that when we will edit our text in the UI then every times it there will be an event that will kicks
[11:05] and we will get all the markdown. So yeah that's really cool. So I installed it. No, we should be good. Okay. So,
[11:14] code block, we want I block, we want typography, we want underline, we want to not add tracker to the HTML
[11:22] tags, markdown, blah blah blah. We want table that are resizable. Yeah, really
[11:28] nice. And then let's take the editor component. So, what do we have here?
[11:36] Just a bit of styling with the editor toolbar. H that's nice.
[11:45] So let's Is it agnostic? Yeah, that's agnostic. It
[11:54] seems okay. So what I subject that we do? We don't
[12:04] have tailwind but we can do something
[12:09] similar in the UI. I had this either editor. We're not going to
[12:17] have this and that right now. So we going to I going to add it
[12:24] afterwards. And we want Yeah, it's
[12:32] good. And we need a type called markdown. What do I have? Ah, yeah, it's
[12:39] nice. So, we just want to have a type that says what's our type? Let's call
[12:48] it co that will probably move later on. Okay. And then we want the editor
[13:01] content. All right.
[13:06] And we add this one like this.
[13:14] Okay.
[13:15] But as I said, we don't have this. So instead we going
[13:23] to somewhere I should have an article
[13:27] [Music]
[13:31] here.
[13:32] Yes. Now you see I already made like an editor here. So what we going to do? We're
[13:40] going to style the article here.
[13:48] article article and this I will remove.
[14:01] Oh, or we going to keep it
[14:08] [Music]
[14:09] because let's call it dock editor for now. And here we use the
[14:18] editor. This way we can add all the persistence at uh at at that level.
[14:25] Right. And here we're going to need to pass some content. Yeah, exactly. So if
[14:31] we have a look where that's using so content will be string.
[14:45] So yeah, that's that's really interesting. So we
[14:51] have content which is a string. So let's call it hello world and let's make it a
[15:00] title and on update will be the function
[15:08] that kicks And we're just going to make a console
[15:18] log for right which is disallow it but doesn't
[15:24] matter. Okay. And here in the editor we going to have this and in the
[15:37] content. Yeah. I'm not sure why it's a wait here.
[15:45] Okay, this will go at some point
[15:55] and okay, we have the extension. What does it look like?
[16:02] Ah, not too bad. So now if everything goes well, I should be able to click here and you see we already got some
[16:12] editor that is working and every time I'm um I don't know like doing some
[16:19] stuff. Of course it's HTML. Oh, it works. That's really nice. Okay, that's cool. All right, not too bad.
[16:33] Yeah, I mean we we have to style things, but that's a good start, I think. And
[16:40] when it kicks, we will be able to to save that.
[16:43] So, let's uh Okay, here uh because I got the
[16:52] margin and padding. All right, which makes sense. and this ear. H that's why
[17:00] we add those ear pros. What's what's
[17:08] what's pros in tailwind? I don't remember tailwind. Let's
[17:17] suppose typography. Okay. I going to have to
[17:29] check uh if I want that. Ah, it's a it's a way to style the size of the text and this
[17:37] kind of things. Okay. It's probably something we can we can have a look.
[17:42] But one things for sure is that we don't want an outline, right?
[17:53] So it's in article it has a div within.
[18:04] So okay article but that's really particular. So
[18:10] let's just do like this for now. Content edit table. And here we're just going to put
[18:20] [Music]
[18:21] outline one, right? Yeah, just a bit more beautiful.
[18:28] Okay, it's a start. I mean, it's good to go. So I will format
[18:38] things. And before we move, I create a punch editor.
[18:50] And in editor, we skip
[19:02] up. Okay. One things that I want to add maybe just as I can take it offline
[19:11] but I want to have like the editor toolbar. I think that's cool to
[19:18] have. So here we should add a header.
[19:25] Okay. So we have header. Where was
[19:34] I? Here. So, we add header and then we add
[19:47] toolbar. And we're just going to add like a a bold button right now. I think that's enough.
[19:54] So here we're going to add editor tool
[20:02] bar with a button. Let's call
[20:14] it okay. It needs an icon.
[20:21] So we want a button on click. We want to do that stuff
[20:39] here. Okay. So we have a props blah blah blah editor is
[20:48] English. Ah I don't have yet added that library. That's a really useful one. So we going to do that right now.
[21:04] So it's a library that comes from ICGS which have tons of utilities or
[21:12] tons which are some utilities and one of those is is nish
[21:20] non- noolish and so on and I found really you know instead of checking is and defi is nothing blah blah blah it's
[21:28] just like a short end to do that and it's kind of handy Because if I use
[21:35] that, I know that it can be undefined or null, but I don't really care. It should just be defined basically. But if I have
[21:42] then niquas equal equals undefined, I know that the value was set on purpose to that. It's kind of
[21:52] like a I don't know, it's a convenient way of coding for me. All right. So, what do we say? One
[22:00] click. We want this. Uh, we want an in bold. So here we
[22:09] should have a nic bold I guess.
[22:15] Yeah. So we going to move it here. Yeah.
[22:28] And uh that's a bit bold. So we're going to
[22:36] need some uh some something at some point. We're going to need a sty glass
[22:46] icon or whatever. I guess. Oh no, it's already unled for me.
[22:53] Oh, it's really beautiful. Okay.
[22:59] and disability. All right. And here it's
[23:07] going to be bold. And here what why it complains? Ah because it's already SLV5.
[23:18] Yeah. Nice. Okay.
[23:20] And then so toolbar
[23:27] toolbar and here we need to add the
[23:37] header not too bad. So technically I yeah it's ah so if I right now when I
[23:48] select something click here should b not ball not ball a cool so we have the concept that works out so to give you a
[23:57] brief explanation of what's happening here so when this is loaded we pass some string and then it goes in this
[24:05] component and when the component is mounted it create a tiptop editor with all the parameter and
[24:11] stuff and once it's mounted it exposes the editor here to the consumer
[24:20] which get binded and then it's rejected in the either and in the either when once it's
[24:28] set then we can use it and here there is a function from tab editor chain focus
[24:35] toggle focus which is the part that is selected,
[24:43] right? Which you can use to bold or unbold stuff. All
[24:50] right. So let me just format things and we going to migrate that
[24:58] [Music]
[25:06] to to V5. And here I think I want to
[25:15] use Yeah, I'm going to need to clean that.
[25:22] So we want to use the
[25:33] translation,
[25:45] right? I want to auto fix the order of the imports. Last week we installed that uh
[25:55] okay so ahi blah blah blah on action. Okay. So that's uh that's fine enough for now.
[26:04] There are few things here that comes with it which annoys me.
[26:13] So here fit the
[26:20] bar and this is more format. So we're going to just put it on
[26:40] main. Yeah. No, let's do that afterwards. So, I don't have set anything particular. So, I just going
[26:49] to can we so we don't want the wiki. We want the issue and preser. We don't want
[26:58] project don't want all merging. We just want squash and subjecting automatically decllete there.
[27:08] It's a bit more. Yes. So squash.
[27:14] Okay. Now here if I pull have changes open. Yes.
[27:22] So going to pull and format. All
[27:34] right. Okay. That's good enough. It's some stuff I can uh tackle afterwards.
[27:42] So let's migrate those component to SW V5. So let's start by the end. So here
[27:51] we want an interface props with the editor here. Yes.
[28:01] Let editor. Oops.
[28:05] Oops. And uh then this becomes a derived of the
[28:14] editor there. All right. So that's good. Then we want the header. So it's the same. We
[28:23] have the props
[28:24] [Music]
[28:27] here actually.
[28:34] Can't we do that? I think we can,
[28:41] right? Yes. So, we can pass all the props down. And uh
[28:51] so we want this one too. So here that's going to be a
[29:01] state. It's going to be undefined, right? Because it's binded. And here we
[29:08] have props. So we're going to have the
[29:16] content and a function, right?
[29:27] content and undate. Not bad. And finally, we have
[29:36] this one. It's the same. We
[29:49] can pass down everything.
[29:56] What? Oh, that's annoys me. Yeah. But all
[30:03] right. So, just my editor that is not happy with it. Okay. So,
[30:14] content on update going to be a bit different.
[30:25] Nice. Uh no, it's because it's optional for some reason.
[30:31] Editable is for some reason also optional. I just going to stick to the same um same
[30:41] shame. Okay. And then here we got
[30:50] Oops. Oops. Oops. So we got content on update which going to be undefined.
[30:59] Editable going to be set to true and edittor going to become bindable because
[31:06] we want to expose it with undefined. That should
[31:14] do and this one is use which is already in SE V5. So if we update still works right.
[31:30] Okay.
[31:36] So, okay.
[31:50] Now you see every time things are happening here basically
[31:58] We can save that to the satellites.
[32:05] But if we do that from the UIP part, that means that the UI should both take care
[32:11] of the the all this fancy things that has to do with the editor while also doing some persistent
[32:20] and some logic because we should respond and so on.
[32:24] So instead of that I would rather like to use a web worker to defair the job.
[32:36] this way basically we have that's our browser right that's our
[32:51] application but then basically we have the UI where we do the
[32:59] addition and here we trace a
[33:05] line to a con
[33:13] that web brower. And here we're going to have the UI. This way we do things.
[33:26] And what I like to do is actually every time I change things here
[33:34] because it's cheap, we're going to save that
[33:40] to storage that also lives in the UI, right?
[33:48] And we're going to use index set db this way as long as we know it's
[33:57] always push push push push push push push. And here what we can do is we can implement like
[34:04] a I don't know like a a timer
[34:13] and it can takes the the the changes and when it notice when it has the changes
[34:20] it push that to the satellites.
[34:31] persist the data, right? That could be that could be kind of
[34:38] cool. And this way editing also work offline which is
[34:45] nice. And maybe here we can even do if online then save uh if online and sign
[34:55] it in save data. I think it's kind of convenient that
[35:03] way. Maybe the only downside is depending of how implement that it's that you can just
[35:12] update one post at a time. So maybe we should have like some sort of ways to structure the
[35:20] data but uh yeah can be nice. So let's see what I did in
[35:28] proposal because yeah I always do the same. So we have various worker notably
[35:36] one to sync the content here.
[35:43] Okay, with a worker here that starts and stop with some logic that we going to
[35:53] steal. And I guess I have a service. I always implement the same pattern. It's
[36:03] funny. We have a worker that is not yet
[36:09] SP V5 compatible and when that stuff kicks in
[36:18] it starts the worker and where is that use it's a component that's
[36:27] interesting that that's not the best place here I think oh with a Juno
[36:36] component I've been fancy here interesting and yeah so let's do
[36:44] something like that before that I will just check what did our on update
[36:54] here no on update equals so on update it was set content and yeah it's what I
[37:00] told you it directly save in index DB ah maybe let's start by this.
[37:12] Okay. So, we want to start with this part
[37:19] here. This way we can start pushing data. So, we want to use index DB. For index
[37:25] DB, I actually really like to use EDB key val. It's like a super tiny library that simple. works like a charm. Yeah.
[37:37] No, it's really cool.
[37:43] So, let's do that.
[37:51] Then we going to add a EDB services.
[37:56] Let's use the same pattern
[38:09] and that's going to be really really similar actually. Yeah.
[38:25] So let's initialize uh why it's called proposal
[38:33] store. Okay, we can call it then
[38:42] popular browser comes from Tik Tok. Here we have
[38:50] EBQL and we going to need some DB name is store name. So DB name
[38:59] going to be PS post I
[39:09] guess. And why is it what's user store? Ah use store. Okay my bad. Use store is type.
[39:21] Okay. Create. And then we have a set
[39:29] content. So yeah, let's not run the wheel. And we're going to need proposal
[39:37] content is markdown and set money. It's atomic to
[39:44] set multiple keys. And we want to save the last change. This was this way we
[39:51] can detect in the worker when was something done or not. And proposal
[40:01] content here that we going to call post content and here we use the store.
[40:14] This way we can exactly have the same thing
[40:23] here which was in the
[40:37] dock. All right.
[40:44] So if we know I load everything.
[40:50] If I start writing, go to my application index DB.
[40:56] You see we have the papyrus post now. And in it we find the last time it
[41:03] was changed and the text in
[41:13] markdown. Yeah, I'm I'm a bit dumb, right?
[41:17] But uh yeah.
[41:22] Okay. And just to show you something in the
[41:29] editor, we have that on update. So every time something change in editor, it kicks and when we do on update, it gets
[41:37] the markdown. So I guess there is probably a limit in the size of the document. I don't know what how
[41:45] big but so far it's pretty pretty pretty nice.
[41:53] Okay, so that would be already it to save in index
[42:07] DB. And now that we have saved in index DB, it would be nice that when I start
[42:14] here, by the way, that's a post
[42:24] content. Yeah, it's better.
[42:33] when we load the the page here that we don't start from nothing, right? since
[42:40] we already have data in index DB. So I guess that
[42:55] somewhere I should have this. What was that?
[43:21] So this clearly read the context from index DB. Uh there is an init function. Okay.
[43:49] So yeah, let's think about it.
[43:52] So what it does is when there is a new key, it is Yeah.
[44:05] Yeah, that's interesting. It's like that's the
[44:15] function that will be called when we click E new.
[44:22] So not only it's like ah when you sign in or where the
[44:33] root key the the past change then it goes in in
[44:43] it and in in it if there is no user it say oh no you don't have the Right. But if there
[44:54] is a root key which is a pass it will generate a new
[45:09] document and then here on the contrary if there is a root
[45:18] key it tries to take the info from the dock and it feels oh yeah
[45:29] so it's already all the logic um yeah I think we can do something
[45:38] similar that's that's not too bad so what we would do is basically
[45:45] that when we are editing a document here Here you would have something like the the key of that
[45:54] document. Obviously not what we going to use um for publishing because we're going to
[46:02] want nice URL but as document URL that could be nice. Yeah. All right. I like it.
[46:11] So let's just do that for today. So instead of
[46:20] submit we going to call that post.
[46:27] Yeah post services. Ah no bright
[46:37] blog edit services too
[46:48] bad. Okay. And I take this but everything. All right.
[47:01] So this is correct. Do we have a user option already?
[47:07] Yes. The user option is either the user or undefined or null. Good key metadata. We don't have
[47:16] metadata yet. Proposal content is marked down. So I I should probably start having a type for this.
[47:36] So instead of having markdown everywhere. Ah, I put that in Juno.
[47:43] Yeah, I have to say I like that. Not that I'm convinced by my own
[47:49] uh own stuff, but it's not too bad. We can always iterate on that later. So markdown and here that's going to be
[47:58] post content which we will use here two because it's same same
[48:13] and okay. So init user
[48:25] post. So um where was I? Yes.
[48:51] If we use nano ID, they are a bit shorter. We can also use UU ID. UU ID are a bit longer. But then we
[49:00] spare the
[49:01] [Music]
[49:02] library. Yeah, but I like no idea.
[49:06] But we can also what is it crypto random UID? Right. Okay.
[49:16] Template. We're going to add a to-do. So it's a way to not start with an empty
[49:25] page. And in it is an EB service that we going
[49:33] to copy. And there are lots of stuff that
[49:41] we don't have yet. So we're going to have to trim a bit. Metagata post
[49:48] content. We have that document. We don't have that. New proposal assets. We don't have it's all the stuff that we're going
[49:56] to need to add. And we don't have this.
[50:13] all the stuff that we going to have to
[50:23] add. What's proposal key? Uh, see, we need this one. So, I'm going to
[50:32] have post key and metadata we don't have yet.
[50:42] post content we have asset we don't have doc we don't have
[50:47] yet the store okay so then here we have an
[50:56] init but all the stuff that we don't
[51:06] have post Okay. Ah, and this one we want to
[51:15] because we want to reflect the URL in the bar in the browser. Where am
[51:26] [Music]
[51:29] I? I need stuff,
[51:40] right? And we have a replace history here. Oh,
[51:48] fancy. So, I going to add that here which going to update the window location. Okay.
[52:00] Tuk tuk. So that's good. We don't have that yet.
[52:06] We don't have toast yet. To do toast
[52:14] error. That's something I can do offline. And here that's all the part where we retrieve the document if it
[52:22] already exist and then initialize with the document that we comes from the satellites.
[52:33] So here to retrieve data from
[52:42] satellite and load and we going to it's funny what's
[52:51] result okay let's do like this like this and for now we just
[53:00] do from satellites to do toast and here we have that.
[53:11] Okay. Yes. Okay. And now where did we see that? That was initialized.
[53:25] that was in the submit.
[53:34] So that's in our admin pas or in our doc editor.
[53:44] Yeah. All right.
[53:57] Okay. So, let's just that in the doc editor that we have
[54:05] here. We can discuss if it's the right place. But we have to start somewhere, right?
[54:12] And here we want
[54:19] user user store and the root key. Where does that
[54:27] come from? Ah, nav derived. Nice.
[54:34] No dive. Don't need
[54:47] that. Okay. So ah it's duplicated page. So value contains page.
[55:05] use page from upstate instead. Can I use
[55:15] that? Okay.
[55:19] And but that's maybe we can get rid of it completely.
[55:30] Let me check that because that would be something that we this way we are right from the start
[55:44] right. Come on. All right. So if I take this one, what do I do with
[55:53] that directly? Nice. Okay.
[55:58] So this means that we don't need this actually.
[56:05] But e we can use page and oh what did I did that page
[56:12] dohood do id what do we page
[56:21] dot hood dot id that's not what we want
[56:47] it. All right, I will do that.
[56:59] offline right this way we don't lose time here so I remove this puff
[57:06] puff to do migrat to
[57:14] v5 and here I remove this and we're going to import
[57:22] that all Okay result and we need an
[57:33] effect and what does it use? So user store and root
[57:40] key. Okay. So if this change or this change then we won't need it.
[57:48] Maybe we're going to need some some debons at some points, I guess.
[57:53] But yeah. All
[58:00] right. Ah, you see. So here, if we go to admin, that works. We have admin and
[58:08] regenerated a key, which is nice.
[58:18] And here it generates another key, but that's something we can improve. And here we have the post key,
[58:26] which is nice. Doesn't match, but yeah, I will fix that. All right. So, let's call it a day for today.
[58:36] Um, we have set up the editor
[58:42] with the possibility to toggle stuff and we have
[58:51] implemented this part where from the editor we save in the next DB. I will
[58:58] finish the interaction um this
[59:04] week this way. Next week we can implement the web worker and once this
[59:11] is in place we can start saving the content in the satellites. All right. So yeah step after step we're coming there.
[59:22] So thanks for having on the call. If you have any question ping me anytime as always and enjoy your week. Aby.
