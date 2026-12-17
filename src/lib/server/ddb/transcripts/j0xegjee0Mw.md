---
videoId: j0xegjee0Mw
title: Working on the Juno Console
streamed: Streamed live on 16 Dec 2024
url: https://www.youtube.com/watch?v=j0xegjee0Mw
---
[0:06] hey everybody so welcome in this new
[0:12] episode of Chun live actually already the last uh episode for this
[0:21] year just checking as always that the stream work looks like it's all right um if there is sound issue as always you
[0:29] told me I hope not and um yeah so for
[0:37] today I actually have two topic one is
[0:44] the her design of the navigation in the console which I did last weekend and which I want
[0:53] you I want you to present that and going to want your feedback and the second one is something I'm currently working on
[1:02] which is auto top up so it's going to be a really early sneak peek because it will require few more weeks of work I
[1:10] guess but we are getting there so with further Ado let's have a look
[1:20] so here you see that production and what I want to show you is a new navigation that
[1:27] happens locally because I have have not yet deployed it so let's go to my local environment
[1:35] here and I'm going to create a new
[1:50] identity and once it's loaded I will create a new
[1:57] satellite all right because I don't have some and
[2:04] rather so I just going to pick this one on production so you see that's the
[2:10] current UI in production
[2:16] and this will be the new experience so the difference that you can notice
[2:24] I'm not sure uh if I can do that yes
[2:32] you see here in the menu I only have what's about the satellit and newly here
[2:40] I going to have everything that is currently on production hidden in
[2:49] the users menu so the reason is that I actually always wanted to move
[2:58] those but on the the other side I didn't a new how to move them because while this belongs to one satellite that
[3:06] belongs to all satellites kind of right so that's why I move them there with a small space and if you select your
[3:15] satellites nothing change but if you select for example the analytics then the menu collapse and you only have the analytics
[3:24] same for monitoring your mission control and the wallet and
[3:32] um yeah so I think that's one change that way you don't have always to go e for example if you want to go there to access your
[3:41] analytics you can you can just jump in and and and write from one canister you can or a satellit you can you can jump
[3:49] to your analytics at the top all the navigation
[3:57] for your wallet and Mission control and so on that did not change you still have those
[4:05] information the things that change a bit too is that if you are on the Louch pad and you
[4:13] select your mission control of course you're going to jump then with the menu here instead
[4:21] of ear jumping to a page without menu and from here you see here now it's
[4:28] launch pad so if you because you don't have a satellite selected and you go back to
[4:35] Launchpad um I think it's useful because otherwise those
[4:41] feature are hidden kind of if you are like a new developer you do not necessarily know that there is
[4:49] monitorings for example and that going to become super important because this is the new topic I'm currently working
[4:57] on because while you can get an email right now if your satellites mission control and whatever are done on Cycles
[5:06] I think it would be nice to be able to not care about it and just have things that are top eded
[5:14] automatically but before going there maybe um a minor change to finish the
[5:21] topic of the navigation you also notice that here on production it's always Juno console in
[5:29] your tab so if you have zon tabs open it's just Juno console right and I changed that and here now you have
[5:37] always like the page if you are in a satellit you have the satellit name and then yeah Jal console so you see now you
[5:46] have authentication demo because that's the name of the satellites right and storage and so on if you go
[5:54] analytics then it's analytics Mission Control yeah it's it's a small things and and and and I think it's
[6:01] useful and uh I removed the social link here because you don't necessarily need
[6:08] dos on the on the console right and the light off light
[6:18] on as move to the preferences here because here you really have what's
[6:26] related to your developer preference on the console and at the bottom instead you have no you're going to have because again it's
[6:35] not prod you're going to have a link to the to the documentation and here you will Al always have a link to the
[6:43] release notes so yeah it's kind of Endy in my
[6:51] opinion right so we started in light mode so let's start here so that's for the
[7:00] navigation and um give it a try when it's live and then
[7:07] you you you tell me if there is any any modification or Improvement that that needs to be done but from my first feeling I kind of think like it's it's
[7:16] Endy at least one day afterwards I feel like it's easier to to just move around right
[7:25] so as I told you right now if we are in production what we can do is I can go you see I was already lost I
[7:34] can go to monitoring and then in the monitoring I can activate it put my email CLE
[7:42] threshold and then gets warned when one of those goes under
[7:52] but the issue is first is right now I'm having trouble with Google and not all
[7:59] mail goes through all the times and the second issue is yeah but what happens if you miss the
[8:08] email I mean then then it goes down so that's why I I started implementing
[8:15] that uh that auto topup features and U the ID is the following
[8:22] if we go let's go to so can I clear things here just
[8:33] delete everything so you already have a mission control and your mission
[8:41] controls control satellites
[8:52] right here we have your mission control
[8:59] and maybe you also have like the the analytics which is orbit that's the name
[9:10] I give it like technical so we already have that and in addition the mission
[9:18] control is your wallet okay and here we
[9:26] have Cycles here we have Cycles yeah I mean not going to copy it but I guess you get it
[9:35] like everywhere we have Cycles but what we also have is here we also
[9:43] have icps so what we can do
[9:51] is we can had a timer in your wallet that hopefully
[10:00] itself does not consume me too much Cycles hopefully and for example let's
[10:08] say every hour yeah let's say every hour this one going
[10:15] to checks according some strategy if this satellit or this satellites or this satellites or the Orbiter is under a
[10:24] certain threshold so let's say let's put the name so e that's let's
[10:32] put ah yeah let's like ah
[10:40] B and then you going to do some logic like is
[10:47] are smaller than ZT Cycles you know what I
[10:54] mean is B etc etc and if one of those cycles that are
[11:03] observed are under a certain threshold what you can do is
[11:11] say do I have enough cycles and if it has enough Cycles you can say okay I going to
[11:20] send maybe I don't know like let's say t cycles that way this one
[11:28] goes under the threshold again and let's say this one reach a point where it has zero T
[11:37] Cycles but this one need T Cycles so what you can do is like but let's
[11:44] transfer transform ICP into cycles and then let's use this
[11:52] newly minted Cycles to top up this one of course then here you you would
[12:00] need to have Cycles uh ICP but we can do that and one thing we should do do is if
[12:08] we use that one to monitor the other one this one should kind of I don't know
[12:15] if I can make this yeah this one should also monitor itself because if this one fails then the other
[12:25] one will fail too right and that's what I'm currently implementing
[12:35] and to um automat all the cycles and monitoring
[12:42] and so on I started using a library that the definity foundation has
[12:52] recently open source which is called can found and
[12:59] that's that's what it does it's like automatic cycle management periodic balance and so on and you can also
[13:06] Define strategies and it's written in Rust which works well since we have a rust
[13:13] code base and if we have a look it's I don't know if there is like a simple
[13:20] example yes you see you create a manager on the manager you
[13:27] tell how often you want the the job to run so like I say one
[13:34] hour or something you define a strategy where you say so what's the minimal amount of
[13:41] Cycles what how much cycle should be added then you give the option then you register and so on and so on and that's
[13:49] the library I use and I started implementing this so again it's super
[13:56] early uh means it's not finished even uiy but just that you get a A glipse or
[14:05] is that the right work a glipse yeah I guess just an idea of what what we are going to try to
[14:12] do uh as you see here when I locked in here I already have like that monitoring
[14:20] disabled I've added that uh that warning but I'm not sure the the final solution will be that
[14:29] much up in the face maybe not but I think in some ways we should encourage people to to to set up the the
[14:38] Monitor and my idea is that yeah myself I have
[14:45] multiple satellites even here I have multiple satellites and Mission Control so I don't want to go through all of
[14:52] them one after the other to set a strategy and so on and so on I just want to have like a uh a batch so maybe ultimately we can
[15:02] have like some fine tuning pair satellites but I just so yeah it's maybe ND at first to have like
[15:09] [Music]
[15:10] one strategy so I have to redo that but if we go to
[15:18] setup also ignore this I will have to rework this but here we have a new
[15:24] section that uh give me um
[15:29] [Music]
[15:31] um yeah Le if my mission control is monitored if satellites is monitored and I've started implementing a new Wizard
[15:40] to put those monitoring together so let's try that so here what we're going to do is I start
[15:48] the the Wizard and The Wizard list all the satellites and Orbiter I would
[15:56] have so I mean uh where was I here so in that case
[16:05] it list all those okay right so I select those that I want
[16:14] and then as I told you we want to have how many cycles and how many we
[16:22] want to add so let's say for example I want the threshold of as soon as it gets under 0. five the Cycles I want to try
[16:31] to top up with 0.1 and if I continue as I told you here
[16:40] we want to have that one monitored so in my opinion we should monitor the one that monitor the other so here you can
[16:48] choose to basically either use the same strategy or Define another one in the
[16:56] sense that maybe you don't want to have like those 0.5 that we just s but maybe something else so can say so here I said
[17:04] yes to use the same but if I say no here I can put like you see another
[17:12] strategy and I continue and then here I going to have like a a breakdown that's what we
[17:21] be do for control that's what will be done for my modules and I apply
[17:29] and uh yeah so it doesn't do much right now that's basically what it does and then here it refresh and say oh your
[17:37] stuff are monitored and um now what I'm currently doing is improving a bit the UI what we
[17:45] we're going to do in this call then we're going to need to implement the stop
[17:52] function and I will need to implement some test but once we have done that I think
[17:59] we're going to be able to cut a new releas where this function will be Shi ah no I forget something I'm going to also have to integrate
[18:07] the current monitoring within the strategy
[18:15] because when you op in the monitoring then we we start collecting information
[18:22] like every hour what's your cycle balance what's your uh memory balance and so on so that way we can
[18:30] display some information so right now there is just one breakdown about the Cycles but technically we could also
[18:39] display like a breakdown of your your memory that would be nice so that's things that I I still need to to add to
[18:48] so yeah couple of things but it's already a good start and uh you see we
[18:55] by the way we see that uh that it's
[19:00] running and um if we have a look of um how it's implemented
[19:10] maybe I
[19:19] made two new M points for the for your um for your mission control so there
[19:26] will be monitoring there will be a start monitoring and a stop monitoring and
[19:34] each one gets a config and in the configuration uh I made it so
[19:42] that that maybe in the future we won't have other types of monitoring so I already had like that kind of approach
[19:51] where we have like one entity that contains option so that I don't know like maybe in some points we want to have
[20:00] um memory monitoring like that you want to do something if your um smart contracts reach that
[20:08] much memory I don't know I don't know yet what other things but yeah let's see and uh here you see you can Define for
[20:17] each of them what's the strategy with a minimum cycles and font CES
[20:26] right all right so since it's the last junal live I propose that we
[20:34] don't work on the application uh that we have built but that we're going to work on implementing this function because at
[20:44] the end of the day we are using that too no so before
[20:50] the before the call I actually started working on a on a progression
[20:57] because I kind of want to always Implement know that you know
[21:06] that that recent experience we have is with this this different steps I I kind of want to have that a bit everywhere as
[21:15] long as as soon as there is like one or two steps or something and um in the monitoring
[21:27] here it's it's actually two steps
[21:33] because one is applying and restart one is applying the new strategy and starting it and the other is like
[21:42] reloading the information in the front end because we want to display if something is enabled or Not by the way yeah you see here this
[21:51] one or this one so that's what I was doing so what I was
[21:58] doing is I I have a function here to which I pass a call back that way that
[22:05] call back can be used on the UI part to make the progression so that's the
[22:14] function that do a set and that's the execute and in the execute you see it's always in progress
[22:22] success or error so let's do that so the only piece that was missing
[22:32] is to use the to update the UI so I'm going to go in the snapshot
[22:42] model right and I'm going to see where it's used so blah blah blah blah blah blah
[22:49] blah blah blah blah there so if we progress we use that so let's
[22:56] try in progress okay
[23:05] and I need a segment oh that's that's interesting why
[23:11] then because the segment is
[23:18] used ah okay so we're going to create a component to display the progression
[23:25] which we going to use which we going to call monitoring progress
[23:34] monitoring okay monitoring and here we not going to take
[23:43] that we going to have a monitoring strategy progress that's the entity I created before and we don't going to care about
[23:52] this NE here we good I remove that
[24:05] then okay so the steps we have preparing okay we
[24:16] have creating
[24:23] so C and uh start or what do I call
[24:31] that c start and we have reload so let's call
[24:40] it reload okay so when we want to asset the sign we're going to have the
[24:47] steps which starts with preparing correct and
[24:57] uh we need
[25:06] uh okay so preparing execution so I go to monitoring and I going to add like a
[25:14] label for that that we're going to
[25:22] call so that's uh
[25:34] preparing it's gonna be fine like that there and with this command here I
[25:40] I generate the the the keys for the translation key so here we're going to do
[25:48] monitoring okay then as the next step we going to have this one
[25:58] which we going to
[25:59] [Music]
[26:03] call create and start and we going to we going to use the
[26:12] [Music]
[26:16] existing applying strategy on starting monitoring because that's a
[26:23] step and then finally we're going to have reload
[26:33] and that we going to say let's go it
[26:42] preloading settings
[26:49] super here this reload settings super so we remove
[26:57] that one one and now we have the steps which are nice
[27:07] uh this is a bit complicated I think but uh let's try so when the
[27:17] progress kicks in we take the what do it
[27:26] called okay start start and reload okay so step
[27:34] preparing okay then here we have the step create and start so we're going to take this one
[27:43] and if the step is equals to
[27:51] monitoring strategy progress attack if this is the step that is in progress
[28:06] we can map the we can map the type
[28:17] otherwise we have the same type so basically each time we're going to make a step this one will be called so for
[28:24] each step we then we should then Define what's the the status to be displayed so here we're going to have reload so it's
[28:32] the same if the
[28:40] step is uh reload
[28:47] then open our map otherwise it's the same step should work I should probably going to do some
[28:55] uh some a bit of cleanup I I guess at some point but that can work
[29:02] okay so we call that monitoring so we're going to go
[29:10] here and this one right remove this one
[29:18] no t t clean up import
[29:28] and let's try so now if I go to setup doesn't matter I can that's the
[29:36] the idea is also that that I can redo that uh that process as many times as I want
[29:44] and just going to update the strategy yeah it doesn't
[29:55] matter yes actually here you see I was too fast here it tolds me you already have a
[30:04] strategy do you want to keep pit so I can also update it if I
[30:14] want this way and if I apply Ah that's nice that was too
[30:23] fast that was too fast so
[30:30] we going to just add a bit of delay for the last step I think because
[30:39] otherwise just going to disappear and it's a bit sad
[30:46] so we just going to do set time out
[30:54] here and I'm not sure how much I
[31:02] I what I generally give for time
[31:14] out should we try like that is it is that a bit better
[31:33] yeah it's a bit fast but I guess I'm also locally so once once once that happens in production I guess it's going
[31:41] to be a bit uh it's going to be a bit more slow but it's fine I
[31:50] mean just double checking so when I reload reload settings reload and I
[31:58] reload the satellites and reload the mission control settings which is also a new endo and I put
[32:06] two so technically I need to get ICP locally so
[32:13] I going to get to my
[32:21] wallet going to get the ID and here when I work locally I have like a trans
[32:30] do I have actually a transfer yeah and you see here I can give my mission control ID or
[32:38] wallet and uh after a a bit yeah I got some so if I go back to
[32:49] the Launchpad and I start another one
[32:58] we see monitoring it is disabled and if I go to monitoring here I have one satellit monitoring one disabled of
[33:06] course I just disabled it I'm really not used to the new
[33:12] navigation so I going to also start the analytics okay so if I go here now I
[33:23] should have one monitor in one disabl non monitor R which is correct so I
[33:31] going to apply to the to this
[33:39] two and uh yes I want to keep so this one this one going to
[33:52] apply so this is good this is not yet reloaded which is
[34:00] correct because I guess that if I reload here this one is modit
[34:16] so we are good on the UI side right so I'm going to commit this
[34:26] with um on progress for
[34:36] Cate okay and
[34:43] what missing is here I got load strategy load setting so I guess I need a
[34:49] load orbital does that exist almost too easy so here we need to
[34:58] add load orbiters which
[35:07] takes same parameter here so
[35:35] oh of course yeah that's in consistent I will have to to make that consistent because
[35:43] it's a bit annoying if I don't use the same parameters everywhere
[35:53] so so here I'm going to reload the Orbiter
[36:02] and that's new code so here we going to call that
[36:11] control T
[36:18] okay and E
[36:32] okay but actually what I'm going to do is like
[36:40] this nice
[36:44] [Music]
[36:50] and I can it's a bit more uh I don't know it's a
[37:01] bit better or not I don't know anyway
[37:16] so okay so if
[37:25] we c a new developer account locally and instead of spinning a
[37:34] satellit we Ah that's interesting that means that
[37:44] now I don't have access here to my mission
[37:55] control and uh I'm not sure if it's that a good things I will have to because on on Main net if
[38:04] you if you sign in and you don't have a satellit yet if you open that menu you have Mission controls and analytics and
[38:13] so on and so on and now we don't have it anymore but it's not too bad I
[38:23] guess maybe I should just add the link to the mission control and
[38:29] analytic maybe over I'm not
[38:41] sure to some extension maybe that page can also be integrated with a menu anyway so what we're going to do is
[38:49] because I know the wel come here and I just going to
[38:56] create analytics all right so e not is abled if
[39:06] I go to monitoring and I set up things
[39:21] analytics orbitor is monitored and indeed if I go to the analytics over for you monitoring is
[39:30] enabled so yeah cool
[39:40] um the for yeah I'm a bit
[39:53] uh should we have the link on the first page like if you are
[40:03] here having the
[40:10] same yeah maybe not be too bad I
[40:21] guess we can maybe do that so let's go to
[40:31] Main and here I don't have the monitoring anymore but I have all the things I've done this weekend
[40:37] and what we're going to do is I guess that's called
[40:46] user right okay and here if I go in the
[40:54] history I should have yeah Mission Control econ
[41:05] wallet analytics monitoring so what we're going to do is we're going
[41:12] to call that yeah I'm just going to put it here
[41:25] so we have those e so let's
[41:31] uh import
[41:41] things this one has get has been removed too so show affected
[41:54] file oh no I have it here so I should should be able to import it that's
[42:02] weird satellit store should
[42:18] if let's let's just maybe ad Just My Imagination
[42:29] so satellit store and we
[42:35] [Music]
[42:42] need this
[42:54] one seems correct what does it say
[43:01] ah right okay so if I click here now I got all the menu
[43:10] but so yeah I can navigate here I can get
[43:17] there but once I'm here I don't want to have them anymore it's really just like for for that page
[43:26] so do I have an option
[43:32] already that tells
[43:44] me let's display that until I get one
[43:51] satellite and then I'm fine so what we're going to do is
[43:59] uh we're going to call that new
[44:11] developer and we're going to do
[44:19] like saiz gooded should have that I think now
[44:27] or not
[44:44] um okay so I take this
[44:53] one okay so that's a derite store that tells me if the satellites are not loaded
[44:59] so once the satellites are loaded
[45:12] and I get at least one
[45:22] satellit okay oh we we even going to
[45:31] do something like let's
[45:43] say if not loaded and if equal zero that's a new developer
[46:03] as a new developer and want to show all links in
[46:11] the the user po that way the user can
[46:21] navigate anyway okay and here we going to
[46:32] do T and we going to like this okay good
[46:40] so now I have everything right no because I did it wrong what did I did
[46:51] wrong all right so here I got all the links so now I going to create
[46:58] ah because I already have an Orbiter I guess okay so I need some fonts
[47:12] again all right so I have all the links I create the
[47:22] satellite super if I go back to the LaunchPad now I have the satellites that's already there that's there and
[47:30] here I don't have those anymore but here I'm not blocked because I can go to my mission control or I can jump to the
[47:37] analytics maybe we can add like a we can even had like would that be fun to
[47:46] add to add like you know what I mean like if we
[47:53] added like also if you added also
[48:01] like the the the wallet and uh monitoring
[48:10] there maybe we can have try so but that's
[48:19] for so here I going to pull request so we going to call that display
[48:35] for display links
[48:54] for okay no I was thinking looking like it's on the launch pad right so if
[49:01] on the launch pad here you see we are we have the
[49:09] cockpit if in that copit we would
[49:18] be we would be fancy like what would that look like
[49:24] [Music]
[49:36] MH okay play something like that you know what I
[49:44] mean and then yeah
[49:54] maybe I don't know I don't want that I don't know if that would be too much
[50:01] information I don't know if I would be too much information cuz here it doesn't have to be like that I mean so that's
[50:11] a so this one has GD column 113 we can do
[50:17] 17 maybe and then this one we do s
[50:24] VOA I do s
[50:26] [Music]
[50:40] 13 and this one the same 1 7
[50:46] and this one we would do 7 1 and then here we would
[50:54] have don't know like monitoring and here we would have
[51:05] like wallet something like that
[51:14] okay maybe it's too much I don't know I will think about it or let me know if you think that's a good idea or
[51:23] not yeah right so I think we're going to stop here for
[51:32] this year but um starts again in January I wish you and family already a
[51:40] Merry Christmas lovely U party I don't know if it's the
[51:46] name for New Year's Eve and uh I hope you have the opportunity to have some
[51:54] holiday and take some times to have a nice like so see son
