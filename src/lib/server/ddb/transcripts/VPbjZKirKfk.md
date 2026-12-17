---
videoId: VPbjZKirKfk
title: What’s Coming in the New Release
streamed: Streamed live on 4 Aug 2025
url: https://www.youtube.com/watch?v=VPbjZKirKfk
---
[0:00] Everybody welcome in this new episode of Juno live.
[0:05] I hope you are all feeling well and uh that everything is all right.
[0:13] So today my idea was not to live stream code or v coding as usual I
[0:20] would say but rather to um go through the latest release
[0:27] which has just been published today. As a matter of fact
[0:35] I was still trying to uh deploy some stuff but yeah most of the work is done.
[0:42] So yeah to go through the changes I think
[0:49] we can go through the release notes
[0:56] that are available on GitHub and also in the on the website. I think there should be a change log somewhere right here.
[1:07] you're going to have the same entries.
[1:13] So, let's have a look.
[1:17] Um, first of all, like
[1:24] I had that in the pipeline since a long time, but I think the the default freezing
[1:31] threshold, which is like the C period, let's call it like that. which means that
[1:38] it's the the period during which your satellites or mission control or whatever module you have
[1:48] um would basically stop accepting updates but still give you answers
[1:57] if you it goes under a certain level of cycles or if it doesn't have enough cycles anymore. You
[2:05] know, like it's the the information
[2:12] you find here that says, "Oh, your grace period is set to 30 days, and for that period, you're going to need so
[2:20] much cycles." And currently, you have so much cycles.
[2:24] And yeah, I figured out I should have done that probably earlier that 30 days, which is the default on
[2:33] the internet computer, is probably too low for um for our use cases. So it has
[2:41] always been documented that it's advised to push it a bit higher, but I think we
[2:48] should do that by default. So as of now if you spin a new satellites
[2:56] let's say here let's try to do that. So if I spin a new satellites in the in the
[3:04] in the console, the default freezing threshold or grace period would be set to a year. And likewise for the mission
[3:13] control, which is your wallet, which is even more important, that will be set to a year.
[3:19] But of course it's not there is no script to um migrate or update the settings or view module because you are the only one who controls your module.
[3:31] So instead of that in your project you will see like a a
[3:38] new notification panel here at the top and in that panel you will find an inbox
[3:47] that tells you hey some of your module have a short freezing threshold it's recommended to have a longer period. You
[3:55] have a button that goes to the documentation that explains you blah blah blah and say, "Oh, I should use certain days or analytics a bit
[4:03] shorter." Explain you how it works with the calculation and everything. And then if you want to hide that, you can
[4:10] dismiss it or you can push it higher if you want by going to the setup.
[4:16] And in the freezing here, we see it's a year because it has no satellites. Let's take another one.
[4:25] So that's an whole project I have. You see it's 30 days. So I go here and instead of a month I going to set a year.
[4:36] And when I have updated all my modules to
[4:43] a year it's probably it's really important I guess for this one. And yeah, I'm the instance set here.
[4:52] We're going to set here. When you finish updating all your modules, then you will be the the the tips will also disappear.
[5:03] And um yeah, if I go back to the one we just spined,
[5:10] we see that here I have a pres of a year.
[5:16] All right. If you have question, you can always ping me.
[5:20] And here you have the link to the documentation as well.
[5:25] Okay. So when it goes to your satellites because you have some uh you have received some
[5:32] updates, right? that you can either update directly
[5:39] when going to your uh to your satellites or through the upgrade process, right?
[5:54] There is a fix for JZ. So we already had like automatically CSS,
[6:01] JavaScript and so on that was JZ but there was actually a small bug in the certification and therefore the HTML
[6:11] file couldn't be JZPet. So no that's result and of course it's better to send
[6:19] JZ answers because then your website going to be a bit faster.
[6:23] So if we have a look or we going to handle this. So
[6:33] let's have a look here. Yes. So if I check the answer here,
[6:45] that's my personal website. You see the answer is plain HTML, right?
[6:55] And that's not what we want. So now I want to to use that fix. So what I do is
[7:01] I go to my console and I go to the upgrades and I going to upgrade my website.
[7:14] Okay.
[7:23] Once it's upgraded, I will need to redeploy the website because the JZIP file are not yet there.
[7:32] Right?
[7:34] So either I do it with the CLI in that case
[7:41] I need to update my CLI first. So, I would need to go here and update my CLI,
[7:48] right? Oh, let me zoom. That would be a bit nicer.
[7:56] So here I would need to update my CLI
[8:03] or if I use the GitHub action I would just need to retrigger a deploy because the GitHub action have been updated to use the latest CLI.
[8:15] So I go to my website
[8:23] and I go to my action. And I have one action to deploy Juno. And here I will just start the deploy.
[8:34] And in the meantime, we can just assert here that see if I reload,
[8:42] it's still HTML because well, the page has not the page is not yet.
[8:54] which is the bed, right? So, we're going to have a look at deploy here
[9:03] and did it include.
[9:16] Yeah, make me think that I should disable zing by default here. Okay. So
[9:24] at some point it will start redeploying I guess.
[9:35] Maybe maybe not.
[9:47] All right. So no fight change. Nice. All right, that's a bit dumb. Um, yeah, of course.
[10:00] Um, so what we can do is I would need to touch the file, right?
[10:12] All right. So, just for demo purposes, we're going to do that. I going to go to my
[10:20] website. I will go in my storage. So you can do a clear but
[10:29] just to to be quick here. What I going to do is I will search my index page.
[10:39] Where is it? This one. I will remove it.
[10:45] All right. There is probably a bit off. And
[10:56] here we're going to rerun the job.
[11:02] All right. But in the meantime, just to show you, I applied that on the Juno
[11:08] website. You see that? No, here the content is encoded.
[11:17] All right.
[11:19] And here, of course, I have an error now because I have deleted my EX file.
[11:28] So, let's wait.
[12:06] I wonder what the step is.
[12:17] Make me think my website
[12:25] in my set config that's not related to the version but here there is a precompress
[12:34] yes that I need to set to false because Juno takes care of that
[12:41] right So here you see it uploaded the jzip file and then the index html. And
[12:48] now if we upload this page assuming the certification
[12:54] going to be there at some point almost there.
[13:05] Come on.
[13:08] Yeah. So here if we have a look we know see that it's encoded is J.
[13:22] Yeah. And it's really nice because then you you got like a small extra boost on
[13:29] your uh on your website. I guess if we have a look here.
[13:41] Yeah, not too bad, right? Oh, not too bad. All right. Um,
[13:51] so that's for JZIP. Then there is a new function called alloate colors.
[14:03] So basically this is an option to
[14:10] reject any signup or reject that any particular identities
[14:19] could not use your services unless you specify which of those you want to use.
[14:26] So in the console if for example here where I am
[14:33] if I go to this website here maybe maybe not it's a bit slow.
[14:53] Yeah.
[14:59] So, see here I have a a user. Uh I'm not sure exactly what's the ID.
[15:14] But here when I logged in, I have account right and
[15:24] Right. So here if I just going to go see what's my counter. Let's uh sort by most
[15:33] recent. So that was this user. So that's probably my owner. Huh? This counter.
[15:40] So let's say I don't want all those here to have access. So, of
[15:47] course, I can go to my authentication and then ban those uh those um
[15:57] those I don't want. But let's say I don't want that and I don't want even people to be able to register. So what I
[16:06] can do is I can go here to the authentication setup and here you have alloy colors
[16:15] and I think it's comma separated or one per line. Yeah. So here I enter that particular key you see
[16:25] and I going to submit this configuration.
[16:36] So now I have one identity. So here this one will still be able to uh count and use the function I guess.
[16:46] Yes. But um let's say here I never use that application and I try to sign in.
[17:09] And maybe the ah yeah you see then I get an issue juno error color not allowed
[17:16] which means that no one else can join that application
[17:25] and that means that they cannot sign in. So it doesn't create an authentication, they cannot use the data store, they cannot use the storage and
[17:34] so on. So it's a nice way to um to um prevent user and so you can do
[17:43] that when uh
[17:53] when when when when the app is live. But you can also do that before the app is live. So let's say let's say you are
[18:01] developing an application and you just want
[18:09] specific person to sign in. So what you can do is like you have to to implement something in your UI to
[18:17] show the people what would be their identities and then they copy it and then send you it. You insert it in your console and they cannot enter it.
[18:25] Yeah, kind of kind of nice.
[18:29] Um, if you have a question, you ask. Um, it's also documented on the website
[18:37] here, right? Blah blah blah. So, I hope it's uh relatively clear. I hope.
[18:47] All right. Um it's maybe not that visual but the there
[18:58] was a small disrepency is that the correct word so the entry in the data store and the
[19:06] storage used to be versioned you know you have to fetch the last version otherwise you cannot upgrade update the the data because you don't want your
[19:13] user to I don't know like start overwriting their data if they are working on two devices at the same times and that was not applied to the
[19:21] configuration. go like to the authentification setup, the the the the the satellite setup here. Uh where is it?
[19:32] Which we not necessarily have here and those kind of things. And so there is no field in it but it should
[19:42] be transparent because the the console UI was already taking taking care of
[19:49] passing the version and the CLI has been improved. So that means that now
[19:56] the CLI will will basically cach a h ash of your config and check
[20:05] if there is something to apply or not and if it applies then it warns you if there is an overrite and then it going to have the version. So yeah should be fine.
[20:15] Um just so that you know like the satellites and the console have been upgraded to the latest ICCDK and the
[20:25] latest stable structure. So we are up to date with all the changes
[20:32] and breaking changes. The code itself has not been regretted. So they are warning that's still something to do but at least we are on the on the latest status of the of the tooling.
[20:44] All right. So, let's uh have a bit of fun. Now,
[20:51] in the CLI, there used to be a command called Juno use that some according P no one was using except me and that's good.
[21:04] So, that means that could rewrite it or remove it.
[21:10] The idea is that for example me I got like here I have a mission control with
[21:16] some project right and uh that's more like my playground and demo and this kind of things but
[21:26] here with another identity I have more important things like my website or
[21:32] the CDN of Juno like proposal.net network I see draw and that's another mission control
[21:40] and locally I don't want to control them with the same identity I want to have distinctive identities so that way I can
[21:48] also have different password maybe and um
[21:55] yeah so that's why instead of there used to be used so that you could switch for example like juno use u my
[22:05] Juno use this part or Juno use that part but that has been removed and it's no
[22:12] profile right so let's have a look
[22:17] uh yeah so I will go in the example I have that application
[22:27] here you know the one that we just opened which is called Astro Okay.
[22:33] I will uh I will open web store here.
[22:40] All right. And just create a new change log.
[22:50] All right. And do have no I have no changes. Okay. So now let's say I want to deploy that locally with the
[23:00] CLI but I want to have a specific profile for it right.
[23:06] So what I going to do is I will do juno login as I always do
[23:14] but I will give a profile uh argument with a name like um let's call
[23:23] it uh let's call it uh jun no that's not a good name. Yeah jun live demo. Why not, right?
[23:35] So, it will not open Brave, but let's let's do it. So, here it ask me if I
[23:42] want to uh to encrypt the file. So, you should encrypt your file if it's not development.
[23:49] I'm not going to do it here because I just want to showcase and then I will remove later on that access key.
[23:58] So, then here I copy to go in the good browser.
[24:09] Okay. So now you see here I have my terminal
[24:17] but now there is also you see here the profile that is written. So with that profile, I
[24:25] just going to select the one that I want to have, right? And I going to authorize it.
[24:38] Okay, I'm good.
[24:40] So now if I go to my setup, you see here now I have that
[24:49] same identities and it has the profile.
[24:54] And now if I would like to deploy what I would do is I would do the
[25:02] same. I would do assuming I have the right satellite ID in my configuration.
[25:12] Yes, production. So here I would do Juno deploy minus profile. What was the name I used?
[25:21] Uh yeah.
[25:30] Okay. Okay, there is no file change.
[25:42] Yeah, demo.
[25:58] All right. And you see it it deploys because it used that profiles and so on and
[26:05] that's documented on the on the website. So you got mode and
[26:12] profile and it's also interesting to note that it it
[26:19] will do like um it will put together the the identities. For example, you can
[26:25] have like minus profile team minus mode staging is not the same as minus profile
[26:32] team which is production, right? So you can you can even have like distinctive key per environment.
[26:42] And if we have a look how that works out basically the CLI has some configuration file on your machine and
[26:50] it's like in your preference folder for example on Mac.
[26:55] So if we have a look here and we have named the things that was
[27:04] Juno live demo. So if I have a look here to what I have okay Juno live.
[27:18] No Juno Juno live. Yeah, because that was a bit like a weird name I picked.
[27:31] Okay, you see basically now it has two folder. So if we have a look at the one
[27:38] that is called NodeJS cut.
[27:44] Yeah, it's better if I go in the folder, right?
[27:48] GS you see that's the that's the token and that's why you need
[27:57] to encode your file because here that's the if someone would copy quickly that then they can take
[28:05] control of that uh satellite that's why you need to encode those and um
[28:13] if we go to journal live demo uh the other one. This one is just like a
[28:21] small settings that tells the CLI if the file is encrypted or not because this way if the file is not encrypted the CLI
[28:29] doesn't ask you to for a password so just to improve the UI
[28:34] and now coming back to the config
[28:40] um let's say we are here right Um
[28:51] you see I got like some configuration like with u headers redirects rewrite
[28:56] and this kind of things and um
[29:03] yeah so let's let's apply that and if I
[29:11] config the satellites no
[29:19] Well, basically the the the what it does is it applies the config, right? But it also saved now locally a new sync called
[29:29] state that contains like a ash of the config that that has applied like and if you do
[29:38] that for u for your data store for all the the the function that you can do it just contain
[29:46] a hash this way the next time you apply it
[29:55] he can check if if it's the last version of node you know so for example um
[30:03] let's um let's see so you see like in this uh in the authentication here we have set
[30:12] one identity right so I just going to
[30:19] update the live dependency to be sure that I have everything that is up to date. So,
[30:34] we don't care how about that.
[30:39] We don't care how about that. I want to keep that.
[30:45] All right. So, let's All right. So
[30:59] let's say that now here uh yeah I should close this because I always come here
[31:07] we go in our configuration and we say oh I want to configure my
[31:16] authentication and in my authentication I want to
[31:27] actually clean the alloy colors. So now we going to have like a a difference because here
[31:36] we have allowed color that is empty and here it has one identity. So let's
[31:43] see if maybe it has to upgrade or not. Yes, you see now the
[31:52] CLI check and say ah but wait this is not the same version right and
[31:59] now I can tell okay I want to overwrite or not so for demo purpose I will overwrite
[32:11] which work it out right so if I refresh here you see we don't have any restriction here anymore
[32:18] and let's day I changed my man and and now I I really I really want to uh to um
[32:27] to set that back again. So I go to my cell and here I want to see that. And now here basically I don't want my celli
[32:36] to ask me if I want to override. I I know that I want to override. That's why here it just going to do it because
[32:46] if he checks the config here the store he say ah that's the same ash that is actually the live version so I can
[32:52] overwrite it. So yeah long story short I hope it's interesting that I explain
[33:00] how it works. Not sure it makes sense, but yeah. Anyway, so it's kind of useful,
[33:09] right? If we continue with the things. All right. So, that's a big change too.
[33:18] Um, particularly with Skyab or on mainet,
[33:29] the Skylabulator, right? you you always configure
[33:34] uh collection with the UI, right? And
[33:44] maybe maybe it could be interesting to be able to configure those as well with the CLI.
[33:53] So that's new. What you can do is
[34:00] you go in your configuration and now here you're going to have a new things called collection
[34:08] uh that's an object right and here you have the data store right data store and you can start
[34:16] documenting your collection. So here we have a collection name counter right it has
[34:25] uh read which is managed write same and what it has oh it's on e
[34:35] memory for some reason that's a whole project and max change
[34:42] per user max change per user is set to that's a number of in number
[34:50] 10 on red and maybe we want to create a new collection. So let's go and say we
[34:58] want a collection called demo that has read height and that is on
[35:07] stable and again if I go in my things
[35:13] and I go juno profile blah blah configuring
[35:23] sorry uh if we go back here. No, I might need to refresh my screen. I'm not sure. Or it just did not work.
[35:33] That's also possible.
[35:46] Something happened. Something happened. Yeah. Where?
[35:52] Oh, okay. It did not work out. Yeah, of course. That's the the demo effect, isn't it? Um,
[36:05] did I have a a mistakes in my typings?
[36:11] Read collection. Read write memory.
[36:18] Yeah, maybe I miss something and I going to It's really just I just released the CLI so I might be missing something, but I guess not.
[36:38] Yeah, I'll debug afterwards. But the idea is the following is that Yeah, for some reason it doesn't work.
[36:48] Yeah, there's maybe a bug. I will I will I will I will debug. Anyway, so
[36:55] that's really handy because
[37:02] let's say you work loc you work locally with the
[37:12] npm create you create a new project with Juno and when you create that project.
[37:24] Uh you select um
[37:35] you and open web store.
[37:50] So you have your project right and if it all right when you when you are
[37:58] about when you want know to uh start working locally you're going to
[38:04] start the local environment right okay so also take screenshot because I
[38:14] need to change that. So if I
[38:18] [Music]
[38:20] stop docker
[38:33] that's actually not what I want. So I go in the emulator and here we're
[38:40] going to use we're going to put a runner type.
[38:52] Okay. And I will use another image name
[39:04] to be sure it starts again. And here we're going to use the satellite image.
[39:08] Right. So
[39:18] yeah, of course that's not my day, right?
[39:40] that.
[39:45] All right. And here we have demo blah blah blah. Okay.
[39:57] Ah, but I should Yeah.
[40:05] a bit stupid.
[40:08] So this and the other things I need to do because it just released. So I need to update my G. Uh we need to update this one.
[40:30] So here you see yeah everything is is in the release notes. Here you have the version that has been released.
[41:24] All right. Um, I'm just going to wait a few seconds, but if it doesn't Okay.
[41:43] All right. So, let's check. We have type attack.
[41:50] Oh, but actually, you know what? By the way, I don't know if you know, but now you can also use podman.
[42:03] So instead of docker, we're just gonna use pman.
[42:10] So let's try that.
[42:19] Yeah, it's not better. It's also don't and the network is not that fast.
[42:30] All right. So why do that? I will come back to this. Okay. Um those are the things I want to show you. Podman is
[42:39] what I want to show you. And while those are fetching, let's have a quick look.
[42:45] So again here in the console UI, there is a new notification pane that
[42:52] shows you what's to upgrade if cycles and inbox. And
[42:59] because of that, you you remember there was like mission control and analytics that show you the cycles. We don't need that anymore because if they go low on
[43:08] cycle, you would get an alert here. And also the wallet is
[43:14] smaller. And in the wallet here, you directly have the access to the resive option or to the send option like right
[43:23] from there anywhere in the in the application.
[43:27] The menu has been reworked also. Now in the menu you find a link to the dock and
[43:34] a link to the change log directly which is also I mean it's kind of nice
[43:41] and um if you go to the navigation like the small uh small things is this button is
[43:50] different no bit bigger and you may have see that before in the live stream
[43:57] before there was those small buttons here that no on find out that was like a bad bad design. So now you have like
[44:05] really big button here with a call to action and further option and the top up
[44:13] button has been moved here next to the runtime where you have the cycles and everything. So you can top up from here
[44:21] and same like all those option like transferring cycles, buying cycles from fiat that's all here and similarly
[44:30] you got like the delete and the stop and start button that should be here and should appear
[44:37] and u those uh changes here are effective on each screen where we add those three small dots. So, for example,
[44:45] if I go to the mission control, you see I also have like the the big button here. And if I go to the analytics, I
[44:53] don't know if I have Yeah, you see overview also got that and so on. Okay.
[45:01] And uh yeah, what else? So new inte
[45:10] blah blah blah that doesn't work yet and so on. That's basically it. So here it's still fetching things.
[45:23] All right.
[45:25] Yeah. So since it takes ages, I just going to explain
[45:35] So why why why it's import to have like those um
[45:44] come on I cannot I don't know like this
[45:54] not switching in the window I want to switch. Yeah.
[45:58] Why it's handy to to have this also is because remember we we were developing that uh
[46:06] that uh papirus uh application where we use the serverless function and so on.
[46:14] So either I can document in the readme and say hey look if you want to use that
[46:22] application on your own you can fork the repo and then you have to login you have to create a satellite and then you have
[46:30] to create that that uh that collection and that collection and that collection and that collection with this this this
[46:37] and that and instead of doing that I can just describe the the schema in my config
[46:44] file and then in my readme I say look once you have created your satellites you just do juno config and when it
[46:52] works out once I resolve the bug and then you are set and ready to go so that's basically also the idea
[47:02] but yeah look like my uh my network is not that
[47:11] right So um I have one of two things left to do to to announce it but I guess like in
[47:20] the next hours I will I will post a message on the various channel to say that uh that it has been released. So
[47:29] remember, upgrade the satellites, uh update your CLI if you use it locally, and uh set a longer freezing threshold.
[47:42] So that would be I think that's really important and yeah, that's the takeaway of this release. So,
[47:51] I hope it was uh relatively interesting to go through the changes and um if you have any question, ping me as always and have a great week.
[48:04] Bye-bye.
