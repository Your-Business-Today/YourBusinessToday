---
videoId: sUB5H9fZr9o
title: Building the ICP-to-Cycles Flow: Serverless Datastore and ICP ICRC Transfer
streamed: Streamed live on 24 Feb 2025
url: https://www.youtube.com/watch?v=sUB5H9fZr9o
---
[0:03] hi everybody I hope you all right and have a great start of
[0:11] the week and this is a new episode of junal Live no idea what number it is but yeah it's
[0:19] the newest episode and um today we going to
[0:26] continue to work on our ICP to site swap which
[0:33] finally works out I've resolved the bug we had last week but um before we Deep
[0:42] dive into coding I just wanted to give a short update on something new in the side of
[0:50] the authentication so as you have me noticed that's a word
[0:57] sentence as you have noticed I guess um the login page now has a single call
[1:05] to action there is no more text and whatever it's really bare minimum and that's because internet entity which we
[1:14] are using for the authentication in the console no supports both of each domain that means that for example if I go to identity. i.
[1:27] app and I sign in with this identity then everything is fine
[1:37] and butt chifan yeah you see I just have one pass key so I never sign it used it on another domain and if I go to
[1:46] internet identity. interet computer.org and sign in with the same
[1:56] identity we we will notice that it's going to work too so and same uh identity right so it
[2:05] means that even though like since two years or yeah two years we are using internet computer. go it means now that
[2:12] it's compatible so there are some Goa like if you have saved your pass key in a password manager and this kind of things but generally speaking I think
[2:22] for most us case now it should work from those and that's why here we just have one single C to that goes to internet
[2:31] computer.org if you really have trouble to sign in there is still like need help right and you can click here and then
[2:40] you have either the code for internet computer or IC z. app so that way it's
[2:47] really like explicit and really in worst case you just Reach Out and because I've made that page new
[2:56] you also notice that you can scroll and you can have some option in the in the footer if you want to jump in the dock and this kind of things
[3:05] right so yeah that's it but that's a hey that's a that's a cool Improvement I think to
[3:14] be able to to CH P right all right so let's
[3:21] continue to develop our cycle swap so you remember I don't know if you attended last week's session we had an
[3:29] issue that we could sign in the app but when we ped the wallet and we had some some we were
[3:37] not able to make call to the local replica and that was solved like literally two seconds after I I we
[3:45] finish the call and you can see here so basically what was missing
[3:53] is when we instan at the the wallet I forgot to pass the container option the
[4:01] O which means that we were doing the the pairing but this one was going locally
[4:08] and this one was going on production so that's why it did not match but now it's
[4:14] solve and if I have already everything running I think locally yeah so if we go
[4:22] to our application the one that we are currently improving right I can sign in e
[4:31] here I going to find the canister that I'm watching and
[4:38] here I can open the wallet and and we are good right we are
[4:46] connected okay so where we left was
[4:52] that we are able to make an
[4:55] [Music]
[4:57] approve just going to yeah we are able to make an approve to
[5:04] the wallet so I think we had that here
[5:11] right so this part here the approve to The Ledger and so on and come back we are
[5:20] able to do that and what we started developing last week was from the client registering a
[5:29] request W in the satellite which in turn will give back the end but will trigger
[5:37] a hook in our back end and we implemented that last week in this
[5:44] function that submit a request and save that in a collection
[5:52] request and that collection is I make this one there this collection
[6:00] is defined e right
[6:09] so here we have a collection request and no entry so what we want to do now
[6:20] is no sorry uh where is my ah here we want to
[6:26] implement this one okay so we want from the client make the request
[6:34] so we have the function that is ready we just have to encode it so what it going to
[6:43] do it makes we make the approval with
[6:48] the wallet and then here we do the request so if we are good now
[7:02] here we going to make we're going to connect it if it works out or not let me
[7:14] refresh right and here we request an approval for let's say that
[7:22] much that's our consent message and we approve and if everything everything is
[7:30] fine so here it's a bit we should probably animate that right but if it's
[7:37] fine I have an entry now you see that's the time things and now I have an entry in my
[7:46] satellites okay so if we take this we are
[7:54] no I cannot oh it's a bit here so I make
[8:00] it's not easy to select yes let's make it
[8:08] bigger we are not here okay so we have an entry that's come
[8:15] back to the front end and here we can start it so what I suggest that we do
[8:24] is here we are good so we going to save
[8:31] this save document request and probably going
[8:40] to suggest that we I think we're going to make a toast
[8:48] and we're going to close the window because otherwise it's a bit complicated so
[9:03] post do show info do I don't know what
[9:10] do we have show Okay so let's
[9:22] say to swapping
[9:31] swapping ICP to cycle
[9:39] submitted and we also want to close the window
[9:46] so or the the popup right
[9:55] okay and here we have a disconnect so what we going to do I suggest is if
[10:04] we say on
[10:14] success and we call Un success after our toast and in the parent what we do is on
[10:24] success we disconnect that way he disconnect the wallet and
[10:31] because he disconnect the wallet then I think he will maybe not finish
[10:40] the popup but at least disconnect the wallet so if we try
[10:51] again every time it reloads my screen my k i
[11:05] okay yeah it's good except that I except that I made a here I need show to have
[11:13] another color right but yeah it's fine what uh what is it expecting
[11:22] text L success all right so success
[11:33] okay and then we are here yeah not too bad we can do that better
[11:39] afterwards it show a toast all right
[11:49] so now that we have that we're going to wait yeah probably do some animation something on the front
[11:57] end we can do better but what we want to do is this part no so from here so this one
[12:07] I will go to normal color we want to
[12:14] go here all right so now what we want we
[12:20] want the satellites to react on that
[12:27] submission so I think last week we already ejected the
[12:35] serverless function right and here we have already set up oh oh nice I I
[12:43] forgot that we had that print so when there is a request the satellite should actually
[12:51] already print it was that done no so
[12:59] okay we have extracted the code but the code is not yet build nor live so what I
[13:07] have to do is I open a new
[13:12] [Music]
[13:14] terminal okay and here I'm going to build my project so it will takes a bit of time
[13:22] because it's the first time I do it I guess oh no all right and
[13:33] I have this one I have the the what I need to to to um to update my uh my uh
[13:43] my satellites but as described in the documentation I
[13:50] think I need to do it manually or with an action but most probably manually so if we go to the function
[13:59] is it life cycle yeah development I'm not
[14:06] sure yeah it's here so you see once you have
[14:15] build we have to upgrade uh our satellites and that's for
[14:23] uh that's for production when you work with the local development suit you don't have to
[14:31] care about that because you just build and then the local development update everything but in this particular use
[14:40] case we kind of fake the environment and I'm working with a full
[14:47] custom console environment locally so I have to update this one kind of with kind of some uh some
[14:56] tricks so it's not not something that you ever going to need to do it's just something I have to do but yeah if maybe
[15:05] some someone needs it someday you can just ask but what I need to do is I need
[15:13] to compile the CLI to work locally
[15:20] and then I will have to run it here
[15:35] okay so I'm this controller and what I going
[15:41] to do that's a local development controller what I going to do is in the setup of
[15:49] this satellites the one I want to update right I had a controller who is
[15:58] administrator Your Privilege okay and here what I'm going
[16:04] to do is I going to do node
[16:14] blogin and here I going to reuse that controller blah blah blah yes I've done that and the satellite ID is this
[16:23] one and that's cycle watch local all
[16:30] right so this is the ID and that's already configured in our config
[16:40] right okay we have it so now the juicy part what I need to do
[16:49] is for that part I use that local CLI that's that's the same then I'm going to
[16:58] to upgrade myus Target the satellit just so that you see the
[17:06] command you see it's a bit it's a bit ugly when you zoom but minus St is the
[17:13] target if you want to update a satellit mission controller CDN and so on and no backup I
[17:20] going to have to rename that but yeah anyway so minus satellite which we can
[17:29] shorten then we need the source pass which is actually not documented ah
[17:38] yes here that's the source so the source
[17:51] is dot all right
[17:57] and see since we are developing with a
[18:06] mode I guess I need to O does that work ah yes
[18:13] mode you see set and mode development that way it also knows that it should T the ID
[18:22] here oh that's a nice let's see
[18:33] all right so blah blah blah if we want to double check we
[18:40] can zoom the is this
[18:49] so same same right
[18:56] okay and we have it right so we should do the
[19:07] upgrade okay at this point if I refresh my satellit here I
[19:15] should not have stock anymore yeah I have extended because
[19:22] know that that that I'm super setting the the the fun
[19:29] the capabilities of that satellit it becomes an extended version all right um
[19:36] we might need that command few more time I guess during those sessions so what I
[19:42] going to do is I will I will put that in the package Jon
[19:51] for now and let's say we're going to call that upgrade
[20:00] okay and what do we have it's because after build it did not
[20:10] run format yeah we can ignore that all right so here I just going to core
[20:17] shortcut for development
[20:22] and now what we're going to do is
[20:30] we have this one so if we try again that
[20:48] part okay now you see we have there is a new request so it means that now what we
[20:57] have implemented wanted here has been successfully built
[21:07] and deployed locally which is nice all right so at this
[21:15] point we are really here and we know it
[21:23] works now what we want to do there is kind of like
[21:32] two things is one we effectively want to make the swap top up
[21:39] right swap
[21:46] Cycles oh yeah and that's not a good idea let's look like that and and the
[21:55] other is like getting the ICP because so basically we get the ICP and
[22:03] then we going to use the own cycles of the satellites to make the top up
[22:11] so there's two way to solve this either we
[22:22] first we first make the top up and then we try to get the ICP but yeah there is
[22:29] a risk that we do a top up and that we cannot get the ICP potentially I guess we can check if
[22:37] the approval is still valid do the top up and then get
[22:45] but yeah I'm not sure that work or we
[22:52] get the I the ICP we do the top up and here we extend that
[23:05] with uh let's say here we can extend this with um we're going to add question
[23:16] is a question what do we want to do what to do in case of issue so it can
[23:24] be like a an automatic refund you know like if the
[23:31] topup doesn't work then we send back the ICP to
[23:37] the to the original owner or we have some sort of queue and then people can
[23:44] claim and this kind of things but what I want to do I think is
[23:51] for at least this first version we're going to do the effective transfer but
[23:59] to do that transfer we need to know how many
[24:04] [Music]
[24:05] IP I wanted to hello
[24:12] right yes so one way I guess is to either pass the block
[24:20] ID or to just set all right so what we're going to do is in the document
[24:27] here swap
[24:36] for money ICP and here we just going to send I want one and then this one going to
[24:44] do number that we have here
[24:52] [Music]
[24:55] so what we need to do is is in our front
[25:05] end in the wallet service here so we have done an approve and the
[25:13] approve is done for this request with the token amount and the token
[25:21] amount we have it in a8s
[25:32] but is the token amount did we did we did we add the the fee do you I'm not
[25:40] remember what did we do I'm just checking if it's the
[25:49] fee so here the user user user user user enter an amount and the amount is here
[25:56] and then we check the amount blah blah blah and ah it's at the top so all right so we can
[26:09] just token amount token amount so what we're going
[26:16] to do is here in the request swap we also get the to amount
[26:25] o okay and we going to save that value e
[26:33] and we going to call
[26:47] that ICP amount I don't have better IDE right now okay and
[26:56] [Music]
[26:59] we set the ICP amount like that and here we're going to be token
[27:08] amount all right that way
[27:23] when when we do this here I entered zero Dot
[27:29] 515 right and if I
[27:41] approve one and uh yes I approve
[27:49] actually here in the storage we have the amount here right
[28:01] okay great so here we're going to save
[28:09] this format the
[28:23] code which fold ah yeah I'm not formatting at the right I thought yeah we have lots of file
[28:32] here that's better all right so
[28:42] save token ICP requested ICP
[28:51] okay great no we have
[29:01] this first we're going to Define that
[29:09] Shema in our serverless function too because this is for the front end so we also need it in
[29:17] the back end let's call it like that so here I going to create types
[29:29] and here we're going to have I should have a sample somewhere that way it's going to be
[29:38] faster yes can take that so we're going to call that request
[29:50] data and we have the status so here we have request status
[29:59] which is submitted
[30:10] SWA and fed and for this I just going to check I
[30:19] recently added those kind of inum in the satellite so I'm not going
[30:25] to rein on the wheel right so
[30:32] yeah take this so we don't have Snak case here but just in
[30:38] case so here in the request we have the
[30:47] status and what do we
[30:52] say big H right so ICP amount
[31:04] um do we have that somewhere okay that's front
[31:12] end and use okay
[31:21] yeah okay so let's name that with sneaky it's not a big
[31:30] deal all right and now what we can do is when we get to this
[31:42] point we want to decode the the request right so to do that let me check again
[31:52] also yeah going to do that so
[32:11] okay the data we want to decode what we get from the context here because every time this one kicks it passes the
[32:19] context and in the context we have various information like the data the color and then in the data you have the
[32:28] depends of the type but you have before and after and in our case before is empty since it's always a new entry and
[32:36] after is the new entry and then you get the data which is the block right
[32:43] and here there is a new swap
[32:52] request and maybe we're going to even do that super fancy and and we're going to do the same as this
[33:03] one yeah let's see it's maybe a bit too early so here we're going to do data
[33:17] dot CP amount no
[33:32] all right so if we
[33:38] [Music]
[33:42] know so we going to build here and I going to use that command
[33:51] that we that I added before that is npm run upgrade
[34:09] yes okay and here we're going to refresh
[34:25] and right B Bo bum
[34:36] and Ah that's good invalid type map ah I did a small
[34:44] mistake so we're going to have to fix
[34:53] this I think it's my en
[35:02] let me check that
[35:27] what did he says can map accepted use
[35:37] some I did something wrong if you notice the eror you should
[35:43] let me know what's the issue because if we go here
[35:58] we have it right it's maybe in my uh it's maybe in my en
[36:07] so let's try to make super simple to see if that's my
[36:14] issue oh it's
[36:24] the that's possible okay um
[36:31] let's no yeah right
[37:06] all right oh but it's my uh
[37:33] same interesting all
[37:40] right so we going to have to debug that that's interesting oh every week another bug
[37:50] that's that's proper life um so
[38:15] let so we should have a key right so that's a that's a good
[38:23] start all right so up good
[38:59] all right what do we have so here we have it this time okay which is good and if we have a look
[39:09] here we should have
[39:15] this 58 so here I should have 58 right there okay even going to delete
[39:24] everything this way it's empty okay
[39:34] now we want to decode that stuff and we say submit which is a
[39:42] string ICP amount which is a big int it's maybe my big in is
[39:52] so dot data dot after because on set doc
[40:00] dot data right and just to be sure I
[40:05] going to go to the example herle and I
[40:11] will check that what I use and is the exact same piece of code right and here
[40:19] there is no sing particular same piece of code okay
[40:31] so so just for the
[40:38] state doesn't matter I don't want read the code context daa da da okay same so
[40:47] here we should have data dot IP amount and that's may be the
[40:54] issue is that so here I expect that it not going to work
[41:01] neither once we have upgraded
[41:08] so if I go here I connect
[41:17] again right upgraded so I ask the approval
[41:29] all right here we have the error again so I guess it's the big in that is having some
[41:37] issue that's interesting
[42:14] yeah funny funny funny funny funny
[42:22] so what do we have here number at line one it's it tries to have
[42:33] a number all right so I will check why it's faing with that big int which
[42:40] doesn't make any sense so in the meantime we going to use a number
[43:02] okay and here we're going to uh we have nothing to do I guess we
[43:09] just have to reload this
[43:18] and do and this time we have the value so I
[43:28] guess that I have some issue in my decoder or something like that I will fix
[43:36] that all right um where are we
[43:44] so soorry I will format the
[43:51] code and we're going to commit this mean in the
[44:13] library we maybe also want to
[44:16] [Music]
[44:20] uh so no Let's do let's do just a call so I'm not sure if we're going to have
[44:32] time de data all right
[44:41] um so we can set up the C to The Ledger but that might be a
[44:49] bit short but I guess we can try to do that
[44:58] so let's pick some code here and we going
[45:06] to interact with the ICP Ledger
[45:14] right so we have a
[45:22] principal and we going to want to make a transfer IC to
[45:30] transfer from I think so we going to need the types
[45:43] right so I'm not sure if we're going to use icrc or ICP not a good
[45:54] question let's start with with uh with ICC
[46:06] so those types here do I have them there
[46:16] yes so there we go so here we're going
[46:21] to add the types for ICC to our project that's a
[46:33] create here provided by the defini foundation not sure if the
[46:42] documentation is maybe the documentation has not yet been published it was added
[46:51] recently yeah we don't really have it yet or that much or is it
[46:59] yeah anyway okay so we have that
[47:07] and maybe we can just check balance first right
[47:18] so if I go back here I going to do the same so let's make a package here
[47:27] call ICC and we're going to add a
[47:34] function to or let's call it
[47:40] Ledger and let's call it balance and what we're going to do
[47:49] is yeah I mean we can do that and here we not going to have any inputs we're going to
[47:56] have call result and we going to do a call and we going to call we you
[48:10] call have
[48:20] somewhere yes so let set
[48:28] two regardless if main net or local because when we spin the the Juno
[48:35] environment we use the same same IDs the ICP Ledger
[48:43] ID is this one so yeah that's good and
[48:58] this conister should have like there is account
[49:06] balance ah there is ecc1 balance off that's interesting okay we can try that
[49:13] one so what we're going to do is here we're going to call this balance
[49:23] off and for argument what do I have
[49:32] here we use transfer AR do we have ARS for balance
[49:38] off no but it takes an account and this
[49:44] accounts come from the same create
[49:50] right right and here if we check it's an
[49:58] account so I guess that we can
[50:05] use account
[50:15] here not sure where is it
[50:29] so I restart so that my environment picks the
[50:39] types okay
[50:50] so what did I say oh account is
[50:59] isc1 so here we should have account I guess no let's try Auto Import yeah that's
[51:09] easier and we want to do a
[51:21] call so I'm not sure what we get not so here we're going to
[51:31] have I think and almost
[51:41] there so transfer AR R the I'm not it's SAR that the Reon
[51:51] balance argument right so you have
[51:58] this the is really all right so what we're going to do
[52:05] is the ARs are actually the account so
[52:10] here we can have the account there I think On's
[52:19] correct yeah you never know so let me check now where I use this fun
[52:26] function that way I can just copy paste the code right
[52:40] and right so what we're going to do is
[52:47] here we're going to do uh IC balance
[52:55] off that and Ledger ID we're going to pass this
[53:04] one but we want principal principal from text and this and
[53:13] argument we want the account and the account is the owner
[53:23] so we should create an account I don't know if there is like
[53:31] a is there any from principal and the principal we
[53:42] want to know of the the user we have in the front end so we're going to call
[53:49] that this and here we pass the account and uh
[53:56] let balance and E we're just going to trap if it doesn't work and we're going to say fail to call
[54:04] yeser okay and if it succeed we going to
[54:12] set balance of the color is and here we print the balance all right so I don't
[54:21] know if it going to work I have no idea particularly given that I have a
[54:28] compilation issue somewhere yes but yeah you never know so
[54:37] let's build okay
[54:46] so what's the issue here
[54:58] so wait
[55:08] okay t t t t a wait puff puff puff ah it's because here
[55:16] we return the EC transfer result ah okay so it can still
[55:22] be failure to call and here we can have fail it
[55:31] to get the balance I think if I get it
[55:41] right all right so we have 2 minute l so we're just going to try might not work
[55:47] might work you never know and if it doesn't work we check next week right
[56:06] all right so here I connect I'm signing in so I just going sign in
[56:19] again all right and we this
[56:31] that and it probably failed because otherwise
[56:40] I would have had a stack trees right and we don't have
[56:46] that so yeah probably F I guess we should check the function here
[56:57] and here we have the error no that was earlier oh no no that's what we have to solve fail to
[57:06] decode Zero from blah blah blah blah blah okay but yeah not too bad not too
[57:13] bad so next week what we're going to do is we going to
[57:21] fix this call there is an issue in the the serialization probably I don't take
[57:30] the right argument or something like that because I don't get value I should
[57:36] get something else looks like and then when we have the connection with The Ledger that is ready we can continue our
[57:46] uh where is the cha we can continue here and do the transfer and then we can do the top
[57:53] up and also going to have a look to that big in right yeah not too bad we move
[58:01] forward all right so thanks for having joined this call enjoy your week and
[58:11] uh yeah if you have any question also P me this week bye-bye
