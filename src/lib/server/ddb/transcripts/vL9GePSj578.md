---
videoId: vL9GePSj578
title: Finalizing ICP-to-Cycles – Notify Call for cycles and Wrap up
streamed: Streamed live on 17 Mar 2025
url: https://www.youtube.com/watch?v=vL9GePSj578
---
[0:04] hey everybody how are you welcome in this new episode of chin
[0:12] live I hope you have a better start of the week like me again I was chasing a bug like for an hour to finally figure
[0:21] out that I was using the wrong project anyway and uh yeah I hope today it's
[0:28] going to be a bit less buggy and more funny and uh as always if you have
[0:35] question during the stream afterwards and so on don't needit that to ping me
[0:41] right all right so we are reaching the last part of our
[0:52] swap concept we are
[1:00] are almost done in our all flow and we are
[1:07] actually reaching this point here so you see we are really like at the end of all the process and if we start the engine and
[1:16] give it a try so here I'm starting all the apps we
[1:25] need right and if we have a
[1:34] look right I going to all right it's mted
[1:44] so we are hble to connect a wallet maybe maybe
[1:52] not yes and then we get the account and we can select an amount in ic that we
[2:00] want to convert we ask for the approval and then when it comes back we
[2:08] make a request to our serverless function and that function kicks
[2:13] in and then take care of the transfer which mean that from the
[2:24] wallet the satellite gets the ICP and now we are on the last step where we want
[2:31] [Music]
[2:32] to effectively top up the targeted canister
[2:42] right so where were we all right
[2:49] so in this part on the serverless function we get the ICP from the wallet to the
[2:58] satellites and we implemented this last week we make
[3:09] a transfer for dcmc with the targeted
[3:16] cister with our satellite as sub account so now the last step is
[3:25] finalizing that top up and saying the actually this one was here right that's
[3:34] the one we did last week and now here we can finalize the top up and say okay now everything is set you can do the top
[3:41] up so I will I go to
[3:48] the that junos code because somewhere here I should have like a function to top of canister and I'm just going to
[3:55] compete right so let me check so here you see that's
[4:04] our that's what we want to do now we have done this part which is the
[4:11] transfer payment so if we have a look here we have the ICC transfer right and now what we
[4:21] want to do is this last part where we do notify top up that's what we want to
[4:29] implement today okay so let's do that all right so in the
[4:38] service we going to create a new function that we're going to
[4:46] call we're going to call that notify topup
[4:53] notify top up to CMC yeah that's great and here we're going to need those AR
[5:01] ments where do I have that Ah that's like some custom types that I've created myself okay so let's copy those
[5:11] over and do we have a module types yes
[5:17] so let's do it locally so here we're going to have yes
[5:25] so this and and what do I
[5:35] use yes I guess and we want the block index and for Block
[5:42] index we are using nut so I guess
[5:48] that this is just a nut yes or not
[5:56] it's right so do we have it here yes I guess so yes
[6:06] right so we want the targeted canister
[6:20] correct and we need that block index which we get when we do this here at
[6:27] block Index right so we going to pass it
[6:34] here as a n is it a nut yes so here
[6:41] we're going to have like from right I
[6:53] guess yeah let's do that for now and then we want to
[7:00] have this so but I going to use the same
[7:10] pattern I guess because that was kind of nice so we
[7:18] going do this with a call we need the
[7:24] ID of the CMC which is here like this
[7:33] we need to like that can I do this
[7:44] here I should probably
[8:05] guess do I did something wrong here okay
[8:16] cannot convert block index okay
[8:24] going for a bit right so are here blah blah blah so
[8:33] what did I want it to do yeah so here we get a call
[8:41] result let's do that if the top up fail in the samec
[8:50] canister it refunds the color ah no that's an interesting uh that's an interesting uh int so we
[9:00] can unle that that means that the satellites would be
[9:07] refunded but we know not the not the the color so we going to
[9:15] need we going to need to keep track of this that's interesting all
[9:24] right here we add a okay so for now we just going to
[9:33] implement this here
[9:41] so let and we pass targeted
[9:49] [Music]
[9:50] canister and block
[9:52] [Music]
[9:55] index and we let's already try that
[10:04] right okay so going to
[10:14] build and we have an error
[10:18] uh in my it's cand right
[10:28] um I never remember or to convert
[10:35] those that would be nice doesn't
[10:52] work oh my gosh I'm so lame sometimes so here we got
[11:00] uh block index I just going
[11:08] to use the same type uh
[11:15] not here I get a
[11:24] not what did he said
[11:44] no uh
[11:53] CED fuing uh um try from where do I have
[12:07] that one one one
[12:25] one no
[12:41] CID to not I'm sure I HED that once blah blah blah blah blah blah blah
[12:49] no
[13:00] just zero no that doesn't work um
[13:42] maybe I'm stupid I don't know
[13:57] serious so what does it say says here expected block index but F be
[14:05] in and this is not better it's this
[14:32] okay so how do I do that in in junal if I get back
[14:42] a block index and here I pass the block
[14:49] index which is from the IC Ledger types so here where do I have I see Ledger
[14:58] type that's the same right
[15:08] same but here I get a n why F I get a
[15:16] n where was I here so here we get why do we get a not
[15:23] and not a block index
[15:35] because we do icc1 transfer and not a an ICP transfer man I'm sure it's
[15:43] super easy and I'm probably just too stupid
[16:02] okay so oh my
[16:13] gosh yes
[16:24] uh cuter okay and then what does he say cool cannot inter type of
[16:32] the all right cool what do we have here H we need we
[16:56] need Cycles okay okay nice and notify error where do I
[17:06] get that it's comes from the IC Ledger types oh yeah oh
[17:19] interesting I see Ledger types we don't have the IC Ledger types
[17:27] here oh we have
[17:35] doors oh now that's from my types
[17:44] fancy it's where there is no crate with the CC types that's a bit that's a bit
[17:54] unpractical yeah all
[18:03] right so we upgrade right I think we have
[18:09] a come on to do
[18:21] that let's go so let's try again
[18:34] all right so I connect the wallet and E I going let's do
[18:44] this yeah because uh we probably want to Ah that's a good point we probably
[18:51] want to limit the the amount that is accepted otherwise going to be an error
[19:04] so check we need to add a too amount of
[19:11] Cycles to transfer is bigger
[19:21] than I know but we pay ICP so it's fine never mind um
[19:30] all right so I want to convert four ICP for
[19:42] this I think it's this one right yes which has currently
[19:48] 1.4 so I want to top up this one with something like four
[20:05] yeah okay I did not print out the error so we cannot be sure that it worked out so
[20:14] let's it did not but yeah at least we tried
[20:23] so let's put a console log or
[20:53] something and we going to go is the message and E we're going to
[21:02] go
[21:17] with all right so build
[21:31] C yes right
[21:41] so we do it
[21:57] again yeah we have success top up
[22:04] however not exactly top it up right or or or I have some decimal issue
[22:13] or something so let's see what we target
[22:22] so this is the target canister so here we're going to have two text and
[22:31] here we have what we says we have the resulting Cycles
[22:39] right
[22:50] so what did I do again
[23:04] what huh what what what
[23:10] what it's because we have what do we have here Co
[23:23] result I doubt here we have result result
[23:32] okay H I can have ah I can have notify error here too okay so that's
[23:39] interesting so here we're going to do result cycles and here we're going to
[23:48] do error notify error
[23:59] f it to notify let's go it like that
[24:04] [Music]
[24:08] notify and here we do okay
[24:16] Cycles Cycles Cycles let's
[24:25] go ah
[24:38] not necessarily my day right
[25:20] really what does he say this question you must type
[25:28] yeah so that's why E I want to do this and
[25:43] here whatever just to see where we land because otherwise we don't know
[25:55] where all right
[26:07] cool so
[26:20] again ah affilate to notifi oh nice okay so we are slowly getting
[26:30] there so I think it would be interesting to
[26:38] know what are the argument here
[26:44] format ARS not sure I can par like this does
[26:52] that work no AR do do
[27:00] text and here we have an error
[27:06] so what did we say we cannot pass it
[27:12] because oh we can nice no we
[27:21] cannot yeah of course that will have be too easy I mean for
[28:01] oh yeah but I don't want to rein flame on the wheel but I guess I have to re implement
[28:08] the wheel
[28:18] um so we have to implement this for that
[28:29] self refunded block index what oh reason
[28:40] block index so
[28:42] [Music]
[28:43] reason block index and E we're going to have if1 dead reason block index super
[28:53] then invalid transaction
[29:20] transaction I'm sure there is a better faster solution that what I'm doing but
[29:29] like as a I just don't want to use CH
[29:36] GPT in this live stream uh block
[29:50] index then we have what processing sa processing and then we
[29:59] thanks J brains o which has error code and error
[30:10] message error code error message there there there there there no
[30:20] t t tck
[30:36] yeah all right um no it's really it's amazing
[30:50] um going to be better maybe all right
[31:11] okay so we still want to know what's happening why it's fails
[31:17] right all right so again again and the error
[31:26] is f it Trans in the BL z uniz z different than
[31:35] notification what ah
[31:46] wait you see I'm pretty sure I forgot
[31:51] that so it turns out that when we do
[31:58] let me check first if it's if it's
[32:09] correct here we go so when we do the on the ne the the step
[32:19] before here we do the transfer basically we tell The
[32:26] Ledger that we want to approve approve or transfer no we do a
[32:35] transfer here we do a transfer for the CMC with the sub account of the targeted canister or satellit whatever when we do
[32:44] that we actually need to pass a
[32:53] memo here that needs to
[33:01] tell for some reason that we want transfer ECP from
[33:09] wallet so here where did I put that transfer from no transfer from here
[33:16] so here we added I added that as last parameter so here we want to provide
[33:24] this memo which says it's a top up
[33:37] so oh I'm not is it the same memo with ICC and not
[33:48] ICC of course not of course not
[33:54] um memo pu by Buff and here we
[34:04] haveo and or do I convert one from the
[34:13] others from okay right
[34:24] so yeah I'm not sure if it's going to be something more beautiful
[34:33] than that I guess but we going to do the tricks here we're going to do as ICC
[34:40] memo all right and here we going to do
[34:47] from this one who
[35:16] consistency all right uh
[35:24] oh the TR from I see Ledger memo is not implemented ah it's because here then I
[35:43] guess but we see that there is from bite bu
[35:51] so why do we have here memo Dot
[36:04] I don't know if it's GNA really like at this point of my
[36:12] day yes and here we will
[36:20] do same so t t not sure why
[36:27] been knocked out here did I put like 30 minutes yeah
[36:36] yeah all right so
[36:52] [Music]
[37:12] are you play that right yeah like all right
[37:21] so you know what I'm sick of this and
[37:35] yeah I'm really sick of this stuff um so from memo we
[37:44] have ah here so that should do the
[37:52] tricks but this one still says the same error message as
[38:01] before in the block
[38:16] zic just checking if I'm drunk or something no so I give the memo here and
[38:26] the memo comes here and the M comes there
[38:34] and so nice to have 20 different specific
[38:43] stuff memo but maybe it's not the same memo and we cannot do what I just
[38:51] did it's possible so
[38:58] so let's do this so here we're going to
[39:05] do nice we going to rename this one
[39:16] Ledger ICC and I will Implement a ledger ICP that way I do exactly the same stuff as
[39:25] in Juno given that it works out there and
[39:32] so take this this boom boom and here we're going to
[39:50] do yeah so let's go so
[39:57] to accer that's this
[40:04] one so that one all right and then we going to
[40:12] have uh what do we need
[40:29] [Music]
[40:32] um the account going to be and we going to have the sub account
[40:40] all right so I will also take the
[40:48] same parameter just and we need to cut yeah
[40:55] it's like so
[41:03] here tokens from there too all right and we should not have ICC here so memo
[41:12] should be from IC and the result is transfer
[41:16] [Music]
[41:19] result seriously choke and then transfer ARS
[41:28] are also from here
[41:37] and here we have blah blah blah a from Super account going to be default super account it's going to be the
[41:50] same default sub account is this one so
[41:59] ICP IC ICP not
[42:10] good all right and ultimately we have transfer token where was
[42:17] I and transfer token is this method
[42:27] going to make like this and here we need The Ledger and The Ledger I think we get
[42:36] it somewhere ID we take it as a parameter so I'm going to
[42:46] here and there and here and here we can remove this like
[42:56] this this and transfer comes
[43:00] [Music]
[43:01] from I lger types all right okay so here
[43:12] what okay so we have a
[43:19] NP transfer not
[43:24] ICC okay and know that we we have an NP
[43:33] transfer right so we're going to do the same stuff because
[43:39] that's what we need so in the
[43:46] service when we do the transfer to the CMC I going
[43:53] to do call that new ICP transfer
[44:02] here and Ledger cc to sub account so two sub account is this
[44:12] one so to sub account we have it is the same because I already sto that piece of
[44:18] code memory canister we have it now send amount we have I see transaction fee
[44:28] we going to need have to review this but for now I will do that
[44:36] uh like this we're going to put a too and
[44:45] Ledger ler ID samec sub account this one ah the amount and the amount is the send
[44:54] amount but the send amount here we need a token so that's a bit
[45:05] different we can do that send amount tokens we going to do
[45:16] this right let's go and here we're going to do
[45:24] that all right fail to call the ICP Ledger transfer fail to execute the
[45:32] transfer blah blah blah let result here we're going to have a block index now which is nice so we
[45:40] can remove the ICC account ah here we have the send amount
[45:47] nice so like this but it was already it so like that
[45:56] and here we're going to have a block index which want for my see which is
[46:06] nice and then here we're going to accept a block
[46:13] Index this way all the complicated stuff that I had to do
[46:21] here we can block index. clone
[46:30] all right and then we should R out
[46:37] yeah let's see if it builds not what it cause to be
[46:48] fancy all right
[47:19] woo so now we had 1.4 if I refresh
[47:27] we have five oh gosh I don't know why I wanted to use that IC RC
[47:35] transfer just to be fancy or whatever so it works out we're just going to do
[47:45] it one more time because you never toer so
[47:53] let's do three more T Cycles so I just going to take a screenshot
[48:02] here if I can yeah so we have a balance of
[48:10] 46 and we want three more T Cycles so no let's do
[48:17] that so here I going to have eight more T Cycles here and yes
[48:28] again so we are five so we're going to add eight right so
[48:37] we're going to have something like 13 or 14 I don't know the decimals and here we're going to have 44
[48:47] ICP If it succeed all right so
[48:57] First Connect we have 44 that's right so that's good and here if I
[49:03] refresh we have no 13 gosh so we
[49:13] are here and we just going to need next
[49:19] week to do this which is what to do in case of issue right so we've seen that we have refunded but it's still few
[49:28] things that we need to track so just going to format this and let's
[49:35] have a look of what we have done today so doesn't matter that's format what I've done is instead of
[49:45] using and making let's remove that by the
[49:52] way and we can even remove it I think because we're not going to use use it
[50:01] so no all right where is
[50:15] that okay choose and here we
[50:22] have we have that
[50:37] all right so I remove the ICC transfer that I use
[50:46] to make the transfer for the CMC with the sub account using the
[50:53] canister ID because somehow here we need need to pass a memo that says that we want to make a top up and I'm not sure
[51:03] if it is the same memo or not long story short I got mad and I decided to just
[51:10] remove the code because I can do the same with a NP transfer that I already
[51:16] have in Juno that works where we convert the
[51:24] Target and the subac into an account identifier and we use a good old school account identifier to make the transfer
[51:33] with our memo as parameter and the memo we pass it here in the
[51:42] service you see here so that's a transfer and here we have the memo this which is
[51:51] actually equals to top up and here we pass the ler right the CMC the sub account which is the the
[52:00] targeted canister that memo the send amount blah blah blah and then when that is done we have that mumo jumbo for
[52:08] printing the error but basically we have a payload where we say that was the block index for the transfer that's the
[52:14] canister ID and by notifying the CMC we activ actively
[52:23] do the top for let's go it like
[52:34] that all right my pleasure so yeah was a bit of bit pumpy as
[52:42] always but um yeah it worked out at the end which is nice also it's always a bit challenging for me to try to Live code
[52:51] and not search too much stuff on the Forum or on Google or even with AI so
[52:58] I'm glad it work and um yeah maybe just a final word on what
[53:05] we're going to do next so on one side next week we're going to
[53:13] finish a bit the cleanup because like printing the error and this kind of things and we we should keep a bookkeeping a bit like to know if it
[53:20] works or not because if someone transfer ICP and then there is no Cycles we should know about
[53:28] it and once that's done I was thinking that instead of directly merging this in
[53:36] the in Main and going like all right it's finished what we can do is we can go a step further where I'm also a bit
[53:44] more comfortable is here we have implemented o right so we are using
[53:54] o but I was thinking that actually on on Juno we all have a wallet so I thinking
[54:04] it would be kind of meta to be able to connect the wallet here we would have
[54:13] Juno and Oz and that would be Juno would be the Juno your wallet Juno console and
[54:21] what we can do is o is using a library called o wallet
[54:28] signer that provide those uh those uh those signer cap
[54:38] capabilities so what we can do is we plug that signer in Juno and we Implement that front end
[54:46] part where we turn Juno wallet into another wallet on the IC and then
[54:55] we have something like super meta where we have like a cycle watch is buil with Juno and then we use Juno to play with
[55:03] Juno and this kind of things and I think that could be fun and also front end is easier for
[55:09] me all right so thanks for having
[55:17] joined enjoy your week as usual if you have any question just ping me byebye
