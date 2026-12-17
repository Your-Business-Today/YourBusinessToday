---
videoId: CrZPaNfX2cA
title: Satellite smart contract guards in Rust
streamed: Streamed live on 2 Dec 2024
url: https://www.youtube.com/watch?v=CrZPaNfX2cA
---
[0:02] hey everybody Welcome in this new episode of Chino
[0:09] live um I hope you had a nice week and weekend and um yeah first of all I'm trying a new
[0:19] setup for the mic I'm using the microphone of the laptop instead of my headphone so I hope that it sounds a
[0:27] bit better a bit more warm if not please let me do and um beside that what I wanted to
[0:36] have a look today is I want to
[0:43] share let's say that we I want that we go through the new feature that I released last week like the large wasm s
[0:51] and also the backups and after that we can have a look or we can write the gu
[1:00] with Juno but which is also the same way as you can do on the IC when you write
[1:07] several s function right and
[1:13] uh before this maybe the biggest news I've added a screenshot of the website
[1:19] look at that it's really beautiful so I did that last weekend because I noticed that there wasn't that
[1:27] much screenshot of the of the console on the on the website and I think it can
[1:35] be the mck is quiet okay so I make the volume a bit higher I hope it's better
[1:42] and you tell me and uh yeah I did that because I think I should had a bit more um
[1:51] screenshots and and and material from the console within the the the website
[1:58] that could be helpful all right so hopefully the mic is better
[2:06] and what I want to show you first is the new backup features have added in the
[2:14] console um for the demo I going to use my local
[2:21] environment because I prepared some some things so let
[2:27] me start my my local development
[2:33] [Music]
[2:41] environment okay there we go okay so if I sign in
[2:52] once my backet is mounted Maybe
[3:05] yes so first I I going to create a new satellite which I've set EX on on
[3:14] purpose to a previous version
[3:20] so so here we already found out recently that we can select the subnet when we c
[3:27] a satellite but here I use the same one and I will let him load the
[3:35] information uh all right you see now here I need to pass an
[3:43] upgrade because as I said I I've say super cool if the sound is better no I faked the
[3:50] the uh the version and here when I going to upgrade you will see that now there is like a
[3:58] new option so out of the box every time
[4:05] you are prompted to do an upgrade um Juno will automatically take
[4:12] or yeah take take a snapshot of your satellites Mission Control Orbiter for the analytics before doing the
[4:21] upgrade but I was just thinking like if you create a backup manually as we will see later maybe you want to skip that
[4:29] but I assume that most people want to have that uh that automatic backet so if I don't do anything now
[4:36] when I going to what's going to happen is the satellites will be stopped once
[4:44] it's stopped there is a a backup will be taken once the backup is ready the
[4:52] satellites will be upgraded and once it's upgraded it will be restarted so if
[4:59] we have a try okay now I can control the ash but here you see so first it prepare it stop
[5:08] it creates the backup then it upgrades and then it restarts and if for some reason the for
[5:18] example the backup fails then the process stops and it restarts the satellite if the upgrade fails then it
[5:26] also restarts the cell light and if we go now to the setup previously
[5:34] that was called settings but I really mean to setup and here I have no backup for some
[5:43] reason because that's the demo effect I guess no o that's weird did I opt it
[5:53] out let me c one oh that's
[6:03] interesting okay yeah that's the demo effect because of course I changing some stuff
[6:10] yesterday be before testing it right now so let me show you how it looks
[6:18] here so here I'm in my account
[6:33] and I go to for example I see
[6:41] draw you will see that here I got a backup that is here that has been created and then here I can either
[6:50] restore that backup replace it or delet it so for example if I want to take
[6:57] another I can have maximum one backup per smart contract so I can replace that
[7:04] backup I cannot had another backup but if I want to take another
[7:11] snapshot here I can just create a new backup and here we see that the date was was
[7:19] uh was updated and if we maybe have a funny
[7:25] tries you see here I got like a h but that's going to be tricky because I don't have the locks
[7:34] yeah um I don't have a backup so I'm not sure
[7:42] I can take one yes
[7:52] sir and you see here I can delete that backup
[8:00] Yeah so basically you can create and delete and so on your your your backup which is nice and you you got all this
[8:07] information also when you go to your mission control or you go to the analytics and then you're going to go to setups and you're going to have the same
[8:16] option all the time
[8:23] okay great um one things that I wanted to show
[8:30] maybe is all this backup works so under the
[8:36] Ood basically what I do is the console and the CLI use the same code
[8:50] so if I have a look here in the admin Library so
[8:58] the should not be admin library in that Li particular
[9:06] library in the code like regardless of what module is upgraded I go to
[9:15] endler and that endler does what I describe it to you is like first it asserts if the code
[9:24] requires an update for example if if you would for some reason try to upgrade the
[9:33] same code again then the the library will tell you you should not do that because it's already that code like the
[9:42] idea is that you you can of spare some some Cycles because you don't need to change something that is already
[9:51] there then it stops the can star then it take the backup the snap
[10:00] shot then it does the upgrade and it does the start and we if we have a look at for example canister
[10:09] stop you see here I'm using the IC management canister Library which comes from the
[10:18] foundation is the infinity IC management
[10:25] Library which is one of the library of icgs and here if you go there you're
[10:34] going to have IC management and you see that the JavaScript library allows you to do everything that has to do with uh with
[10:42] with smart contract on the IC like stopping getting the status and installing code installing code and so
[10:49] on and so on so yeah we have like the console and the
[10:56] CLI that under those use our library that that that that build the process and under the wood there is that Library
[11:04] here and then the the IC and another thing which is maybe interesting is
[11:13] that for the upgrade itself
[11:20] now what's going to happen is like the G CES will read The Blob and if
[11:30] that blob is more than 2 Mega it will not proceed with that
[11:36] new junen installation because you remember like last few weeks we were not
[11:42] able to to upgrade the code for our um Monday demo application because since we added all the screenshot fatures and
[11:52] kind of things like the the wasm had become larger than than one Mega and thanks to this new chunk code feature we
[12:00] are able to um to upgrade it and what it does it's
[12:07] basically here it's a bit more tricky but basically what it does it sometimes
[12:13] clear what was uploaded then it made Chun of chunks of one Mega of the code pushed those one
[12:22] Mega to the IC and then at some point say okay no install all this chunk with
[12:31] a particular order because the order is really important and um thanks to this we are able to do that let me show
[12:39] you so what I going to do is I'm going to
[12:46] open our uh that's our uh the app we are the our dood the like
[12:54] app you know the one that we develop every Monday so if I just gonna had like a small change
[13:04] here like a print out okay I'm going to zoom
[13:19] in and uh I will open a
[13:22] [Music]
[13:27] terminal let's go so chin
[13:34] calendar and I will build our application right
[13:47] and okay and you see now if I start the local
[13:58] server it should has no no no issue at uploading that large wasm because actually I
[14:06] also I also updated the the the docker file
[14:16] hopefully uh let me let me I'm not sure anymore here but let me see I can do the demo uh against midet
[14:25] but that means that I have to open my uh password manager and I have only one screen and okay yeah that's a that's a good one
[14:34] you see here it does not work because the the payload is large and because
[14:41] it's not using yet the new features so what we can do is I stop my
[14:50] server I go in Docker and we are working in the col
[14:59] calendar one right so I go in that calendar no uh it's like in the container no in the
[15:11] image volume not some
[15:22] find this one here so I got the Juno satellites
[15:29] and I going to do a pull to get the last version from doer and hopefully that will do it
[16:02] come on yeah
[16:10] um maybe maybe not all right
[16:22] um if we check those reles in the meantime so
[16:29] if you want to update your GE note that the CLI requires
[16:37] 87 but this has also be bumped everywhere and in the UI it was
[16:46] released uh Friday so it should be good I just going to double check afterward
[16:54] so let's start again and maybe it will work I'm not sure
[17:09] okay
[17:32] you see this time the satellite was upgraded just going to do it one more time because let's be
[17:41] sure so again
[18:00] I should maybe display a spinner or something when something is happening right yeah and we are good
[18:09] so I mean just to be sure we can even start the
[18:18] contend try to sign
[18:27] in and E we should have ah I should create a
[18:43] document and yeah you see here it worked out so yeah that's that's that's great
[18:52] new so it's it's really useful if you are uh developing serverless function
[19:00] because the the the wasm can quickly go over 2 Mega if we have a look
[19:07] here um if I open
[19:17] this you see it's 2 comma two so yeah it it can really uh quickly go over
[19:25] to so yeah so that's it like back up and lar are supported which is nice oh
[19:34] with balloons and um no I have a bit of work to do on
[19:41] documentation the things and then I have a look to Cycles meantime if there is no question
[19:50] like there was a question from run one actually about about
[19:57] um building some gu in serverless
[20:03] function which is particularly interesting if you are developing your
[20:11] own end points like um let's say here in our
[20:20] application already already have ano but uh let's let's itat with a yeah no let's
[20:27] itat on you see here I got hello and I think we are already implementing
[20:35] it yeah in our
[20:46] layout if we have a look what are all the errors here you see we are hello
[20:53] right and maybe we don't want
[20:59] want everybody to be able to call that function maybe we want to restrict it to
[21:08] to controllers of the satellites for example um
[21:15] here we don't need to do that with hooks because in that case all the logic is
[21:23] already built in Juno but if we add those here we we we need a way to do
[21:30] that to build that our way so this is not different that that building a guard on the on the on the IC so if you go to
[21:39] my uh website somewhere there should be an article about building canister guard on
[21:46] the IC and we we we going to build that
[21:55] so all right so what we're going to do is first you don't have to do it it's just me that likes to do that I like to
[22:04] to separate my my guard in a in a separate modules I don't know just I don't know not a must it just I like to
[22:12] do that so I'm going to call that guard right and guard is
[22:25] basically take this is basically
[22:34] just a function let's say color is a controller
[22:40] that returns okay or an error and if if uh if it's go then yeah I mean you
[22:49] you you get what it does so we're going to implement that later well no we can we can implement it
[22:58] straight away so what we want to do is we have a color and we want to
[23:05] check if the color is something for example yeah let's try with
[23:12] Anonymous so color is not
[23:18] Anonymous so if the color is anonymous we return an error okay let's
[23:27] say uh anonimous color not Auto
[23:37] High else we're going to say all good okay
[23:45] and that's already our guard now what we need to do is where we
[23:51] want to use it in that function we need to declare it so what we can do is in
[24:00] the macro we can say word and we give the name of the
[24:11] Guard like this however given that I have put the guard in another module we
[24:19] also need to use it so the use here we're going to add use
[24:27] S and and what's what's the name
[24:37] again there okay good and if I build
[24:51] now okay let's redeploy the call I'm doing the
[25:00] hello in the front end here should fil because I
[25:08] don't provide anything particular right so if I go here and
[25:19] refresh that's interesting ah it doesn't fail because because here
[25:28] I do do all the magic and this one already takes the identity for you and everything is
[25:34] already sign yeah oh that's nice sometimes I don't
[25:44] think um yeah but we can do we can do something different like
[25:54] say we going to reject here for sure
[26:03] and if I
[26:24] build come on now you see it fails because I reject
[26:34] with the guard right so we are at a point where we can write
[26:41] a gr and we can do some stuff in the guard and now because our codes are
[26:48] authenticated like we say maybe we want to only allow the controllers of the
[26:54] satellite to make that call so what we're going to do is
[27:03] first we're going to upgrade the version of the create
[27:10] because I released a patch yesterday that expose functions for the
[27:18] controllers okay great then when we go to our guards what
[27:25] we want is we want the list of controllers so we're going to do let
[27:34] controllers get controllers myor doesn't have picked up the change so I'm just going to restart
[27:42] it so
[27:53] it come on
[28:02] yes you see now here from Juno satellites I have a function get
[28:10] controllers which is nice so now what I going to do is if I think there is even like a function
[28:19] called e controller this one from Juno to and here I should pass the the color
[28:29] and the list of controllers so
[28:35] color and controllers and here I can say if it's a controller it's all
[28:42] good else not a
[28:53] controller okay so if I build
[29:03] okay so again get controllers is controllers should
[29:11] do so my user is not a controller if I don't say something
[29:19] wrong right so if everything works yeah you see we have not a
[29:26] controller which is fine and what we can try to
[29:34] do is we don't have the the principal of the user here
[29:44] so let's go to the front end
[29:54] here where do we go in the hood in the yep we have the page the dashboard are
[30:01] we already signed in when when we have the dashboard do you
[30:05] [Music]
[30:08] remember not really here we
[30:16] should we for sure should have like a guard somewhere no h here we have Old
[30:23] Guard okay no no yeah we are we we are the user so what we're going to do is
[30:32] here we're going to inspect the old store I guess we have oh
[30:39] no where is Old subscribe sorry sorry ah we have a user that's going to
[30:47] be more easy so what I going to do is here I'm going to
[30:54] inspect uh the user store
[31:01] dot key okay and e
[31:08] no don't I have it that doesn't work ah dashboard okay so that's our principal
[31:18] or user ID so what I going to do is in
[31:26] the Jun know development config you know the the the file we use to configure the local
[31:35] environment I going to use an option called
[31:43] controllers and here I going to add this string I think that's how it works I
[31:50] know ID and scope okay so ID dick
[32:00] oop and scope going to be admin
[32:10] okay right now if everything works fine this one should detect the change in the
[32:18] config yes and apply it all right and because we did that it
[32:24] should have set that principal as a controller so if I
[32:32] refresh you see the guard worked out because no the that authenticated
[32:40] principal is uh is a is an administrator
[32:47] yeah not too bad not too bad
[32:53] so I made a pool request of for this uh
[33:06] yesterday so you have the patch here that's that's interesting we
[33:15] can even go further where I don't know if I can change I don't know if that works if I
[33:23] put right here that's that's a I'm not sure that it's going to work let's
[33:32] see because I don't know if it updates the controllers to or if it just set
[33:39] uh that should still work okay but now what we're going to try to
[33:46] do is in the Guard we're not going to use is controller but we're going to use his
[33:54] admin controller so that means that a controller that is not just read right but but that can really manage the
[34:00] control the the our satellites and if that's again I'm not
[34:07] sure going to work if that works the co should fa
[34:23] now okay yeah it's maybe because the the the the
[34:31] user is uh is set so let's try to create a new
[34:46] user okay so this one and in the
[34:54] configuration so this one was ad me we had one that
[35:02] is just
[35:15] F okay no nice not a
[35:25] controller not too bad not too bad so yeah added that and put it on our
[35:35] H function so we can mat
[35:45] that all right so that's it for today not too bad so
[35:53] large wasm are supported there are backups and we can write
[36:01] guard um the serverless function so thank you for
[36:09] joining this one let me know if you have question and
[36:16] uh enjoy your week bye-bye
