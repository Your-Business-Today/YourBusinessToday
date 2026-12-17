---
videoId: SuQUYIh72T4
title: Develop a Cycle Swap with Wallet integration: Wallet Integration
streamed: Streamed live on 27 Jan 2025
url: https://www.youtube.com/watch?v=SuQUYIh72T4
---
[0:05] hey everybody Welcome in this newest episode of General live
[0:12] stream so yes the sound is gone I hope so so
[0:19] we're going to continue today to build our
[0:25] U project of adding a topup with an next external wallet on cycle.
[0:33] Watch and my idea today is to do the part where we interconnect an
[0:40] external wallet so if
[0:51] we if we remember what we want to do I think we have that here right
[1:00] maybe maybe not yes so what we want to do is in the UI we want to have a button to connect an
[1:09] external wallet and then when the wallet is connected we want to do an approve and later once that is done we
[1:18] want to use the serverless function to do some top up to some canisters and um what we're going to
[1:26] have a look today is that part where we let's take color what we want to do is this
[1:35] part here we want to connect the external wallet get the answers to the
[1:43] approve all right okay so we are building that in cycle. watch
[1:52] last week we have set up the local environment so I will start it again
[2:02] all right so here I going to start the back
[2:09] end and here I will
[2:18] start the front end and if I open it
[2:27] to yes if I go on Main and I
[2:40] zoom right so if we open that here I should
[2:50] also no I don't know so I'm on P
[2:57] four so let's sign
[3:08] in ah so did I use
[3:15] another identity maybe thousand yes you see here I have like a
[3:25] a satellite which is by the way
[3:43] let me start the Juno console so that we see where we are
[3:53] okay so in the Juno console I should have
[4:04] [Music]
[4:05] dnbd and that's this one right so this satellites here is this satellite there you see we
[4:14] have 1.4 and here I what done for okay
[4:21] so as I said what we want to do is we want to interconnect an external wallet
[4:28] so what I've PR prepare not too much but prepare just a bit if I check out this
[4:37] Branch you see now here I have a button so I that when we open here it's open power and here we want to
[4:46] add to interconnect um a wallet so here I'm going to use o
[4:54] but basically it's any wallet because we're going to use the same standard and those standard are defined on the
[5:02] internet computer in this repository the working group identity and
[5:09] authentication and we are going to use without knowing but maybe it's
[5:15] interested to know a set of various sard which are 25 27 which allow us to
[5:24] read an account delegation is everything that has to do with the transfer like with derivation origin and Co cister is
[5:32] the one that will ultimately interest you and uh yeah so to implement this
[5:41] without renting the wheel we going to use a library
[5:49] and there are various libraries on the on the internet computer but I will
[5:57] use the one that is mostly use for for testing purpose but it's the same one that I use also on the Juno console
[6:06] which is the oie wallet signer so that library
[6:15] is primarily meant for o for the sign not part
[6:22] so if we if we have a look to our Shema not the part where we you ask things
[6:32] but really the part yeah
[6:42] anyway really the part where you the wallet itself does something and that's
[6:49] what that Library does and you see you have all the parts where which describe
[6:57] the the the wallet but there is also a part which is the client which is mostly there to validate
[7:07] the implementation run the test the end to end test and so on but it's also a c that you can use if you just want to do approve and
[7:16] transfer right and if we have a look at the demo
[7:25] [Music]
[7:26] so maybe let's try here if I sign in here so I going to use like
[7:35] a normal sign up with two then here you see I can connect the
[7:45] wallet and it's what we want to do I want to connect a wallet call all the or whatever
[7:52] wallet then the the the user signning the wallet
[8:00] then there is a question of permission that we're going to have a look and once there is the connection here I see which account and which balance and here we do
[8:08] a transfer but what we want to do in our case not a transfer but an approve right but it's the same we want to implement the same back and
[8:16] forth all right so first thing first we need to install
[8:28] the library there is probably installation no
[8:35] yeah so I go in my project here and I install the
[8:55] dependency all right then what we want to do is we want to connect
[9:03] but not the ICP we want to yeah we can actually let me
[9:10] check if we are what we need in
[9:17] the ICP wallet there is transfer and there is approve which is
[9:26] the one that we want to use right and we are only interested in ICP I guess so we
[9:33] can use it all right so in our application we have a button
[9:44] here that when I click should make that connection okay
[9:51] so let's do that so you see I already have like the Click event
[10:00] let's use a SP V5 all right okay so we're going to
[10:11] make an assen function and we create the wallet and here we we
[10:20] directly see when I copy the Snead I can provide an URL and that URL
[10:27] is I guess you understand it but it's the this one which where where does that
[10:36] wallet leave and because we are working locally here we cannot just contact main so we have to find a
[10:45] way to work locally so what we can do actually is that repository has N2 test
[10:54] and because it has n2n test it has demo application and because it has demo application we can run the demo application
[11:03] so I already have it locally but let's go I guess you would do a get
[11:12] clone right but we have it
[11:20] here so I'm on Main I'm probably up to date all right
[11:28] so we go in this demo report or even here no in demo I
[11:36] think and you see here there is a Dev
[11:47] wallet all right so if I take this one now
[11:55] here you see here that's the wallet I think it's correct if I sign in
[12:05] here cut let's me two seconds so
[12:14] here we are on five 9 87 okay and here it has for the
[12:24] port okay we just have to adapt the port so
[12:31] we are here there and I guess somewhere there should be a
[12:41] sign in okay ah here you see there is the port so what we're going to do I might
[12:49] add like a an option we just going to replace the port
[12:57] here all right and now okay super and you see I'm already
[13:03] on the same uh on the same um replica I don't have to deploy anything because we just need the Ledger
[13:11] and the CMC and already is already set so here I see that's my user ID I don't have a balance
[13:19] and oh that would be really crazy if that
[13:26] work Ah that's so beauti beautiful I love it okay so okay I'm really proud of that one i'
[13:35] have to say so the actually those N2 test run
[13:43] against Juno Docker image and since we use the same Juno Docker image for our local
[13:50] environment the same Administration function that allow to get high CP is already implemented and yeah it just
[13:57] works out of the box I love it all right so what we want to do
[14:08] is with this button I want to open this
[14:15] so what we have to do is provide where was
[14:23] I this URL okay because that's our wallet
[14:31] where it leaves ah even SL sign so what we're going to do
[14:38] is let me Zoom yeah better right so instead of
[14:46] using of course in production we're not going to use that but here we want to use
[14:52] sign okay and here I will console Lo the wallet so
[15:00] let me close this and that okay right so we click click and
[15:10] you see here we have the the the page that is already open and we don't have the console log that's
[15:18] because that signer library at least for now and it's implementation in O
[15:27] establish the how do you say that the transport or the
[15:33] channel only when the user sign it it here so here I going to sign in with
[15:41] whatever anty and you see now I
[15:47] got my connection that is established okay
[15:54] so if we continue the
[16:15] okay that's interesting okay so we probably going to
[16:27] want that two I guess let's see later so we have the
[16:34] wallet blah blah blah that's interesting we want a do we want a disconnect
[16:43] option probably not but we want to disconnect it
[16:50] so what we're going to do is we actually
[16:57] create a State for the wallet right
[17:06] and we're going to use it like that and then what we add is a
[17:14] nestroy which in worst case at least disconnect
[17:21] the wallet when we close the window I'm not sure exactly how it be
[17:28] don't think it closed the
[17:30] [Music]
[17:34] window yeah it it it did close the window you see which is nice all
[17:42] right okay hi um where were
[17:51] we so we have disconnected and now
[17:59] the thing is the standard have a notion of permission for
[18:08] example you cannot just ask for an approval and then it goes through there
[18:14] is a logic that say ah for example or or let's say you want to read the accounts what we want to do here right we want to
[18:23] read the account the wallet doesn't answer and give you the account
[18:29] automatically what the wallet does is it it kind of not not kind of what it does
[18:37] is that's annoying like this what it does
[18:45] is it says those the
[18:55] user as the user the permission to read the
[19:02] account if yes answer if no then ask for permission
[19:09] right and there are several of this of this permission and we don't want the user to always have to
[19:18] accept and those o provide you with a new principal SE as two
[19:25] so uh the signer we are using is not meant for authentication it's
[19:34] really it's it really give you an account it doesn't give you a delegation so you cannot for
[19:42] example get an identity from o and then you can do some stuff and then regarding principal what gives you o it actually
[19:51] gives you the account ID that you get if you
[19:57] sign in directly in easy right so for
[20:05] example yeah let me show you that uh we wanted to use the the demo right
[20:12] here so if I if I connect Oz here I get an account
[20:24] ID U6
[20:26] [Music]
[20:27] pq5 but if I go to O and I check my
[20:36] addresses you see here U6 PQ blah blah blah so the one that you get
[20:44] here is the same as you get there as being locked okay and
[20:53] yeah tell me if it's not all right you or we we check it again
[21:03] okay all right so yeah there is that notion of permission
[21:10] and we we don't want to break the flow of the user so what we're going to do is we're going to ask
[21:18] up front the permission ones which are safe for for a week right now
[21:26] so what we do is so we have done that we going to take this
[21:34] okay well I will just do that right now so here we have the wallet
[21:41] okay and we request all the permission that are not yet
[21:49] granted here we had a to-do that would be no the permission are not granted and cool happy to hear if it's
[21:58] clear and we're going to do the thing so if I
[22:07] refresh go here o I don't have to sign up because I'm already signed up and here you see now I'm asking those
[22:15] permission and right now there are two types of permission there are the permission to provide back the accounts
[22:22] or there are the permission to ask the user for for canister call means
[22:30] that again if I would not approve this right now at some points it will be ask at automatically for me just a
[22:37] convenience reason so here I accept both permission it's it's actually the same
[22:44] as um just to show you again
[22:52] sorry let me take this if we go here
[23:02] oh that's a bit dumb um is he sign
[23:09] out and here I will connect again I think you will ask the permission I'm
[23:16] not sure if they are saved or
[23:26] not it doesn't ask because they ask it once okay all right um yeah doesn't matter
[23:36] so let's accept those and nothing happen it so it's
[23:42] because I did not put a console log so we're going to add another
[23:52] one so you see now we have we have asked the permission so if I do it again I will not be prompt I get
[24:00] through automatically and that's because the permission are already being granted but
[24:08] I think that if I not sure if I kill those here if I log
[24:15] out it depends right now they are saved on the client side
[24:21] so not sure they will be requested again yeah they aren you
[24:31] see yeah they aren't but if here I sign in and with another account I think it
[24:39] will ask again yeah you see you got the permission you accept and you got through all
[24:47] right okay I think I will have two tabs so now
[24:56] that we have the permission let me just check if there is a question no no question okay let's
[25:04] continue so now that we have the permission there is no fine green here
[25:12] like it's like we ask for all the permission so we ask for the account so we know that if we have all the permission we have the right to access
[25:21] the account so we can take the wallet and use the function accounts that just
[25:28] going going to return us us the account and the account here the account is say
[25:36] I account it's plural and it's owner and so on so here that's the first one
[25:45] so okay let's do that
[25:54] so let's uh let's try
[26:04] so I sign in okay here I got blah blah blah and
[26:11] here you see I got MV blah blah blah I got the same account right so in few
[26:21] clicks we are already at that point where
[26:35] we have make a connection I'm going to make that a bit
[26:45] like this yes like that we have made a
[26:54] connection we have asked it for permission if needed and then we have read the account
[27:03] and we are here right so we already did all the
[27:11] steps ah not too bad right so we're just going to do a bit of do you know when
[27:18] it's going out of beta uh actually I don't know honestly so like since um since beginning of the
[27:28] year I I focus mostly on U mostly no yeah I focus on Juno and therefore I don't go that much
[27:38] anymore in noisy and I hear a bit also less things about it so yeah but still
[27:45] know all the stuff about signing so yeah unfortunately I cannot really really answer but I guess soon because the the
[27:53] team is working really hard um where was I yeah
[28:01] [Music]
[28:05] so all right so okay we have the account that would be nice to to to display the account once I'm connected here not
[28:14] display the button but display that I'm connected right so what we're going to do is I will also
[28:24] do account uh I think it's a NC count
[28:30] yes and here we're going to do the same okay and here we going
[28:38] to non Nish account like this and of course now if I start doing
[28:49] this kind of things we we should maybe uh improve our our destroy function so we're going to do a cons disconnect
[28:58] where we do like a a nice clean up of everything so we going
[29:04] [Music]
[29:06] to reset those
[29:14] two okay even though but yeah just for the
[29:21] state of the art okay and here when we are
[29:31] connected I think what do I do
[29:40] the okay so let's just do a
[29:46] span like that okay and here we're going to say span
[29:55] connected and uh here
[30:05] SP but actually that will be a bit ugly I think
[30:15] because here we have connector wallet connected that's that's a bit dumb right so what we going to
[30:23] do is okay in wallet connect I just want to
[30:33] connect actually
[30:40] and connector blah blah blah okay we're going to put those two
[30:47] in the parent that way we can use that and create multiple component so that's not really just because I'm a bit I'm a
[30:55] bit opined so let's do something
[31:02] like wallet here that way we can have a bit like a
[31:09] nice uncapsulated uh function and not in the popover kind of
[31:18] so I would put that in the wallet okay I would take that in the wallet
[31:27] tool okay here we going to remove this so
[31:36] that in my popover I really just have everything that is related to the UI
[31:45] and nothing related to the logic okay so that wallet connect right and connect to
[31:52] wallet so this can go in it okay okay and this can go also
[32:06] there nice but then here we don't want this two we want to put that at the top that way
[32:15] here that way we have that in the parent too that's going to be a bit
[32:24] more cool so what we do now is here we create an
[32:35] interface where we have the wallet and the
[32:47] account and we're going to use those props
[32:59] [Music]
[33:01] here okay and we're going to set them as bindable that way we can bubble the
[33:12] information and here props okay what's happening
[33:23] here okay but then okay that's super and here we have the account that's
[33:30] super and in the parent now what we can do
[33:46] is yeah I'm not sure that's clean but let's do like
[33:52] that okay and here now we can put our if if is
[34:02] Nish account this and
[34:11] else we are connected let's just check if that works
[34:31] that was too fast or what okay we are connected super right
[34:41] so now that we are connected here we can uh okay here we're going to do a
[34:51] wallet approve mask because
[35:00] ultimately it's what we want to do right we want to ask for an approval right
[35:16] so okay and E I going to do that
[35:25] and I think I going to actually assert that those are defined in the parent so here we're going to even
[35:33] do is mish wallet doesn't make really sense but yeah I
[35:40] mean and here we do wallet approve okay and here we pass the wallet that have
[35:47] been defined and we pass the account that we have retrieved and um
[36:09] so wallet wallet wallet approve we're going to do the same span
[36:16] we're just going to display the account right and I suggest that
[36:24] we I guess I'm here huh so if I
[36:33] connect I got that right
[36:39] and um hello so here we want to display this account and to do that we going to
[36:48] decode or encode is it the code ah
[36:57] we need thatc account so we need
[37:09] The Ledger ICC there is a function called decode no
[37:20] encode encode that takes an ICC account and return a string and that's what we
[37:26] want so to for display purpose I mean so here
[37:32] we uh yeah and we
[37:46] encode okay so then here I can put this and put the account in
[37:54] it and it's not up P because it's not the same type okay so we going to
[38:04] let uh uh account as text equals
[38:15] derived so we're going to do that account as text and here it will complain so we
[38:25] have to pass the owner which is a princip so principal from text account. owner you see because it's a
[38:34] string that's the reason and it doesn't use sub account but we're
[38:41] still going to pass it so it's an array or a number and here what do I
[38:48] have string two
[38:59] H so oh yeah so non Nish this that's going
[39:06] to be what is it the text right so B 64 to
[39:15] unit AR I guess all
[39:22] right so what I did is like I encode I convert because I need a principle and here I need that's string or undefined
[39:32] and here I need a sub account which is a unit array or an array of number so I
[39:38] use the base 64 to unit AR which is
[39:45] actually exposed by the library I did not know that that's cool
[39:52] okay but ah no you see that doesn't work so I have to
[39:59] install definity slues which is a library that comes from the same report
[40:06] here and which has that
[40:09] [Music]
[40:11] b b I think
[40:20] no h interesting
[40:33] uh let me check that that's going to be interesting to see
[40:45] um okay I'm checking if it's exposed or
[40:53] not yeah so we have it here maybe something I should had then
[41:03] in the in the library if it's not Expos
[41:12] right because here this is not exposed so yeah I will do that after the call
[41:19] that way we have a we have the function that is uh that is available because in
[41:33] icgs not sure we have that yeah all right I will expose that
[41:40] afterwards so in the meantime to not block us what I going to do is I will ignore that
[41:48] and I will command this because we don't need it since
[41:56] there is no sub account right now in oy so to do expose inser
[42:04] library right so if we go
[42:18] here have an issue okay you see now we have
[42:28] the we have the account ID which is the
[42:35] same m hqv m hqv okay
[42:46] and as we say what time is it yeah we still have the time we want to
[42:53] do we want to be here right oh there we want to make the
[43:03] approve so actually we want to be here that's
[43:11] better so you see we want to ask the wallet for that account to ask The
[43:17] Ledger to make an approve and then return if it's all right so what we're going to do
[43:26] is I take a button here I had a button on that screen and right now we're not going to
[43:33] add an input field or whatever we're just going to do ask
[43:39] approval okay just there and I don't know if I have an eon that
[43:48] makes sensey yeah I'll put an eon letter but
[43:57] right now we just going to do Eon publish no ID and here I put a function that
[44:07] is ask approve let's like that
[44:15] okay here and so if we go back here we have our
[44:22] ask approved so if we go back to the
[44:31] signer that's where we want to do that call canister which is
[44:38] that ICC 49 so basically what you want to do again is we prepare our payload and then through the
[44:46] wallet we call the wallet to
[44:52] make data Pro so I will since it's already late
[45:02] so I just going to copy paste some code because that's probably
[45:10] faster right so we want to a
[45:17] payload a payload
[45:25] so let me check what we're going to do we want to do
[45:33] wallet. ICC to approve which takes an Nic to approve
[45:43] request funny that I have a j all right
[45:53] so okay that's our request in the request we have a
[46:02] spender and here that's going to be fun so what we want to do
[46:09] is again we ask the wallet because later we want to do something in the serverless function so that means that
[46:17] we want to do something from our back end right or our satellites so that's why that what we
[46:25] want to do is we want effectively want to make later on uh what was I
[46:34] here9 I think we want to make the call from this
[46:42] one ultimately so we want to appr we want to say tell The Ledger okay you can use ICP If the call is make for myself
[46:52] for this one so I can code it but I think that I have
[47:11] a no sorry wrong wrong wrong wrong I want to make
[47:20] this one so let me draw that so we have cycle doat and in cycle
[47:30] doat I'm observing this uh
[47:37] this satellite that can be anything a satellite R let's go it CL that but actually cycle doat is itself satellite.
[47:49] B right and we are opening the wallet which in turn will make an
[47:57] approve on the ICP ledger so what we want to do is
[48:06] here we get the account from that wallet and then we want to say that wallet that we want an approve so that this one
[48:15] later can really make the transfer right so this wallet
[48:22] gives approval to this one so
[48:30] okay so that's a variable so I can use satellite ID
[48:38] here okay so in our wallet approv here the spender actually going to
[48:46] be the satellite okay and then so I'm just going to put that in a
[48:55] constant okay so here I think we do probably have
[49:04] a nice CP I guess and things we will
[49:10] need later is we we probably don't want to have
[49:17] like an approval that least forever so at some point here we're going to set now plus 5 minutes or something so
[49:26] that's that's why I have too we going to have look and here now we can have the owner
[49:33] so the owner is the account I think let me check the
[49:42] documentation yeah the account and the request okay cool and if everything goes
[49:53] well the approve should be fine
[50:09] okay so what's
[50:20] happening ah I have an issue with the Ah that's a type
[50:31] okay nice yeah because you cannot import what's just a time so here we
[50:38] connect I'm too fast or something I should have a look anyway so
[50:46] now if I do the ask approval I have an error what do I have
[50:53] ah because it's not a principal so this one
[51:01] is what it is it's text so I going to do principal from
[51:07] text okay so let's try
[51:17] again okay so let's try again okay you see so
[51:25] now what is doing is it has sent
[51:36] here a request for that approval but the the wallet doesn't send that directly to the
[51:44] Ledger actually what does the wallet is you see here it's it's super ugly because I don't H the markdown but if
[51:52] you do that here you have like a nice uh mark done cont content right that's
[51:59] because actually what's happening is if we zoom in
[52:07] right so here I got cycle doat that request the
[52:14] approve and here yeah let's do that we
[52:24] have the wallet and here we have the
[52:32] ledger so what does the wallet it ask The Ledger to give me a consent message right so
[52:42] basically it ask The Ledger that's another standard to generate a text that
[52:48] can be presented to the user for approval yeah approve approval that's
[52:56] not that's a bit unfortunate right it return that here so here that's going to be a
[53:04] user of cycles. watch just to be clear it get the
[53:12] message it rers it And basically then it says
[53:19] the the user are you agree okay
[53:27] and if the user says no I'm not agree then it Rejects and nothing happen but
[53:34] if the user then
[53:43] approves yes I'm agree then only at that time
[53:51] e is really the approve transmitted you see so there
[54:00] is always that confirmation that you don't send some
[54:10] whatever whatever data so it's kind of like a security reason like to always let the
[54:19] user have a chance to verify what is happening to not being hacked and whatever
[54:27] and in that case of course here it's like it's the presentation is is garbage but when you have a nice presentation
[54:35] then the user is able to say yeah indeed I want to transfer 0.0p from two okay and in our case
[54:45] because that's a transfer and here it's an approve we have authoriz another address to withraw n so the address is
[54:53] follow Zer so that's our satellite ID blah blah blah 0.5 ICP and the allance will be set to 0.5
[55:02] Okay blah blah blah and here as I said we still have to do that okay and I'll
[55:09] approve and then it really does the can the call and only
[55:16] then we have really the success right
[55:24] okay so yeah not too bad for today so what we still have to do is a bit of clean
[55:34] up then uh we're going to have to probably review a bit that
[55:43] and because I'm not sure that I don't have like a destroy or something that is not there and once it's connected here I
[55:51] should probably had an input field so that the user can say how many and then then I think we can do that last week is
[55:59] we can had here I have the account but I don't display the balance it would be nice to display what's the current balance it
[56:07] would be nice to add an input field then it would be nice because we do a top up or a swap ICP to cycle so it would be nice to have like that input field where
[56:16] you enter one ICP and then you know exactly how many cycles it is and once we have
[56:25] that once we have all the UI we can go to the serverless part okay
[56:35] so I think next week we polish the front end with the balance and that conversion ICP cycles and then
[56:44] we go on and if there is any question in the meantime you just ping me
[56:53] cool super so thanks for having joined that live
[57:02] and thank you for attending it and uh yeah thank you and see you next week enjoy bye-bye
