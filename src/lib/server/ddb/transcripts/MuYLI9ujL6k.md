---
videoId: MuYLI9ujL6k
title: Papyrs Reborn: Crafting the Publishing Wizard 🧙‍♂️✨
streamed: Streamed live on 26 May 2025
url: https://www.youtube.com/watch?v=MuYLI9ujL6k
---
[0:01] Hey everybody, welcome in this new episode of Juno
[0:08] Live where we continue to develop our blogging platform that anyone
[0:17] can fork and launch in their own container like I said it. All right.
[0:27] So, let's continue and see where we stand.
[0:32] So, I did not work too much on it this weekend. I mean, not directly because I'm working on some indirect things that
[0:41] hopefully we might be able to test next week or the week after. That's going to be really cool. But uh
[0:51] yeah, meantime we were at this point. So I'm able to sign
[1:00] in, create uh uh a post, right?
[1:08] and today
[1:14] 26 those are saved on on on on in our container in our satellite. Let's see if
[1:21] we go to the administration console that runs locally, right? I should have a
[1:29] satellites for this uh tools. And if we go in the storage,
[1:38] um I'm going to sort by this uh maybe descending. Yeah, you see we save data.
[1:48] Last week we also um started implementing uh something to
[1:54] uh upload images right here. we build that and uh so at this point I mean
[2:02] that's the bare minimal but we kind of can brighter blog post right so maybe
[2:09] let's do like
[2:21] um right so we have a blog post Right. And now the next step
[2:29] is to make those available for the public because again here I'm in an
[2:36] administration view and what we want to have is have like both admin and user view.
[2:44] So I added like a publish action in the mini which open a model where we have two days work to do.
[2:57] So my idea here is that we build a wizard
[3:05] and maybe we can picture that. So my idea is that we have
[3:12] a a wizard and in the first step the user can maybe edit
[3:21] detail description and or maybe we do just one
[3:29] step that's a good point maybe we do just one step I mean unless the success and so on
[3:37] anyway and here the URL and somewhere what I want to build
[3:44] is having like maybe you can have it like that and here we have like a a summary
[3:53] or or what what the blog post will be maybe it's better than having
[4:02] multiple step let's see and then here we have a button
[4:09] publish. And I guess that when it publishes, let's go to a next step where
[4:17] we're going to have something like in progress, right? And if there is
[4:26] an error, I guess we're going to come back here with a toast or something.
[4:31] And if it's good, then we're going to have
[4:37] that success. And maybe in the success pane, we
[4:44] can add a link to public post. All right.
[4:53] So basically what you have to do is we're going to have like build metadata review it publish then discuss oh we want to publish and then we are good.
[5:04] All right so let's do that.
[5:12] All right. So publish.
[5:19] [Music]
[5:24] Um I will to spare time I will again go to proposal.network
[5:36] where we probably have some input.
[5:46] Oh yeah, but it's that's outdated price text. Oh, that's really
[5:53] specific, I guess. Oh, no. So, I got an input with
[6:01] placeholder that has an input field. Do I have something more modern in Juno?
[6:10] Let's see. Probably not. No, it's same.
[6:21] Same. All right. So, let's do that. H maybe have a value
[6:29] here. Oh, okay. So, we want to have the title.
[6:35] So I ced a root called nothing here I guess or do we
[6:44] have profile model? So we have the publish right. Okay. So in that publish model as
[6:53] I said we want to have some kind of steps.
[7:00] So let's define those. So we're going to have like step which going to
[7:09] be uh in it in
[7:18] progress success and error maybe or we go. Yeah, let's see if we
[7:26] need that one. And when we start it's always in
[7:32] it. And E
[7:41] step equals in progress or even success.
[7:50] Maybe success.
[7:54] else step equals in
[8:02] progress and else let's do that
[8:11] and maybe if so here we're going to have e success maybe it's
[8:19] a of course that's to-do right in progress Yes. And here we want to
[8:28] have the uh
[8:35] publish edit. I think we're going to do that. And I want to have a fade
[8:42] effect so that when we navigate there is a bit like a so that way it's not too rough on the edges.
[8:52] And here I propose that we
[8:57] [Music]
[8:58] create directory publish. And we add a component called publish
[9:08] edit. And do we get anything here? Not really. Ah on close. Do we have on close in it? Ah
[9:17] yeah. If we add the button console I guess.
[9:24] So like this and
[9:27] [Music]
[9:29] here we add finish
[9:35] edit and close. All right.
[9:40] And I guess we want to have the form in this uh main component. And from
[9:49] this one, we're going to click to go to the next step and run the form.
[9:57] So, but the form will be deconnected. But is that an issue? Do we need a
[10:09] form? Yeah. Yes. Yes. Yes. Yes.
[10:23] submit. All right. So here we're going to do on submit with I think I
[10:35] guess this one going to
[10:44] be but on submit we want to have what do I use for unsubmit?
[10:59] Submit event. Yes, submit event. Okay. So
[11:07] E let's have the
[11:16] con publish that will
[11:24] be let's call it on submit here it's going to be a sync and
[11:31] here we will prevent default to not update. create URL and here we will do the effective application that we will
[11:39] create a service and here we pass this one. All right. Why does this Yeah. Yeah.
[11:49] Come. All right. So, and here we going to have
[12:01] value. Okay. So we want to have something like that.
[12:08] So do we have the title here? Yes. Publish edit text detail.
[12:18] So publish edit text detail. And here we're going to want an input
[12:27] field. Then uh delete from the rad. Yes. What do we
[12:33] want? We want uh the description. Do we want to have it optional?
[12:47] H. Yes. Yes. Whatever.
[12:53] So description and then here we want to
[12:59] have to do URL. I'll come to this later. And then we want to
[13:11] have to do we want we says or I said we want to have
[13:20] uh preview. Yeah. So we put everything one in the in the in the same preview blog
[13:31] post. Do I have a notion of toar here somewhere?
[13:38] Yes. You see, I have no idea if there is a class for that,
[13:45] but Oh, yeah. But that's really specific. Uh ah button.
[13:53] Yeah. All right. So, button toolbar. What's that?
[14:05] Looks funky. Yeah, but it's in the toolbar
[14:15] submit. So, um yeah. So, give class aside. Yeah, I will
[14:25] use Is there a hole for whole toolbar by the way? Yes. Nice. So we want a button
[14:32] of type button that will
[14:35] [Music]
[14:37] be the console option. I guess we have a label for
[14:46] that console. Yes. And we want a button of type submit. That will
[14:53] be on submit. And
[15:03] publish. So, uh, publish
[15:10] text publish. All right. So, what why is it
[15:23] complaining? Come on. Ah, yeah. I'm dumb. Sorry for that. Uh, no, we don't have that. We just have a button
[15:32] here. And um, I guess we're going to need some style at some
[15:40] point. Like I can imagine that the toolbar we need a display flex and a
[15:54] gap. All right. What does it look like? All right, not too bad. Yeah,
[16:04] technically this one should be a primary button
[16:17] because otherwise we don't know that.
[16:22] So yeah, that's not like super important, but still I would like to have
[16:31] that. So is it called primary but it's in button which is a bit dumb.
[16:38] So technically I can call this one button.
[16:47] Wait, wait, wait, wait before breaking everything. Is that used
[16:59] somewhere? Okay.
[17:02] So, let's call that which is a bit the thumb
[17:11] name default. Is that a reserver keyword?
[17:21] Anyway, like this. And then we add the style
[17:37] primary primary. So what do we want? We want, we want, we want, we want, we want, we
[17:46] want background, color
[17:54] primary, no thanks. Color primary contrast. And if it's not disabled,
[18:15] What does it What does it look?
[18:31] Yeah. Not sure. Oh, yeah.
[18:34] But it works better when you use your own medicine,
[18:43] right? Yeah, it's a bit uh bit ugly.
[18:53] So, there is no tertiary color. Seriously.
[19:01] of variable. So we have 10
[19:09] privacy. Oh yeah, funny.
[19:24] So no, that's even worse. So let's just do that for now.
[19:30] All right. So, we want the
[19:34] [Music]
[19:36] title. Okay. Okay. Okay. Okay. Okay. So, for the title, we want an input field. So, here
[19:45] I think I spotted an input field before. Let's do let's uh
[20:00] All right.
[20:01] So, do we want to bind those or just pass them on
[20:17] submit? Yeah, I don't know. I'll just bind them.
[20:28] Um oh no that's stupid. So the title will
[20:37] be here right. So here I will have a input
[20:44] type text bind value
[20:52] right. So what did I do? Yeah.
[21:01] And what?
[21:09] Where? What?
[21:16] Oh, why did this disappeared? This keeps
[21:23] here where? Okay. Yeah. Come on.
[21:31] So, why is this not the full length, right? Something like
[21:43] that. Yeah. And padding. No margin. Something like that.
[21:56] Yeah. Yeah.
[22:00] Um now the thing is like last week what we implemented that
[22:06] when the title change here it actually updates the metadata
[22:14] with per extension update index DB and the the container. By the way, I changed the I
[22:22] remove last week we used uh document dotquery selector which was relatively ugly, right?
[22:32] So I added a new context for the editor where I can save
[22:41] the reference to the editor. And this way here we are able to get a direct reference to the object on which we want
[22:49] to take the first H1. Technically here I could even check
[22:56] if it's the first element but yeah. All right.
[23:02] So we have the metadata. So technically we can take the editable data.
[23:12] So when this
[23:14] [Music]
[23:17] component renders what I can do is an
[23:24] onmount or an effect on mount on
[23:33] mount we can load let's call it like that.
[23:42] So, okay. All
[23:50] right. And here, oh, what do we do if there is an error? It's a bit aware there.
[24:06] So if there is an error here, it's really like bad. So we going to
[24:15] close and we're going to toast and the message will
[24:31] be will be get
[24:39] table to load. code the
[24:46] post meta data and content. This is unexpected. Yeah, it's not like all right.
[25:01] So, where was I? I close a bit. So if we're going to
[25:09] have publish it
[25:16] no error get and we send the what
[25:31] omit message.
[25:41] Ah, yeah. All right. Okay.
[25:49] So, when I get the edit tableable, I get the metadata, the post content, and the post key. We don't really care about the
[25:58] post key, but we do care about the metadata and the content.
[26:07] So, metadata and content, right? And if we get the metadata, it we can
[26:17] initialize the title. And since I'm already here, I will also add the description, right?
[26:32] Uh, can't this return null? I guess so.
[26:43] So, just for the state of the art is itable.
[26:53] Ifable is noullish edit
[26:56] [Music]
[27:00] tableable length we just silently ignore that or
[27:08] we display an error. No, we going to silence that.
[27:20] No. So, what we're going to do is here I put this and
[27:32] almost Yeah.
[27:35] So, home error on load and
[27:44] none. And here we do that. And here we do. And here we do
[27:55] this. Yes. Okay. Super. All right. So, if I uh refresh my screen, I should have a title. No. No, I don't have a title.
[28:07] What the hell? What did I do?
[28:14] So, one step at a time. Oh,
[28:28] yeah. So, we got the content, we got the but we don't get the
[28:42] po we don't get the post meta data which is a bit weird
[28:49] because here I save the meta data. No.
[28:57] So if we check the memory here. Yeah, we have Oh, what's happening?
[29:32] Oh yeah, of course.
[29:42] Yeah, it's a bit special. So it's because
[29:50] um query selector you see there is no H1 because
[30:00] this one is a is a P and then there is no H1 plus P because this one is a P after a P.
[30:13] So maybe we should just take the first line and the second line and
[30:21] uh assuming yes could be could be nice. So that would be
[30:29] uh what's the first line is the
[30:47] entre I'm not sure maybe it's one or two Sometimes I ask myself things.
[31:34] H it's because we got a reference here but this as a content editable.
[31:43] Oh funky. So this mean that we want actually to have
[31:54] a content editable article. Come on.
[32:12] Yeah, but what if there is some case sensitive or whatever? Ah, should not
[32:20] matter. No, we just want content to the table, I guess. Oh, we just pick the first
[32:33] and let's just pick the first. I think we're going to be fine. So, here that would be first.
[32:41] Anyone try the article contains a
[32:49] div is the content edit table.
[32:56] Okay. And then we have Yeah.
[33:14] Not too bad. All right. Okay.
[33:30] So now if I go to publish. Oh yeah. Yeah,
[33:38] that's better. So, uh blah blah do
[33:46] editor fix getting
[33:57] H1. All right. Blah blah blah. We have this. And we want also a description.
[34:05] And the description I think will be more like a text area.
[34:12] So text area I don't know like
[34:21] five sorry um bind
[34:33] value.
[34:38] What? Ah no it's not the same. How do I handle text area? Seriously, I don't have text area in Juno. And that's kind of fun.
[34:51] Um, do I have a text here? No one is
[34:58] there. Do I had like a text area in the original app? Yeah.
[35:10] Even here you see. Ah, we Oh, that's a not too bad.
[35:23] Um, okay. Okay. Uh, whole five and we have bind value
[35:34] description. B value description.
[35:41] And yeah, okay.
[35:50] So that's interesting. So now we should have both.
[35:59] So let's
[36:01] [Music]
[36:03] uh sorry text area. Okay, why
[36:13] not? And then now we want to have some limitation on the size.
[36:21] So what we going to do is I'll add
[36:29] like con let's do
[36:41] publish. Yeah we we can review that.
[36:45] So, so this mean that in the talk editor first
[36:53] uh we should limit a
[37:01] uh what
[37:14] What does it do if I have
[37:23] like Does it crash an error?
[37:29] No. But it works if I do that. Yes. So, we have that. So here we're going to
[37:43] use and uh this mean as well that in the edit
[37:55] here when we load. Yeah. And when we load E, we do
[38:05] the same. And
[38:14] then
[38:15] [Music]
[38:17] so we take placeholder. That's a nice uh nice add-ons.
[38:27] And the size Right. And we do the same
[38:39] for the image. The image title,
[38:51] please. Okay. Nice.
[39:00] And here. Yeah, it cut it down. So, what we can do instead of this
[39:19] is Yeah, let's let's let's keep it that way for now.
[39:28] Give description is links
[39:35] to just that will be a bit more beautiful I think.
[39:45] Yeah. All right. So, we have those two, which is
[39:54] nice. And uh and now we're going to come back to the URL.
[40:04] Let's add a preview.
[40:08] So for the preview, that kind of would be nice to
[40:15] have like a the HTML. So let's see. Oh, I do that
[40:28] in proposal.net networks because somewhere in the process here you have a
[40:33] [Music]
[40:41] preview HTML markdown that sound like the kind of
[40:48] stuff that yeah markdown to HTML is what you what we want.
[41:01] So we we we can do two things. We can don't do a
[41:07] preview and then we just change a
[41:15] flag. Let's say that's the browser, that's the satellite. We can do nothing
[41:23] here. No preview. And here we just change a flag
[41:30] like do it. And we build a serverless function that generate the
[41:40] HTML. And then do the generate. Oh, that's really really small. How do I zoom?
[41:57] here and then it generate the HTML and it uploaded back here.
[42:11] So the advantage of that is that the publish on the front end side is quick and all the work is done in the back end
[42:21] and yeah it's kind of nice
[42:29] but the user will only see what really re really result once this is published
[42:37] And my idea anyway is to show a progress until it's finished. Not like to to to defer the work and say, "Okay, this one
[42:46] can continue to edit and then wait." So in at least right now, I I'm thinking that the user will wait.
[42:55] So for those reason, I kind of think that we should not do that.
[43:02] But instead here we should generate the
[43:15] HTML. We present a preview to the user.
[43:19] So the user say, "Oh yeah, that's what I want." And then here we send the HTML on the wire. And
[43:27] then we set the flag. do it kind of like a two steps you know like the
[43:34] publish publication will work like one upload HTML two
[43:44] trigger or set flag publish
[43:53] and three generate the root and this last step. Maybe we can do that in the
[44:00] in a serverless function. So, let's steal some code. All right.
[44:09] So, we going to go full steal stuff. So, we going to take
[44:16] this markdown util here and I'll put it in
[44:24] our things here. And I need market. All right. And what version of market do I use? 15. All right.
[44:39] So, what version do I get? Yeah. Good. So, and do Okay.
[44:55] Create. So then it means that here we should have this stat
[45:02] that's compile. Why? Why is it complaining behind? Yeah. Yeah. Blah
[45:12] blah blah just because he wants that. All right.
[45:22] And now that we have the script, we
[45:31] can borrow this one, which also use
[45:39] this. All right. Okay. So, let's do that. So we going to have like
[45:50] uh let's call it like that. So we do in our
[45:58] things we create a component HTML
[46:07] markdown. All right. interface probes and as property it takes
[46:25] marker and on mount on
[46:30] effect transform markdown to HTML
[46:39] uh effect and here let's put the content here and
[46:47] here tag transform pop markdown this way every time you change it trigger that
[46:54] stuff and uh funny
[47:22] Okay. Or could it be noullish? It cannot be nourish here
[47:27] since we do that. And here we have let
[47:34] HTML state string. All right.
[47:46] And right. Why did I do that? I have no no
[47:54] clue. But that's probably for something else because Oh, no. We want markdown.
[48:02] Oh, no, no, no. We don't want markdown.
[48:04] We want HTML.
[48:15] So, ah, it's because I use the editor. I'm a funny guy. I use the
[48:25] editor here to display the text, but I set it as editable to
[48:37] false. I'm not sure why I do that. Uh, it's because I want to run the
[48:44] HTML and that's all right. So,
[49:05] So that's our editor, right? Ah, and we already have editor editable and we have the content which is markdown.
[49:18] But why do I transform it to HTML then? That's a bit
[49:35] weird. I could just keep Yeah, maybe it's the properties that is a bit
[49:52] I wonder if if it's
[50:07] not what content. Yeah.
[50:14] So if we have um let it let
[50:22] u content let's call it like that and we going to e have a string or define
[50:31] it and
[50:40] uh I'm going going to do content equals user content. All right. And then here we're
[50:48] going to have like a value with the text that we're going to
[50:57] call preview. And here I will put a div in fade.
[51:05] And here we will do if uh
[51:12] [Music]
[51:15] nish not strings not empty string that's even better content.
[51:25] Okay. And here we're going to uh HTML markdown. Markdown.
[51:37] Yes.
[51:40] Feed. All right. So, what what's happening now?
[51:47] [Music]
[51:49] Um, did I close the window? Oh, no. Here.
[52:05] So aha okay so now I added this weekend set
[52:16] editor context here and it's with an init
[52:28] So since we are in another context we need to do that on mount as well. Not on
[52:36] mount I would say let's do it here. Ah all right so I don't even have to load the HTML.
[52:50] I mean, it's a bit uh it's a bit ugly, right?
[53:06] But yeah, but if I do that, it's relatively clean.
[53:20] The other option is so that's option one, right? And the
[53:28] other option is what we say we render the stuff here.
[53:34] But we don't want
[53:51] We don't want to have whatever attacker sings. Yeah, sorry that's
[54:01] wrong. And for sanitizer, we need HTML utils. That's a nice one.
[54:11] that uses don't verify.
[54:15] So renew T. Seriously, I got this in every application now. I should really think
[54:23] about make you should really think about just making a package with that. And
[54:35] and okay.
[54:38] And so all right. So so so so
[54:45] so here technically I can use this component here. What do we get?
[55:07] Yes, kind of have value too here because there I really got like
[55:17] a a clean rendered HTML while here it's the editor which is fundamentally not too bad.
[55:27] But it's kind of funny that for some reason this text here is smaller that this
[55:36] text kind of weird. Don't know
[55:44] where anyway. But I kind of like the
[55:52] fact that we use rather HTML. I don't know. I feel like feel like a bit
[55:59] cleaner to use like a a parser even though that's maybe the same
[56:07] parser. Yeah, I will think about it. So for now I will just go with this. I will just let the two and here we're going to add an article.
[56:20] and ET right
[56:31] and I'm just going to add shadow
[56:43] shadow strong extra strong All right. And we going to put
[56:52] like a max eight of
[57:01] overflow water.
[57:09] Yeah. And maybe a bit of padding which would be nice.
[57:23] a bit of Yeah. All right. Um, great.
[57:42] So, that's not too bad for today. We have the first step. So I'm probably going to keep this
[57:51] one and uh I will think about it this week and what I will do to prepare the
[57:59] next session is I will add the I will chain the two buttons with the various step of
[58:06] the we just have to implement the interaction with our container and then we can effectively start doing the
[58:14] publish and this So I just going to create
[58:26] wizard live. All right.
[58:53] All right.
[58:55] So, that's it for today. I mean, it's not too bad.
[59:03] Like, kind of move slowly but securely. So, yeah. If you have any
[59:11] question during the week, ping me anytime and enjoy. Bye-bye.
