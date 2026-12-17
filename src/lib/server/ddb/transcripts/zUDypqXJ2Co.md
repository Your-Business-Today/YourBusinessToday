---
videoId: zUDypqXJ2Co
title: Building the ICP-to-Cycles Flow: Bookeeping and IC mgmt call
streamed: Streamed live on 10 Mar 2025
url: https://www.youtube.com/watch?v=zUDypqXJ2Co
---
[0:02] hey everybody Welcome in this new episode of junal Live as always I hope that you
[0:10] are feeling good and that you started well the week and uh thanks for joining
[0:19] so I'm just checking as always if the live stream uh started on
[0:27] YouTube looks like I got some delay yeah it started
[0:35] so last week we we continued to iterate on our swap icp2 cycles and um we're
[0:44] going to do the SS today um but during the week or actually Saturday I did a bit of of cleanup so
[0:52] maybe we start by having a lop up the small cleanup IDE like share one of two tricks and then we go on with booking
[1:01] right oky doy so uh before we jump in just for
[1:10] remember in the in that application cycle do Swatch we have added that call to action where we can connect the
[1:18] wallet here it's just a demo wallet right and then we can transfer or we ask
[1:26] for a swap of ICP to Cycles and I ask an approval and then here I
[1:34] approve and once it's approved the frontend register a document in the in the back end and then
[1:42] we have a serverless function that do some stuff and it's where we really want to transform those ICP to to Cycles
[1:50] right so sorry for that if we have a look to where we stand in that
[1:56] particular case is in the back end I did yeah it's not like sorry pretty code but
[2:04] I just wanted to split a bit the things we have implemented and I stick to one function
[2:11] so that we can a bit follow what we are doing but basically when our serverless function kickstarts we get some initial
[2:20] data like the payload and so on then we check for the balance of the
[2:26] of the of the color because it's possible that between when the action is done and when the function kicks off
[2:36] there is maybe a delay and maybe for some reason the balance isn't sufficient enough and if
[2:42] we can assert that we spare the fact that we try to do a transfer then here we actually transfer
[2:52] from the wallet to the satellites because we want to use the cycles of the satellites for the SW up so that's what
[3:01] we we do and um here is just a print out and that the
[3:08] stuff that are that we have to do so regarding the the cleanup what's
[3:15] interesting maybe is that I extracted some function and then in those function I put all the code that we had before
[3:23] but I tried to add like a bit less uh less Vero things in that in that in that
[3:30] uh in that uh function and last week we we had an issue when we
[3:37] we did the first try because the amount that was requested in the front
[3:45] end was not enough for what we were trying to transfer in the back end and
[3:52] the reason for that where the fee because we want maybe I can reop the
[4:01] drawings we
[4:09] want we want the opla the wallet to pay for the fee we don't
[4:18] want the satellites for for it so when we effectly going to do the
[4:26] transfer here we want that this wallet pay for the ICP we want to transfer and the fee
[4:34] so what I had to do is on the wallet side on the front
[4:42] end let me check yes exactly in
[4:51] the service where we do the approve and the request swap I actually added like
[4:59] is bit of code where the token amount is
[5:07] the is the amount I enter here right
[5:14] and the approve amount that I going to request is that amount plus the fee so if we have a look what it looks like now
[5:22] so here I got like 0.0.1 when I ask the approval you see
[5:29] here I got have 0.0 1.0.1 because the last one here are the
[5:35] fee right so I ask that wallet to support the cost
[5:43] that we want the fees but when I call the back end here I
[5:52] still just pass the amount because in this uh construct because we
[5:59] are using ICP the fee are given but what I did is I extended the document that we
[6:09] save and in the document I added the fee so potentially in the future I may pass the fee and then use the fee that are
[6:16] passed but right now I just going to do a use a constant
[6:23] so when I enter or make it more easy when I enter one here
[6:35] okay ah yes because I need to reject first
[6:42] so when I enter one here I ask for 1.01
[6:48] okay and then when I save the document I pass
[6:53] one so that in the serverless hook
[7:01] we go here I forgot to
[7:10] zoom right when we go to the back end when we have the requested amount
[7:20] here when we check for example for the Wallet balance we're going to check if the
[7:28] balance is not yeah is that it's bigger or equals to the total and the total going
[7:36] to be data amount plus the fee so here for the
[7:44] fee I either take the fee that I told you I added as a as a as a
[7:52] parameter or I default to zero which is
[8:01] sounds wrong and yeah that sounds
[8:09] wrong here I should use here we going to need to use the
[8:18] default fee and then I compare that so do we have those Fe here somewhere
[8:33] no that's a bit stupid okay so let me check J know do I
[8:41] have those fee somewhere let's take this
[8:53] no just that so like this going to be fine and
[9:01] then here what's interesting is you may know that I I don't do
[9:11] just I don't do that right I actually use a function
[9:24] to add the fee and the reason behind is that using Satur saturating
[9:35] ad going to Gap the
[9:42] total in the sense that I don't know if it's app for for that particular case
[9:48] but generally speaking when you when you develop your your serverless
[9:55] function you should pay attention to any
[10:03] arithmetic function or an arithmetic ads or this kind of things that you are doing because
[10:12] if it produces an an exception your code might go further and
[10:21] actually you can kind of have like an overflow that you don't catch and because you don't catch it your code can
[10:28] continue and maybe something bad going to happen in the sense that maybe an attacker going to try to bump all the
[10:36] field up to to produce exception so that the code continue as if would have not been handled so that's why is for
[10:45] example instead of just doing that I use saturation ad that
[10:53] way I know that at least it's not going to crash and and and I mean here I will have have like a huge total and the
[11:01] balance would be smaller so it would be UNL and it would not go further all
[11:10] right I hope it was understandable um right and
[11:17] um yeah that's basically what we did so another things that I did a small
[11:24] really small stuff is Will cre a new
[11:32] uh new Zoom page here yes so I'm going to build the serverless
[11:41] function and we
[11:52] upgrade yes and in the upgrade process just that we win a bit of time I
[12:01] added the keyword minus NS here which
[12:09] [Music]
[12:13] means no snapshot since I'm I'm working locally I don't need a snapshot I will always
[12:21] deploy and so on and so on and uh yeah so just that you know that when you when you do an upgrade you can so if for some reason you have took
[12:30] a snapshot manually and don't want one to be taken you can skip the the snapshot I think you also have the option in the in the
[12:38] UI all right great
[12:46] so let me Commit This and here I think we do a transfer
[12:56] from and here just take the fwi not
[13:03] yes so here I okay so
[13:19] now here we have done the transfer right so at this
[13:26] point we have here we took the ICP from the wallet and
[13:35] we put them on our satellite and we see that in the output is
[13:49] like yes you see the balance of the color is 10 then we do the transfer and
[13:57] then I see that my satellite balance goes up we can maybe even even strength that
[14:04] by doing like uh let's put
[14:15] here this just for demo purpose quickly I'm going to do ah
[14:29] just going to do that quickly right to ass that it
[14:49] works so if we go in the UI
[14:55] and we do a s
[15:06] here you see the balance of the satellites before was
[15:14] 2265 n blah blah blah and then we do the transfer and then the balance of the satellites is 2275 so it means that
[15:23] indeed we we are getting that uh that um that ICP so now we want to make the top
[15:30] up but even though we can find this on The Ledger I think it's kind of interesting
[15:39] to be able to to keep track of what we do on the server so that if there is any problem with
[15:47] the Cycles top up we can find this and say okay here you
[15:54] refund so what I propose that we do is
[16:03] here instead of or let's do that first
[16:12] so we want to save this in a collection
[16:19] so what we're going to do is I suggest that
[16:26] we create a new collection for example
[16:38] um let's call it um bookkeeping I don't know
[16:46] yeah I don't we will find another another another name and we going to reserve that controller that
[16:56] way that way we know that the canister itself or the satellites itself is going to do the the
[17:04] work right so yes and what we want to save in that
[17:12] bookkeeping things we want to uh we want
[17:21] to that's request we have the status and we're going to have the key
[17:31] so and we're going to want to find them so what we can do is we just want
[17:38] to save a status to but we're going to call that
[17:48] bookkeeping I'm not sure how about is like this and we also going to have a status
[17:56] so I'm going to have let's call
[18:03] it bookkeeping status
[18:10] and status and um yeah
[18:24] so here if the transfer fail we don't have done
[18:31] anything but um we don't need to keep
[18:39] track yeah so let's add an entry when
[18:48] the when we transferred the
[18:56] ICP ICP transferred transfer
[19:07] from I don't have much IDE today okay so what we going to do is here instead
[19:15] of this will fail so if this
[19:26] succeed we keep on internal track of the
[19:34] transferred ICP okay yeah so what you're going to do
[19:43] is in the service we create a
[19:52] function save no we're going to do a
[19:59] new module let's call it booking and we're going to create a
[20:06] [Music]
[20:07] function save ICP transferred
[20:15] okay and uh
[20:22] yeah okay and here we going to pass
[20:29] uh what we can pass we can pass the from account
[20:38] no what's interesting it's it's probably just the ID right now let's let's keep
[20:44] it simple so we're going to use we can extend that later
[20:53] right so
[21:03] and E what we're going to do is do I have already set Dock Store no
[21:16] so all right so we want
[21:23] to save this with the status
[21:33] ICP no what was it transfer from done
[21:49] okay great then so that's like B
[22:08] we want to save those data so we going to need to encode those so we're going to do an enode
[22:18] data okay and here what we're going to save we're going to say okay
[22:26] that's the satellites that's of that data in the collection that we just
[22:35] created which is called bookkeeping
[22:45] right for the key and with the
[22:53] data like this okay oh
[23:07] sorry so we want the the Str to to put that so that's going to be
[23:16] that description we not going to use that and version because that's going to be the very first entry we can set that
[23:23] to none and we save this and
[23:31] is do something like
[23:39] okay and then what we do in the process we say okay we have done the transfer form so
[23:46] at this point here we save this
[23:54] context. keyy and here is
[24:03] here now that we have keep track so now that we are keep track we
[24:13] can do the effective uh cycle management top up this way when
[24:23] it come backs if it succeed we can mark the entry at all right everything as workout or we can mark the entry as
[24:32] error this way if the person who have the wallet whatever has an issue they can come and say ah this was my entry
[24:41] and we can find the data and some information so
[24:48] here now do top
[25:01] okay so and to do that it's
[25:08] like do yeah here it's a bit it's a bit Weir
[25:15] but it's like with own satellit Cycles to
[25:24] targeted targeted targeted de all right so here we want to where
[25:35] was I here so we want to Target this one right
[25:48] so one things we can do I think that that would be easy is because right now we don't have the
[25:56] information here so what I suggest that we do for Simplicity is that
[26:06] we uh what it called again in the
[26:16] wallet oh no that was wallet service sorry so in the wallet when we request the swap we create a document here that
[26:25] is request data so in the request we have the swap information the amount
[26:34] of the fee we have the wallet
[26:36] [Music]
[26:41] owner I think we can
[26:50] probably say Target canister ID that way we say
[26:57] what we want to Target and we also going to register a
[27:06] principal because of this the wallet service here will fail because we don't have this
[27:12] information and we will come here to there so yeah we we have to pass
[27:20] the the we have to pass down this information so Target canister
[27:28] ID principal Target canister
[27:38] ID so here we say we want that here super and this I will have to Bubble it
[27:46] a bit everywhere so here
[28:06] here we don't have it right we don't need it for the approve but we want to have it to save this here okay but then
[28:16] when I call the function here I don't have this
[28:22] information right now so we have to find where this is
[28:29] used it's in the wallet and where this is used
[28:38] oh so here we have the canister super so what's
[28:46] that yeah of course it's a string but yeah doesn't matter so what we going to do is here we're going to add
[28:56] Mr Target Target canister I got like such a shortterm
[29:07] memory okay and then we need to do the same in the
[29:17] wallet which is kind of funny since we don't have ah we don't have any pre properties
[29:26] yet okay so this go here but
[29:34] do this which we pass
[29:41] here and here we going to do a
[29:50] let Target it's derived of principal principal
[30:03] from Principal come on from text canister.
[30:13] ID and here we pass that this okay so at this point I bubled everywhere from this
[30:21] button all the way down to task approval
[30:29] that canister ID and now that we have it on the front end we want to add it on the back and to
[30:37] so if I go to my types if we add
[30:46] uh so I will avoid I will try to avoid
[30:55] OT so I copy it which is principal here right and
[31:03] now when we are here we can add a
[31:16] print this is the
[31:23] Target and here we have a
[31:35] let Target canister ID it's the
[31:41] data dot Target canister. value because we seen last week why uh why why why
[31:50] it's this way right okay great so let's build
[32:10] and here we refresh to right and we
[32:23] do maybe maybe not all
[32:32] right and if everything is fine we should have here yes you see
[32:39] this is not the balance of the satellit and here we have this is the target principal blah blah blah and I have all
[32:45] right I did not print it in a in um in text but we're just going to assume that it's correct
[32:53] right all right so let me check this
[33:01] keeping going to better bookkeeping collection and uh
[33:07] Target ID and um as I was saying what we want to do
[33:16] now is the top up so we want to top up
[33:25] this and and and and and and I just forget
[33:33] something is
[33:40] that oh no so let's see oh I do that in Juno that
[33:49] way we can just copy paste code yeah I mean come on so I guess
[33:56] somewhere I have like a top up something top up
[34:03] canister and this is using the CMC which is nice and do I have other function to top
[34:12] up doesn't seem
[34:21] so all right so to do a to P I give a canister ID and an amount which comes
[34:30] from IC Ledger types all right and then I
[34:37] do a conversion for the send amounts then we get the
[34:44] samec CC which is like the canister management tool right so if we have a
[34:53] look here the Cs and nns cycle meeting canister he can do various things like giving you the list of subnets giving
[35:02] you the the conversion rate which we are already using in the front end to display um the the
[35:12] conversion yeah you create a sub account for the targeted canister
[35:19] ID oh nice that seems some stuff that typ
[35:27] [Music]
[35:33] okay so then we do a transfer o that's going to be
[35:41] fancy and then you do the notifi pep is there another
[35:47] way doesn't look like so from what I see we have to do
[35:56] actually two things so always interesting to life Cod
[36:13] so yeah it's it's when where you realize that everything could have been done differently but it's still still nice to
[36:22] do it um to do the top up
[36:32] here to the actually samec we need
[36:44] to so it's where we're going to realize that that it doesn't really make sense to make a transfer from but doesn't
[36:52] matter it's fun to do it um
[37:00] this here I GNA take those
[37:08] here this okay
[37:17] again right really all right U let's do like that
[37:26] because why let's take
[37:28] [Music]
[37:32] edes so what we want to do here is actually this going to go
[37:42] here and before that we want
[37:48] to doesn't make sense but you want to transfer
[38:12] ICP for the the for the
[38:23] satellite but you see here we actually
[38:34] do to we provide I think a sub
[38:41] count no yeah you see we convert the principal to sub account and then here we give the
[38:49] sub account and sub account is then used to create an identifier so and the sub account is created for
[38:58] that canister ID so basically and we give
[39:05] the CMC as as Target so what we do is we do a
[39:18] transfer for the CMC I'm I'm not sure that's that's I
[39:27] don't how to represent that so let's do like that
[39:35] so what we do is we do a transfer to The Ledger for that address
[39:44] with the targeted canister I think
[39:51] H all right that's a bit funny where the yeah exactly we the targeted
[39:59] canister as sub account so here that's the
[40:05] account and in our equation we can even had like
[40:12] a another uh another line here and that's going to
[40:22] be the Target canister and we're going to use
[40:30] this one
[40:45] here as a sub account okay and of course we could have like instead of doing all this transfer
[40:54] from blah blah blah and just done directly the this on the first step
[41:01] right but even though we're not going to do it but with this pattern we
[41:09] have by transferring here the ICP and then doing the work here we would be for example able to take a small cut on the
[41:18] operation so but I guess it's not a business that we are growing but uh that would be like the the reasoning why we
[41:27] we do all this back and forth right all right so yeah let's do five or 10 more minutes
[41:35] and we we're going to call it a rra for today but let's do that
[41:42] so yeah we're not going to I'm not going to reinvent the wheel right
[41:49] so take this all right
[41:58] so in our application in
[42:05] Services we're going to we want to do do I make one do I need
[42:15] this after then I got a block index ah because I got a block index well doesn't
[42:20] matter so we're going to do like here we
[42:26] have transfer ICP from wallet here we're going to
[42:34] do transfer ICP to CMC
[42:43] okay and here we have the target canister ID principal
[42:50] and we're going to have an amount and in this particular scenario we will use the same amount
[42:59] uh so minus the fee I would say but uh yeah let's take the request
[43:09] amount here so take this one here okay so
[43:30] okay so we going to need some crates so we going to need
[43:39] the ICP
[43:48] types because we have the ICC but we also going to need the IC types so here
[43:55] in the cargot to we already have the ICC and we add the IC types all
[44:04] right and then so what we we the amount
[44:12] here that oh already
[44:20] Okay so this
[44:30] all right so here we get the amount so tokens do you see
[44:47] it just going to regenerate the types for the editor
[45:02] all right so amount it's already in A8 s and we going
[45:10] to reduce the fee so and here I will probably have to C up
[45:21] but like this and
[45:28] to do create a constant for the Fe and
[45:43] E you see we want the same stuff as this here
[45:53] so no the fear are given here all right so we have the send amount what do we
[46:00] want we want the CMC so in the environment
[46:10] file I had the CMC and here we're going to have
[46:16] the CMC super create we assume it's always
[46:25] defined well would be ni nice to I guess
[46:36] return do I use the Ledger ID
[46:47] somewhere we can have the same a bit of consistency is not too bad right same C
[46:53] ID and here we're going to have the CMC cannot convert
[47:03] CMC ID to principal and then here we can it's a bit
[47:12] cleaner all right and then uh here we want a sub account so
[47:21] that's going to be interesting where does I come from ooh I ask myself where I found that that piece of
[47:28] code nice okay I mean if it works it
[47:47] works right and here we're going to do this
[47:53] and that's our Target canister and
[48:07] then we want to make the payment so here we are
[48:18] using ICP types we I guess the iccd key here
[48:25] right yeah
[48:38] so can I do it differently I guess so should probably
[48:47] be able to do a a transfer with IC I guess I
[48:53] mean we just want to transfer to that owner and
[48:59] that sub account ah but I have a sub account which is of
[49:12] type ICP I don't have a sub account of type or I love to why is it so
[49:22] complicated we don't have so back is it the same time is
[49:32] on maybe it does yeah let's try
[49:40] so here we add Ledger we had a NIC transfer
[49:49] from so we going to do a nice here see one transfer I think
[49:58] so here we're going to add ICC transfer Ledger
[50:05] ID and that's going to be two account the
[50:15] amount and here we're going to
[50:25] have transfer I guess no ah but I'm in account I'm stupid
[50:34] so transfer I guess yes and here I guess we have transfer arcs and transfer
[50:43] error super so here we can have transfer error and here we can use the
[50:53] ARG and we don't have this we don't have that and what's
[51:00] missing ah what a from subac account yes but we don't want to use from sub count here
[51:10] because we use the and here we're going to do
[51:17] this and it's an ic1 transfer and uh
[51:37] ah the result is a block index okay perfect so here as a result we will have the N
[51:45] with hopefully a not will be the the the block index
[51:51] so then here we should be able
[52:00] yeah so something like
[52:07] that except that we're going to have I seec
[52:17] transfer yes deder ID I will pass it to account amount and
[52:27] fee and the result will be the block
[52:36] index and fail to call is transfer fail to execute the
[52:44] transfer result of the block index of the
[52:51] transfer is result and here we want to Bubble it because we're going to need it so we're going to do not and here we're
[53:00] going to Res and so what do we need we
[53:09] need the send amount is the amount so we not going to need
[53:19] this we that I think and E we will have
[53:29] do and uh we need to pass the fee but I will do that so right now we just going
[53:37] to to do pass Fe and here I will pass that and The Ledger
[53:45] [Music]
[53:47] ID I will add it to the call and we need the account so the
[53:54] account will be owner is the
[54:04] CMC sub account is to sub account does that
[54:12] work what's the
[54:21] error type mismatch all right so you
[54:28] and what do we get
[54:37] here it because it was encapsulated right okay and then here I try to do
[54:47] that quickly so so here what we're going to do next
[54:56] next week and just to wrap up do call CMC
[55:03] notify top up improve we're going to need TR keep
[55:11] track of those things improve bookkeeping with those operation but
[55:19] meanwhile let's just go bold and go like ler ID Target
[55:27] canister ID so ler ID
[55:35] Target canister ID and what
[55:47] amount and here for now I just going to throw a error okay I don't know if it will be I don't
[55:56] know if it will work but let's see that a start building
[56:12] right all right so
[56:31] ah thanks for C thanks for the for the heads up yeah we uh yeah sorry to
[56:39] answer I know I I can transfer directly and and so on but the idea is to try to
[56:46] incorporate the fact that we are using the signer standard to interact with the wallet and also the fact that we want to
[56:53] use some serverless function to to to transfer ICP and do a topup it's kind of like a I don't know if it's more like a
[57:02] really practical or practical slash example slash it should work at the end kind of and that's why we we we we do
[57:11] all the steps so where was I yeah
[57:29] sign in again
[57:42] right all right so nice
[57:49] so we got the request we got the principal and see the
[57:56] block index of the transfer is not so this worked out which is nice
[58:05] and yeah it's very nice so we see that we have this uh this tack three here
[58:12] somewhere yeah you see this work it out and then we're going to return the
[58:19] the block index and thanks to this block index next week we will be able to do the last step which is is you have the
[58:27] block index and then you call the top up all right and uh if we have a look at
[58:36] what we why we were doing that so just to to to summarize so what we do
[58:46] is like we interact with the signer standard to to ask a request for the wallet and because we are a bit crazy
[58:54] instead of doing directly the transfer we get what was
[59:02] approved for the wallet from The Ledger to our satellites for example here we transfer one
[59:09] ICP and then we want to make a top up for example for 0.9 ICP because we want
[59:16] to keep 0.1 as a service fee or something like that it wasn't exactly
[59:23] like the original ID but I mean we we and we find a creative way to to use the tech
[59:30] no all right so if you have any question you can ping me anytime s for having joined the the
[59:38] call um at at the end of the process I will uh I will add the the charts to to the
[59:46] repo M Mees and uh yeah reach out if you have any question any time and so on and so on and I wish you a a really nice
[59:55] week bye-bye
