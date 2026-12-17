---
videoId: eKfmjryUJvQ
title: Building the ICP-to-Cycles Flow: Serverless Functions & Datastore Integration
streamed: Streamed live on 17 Feb 2025
url: https://www.youtube.com/watch?v=eKfmjryUJvQ
---
[0:00] hi everybody Welcome in this new episode of chinel Live I hope you are doing well
[0:08] and have a good start of the week and um yeah as always if you have
[0:15] any question just ping me during the stream otherwise let's
[0:23] begin before we jump in in the code and we continue what we have done last few
[0:32] weeks I wanted to just give you an update on internet
[0:39] identity which we are using for the authentification as you know we were always
[0:48] using oopa the the domain internet
[0:57] computer.org right and and that's not necessarily the same Pass key as if you use
[1:05] ic0 app but I don't know if you saw that post on the Forum recently where lawence
[1:12] where was explaining that there was a way to have a compatibility in Internet
[1:20] and between those two domains and this was
[1:28] implemented proposed and and the proposal has just been executed which means that in the future
[1:36] or probably just after this call I will change this login screen and we will just have one single button
[1:45] probably troubles shooting call to action but regardless if you are using internet computer.org or ic. op you will
[1:53] be able to sign in with just the same to to action and that goes for your apps to
[2:00] means that you yeah it doesn't M it never going to matters anymore I think there are some limitation like if you
[2:07] have save your uh your pass key in a password manager and this kind of things but for most
[2:15] user then the the the the issue does not happens anymore so that's great news so I will
[2:24] update the sign up and then I will post a message on Discord and open chat right cool so that's that's a good way to
[2:33] start the week so now that we have discussed this let's continue our ICP to cycle swaps that we
[2:42] want to build on cycle do Swatch so
[2:49] if we go back to the application is that what we had
[3:01] no so I used another browser that's what
[3:09] NE that's not my day what do we have here so let me sign
[3:19] in and I guess no that's the right one
[3:32] cycle watch okay yeah we are already there anyway so what we have implemented
[3:39] so far is on the 10 we are interacting with a wallet
[3:47] we ask for an approval looks like what we have done last week was not saved here for some
[3:57] reason no idea why and what we want to do is the part where
[4:03] we do the serverless function right so if we look at our code
[4:35] we are hble to
[4:45] request the approval right but then nothing happens I mean once the
[4:53] approval is done nothing happens and that's what we discussed last week is
[4:59] we want to implement the request to the back end and effectively do the
[5:09] swap I know that this is not up to date anymore anyway so what we want to do
[5:20] is we want to do this but we want to do that a bit more I don't know let's say let's let's
[5:29] deta so when we are at the point where we are
[5:38] good we have interacted with the wallet and the user has
[5:45] approved we need to trigger a function all right so to
[5:52] implement this locally we need those serverless function because now we are going to do something in the back end
[6:00] so to do so on the on Juno what we're going to do is we're going to
[6:10] extract the satellites okay right and when I have that then I
[6:20] think I already show it that in some other um stream we can start building
[6:26] our own server lash function so if how it just bu because since it hust I take
[6:33] a bit of time and here what we going to do
[6:39] is we don't going to need all the hooks I guess we just going to use set do
[6:49] so to clean all this function because when you eject it gives you all the function
[6:58] as the default but we really just need that one so what we going to do is here we say verion equals this we
[7:09] don't want the default features but we only want on
[7:18] set okay so that here we can do a bit of cleanup
[7:26] yes that way it's a bit lighter right okay
[7:34] there and here how we do format the
[7:39] [Music]
[7:41] code okay so at this point what we have done we have
[7:53] just do what's defined in the documentation which means function
[8:00] life cycle and it's the first step where we initialize our extension of the of the
[8:09] satellites right okay so if the build is finish
[8:33] all right we are good I just going to ignore the target file because otherwise I got too many
[8:42] changes Target all right and here you see that's
[8:50] all the file that are generated automatically by the CLI so let's do
[9:07] commit all right so we have the approval now we need to
[9:18] tell the back end that we want to effectively use that approval to to exchange ICP for
[9:27] Cycles there is two way to do that one way is we just expose a new
[9:36] endpoint for example in our function here we could do
[9:43] say you know like for example don't know like
[9:52] exchange ICP for cycles and this would means that in frontend then we will have
[10:01] to go where we have the the uh the approve here and then
[10:09] call that function right and so on and so on and then have the bindings even if they are gen automatically but then it
[10:16] also mean that that we don't have at this point really like a a guard on the on this it's like everybody going to be
[10:24] able to to call this function so that's a tradeoff and the other one is
[10:32] also at some points we probably also going to want to save an information for the caller to say
[10:40] e this is my request that request failed or TW succeed right so what I suggest that we
[10:49] do instead of doing that is that we use the buil-in data store of Juno
[10:57] right and we're going to create the collection request that way we can
[11:07] say can I zoom out here yeah so here what we're going to do
[11:14] is that's the wallet that's the ledger so I going to move this here
[11:22] there and what we're going to do is we're going to add
[11:33] let's say that's the satellites huh right
[11:40] and in this satellites we're going to save a request a document
[11:52] like C request
[12:01] which going to equals to set a document and when we do
[12:08] so then we have saved for the users the entry and this one will response okay your
[12:18] request is saved and at the same times this one
[12:25] will code itself to start the
[12:32] process that way it's not
[12:37] the front end that does the call but himself okay
[12:46] so on the local environment to create
[12:55] a file I going to need doare to start the environment and here I will start my local
[13:04] emulator and when I do so it will tell me that I need a configuration so I will say yes I want
[13:11] to create that file and yes I want to create this one so here you see I
[13:17] go the file that configure do and what P should be exposed and this file is the
[13:25] one that we're going to use to create a collection so what we want
[13:31] [Music]
[13:37] to and and what we want to create he want to create I said a
[13:48] collection request right so the collection going to be name
[13:56] request uh we going to give the Privileges
[14:03] manage which means that me the controller and the user can read that likewise
[14:11] for right
[14:16] um at this point the mutation will be s and
[14:29] oh yeah and we're going to create this instable memory
[14:39] and O and
[14:47] E okay and if everything okay it's already configured so we are
[14:55] good a no I doing it okay so now we want to make request so
[15:06] we going to
[15:15] need so here we do the approve
[15:23] right it's probably better if we do that not in that component but in a service
[15:31] so let's do a bit of refactoring that will be cleaner otherwise that component going to become really really
[15:40] big so let's create oh we already have a wallet service so export
[15:49] cost uh approve and request okay
[15:59] and this one going to make
[16:08] an okay we yeah it's not too
[16:19] bad okay so to do the
[16:26] approve we need the user
[16:34] amount and the balance
[17:02] here I create an interface that way that way I don't have to type 20 times the
[17:08] same things and here we're going to do this and we take the user amount and the
[17:18] balance and this one actually I'm going to move
[17:25] here okay and then what do we need the token
[17:34] amount the token amount is here and the token amount is this so what we're going to do is
[17:43] here like this got mandatory and what we need to we need
[17:51] the wallet so the wallet is of this type t
[18:07] right and what do we need we need the account and the account is this
[18:19] yeah there is a bit of duplication but account right here
[18:30] here so here we are did I was not the the correct
[18:40] account account CC account
[19:00] [Music]
[19:02] Ty principal is not assigned to string interesting and why is that
[19:10] because so okay it's maybe just a
[19:18] Titan so and here it's a nice ion from from
[19:26] from from from from this okay and I guess here I have the incorrect type
[19:37] exactly okay so here we're going to call
[19:51] that yeah doesn't matter okay let's do like that so here we want the the
[19:58] principal is not to type string because this one is a principal and here we want this so we're going to do a two text
[20:06] that's easier okay so here if everything is fine we're going to do add approve and here we're
[20:14] going to put the rest and to pass the rest and that
[20:22] should do right or what's missing
[20:29] okay so rest and the token amount did I miss
[20:54] something meet user amount and balance am
[21:17] and am I drunk or what we need token amount
[21:29] ah I'm stupid sorry for that all right and what we want to do
[21:38] probably is here do we
[21:45] through a toast or something no but here there is a toast
[21:53] all right so what we're going to do is here we going
[22:01] return if the function succeed or not and here the success is
[22:11] false and here the success can be true and what we're going to add is we
[22:19] going to w a TR catch return if it succeed or not and we
[22:28] also so going to toast if there is an
[22:46] error okay and good so now in this
[22:54] one we can remove all
[23:02] this and here we can call I was a bit
[23:09] fast wait and here we pass what do we pass balance user amount account and
[23:19] wallet and the account should be the ICC account which
[23:26] is this one create
[23:34] and here and if you want to be precise doesn't really matter
[23:44] but yes all right so we just refactored a bit the code because it's more uh it's a more
[23:52] clean and no so here I will commit that
[24:14] so ex service all right and back to
[24:19] [Music]
[24:20] the to our new um to our new collection
[24:34] we say we want to save a request right so in the service after the approve if that
[24:41] approve works we want to make the request
[24:49] con request uh swap let's go like and we
[24:56] pass okay and to make this we going to
[25:05] save document in the
[25:12] collection request and then we need some data all
[25:20] right well not data a dock a dock a dock which contains
[25:31] dock collection doc yes we need to create a document
[25:42] so the document will need a
[25:49] key and some data
[26:01] all right it's do and unknown so we need to Define what's
[26:09] unknown so let's go to types
[26:14] and canister Cycles let's call it data store
[26:23] maybe and here we're going to have an interface for the request data
[26:31] and
[26:39] uh I guess we want to have like a like a
[26:47] status which is like requested or
[26:55] initial submitted Maybe
[27:08] submitted executed failure
[27:15] failed like that's the request the de the user do if the swap succeed we said
[27:23] swaped is that word yeah swaped and failed if you it fails
[27:32] maybe so here we're going to do that we're going to import the
[27:36] [Music]
[27:39] document and we need a key so for the key uh I never remember it's
[27:46] like crypto crypto crypto crypto
[27:53] oh crypto something crypto
[27:58] [Music]
[28:01] om crypto yes crypto random uu ID
[28:07] okay so we need a random key and for the data we want the
[28:17] status submitted okay and here we submit the document
[28:25] right cool and
[28:34] here there okay so we do the
[28:43] approve stuff come back or even like
[28:49] this and we move here and then we do the set document that comes and this one
[28:56] should kicks the satellites
[29:04] and when it kicks the satellites it means that it should kick this onset dock
[29:12] right and here we only want to kick
[29:20] it when our collection is requested so
[29:29] going do that I mean it's like I don't want this
[29:36] serverless uh function to start when a user is CED I just want to start
[29:45] when when something is done in that collection right so here and we we're
[29:52] going to do let's just add a print there is a new
[30:00] request for no okay and of course here we're going to have to implement
[30:09] stuff to implement
[30:16] swap keep track of the request update status according all
[30:26] right cool so back end is
[30:39] running all right um I don't remember which ah
[30:49] but ah actually that's a good
[30:55] point here it's a particular use case we are not using the dev environment we are using
[31:04] that Juno stuff all right so I forgot about that so here using the
[31:12] Juno def start and the Juno Dev config is the standard way to to develop when you develop your
[31:23] app but no to implement the swap here we actually
[31:30] [Music]
[31:32] want to use the main things so I actually going
[31:39] to so I going to commit this because that's fine Implement
[31:48] request however what I going to do is I will
[31:55] revert those two files here because we are not using this
[32:06] environment we are using my whole environment here
[32:16] so I start Juno locally and I start the Juno
[32:25] console okay t t t Tac so now here I going to
[32:35] have Juno locally okay right you see I already started working on the new sign in
[32:44] screen anyway so I sign
[32:54] in maybe actually let's create a new a new developer I had to to clean my old State
[33:02] that's why we have to create a new satellite
[33:09] okay so we going to call it so that's going to be cycles. watch
[33:18] local okay
[33:32] so doesn't matter so this ID here will be
[33:40] our wrong project here will be our where was
[33:49] I this okay so for development we're going to
[33:56] use this one dat local
[34:03] development satellite ID great and I will just create
[34:13] an no we can use the same I guess yeah yeah or maybe we create
[34:21] another one here so I just going to copy my wallet ID here and I will transfer
[34:30] some uh ICP
[34:36] and I will create like a demo
[34:43] satellite and here we start the cycle doat no on this
[34:54] sport okay I sign in and we're going to add a
[35:05] canister so I go to this one here that we just created I add myself as an
[35:17] administrator and I add this that way in the application we going to be able to
[35:24] read the amount okay did I click add or
[35:34] not ah sorry so in this works out the only
[35:42] thing that is not configured we could should configure actually cycle. watch so here we need to
[35:49] create the collection settings
[35:59] and the collection NN canister
[36:02] [Music]
[36:05] ID and here no all right okay
[36:16] so here I'm
[36:18] [Music]
[36:19] monitoring this one great so now what we want to do is
[36:32] is is is is is this code is already running because
[36:40] it's front end right so what we want to do is create
[36:49] the collection to save those request so what we do is here we're
[36:57] going to go to store collection and here we create that
[37:06] collection what was it called request and uh
[37:15] yes all right so that's created so we are good on that side and now what we
[37:23] going to need is the wallet so
[37:31] I go to the wallet here and I should have shed the Jal live
[37:40] yes so here I going to Cate I start the wallet
[37:52] right this one okay so let's say I want to make a request to
[38:01] top up that uh canister with the wallet so here sign
[38:11] in but that wallet doesn't have Cycles so I need to get
[38:17] some uh ICP sorry I approve we are connected okay so here I want to make
[38:28] this okay when I click approve what will happen
[38:37] is is once it will assert the value then it
[38:46] will make the approve to The Ledger and then it will request the swap so I should end up with a document in the in
[38:54] the data store so here
[39:02] okay and it failed so that's good at least something happen so approve on
[39:09] refquest what did happen promise where did
[39:17] happen Okay so
[39:22] why okay let's put some console log
[39:29] it's not supposed to print this error in the console
[39:40] log nothing see like a console log right so close this going to move this here
[39:48] it's going to be a bit easier all right ah so this is missing but that's
[39:56] not our issue isue all right so let's connect
[40:09] again and we ask for
[40:18] to you see it's like I'm not sure it has fetched the root key or something like that but it
[40:26] doesn't itat the proper configuration
[40:36] so I think that's some configuration that we have to
[40:46] do need satellites where it's we don't do that somewhere
[40:54] yeah so contain
[40:57] [Music]
[40:58] what we are is that
[41:16] correct it's on the right right I think so
[41:31] and satellites ID what do we have uh
[41:45] o sorry Juno Juno uh o which sounds so right I think
[41:56] right yes that's the one
[42:01] here so sounds all right to me so why is he
[42:11] still eting something wrong E
[42:25] when let's try again oh maybe it's the approv that fails
[42:33] actually okay uh do we have the no so t
[42:44] connect okay Ah that's the one that doesn't
[42:54] doesn't doesn't work it's not uh it's not the the the satellite so that's
[43:01] because here I probably forget forgot as usual some configuration
[43:25] [Music]
[43:29] why is that all right yes sounds all
[43:44] right sounds about all right what is he doing again um
[44:05] I love developing um why is it going to
[44:11] [Music]
[44:14] 4943 where we have nowhere 4
[44:21] 943 4943 4943 oh what's
[44:33] that but that doesn't
[44:39] matter I guess no that should not matter
[45:14] ah but wait I have updated a GS today
[45:30] I love it
[45:42] um I absolutely love it um so we are in the
[45:50] wallet that doesn't matter because we are using this one and
[45:57] and we are using the ICP wallet
[46:06] right and in the ICP wallet we have the wallet
[46:14] here we give that's our
[46:21] request That's The Ledger ID and that's the ring party request option
[46:28] that just need the time out the request and so on so that's not the
[46:48] issue okay let's put a break point here before I get I get absolutely crazy here should
[46:57] fet R key should be true if local so here
[47:04] we're going to have Local Host
[47:15] and local
[47:24] replic okay yeah I like to debug stuff the foundation while I'm doing
[47:31] this
[47:51] anyway all right so let's try again because that's even more
[48:12] beautiful that might be the that might be our issue right I
[48:18] guess but yeah maybe not anyway do we uh
[48:27] where where was I so once again
[49:03] what what
[49:28] so it's failing even before which is kind of so it's failing on the
[49:43] request let's put the
[49:55] same here and here we're going to have the poost
[50:00] okay W so here I going to build
[50:10] again okay and here let's hope that it pick up the thing so we do
[50:21] again okay
[50:29] so here we have the correct we are using Local Host and we
[50:36] want to use should it be an
[50:45] IP no come on that would be
[51:05] where does he take that it's
[51:14] nowhere and E what
[51:32] yeah anyway so I'm going to need to debug
[51:37] the the O wallet signer package to see
[51:44] why I cannot use it anymore which is weird since the end to end testing got running but yeah that's probably another
[51:52] question so yeah I going to do that after the call and um we're going to continue next
[52:01] week so where we stand is we
[52:09] are here right so for some
[52:17] reason this is not working locally anymore I can't even have what the
[52:24] and once this is done this going to work that's done and this is where we going
[52:32] to end next week all right so that's live coding
[52:40] sometimes it works sometimes not so thanks for joining today's calls if you have any question ping me and U once I
[52:49] fix it that I will implement the new signin flow and I will drop a message in our Channel
[52:57] have a good we byebye
