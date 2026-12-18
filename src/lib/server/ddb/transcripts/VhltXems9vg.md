---
videoId: VhltXems9vg
title: Cycle Swap & Wallet Integration: Enhancements & ICP-to-Cycles Conversion
streamed: Streamed live on 3 Feb 2025
url: https://www.youtube.com/watch?v=VhltXems9vg
---
[0:04] hi everybody I hope everyone is fine uh you started well the week and so
[0:12] on you had a nice weekend and yeah so I got a new microphone so if there is
[0:20] any sound problem please let me know what's up but I hope the sound becomes
[0:28] better and uh today we going to continue to iterate in our
[0:36] cycle swap project on CLE Swap and uh yeah without further Ado
[0:45] let's do it so I had left some
[0:52] U some todos last week so maybe we can have a look at what we where we standed
[1:02] so I going to zoom here
[1:08] way good and I just G to check if I updated the branch
[1:18] because over the weekend since I had not that much to do yesterday you know like
[1:25] so I did a small upgrade you see I added my traditional shadow like so that the app has a bit more
[1:33] character it's not really that important for our project but still so
[1:42] yeah let me check that so pull right so somewhere we
[1:53] should have some todos yes so that's what we have discussed last
[2:00] week and uh yeah maybe let's start with the code sub account
[2:11] um right or maybe let's just start everything before that because otherwise
[2:17] going to be a bit complicated so I'm starting
[2:24] the local emulator and here I'm starting the frontend
[2:36] application okay we are up so here I should soon be able to sign
[2:46] up maybe maybe not yes
[2:55] so you have that yeah right and because we want to implement this we also want
[3:03] the wallet that run so I need to start
[3:12] that Pudo wallet that I had here so uh that
[3:20] was let me two seconds so not this one t tck
[3:27] tck ah have that okay so if I take the wallet
[3:36] locally and I go to demo I should have npn run
[3:44] de wallet but I don't want to run we are
[3:50] running on Port
[4:05] okay we want this sport for the back end so here I'm what port I'm using
[4:15] currently isort
[4:25] no two seconds here we should have ass sign in
[4:35] somewhere yes and this use the
[4:42] layout which has a sign in
[4:45] [Music]
[4:47] button and sign sign in and the sign in uses Port local
[4:56] replica URL and the port here all right oh I should maybe had
[5:03] a okay so here what we did last week is once we are loog at it here I can click and
[5:23] open okay I want to open it on PO I don't want on P five
[5:33] so here when I clicked I opened that Pudo wallet in which I can sign
[5:41] in and I approve the things and now here I got my account which is the same
[5:48] account as in my wallet right and in that context there is no sub account it's just like a main
[5:57] account but I said we can have the code that works
[6:04] with sub to but then when we did that we a library was missing right
[6:13] so I don't remember exactly which was what but here you see we couldn't do
[6:23] that because we didn't had that base 64 to Unit 8 array so we couldn't do that
[6:30] if sub account is provided then decode it otherwise not so this function we added it
[6:42] to the utils library of icgs this function is not part of this
[6:53] of this therefore we can I'm going to
[7:02] do like this I going to in the
[7:09] application I will remove Ledger ECC signer
[7:18] wallet and util which is the one that we are interested in
[7:26] no and I install those again
[7:38] okay and now that we have that we can uncomment the code we had last we had
[7:45] prepar last week and
[8:03] and import this from definity util you see now it's exposed and remove the to so what do we
[8:11] do is when we establish the connection
[8:18] here this one answers with the account but the account is uncoded so what we do
[8:25] is we have the owner which is text so we can use principal to get the owner and the sub account is B 64 so we can encode
[8:34] that to Unit 8 array and then we got the ICC type and from that we can encode it
[8:41] which then becomes the string representation so it's a bit bit of mumbo jumbo but just to tell that we
[8:49] have done that right so here we have this account
[8:56] okay okay so I going to commit
[9:09] this hand sub account home wallet all right and
[9:18] then what we can do next is maybe not relateded to the solution per se but
[9:25] that's a bit long and ugly so what I propose that we do
[9:32] is that we trim this so I don't know if I
[9:40] have already a component in this application that does that doesn't looks like so I will go in Juno and in Juno I
[9:49] should have a component called identifier H but maybe we already have
[9:56] that one because I should have copy okay copy principal but I don't
[10:05] remit and copy principal here to
[10:12] right okay so we kind of want the same but with
[10:21] with a shortened thing so I going to take this one here and copy it in our
[10:29] [Music]
[10:32] application there so it takes still uh we need this function
[10:40] here so what does this function do
[10:50] is if the text is longer than 16 charts then it takes the first up to seven put
[10:58] three dots and then the same for the end that way you end up with number three dots and numbers which is a bit
[11:05] nicer and uh here so what do we have copy we need an area label for the
[11:14] copy so we're going to put like Marbel
[11:22] here right and we don't have small we just have
[11:31] this so I copy that here remove
[11:37] this and so we have span oh interesting the span is the
[11:45] title so your principal copy so we don't have that
[11:53] sorry so we remove this we remove that
[12:03] this is the short identifier and the copy button okay
[12:09] and okay tck tck and do we need something else
[12:19] this area shorten and that we don't
[12:25] want are we good ah bold what's bold we don't have bold here okay so we
[12:35] can remove this okay and now here we can use
[12:43] identifier and the identifier is our account as
[12:51] text and the area label is copy the account ready to
[13:02] clipboard yes okay not too bad except
[13:09] that that display Flex is missing uh
[13:18] don't it's because this
[13:20] [Music]
[13:22] one is not in line I guess
[13:36] so two seconds so what we're going to do
[13:50] is display Flex
[14:08] f
[14:32] okay yeah for now we just going to do something like this which is agre but ugly but I can fix it
[14:41] later all right but that's already a bit a bit better right
[14:48] so uh okay
[15:00] so now we are we present the the indentifier of the account that we connected to the wallet a bit in a nicer
[15:08] way but it would be nice also to have the balance because because once the connection is
[15:20] established if the the user might do something you know like for example here what we want to do is we want to insert
[15:27] the value so when I do that I don't see the wallet anymore so it will be
[15:34] interesting to display the balance as well so we can do
[15:41] that okay so we're going to have like a Wallet balance
[15:48] component and where are we BL blah BL so
[15:54] that's where we are and we we have the ICC
[16:01] account here so what we gonna do is we're gonna
[16:12] actually letc account I will explain soon why and we we derive
[16:19] this so I just refactor the code so that I have an object
[16:26] here okay and this is in EC
[16:34] account uh doesn't exist in Ledger
[16:45] ICP uh what do we have here the spender is an account ah an
[16:56] account okay uh but it's not exactly the same type because here we
[17:03] want a nicec account or and the icfc account comes from
[17:12] Ledger icfc okay so
[17:21] okay and here we going to say as the
[17:27] same no because here it's a string oh as
[17:32] IC account Li let's go CL up
[17:41] okay now what we're going to do is we want this as a parameter of this
[17:51] component so I want to pass the account because I want to fetch the balance for that account right so
[18:14] okay okay now when we have the account we want to fetch the butons
[18:26] so CC we don't don't have yet a service
[18:32] for that so I think we can create one that we call wallet or
[18:40] Ledger I guess we can call it wallet so wallet do Services okay and
[18:48] here what we want to do is we want
[18:51] [Music]
[18:52] to load get fetch get the balance
[19:06] yeah I think and here I will return a promise that
[19:14] contains a success if it works out and no let's go it like that we
[19:22] return the balance and
[19:30] we want to say if the result is okay or an error right yes let's do
[19:39] that okay and to fetch the the balance from The Ledger we going to need the it's
[19:50] actually a public information so we don't need particularly an identity we just need
[19:58] the account what so I still going to make an array in case we add more things in the
[20:08] future all right and uh yes and then to fetch it we
[20:18] want to use we are using the ICP ledger so we can do h
[20:31] we are using Ledger ICP so we can use this
[20:41] okay let got do I have already a function that
[20:48] creates an
[20:50] [Music]
[20:55] account do have right aent do we have
[21:06] somewhere okay that's interesting so that's what we need here
[21:17] basically so we need this part here so we're not going
[21:23] to just copy it so what I suggest that we do is
[21:31] later on I will move this but we're going to create um IPI
[21:40] agent so what we want is we want a channel to query the IC so we going to put that here export
[21:48] cost get agent so technically if I would take the time I I would start caching the agent
[21:56] and not recreate one all the time but here since we are live doing things I just going to
[22:05] go straight to the point and just had a too too agent
[22:12] should be cached be
[22:18] principal user ID for best I think in Juno GS we had a to do
[22:27] to expose those information that way we don't have to rec it okay and here I
[22:43] will all right t t t t t here we put a
[22:49] return all right and here we have all get agent and
[22:57] uh h it's actually the identity is optional so
[23:06] let's do it just to be on the safe path but I don't think that will be that's a that that's a good
[23:14] idea so here now we can reuse that
[23:22] go C joh singi here we just going to pass the
[23:31] identity and we can remove this all right
[23:38] and now that we have that we can go in our service and we have an
[23:46] agent because it's a public data we going to use anonymous identity because we don't particularly need to be
[23:54] signning in or anything anyone can get that value right and
[24:05] um what did I say yeah then we need this so
[24:14] Ledger I don't
[24:22] have what do we have here Ledger ICC did we decide last week to have The Ledger
[24:30] ICC yeah I mean that works too but we want to work in ICP here so I'm not
[24:43] sure yeah so let's change
[24:49] that La not here here and we take the ICP one because
[24:58] it's still a bit different
[25:05] okay now we just have to convert those things so here that probably does that
[25:14] exist interesting
[25:22] interesting ah it's because we wanted this ah no I get it okay I understand so we're going to use
[25:33] both no that's a bit no no that's not a good idea that's too much
[25:40] complication so let's remove this and just choose ICC okay at the end the ICP
[25:48] Ledger is ICC compatible so we we will manage also to make a call to it so
[25:59] here instead the FCP I'm going to use the ICC and I take this one
[26:09] okay okay great there um and
[26:17] here I'm not sure if we inject or
[26:24] not maybe not we have CC ID we don't have yet The Ledger so if we
[26:33] would use the Juno environment all this variable will already be there but in that case I
[26:40] think we don't have those so I will go in the because I know I have The Ledger ID
[26:50] there so lger
[26:59] so here that's the ID so what we're going to do
[27:08] is go into the properties we're going to add V is super leer
[27:19] ID here to and I guess in up
[27:25] constant constant ah constant I do I
[27:35] have I need a bit of clean up here so let's
[27:43] put theer ECP Ledger
[27:54] ID okay and here we can assign it here
[28:02] but it wants a principal so
[28:11] there and here we want balance right and finally we can do a we
[28:19] balance and we pass the account okay and result
[28:28] but we want to return
[28:34] result that's do easier success success through
[28:44] result not balance is result okay but then that stuff here can
[28:54] thr an exception that's why I puted it here so here we have TR
[29:02] catch and what we're going to do is we're going to
[29:13] toast toast dot
[29:22] eror unexpected while loading the account balance or something like that and we
[29:30] pass the error as well da why why is called da
[29:40] anyway okay and here we return success fals great so
[29:49] that in
[29:50] [Music]
[29:53] the in the component we created balance we can add
[30:02] anount and we are safe to
[30:09] fetch the success and
[30:12] [Music]
[30:20] balance but actually we won't use any of those I think so technically we would be able
[30:29] to if we want to show for example a spinner we can display the spinner until success is true or false or display the
[30:38] error and same for balance but we just going to make that
[30:45] simple so here I just make a
[30:54] state okay and here we're going to do B B result let's go like that we don't
[31:01] care about it in this simple thing that okay and now here we're going
[31:10] to put if non Nish
[31:21] balance so then we're going to do something like uh like what we had previously here which
[31:32] is so technically that would be better to have a label for and so on so and we going to have are probably going to make
[31:41] we can make a component I think so yeah
[31:50] anyway so I will
[31:58] maybe I already have this one here
[32:07] value yes
[32:26] so okay blah blah blah that way here we can do
[32:35] value with
[32:41] uh what do we have we have
[32:53] label okay so we are
[33:02] the tile which will be balance and the value will be the effective balance which we still need to
[33:10] to convert but at this point if everything
[33:16] goes fine yeah I like if it's appears a bit
[33:29] smoothly otherwise it's going to be a bit rough on the edges
[33:35] so if I do the connection again do we have an error or
[33:46] ah you know what it's nice to have a balance but if we don't use it not going to really work
[33:56] so here we have ballet wance where we pass the
[34:03] account and uh so here we have ah no that ICC
[34:15] account okay and now I'm just going to restart so that it
[34:22] picks that uh that CSS change
[34:29] so I will close the up
[34:36] up all right and you see here we have the balance that is there but yeah I'm still annoying about that
[34:45] but I will fix it later it's nice but it's not yet I
[34:54] mean it's not exactly the I have like the value is rather dot right so we need
[35:02] to format that so I will go again in Juno and somewhere I
[35:12] should have like a format ICP I guess right so format ICP takes the value that
[35:21] I pass as parameter divide it with the number of it a
[35:28] E8 IP and then it display minimal what four and Max to8 because I
[35:36] know that that token has eight decimal right so here let's do
[35:48] that that's dumb sorry ah we already have one
[35:55] but it doesn't divide that's interesting and it's also not used it seems so let's
[36:04] rather use that and oo do we already have
[36:11] this yes here so we going to move this to the
[36:20] constant okay and here
[36:28] and no here and we should be
[36:43] good all right so not too bad right not too bad except that things
[36:51] here which really annoys me okay so
[37:18] um now what we want to do is if we have a look did we add this here or in my
[37:27] browser I don't remember maybe the other one
[37:35] yeah I guess yes so um we have connected the
[37:43] wallet blah blah blah we are here and here what we want to do is blah
[37:50] blah T what's that are you agree give me consent message that's what we done last week
[37:58] and now what we want to do is right
[38:06] so up to now we have just approved one I'm not even sure that was one ICP
[38:14] it's probably another uh another value uh let me check we are approved
[38:22] what do we have here so let's connect
[38:30] all right and here we had an approval for 0.5 ICP but since we we we want to
[38:41] implement this from I mean from from a a bit more
[38:49] uh Dynamic so we want to allow the the
[38:58] the the developer whoever use the app so me to enter a value right
[39:06] so we want an input field and we also want to show how many cycles it is for
[39:13] example here I have 25 ICP but if I going to Hunter 20 I want to know how many cycle that is so we want to have
[39:22] both like having the input field and the conversion rate right
[39:33] so let's uh do that this balance is done yeah you see
[39:41] that's this two steps here so we going to do a
[39:48] [Music]
[39:51] wallet input we going to need the balance to
[40:01] [Music]
[40:02] because we want to check that we don't enter more than yeah I don't know so
[40:10] well input I don't have better naming IDE
[40:20] right okay and let's go so we want
[40:31] value it's going to be uh ICP
[40:40] amount and here that will be an input field okay
[40:53] and okay and here underneath we want to have something
[41:00] like converted to Cycles C something like that right okay
[41:11] and we want to have that here all right and we need an input
[41:20] field
[41:32] yeah all right let sck that not to bad
[41:42] so here I will have a reference which is for
[41:50] ICP let's go look like that no it's I think
[41:55] yes and he will use the ref here so here we're going
[42:05] top amount okay we're going to need to
[42:12] bind so that will be a text I guess all
[42:19] right so now will be a state let's call it user
[42:33] amount that's always have a value all right
[42:51] text all right so if I okay yeah looks a
[42:57] bit like crap but I mean we we get in there and
[43:07] um okay so now when I enter some
[43:16] value I don't want the value yeah at the end of the day this
[43:23] button here should not be enabled if here I enter
[43:29] 108 ICP because here I got 55 right
[43:36] so yeah we can and we just we just keep it active and we throw an error when we
[43:42] do the effective transfer yeah it works to okay um so what we want to have now
[43:51] is the amount in Cycles so let's have a look
[44:02] so to get the amount in
[44:11] Cycles I'm not sure if already do
[44:18] that but if not I used to at least
[44:25] yes you see here we are using the CMC canister and that
[44:33] canister has a function called ECP XD conversion
[44:44] rate
[44:55] for let me see we have that
[45:02] okay is that the one I was requesting here
[45:09] yes and this one sends data and in the
[45:16] data we got XD per mad per ICP and
[45:23] somehow if we use that value multiply by a
[45:33] lot and we divide by the number of XD per one ICP then we get the we get our
[45:40] conversion rate so here if we have a
[45:47] look then I use this
[45:54] to calculate some stuff which are actually not displayed in the UI just like because it's old code and
[46:03] it used to be used I think see here Cycles to ICP and I do
[46:12] number of Cycles through this so we can do the
[46:20] contrary all right so what we're going to do is
[46:30] since we already fetched information every time the worker run
[46:39] because here every 30 seconds or I don't remember how
[46:45] often timer timer timer timer timer it's a settings H
[46:53] so depending how often the timer run that value is reloaded and then we get
[47:00] the last value so we can just use it on the front end side and then we have it so what we are
[47:09] going to do is we going to call
[47:19] that what was it called triono that was a rare name
[47:30] uh where was it Soro
[47:41] yeah okay so e XD conversion rate yeah this both but so let's call it
[47:51] ICP is conversion rate so here we're going to do a store
[48:00] let's I'm not I'm not cod with name
[48:09] today okay and we're going to do a next for store which is VAR
[48:17] table VAR table store which will contains either a b or
[48:25] undefined and initialize it with M defined all right so that we have on the front end and we also want to get
[48:34] that value from the worker so what we need to do is we need
[48:44] to you know for example here we have init canister so we need to do the same
[48:51] so we need to declare a type so we're going to call it
[48:58] syn oh that name is crazy T tck tck
[49:05] okay that way in the worker what we can do now is add a function which going to
[49:14] be con sync blah
[49:21] blah and here we will do that t
[49:31] t t so what we do is from the web worker we
[49:38] send We sync the value and we just going to have
[49:46] to find where this is calculated so we have the 3 here
[49:57] there and the 3on right here so it's always there
[50:14] so yeah I will do something that is a bit ugly but let's uh let's go straight to the point so
[50:23] what we're going to do is actually I will add this here t t remove
[50:33] that and do this and here we're going to
[50:40] have Trion ratio so con ratio we
[50:46] here and here we will return this so that's that's really ugly code but it's
[50:53] all right because we do we do both a Fetch and a p so it's a bit yeah
[51:03] it's not State ofthe art but let's go to the point so end
[51:12] here I I replace all the usage I had of the
[51:20] previous function
[51:30] this way we land here and now we just need the final
[51:37] step which is so that's
[51:50] useless and here we're going to say keys no
[52:02] yes
[52:16] and where was are you so here we
[52:25] have that here we have this
[52:32] so that's going to be even easier
[52:42] so okay and we
[52:50] get so here data is the value itself
[52:57] the data is the value itself the data
[53:05] is uh because here we add it as an internal value okay so here we going to
[53:12] say XP no begin okay
[53:24] and so here we can have that and here we can have the store that's a set with that value anyway it's
[53:31] undefined or not so we are fine and here we pass the data the only things that we
[53:37] need to do is here we need to like
[53:49] this nice so if everything works fine at this point now
[53:57] we should have the value that is fetched yes you see we have it so what
[54:07] we're going to do next week is we will use that value
[54:16] to convert the ICP two cycles I mean just one step and
[54:24] then we still have our to do
[54:33] here yes so we're going to do finish that we're going to display the value then we also
[54:42] going to have a look to expire that for the approval and then we effectively going
[54:49] to implement the IPI endpoint in our serverless
[54:58] function and we will call it yeah so basically what
[55:08] we're going to do is here we will replace that one ICP with the
[55:15] input and once we got that we are finally here with a dnamic value and then we can
[55:24] start that's doing this part here on the back
[55:30] side all right so that was for today was U working a bit with The Ledger and the
[55:38] CMC on the internet computer The Ledger to fetch the balance the CMC to get the ratio to convert
[55:47] Cycles to ICP back and forth right so thanks for I enjoy the call if you
[55:55] have any questions pick me any time this week and always happy to have a look at that next
[56:01] week have a good week byebye
