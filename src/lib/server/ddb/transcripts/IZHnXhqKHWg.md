---
videoId: IZHnXhqKHWg
title: juno run: Custom scripts in NodeJS
streamed: Streamed live on 29 Sept 2025
url: https://www.youtube.com/watch?v=IZHnXhqKHWg
---
[0:00] Hey everybody, welcome in this new episode of Gino Live. I hope everything goes well on
[0:09] your side and u yeah that you had a good start of the week and u let's play a game.
[0:20] So last week I released two things actually I released one things yesterday
[0:28] which was like having new option in the emulator. We might see that later in the in the live but uh the one things that I
[0:36] released is go run which is a new way for you to run NodeJS script with your
[0:43] CLI within its context. So basically let's say you want to do some
[0:50] administration task from your machine or from the CI or you want to automate some script or whatever you can basically use
[1:00] the CLI to run that script. So the script gets all information it needs to connect to your satellites and do stuff.
[1:09] So yeah, let's play a bit.
[1:12] So in the documentation of course you're going to find in the references the new command run here you know like it's the
[1:20] same as if you would run um juno run minus that's basically the same uh same
[1:29] same information because what I do is basically the the sale extract markdown and then the
[1:36] markdown gets embedded in the website anyway and uh You got find more information here. I put that in clients.
[1:44] NodeJS. Yeah, maybe I can. I don't know where to put NodeJS because it's not the
[1:51] function. It's not back end yet. Anyway, so you need the CLI and when you have that when you have the newest version, you can run that new command general.
[2:03] So it supports um running JavaScript and TypeScript because basically it will requires you
[2:12] to have also as build but if you have your project with VIT you already have as build and then it will build your
[2:19] script and run it. So yeah let's have a look. So if we just
[2:26] here it's um it's the demo application that I have in
[2:33] the list of demo app of Juno one of the few
[2:41] and it's also a subtle lights I have on on on mainet
[2:49] that I use to assert various things. So we can use that one, right? So this satellites,
[2:56] I think we already used it in previous call. But yeah, let's continue to to use that one. So in my repo, so everything
[3:04] is set. I already have my Juno config file. It's deploying a mainet etc. And let's say I want to create a script to
[3:11] do something. And that something will just be a console log. But I'm going to pick TypeScript here. And we're going to call it uh I don't know my script.
[3:24] Okay. And in Dubcript, the first things I need to know is to import the new defined run function that is exposed by
[3:31] config. So if you are using this, you also need to update config and when you have that I expose
[3:39] the function on run. So that's the one the CLI will search with which gets declar declared by define run. And then
[3:48] in defy run I can just have an object if I want with
[3:56] run and that run command then is I think
[4:04] oh it's as or not but uh so let's do that.
[4:13] So that's the basic basically the CLI we search for this file and which is constructed with defined run
[4:21] and then it executes the run function that is inside. So if I go here um I
[4:27] generated earlier um a nadmin key so that I can start my uh my CLI without uh
[4:35] password. As always I will delete my key after the call. So I'm in the folder. So
[4:43] now I going to do juno runsc my script right.
[4:49] And because I generated um an admin key with a special profile to
[4:56] use that one. You see this one I will just use that uh that keyword so
[5:04] that it takes my uh my uh my identity to do that. So it's run related to the script anyway. So here I run.
[5:16] Okay. Does your script export a function on run? So let's have a look. Does it export it?
[5:25] Not yet. You see?
[5:30] So yeah, the export was missing and I have it. So now it doesn't do much. But
[5:37] the cool things about it is that it can for example here you see I I pass the profile or
[5:46] maybe I going to pass the mode to say ah it's running prediction. So what I can do is e I transform that into
[5:54] a function and at that level
[6:02] I get the mode and the profile. So now if I run it,
[6:11] okay, let's just do that because my key is for profile.
[6:16] I have production and life because production is the default. Cool. No,
[6:22] no. Yeah, it's nice to have an word. But what we want is to communicate with our satellite. So we need to know the satellite ID.
[6:32] So what we can do? Sorry.
[6:35] Here you can use the satellite. So if you check the definition you get satellite int containers
[6:44] everything is type and also the the CLI use zod and asserts that the the format
[6:53] is correct. So it cannot really do wrong. So here I have two text and if I
[7:01] run it now here that's my satellite. So if I have a look
[7:09] here you see that's my satellite ID right. So yeah we already have basically all the
[7:18] information we need. We will need an identity to to connect to mainet because that's basically the
[7:25] the access key right. So here I can also have a look at who am I.
[7:33] So if I run that now you see here I got my key.
[7:41] If I go to the access key it's going to be the same. And if I run Juno who am I
[7:51] for that profile I get the same answer. Right? So it's really to really run the the one that is
[7:59] safe and for the CLI and since in a real use case you're going to have
[8:08] a password to encode that that access it becomes a bit secure or a bit more secure because then it inherits that
[8:16] security from the CLI basically which is nice. All right. So
[8:23] in that uh satellites I have like a collection with some documents that are
[8:29] basically counter because if we have a look at the application
[8:35] just just a them up where I can sign in and then I get a counter that's basically it right.
[8:47] Okay.
[8:48] So let's say we want to have the number of documents the count.
[9:00] Oh no, no, no. Let's do something different. Uh we want to list all the documents. That's good.
[9:07] So what we can do, I will remove that.
[9:10] And now we're going to have to jump in a sync because we're going to use the same function as the one we use when
[9:19] we build our apps. So when I want to list the document on the data store, I
[9:26] use list docs, right? So let's do that. We're going to use list
[9:32] dogs from the car and I think the collection is called counter
[9:45] my list. So here we run it again.
[9:49] Oh yeah, I should run the the right command.
[9:54] Uh and here it Yeah, that's a good point.
[9:59] So now you see when I do that it doesn't work because
[10:05] when I just run this doc it assumeies that I'm in an application and in that application
[10:14] I have called init satellites right that takes
[10:23] care of having a store and stuff and in memory so that everything is there.
[10:29] So basically what we should do we should provide those two information to list doc. This way this docs can use the satellites ID and the intentity
[10:38] imperatively to make the call. So here there is a satellite argument
[10:44] and I can pass this to it. So what it will do is when I call list do we will
[10:52] say ah wait I got an explicit configuration so I going to use that explicit configuration to do the call.
[11:00] So now if we start it yeah we got the result and this should be documented in the guide.
[11:14] It's not explain. I don't know if it's explained, but at least you have it here. All right.
[11:23] And uh yeah, then you can start doing fancy stuff like okay, we you have a JSON file, so let's write it to the I
[11:30] don't know, maybe maybe you need a script to export some data because you want to create a new
[11:39] collection and then you want to import those collection
[11:48] those documents in the collection. So what you can do is like so in my list we get the items right this one.
[12:00] So what we going to do is here we're going to do with white file
[12:08] and it's the destination. Yes. So we're going to call
[12:14] data.json JSON and here we're going to stringify the
[12:22] output and because they are not that text that's fine it's all good okay
[12:32] so if I do that ah you see now I have an issue because I
[12:41] cannot serialize begin because JSON stringify does not support begin. So what we can
[12:50] do is we install the definite tips which is already here basically because it's
[12:58] used by core but I just want to be explicit
[13:06] and we're going to pass here JSON replacer which is used in the example I think.
[13:18] Yes. You see?
[13:21] So when you do that,
[13:32] you know, we have our data JSON, you see. So I have the key, I have the owner,
[13:40] I have the data here which is the counter, the version updated that and so
[13:49] on and so on and we needed that replacer for those big int here that's why if we
[13:56] would have not written those okay so now
[14:02] so Let's say that's a function post
[14:11] export data context and run context.
[14:21] I export the things here we add and here I will
[14:32] add the context
[14:41] that's going to be a better name option right like this
[14:50] and here we're going to call that satellite and satellite option and put
[14:59] like that first.
[15:04] Okay. And since it's a CLI we can we can we can
[15:12] pass argument and decide and have more option. Right? So
[15:24] I have a util.
[15:27] So let's quickly have a look to it.
[15:38] I have a util called next arc which is really interesting and arcs. For arcs, what do I use in the CLI?
[15:56] Okay, like this. So, we're going to grab the arom and
[16:05] uh let's say we let's pin those.
[16:13] So, let's say here we want to have an option where we say export and then we want to have the contrary import.
[16:25] Okay. So you see it's here it's export.
[16:28] So what we're going to do is I'll copy that because I'm lazy.
[16:40] And here we going to do if as arcs
[16:49] arcs and what does that work
[16:56] funny as arcs what do I like this fancy
[17:03] all right So
[17:24] okay and e we await export data satellite
[17:31] and this way we have our function that do something but
[17:41] in the end it's a bit complicated I think because we do one skip to do that and then we have arcs and kind of feel
[17:49] like that would be an option but at the end of the day maybe the better option
[17:55] is to have two scripts right so you know like instead of having all that
[18:04] mumbo jumbo here, I just take the script and I say export script, right?
[18:18] And then in the export script, I just have export, right? Okay.
[18:31] So
[18:43] like this. And now if I want to do an import script, I just copy it. I say import script. And that will be
[18:52] my import script because you need to have one on run function per per file.
[18:58] All right. So import. So what do I want to do is here
[19:05] I want to create a collection. Let's call it copy
[19:13] that is restricted to me.
[19:25] Yeah. What did I do?
[19:29] [Music]
[19:30] Like a refresh is missing here. Okay. So here we have copy.
[19:36] So what we want to do is take all those stuff here and copy them here.
[19:42] So let's go. First of all, we need to run the item.
[19:51] So we have them here.
[19:53] So I can technically just make an import, right? That works in NodeJS. No,
[20:01] but let's read a file. That's going to be easier.
[20:05] Items read with read file.
[20:11] Uh we readjson and what what are the arguments again?
[20:23] Come on.
[20:35] Let's try. All right. And here we also want to pass t this way we have it as string. Okay.
[20:46] And then we want to at this point we will have the item
[20:53] in string right. So if I going to call import
[21:03] okay now we want to transform that into an object. So we're going to do
[21:10] JSON.parse the items. And now similarly to
[21:18] the replacer we need the contrary which is a revor.
[21:22] So here we use the revor from definity utils 2 and then at this point we have a data.
[21:32] See now we have a data. All right. Um there are various way to solve that now
[21:40] but we don't have too much uh data. So what I propose that we do is that we do set money.
[21:52] All right. set doc set money docks and every time I forget what's the
[22:07] all right so collection okay so it's dogs
[22:15] and here that will be our atm Um, map and
[22:35] what do we key do?
[22:39] Okay. So, it's a it's an array of doc
[22:54] like this, right?
[22:57] So, but yeah. All right. So here we have doc
[23:05] and what we want to do is we want to map those because we need to provide a
[23:13] collection. So we ced it copy and dock.
[23:22] Okay. And likewise now when I going to run that it will fail
[23:31] because I don't have provide. So again here I need to provide the satellite.
[23:37] Same as before we provide the ID and the not. No. Let's see.
[23:49] All right. So, all right. It worked out.
[23:59] However, there is a catch here. So, it's not it's not wrong. That's the way it works currently. So
[24:08] what we did is we took a collection with documents that were created by users, right?
[24:26] So we have a collection and in that collection We had several document.
[24:38] Wow. Okay.
[24:43] And each document were created by another user. So user one,
[24:55] user two and three, right?
[25:04] Okay. Here. And so this one created this one. This one. This one. Okay. You see the point?
[25:12] Now what we did? So here we see like every document as another different P. And
[25:20] what we did now is we took this and we put it
[25:28] offline in a JSON data and then we took that JSON data to put that back in another collection.
[25:41] However, now the one that created those document aren't those user anymore. the one that
[25:49] created those document is actually the CLI or access key right so that's
[25:58] why here if you have a look the owner here is always the sale.
[26:08] So there are various issue or f request open currently
[26:18] uh on github I'm not yet sure oh we want an o secure we can do that
[26:28] because it's kind of like the one that do something the caller is always the
[26:35] trust double I don't entity. So it's really like the one that call something is the one info that you
[26:43] should trust and the whole security mechan shame or mechanism is based on that.
[26:49] So let's see but anyway that was not the point of the of the script just as a as an explanation.
[26:57] All right but yeah that's cool. You see we can do we can do fancy things and uh yeah I mean you can basically do
[27:05] whatever you want. You can even go a bit more fun like you can start doing some administration things because here
[27:13] we have used junobil car but probably never used it but there is a
[27:20] package that isn't really documented but there is gs do which is better than nothing.
[27:30] There's a package called admin that you can use to do lots of uh
[27:37] various task and those are mostly those used by the CLI and the console to to do
[27:44] stuff like upgrade and so on. But still you can have funny things like um what do we have here? We have condox for for
[27:53] for example. So let's install the library
[28:01] and let's create a new script that we call count. All right.
[28:08] And here we going to do tuck. We keep that. We don't need that.
[28:18] What we want to do, we just want to print the count rate count.
[28:33] And here again we need the context and the collection. So we need copy.
[28:42] And if I if I run script
[28:50] script yeah works and provide also other stuff like right you can delete dogs.
[29:02] So if you want to delete directly you can play with controllers or the config.
[29:09] Uh, is there a memory size? Yeah. So, let's say we want to have the the E
[29:17] memory size. That's an end point. So, we're going to do
[29:27] E and stable memory.
[29:44] No. Okay. It's because it's flat.
[29:54] No. Perhaps satellites. Okay.
[30:02] Ah, I see. Okay. So here I will take the identity
[30:09] like this and here we're going to do satellite ID satellite satellite ID and inity. Now we are good.
[30:21] All right. And if we run that, you see then here you have the size
[30:29] instable or uh or if but let's say you want to go a step further and you want to have more data on that. So since you
[30:37] have the script you can go even further and say okay but let's have the full experience. So you
[30:44] can use also the all the ICGS libraries that are dedicated to the internet computer. So such as the IC management here.
[30:54] So let's install it.
[30:59] And here for the IC management, we going to need to do that, right? So
[31:08] let's do another another script. So we're going to call it uh management for example
[31:17] and here let's do this.
[31:23] So we create an agent for the host.
[31:30] I'm not sure if the container is given here. Let's have a quick try.
[31:37] So the container is an option that allows you to connect with the emulator.
[31:41] But I'm not sure if it falls back here to its production value which is undefined by default. So that's
[31:49] why I'm a bit unsure and defined. So we can only use that in
[31:55] development. So, let's use HTTPS.
[32:07] What is it again
[32:18] this so basically that's the logic here that we want.
[32:26] So we are going to do that and here we're going to use this one. Then we have the status
[32:35] and here we're going to console log status
[32:45] and I guess it takes canister ID. So we use the satellites ID but we still need
[32:53] the identity which we give here. So yeah should be good. So if we do the same
[33:10] I get all the status you see and before we have 11 something
[33:17] and I retrieve that value here and 45 48
[33:25] which is here but I get also all the other information like running blah blah blah. It's
[33:33] basically all the information that I use behind the scene that you don't have to
[33:41] know when generally when you use uh Juno and it's the same like if you want to I
[33:49] don't know like uh for some reason do some some uh some ledger stuff
[33:57] you can do the same like you're going to implement this one. And here we're going to do
[34:06] let's call it bounce.
[34:11] And um
[34:31] what did I use here? and don't have balance.
[34:42] I can't balance because I took the ICP. Oh, but then I need to encode stuff.
[34:55] Okay. So, let's say we want the balance
[35:10] Where is the ledger here?
[35:13] So we want the balance of this address, right?
[35:19] So where do I find the the the ledger ID?
[35:34] I don't know. Okay. So, since I documented that yesterday, I should find the information here.
[35:45] The ledger is this one. So, okay. So, we do princip.
[35:59] Okay. And here we're going to do balance.
[36:06] And what does it want?
[36:09] A continidentifier which is of type
[36:17] continentifier param which can be in string. So we just go here and I take where was it?
[36:27] this one here. And uh if we run that
[36:45] Oh, yeah. Balance is not too bad. I'm happy with that.
[36:56] Yeah, I don't know if we see the balance
[37:05] volume transaction that's not the balance.
[37:09] Ah, here 27 something 27 something. So, we are good, right?
[37:16] So, yeah, that's um basically it. You can just run script all the time and cherry on top it just work out in the
[37:25] GitHub action you know like for example in uh in in in in in
[37:35] this repo here I have my uh my my deploy action right do blah blah blah blah and arc deploy.
[37:44] So basically if you want to run a script you can in your CI you can as well have a a yl function
[37:54] and then do the check out prepar and then run your script
[38:01] with juno and here you do run minus src my file ts
[38:10] boom and that works assuming the token you have in in the repo has enough privileges to do what's encoded in your script but just works kind of nice.
[38:22] All right. So yeah, that's basically it for Juno run. If you have some question, just ask. I've put like uh there are
[38:32] some script here that are useful for uh for administration, but if you have any question, just ask. I mean, I'm I'm I'm
[38:41] really used to run scripts in JavaScript. So yeah, I'm reach out.
[38:48] And before we end this school, the last things that was shipped
[38:56] last last yesterday, Sunday actually in the afternoon. So
[39:10] the emulator now ships more uh
[39:17] services. So it used to ship internet identity and so on but now it ships also the registry the
[39:26] cycle ledger and swas them and then stop. So let's try that out.
[39:32] And is that documented here? Where is that documented?
[39:41] Yeah. So by default we still have the same services and those new services are
[39:48] not spin by default but because I mean the number of people that develop satellites hardly use the registry or
[39:56] the less right but let's say you want it. So that's why those are now
[40:06] I would say toggleable to something like that switchable envable yeah I know you can enable those
[40:14] in your configuration so if I have a look here to my Juno config what I can do
[40:22] is in uh where is
[40:30] I add the section emulator in the emulator I have to specify which
[40:37] uh image I use. I don't have to but I can specify if I
[40:46] want to run podman or docker etc. Right?
[40:52] But here we're going to use the default and the new things. You can you have network here and services because maybe we're going
[41:01] to have more stuff in network in the future. And here you can enable or disable things. For example, here I can
[41:08] say I want to disable internet not um if you don't say anything, it just
[41:16] takes the default and it refers to this maps. Right?
[41:21] So for that example we say we want to spin and then stop.
[41:28] So right now just true or false because yeah just take the default configuration but maybe in the future we will
[41:35] so then in your repo and this won't work but I know it you can
[41:43] start the emulator. So the config always have to be before you start the emulator of if you if you want to do it again
[41:52] either you clean the container and the volume or in your configuration you go in the runner and in your runner
[42:01] you know you're going to have like a volume you give another name of container
[42:08] container no what do we have uh name to use for the emulator
[42:17] managing specific container. Yeah, you can put a name here to use another one and then you increment on that and it
[42:25] takes another one. Here we're going to use and then you start and
[42:33] while for example internet entity does not need another services there are services that require other services to
[42:40] be enabled and in that case NNS tab require the CMC which is enabled
[42:46] by default in Skylab ICP also default NNS also default but SNS so that's why
[42:53] here we have to go and also going up. So right now it's basic rule. If you need if you notice one rule that is not
[43:01] implemented you you can tell me or create a pull request just everything
[43:07] iserted with zod. So it's like refine and yeah anyway so
[43:22] let's do it. And you see so that's not new cycles ledger and here comes all the
[43:30] fluid of messages of NNS and NSD that's also why and that that stuff is uh is disabled by default
[43:39] and see like lots of lots of message but once it's mounted
[43:48] we will have an up. So if we go to the infrastructure
[43:54] I will take the oops so and that's pocket ic do it right
[44:02] it's uh we are using this project under the hood which is very amazing so not my
[44:08] uh not my code though I did not remove the previous code in case we will need it something
[44:15] but here you go Yeah, we have an SSD locally
[44:25] this internet identity and everything and uh yeah,
[44:33] I mean we also have the console and uh
[44:43] yeah should just work
[45:11] Yes. Yeah.
[45:16] So, glad you like the doc.
[45:32] Yeah. Yeah, exactly. I'm agree with you.
[45:34] Running NS locally is super nice to quickly test the ICP ledger things.
[45:38] Definitely. And u Yeah. Yeah, I I've done the same. Um
[45:48] yeah, but I start to always use no um the the local emulator because yeah, you got all the stuff and yeah,
[45:56] just that you know as you mentioned ICP when you spin the the the Juno local
[46:03] console here you have the wallet too and in the wallet you can also no sorry you have also a get ICP button
[46:12] and each time it gives you 50 ICP so it's Uh, it's nice to,
[46:19] yeah, if you need ICP to spin more satellites or do whatever top up and stuff, it's there.
[46:27] So, yeah, that's it.
[46:35] [Laughter]
[46:37] It's maybe my my my bad code too that burn this we can to revert a bit of code too.
[46:49] That's a good one.
[46:51] So yeah, thanks for um having attending today Juno live. I hope it was interesting enough.
[47:01] If you have any question as always ping me and see you next time. Enjoy your week. Bye-bye.
