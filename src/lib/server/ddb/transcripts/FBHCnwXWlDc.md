---
videoId: FBHCnwXWlDc
title: Building the ICP-to-Cycles Flow: ICP Transfer, Bookkeeping & Type Handling
streamed: Streamed live on 3 Mar 2025
url: https://www.youtube.com/watch?v=FBHCnwXWlDc
---
[0:04] hey everybody I hope you are all going well and welcome
[0:11] in this new episode of CH live
[0:17] [Music]
[0:19] um everything I touch today ends up in bugs so I hope that today's live going
[0:27] to be a bit less bumpy that my day but uh yeah let's try to to do our
[0:34] best so today we we're going to continue to develop our ICP to cycle swap with
[0:42] some serverless function and uh we're going to follow up to last episode where we had some
[0:49] remaining question and issue that we needed to solve and then we now now
[0:56] progress pting right okay so if there is no particular question as
[1:06] always you can ping me anytime uh I don't know if you remember last episode if you were here
[1:20] but we had an issue that here on the front and side I was
[1:28] trying to use Bigg in and then on the serverless
[1:37] side I was trying to decode my data but then we had some issue
[1:45] because begin we not converted and then we had some U some some some eup like actually
[1:54] we can actually try to to do that like if I redo this and set a
[2:06] begin okay if we try
[2:14] our system I think that we it will end up with an error so let's give it a
[2:22] try I connect the wallet I will swap a small amount
[2:32] all right submitted and here we have there is a
[2:40] new swap
[2:41] [Music]
[2:44] request okay maybe it's
[2:53] because two seconds yeah it's always hard to try to to radio an error
[3:01] it's maybe because I did not yet deploy it so let's try to build our
[3:08] back end and I think we added a function here
[3:20] last week to deploy locally so here I'm deploying the serverless function uh what's my
[3:28] password
[3:42] h of course um
[3:50] so ah yeah two seconds it's because I have to build the CLI
[3:57] to that's a bit particular right to eat the local
[4:05] environment yes okay that's like really particular to the to the demo we are
[4:12] deploying so here I'm
[4:22] upgrading don't know why took a snapshot so if I try again
[4:41] yeah you see here I get an error invalid number and that's
[4:51] because special TPS let's call it like that are not automatically or
[5:00] they are converted in a special form because in the data store of Juno it's a
[5:07] blob so the data is encoded on the front end before being sent to the back end and
[5:15] when you want to read in the back end you have to decode the data too and to handle special type like begin
[5:23] principal and some more on you have to encode those in a special way but no
[5:31] worries it's all on lad so on the front end side you don't
[5:38] really pay attention to it you just use big int and it's fine but then what you
[5:45] do on your backend side instead of using a number that doesn't represent a big
[5:51] int what you do is you use a dock data big in which is a type
[5:59] provided by Juno and this will wrap the big in likewise if for example
[6:07] we would have like a a principal in this request here we would do our principal that would be the name of the variable
[6:14] and here we would have like a doc data principal
[6:19] right okay and once you have R do
[6:30] H it should be possible to get it but if we want to print the value and the value
[6:38] is an object so here we have to get the value okay that should
[6:48] do super so let's upgrade
[7:07] okay and now if we redo the same thing
[7:14] oop at least I'm consistent in my in my typing
[7:20] mistake yes so you see here it work it out
[7:27] okay and I have to say that I opened recently some some some issue on
[7:37] the website if anybody is willing has the will to help
[7:45] and one thing which is interesting is having a list of all this function that we are
[7:51] using and uh there isn't such a section yet on the website you can find it at create. but it's not listed so it would
[7:59] be nice to have that and there are few other uh good first issue by the way if you interested jump
[8:08] in and uh yeah so I going to commit this
[8:26] right okay think we are good
[8:35] then last week we also
[8:44] started implementing connection with The Ledger where
[8:51] we used an IC cdk call IC cdk is
[8:58] a create provided by the foundation right and you can find all the documentation on dos blah blah
[9:07] blah and we are quering The Ledger we are using icc1 balance off which is a
[9:16] standardized way to get the balance for a particular account and the
[9:26] account is an owner a principal and a sub account in our mechanism here we don't use yet sub account so we are fun
[9:34] with just using the account so here we had something like account from the
[9:44] Coler and we requested that however here I guess we get zero
[9:53] because of course the color which is the person signed it
[10:02] here has no balance yet by the way nowhere I I I I I show a balance because I'm connecting the the
[10:11] wallet which himself has a balance right I'm connecting this wallet so maybe to test the function maybe we can try
[10:20] to just to query that
[10:27] right so actually we have two way to do
[10:34] that but let's let's start the easy way so what we canot do here is just as a try we going
[10:42] to tou the principal I guess yes so we
[10:51] will let wallet owner let's call it like that and we do a principal for
[11:01] tick and un I guess no not even it doesn't throw an
[11:09] error let me check what I did when I prepared this demo from
[11:16] text okay and then yes okay and here we're going to use
[11:25] this one all right so if I
[11:34] build I don't know why if anyone knows this answer rust Rover in on my machine
[11:42] always automatically import the inner type of CID which should not be
[11:51] used and I don't know why it does that the Auto Import I don't know if it's I don't know like see if anyone has
[12:00] the answer how to prevent this to happen I would appreciate if you ping
[12:06] me all right so here again I deploy all
[12:15] right and if everything works now when i r instead of zero we should get the
[12:23] balance of that wallet so let's try that
[12:39] okay so if you have a look here you see here now we have the balance 5 4
[12:46] 99 5 499 68 blah blah blah so indeed it works so our connection with
[12:53] the with the ledger works as expected yeah it's cool it's great that uh something work
[13:02] today cool
[13:11] so yeah in our
[13:19] flow okay here we have the flow so what we
[13:24] do and we ask the satellit to do to
[13:33] get the ICP so basically first we ask the user of the of the wallet to
[13:40] approve some ICP and then it's our satellites that will effectively get the
[13:46] money for uh itself yes
[13:56] so I mean when we going to get those ICP we going to do a
[14:05] transfer from not transfer this means that we will transfer things here from this one
[14:14] so we should have a look what are the parameter we need to do that all right
[14:23] so I'm not sure exactly where are those types I guess we installed those types so do we have
[14:32] them here transfer transfer error blah blah blah
[14:40] ah it's maybe one level up I guess yes transfer
[14:51] from so we going to need from to amount
[15:02] yeah I think it's that's a good start I have to say I never implemented that in the back end that's why I I'm I'm I'm
[15:09] kind of thinking at the same times that uh as we do right and no we don't have sub
[15:17] account okay so two I suggest that we say we
[15:26] transfer the ICP to the satellites because it's the satellites that will do the top up why not could have I could
[15:35] have said that as send them to my hor
[15:43] pocket H it's maybe not too bad because then yeah doesn't matter we can we can
[15:53] always final that but we need the from and the from
[15:59] [Music]
[16:01] is the owner of the wallet so instead
[16:08] of having ear art coded we kind of need to know this in the payload of the
[16:16] request right so this means that here when you get
[16:24] when we get a status with the ICP amount we also need need to
[16:31] know uh let's call it one wallet owner it's not a too bad name actually yeah all right oh why did that close
[16:39] everything anyway dock principal and we add the same time for our front
[16:47] end so in our front end here we also going to
[16:54] have the wallet owner which going to be a principal inal
[17:03] okay yes okay
[17:12] and so that's going to be no from account we know amount we
[17:19] have fee we can calculate that I think we don't have a memo and created at I'm
[17:27] not sure we need that Shield let's try without okay
[17:35] so on the front end side now I've got an issue here because when I
[17:42] submit when the front end here where we are here going to save the request it
[17:49] needs to pass that new wallet owner things so here we going to add the wallet owner
[17:59] let's go that which is a principal right here we put the wet
[18:10] owner okay then where is that that's called here
[18:18] and here do we have already it we
[18:21] [Music]
[18:23] have we have the wallet we have the ICC account and
[18:31] and the ICC account
[18:39] is so we approve our satellites to do the
[18:45] transfer and the account here is our okay so instead of that here
[18:55] we're going to do and here I will just take the owner okay
[19:06] so we're going to do owner
[19:15] owner okay and here we can just
[19:23] pass account all right so
[19:31] now when I make a request the wallet owner will be saved
[19:39] and and uh yeah it's not too bad
[19:45] so let's build here types
[19:59] one so I'm going to deploy the back end right and
[20:08] here we go to the test but I will also open
[20:15] the console so that we can have visually see what it looks like ah but I'm stupid I
[20:24] need to go locally and the console on run right now so I just going to start
[20:33] it all right so all
[20:45] right okay okay we are set
[20:55] so hey Mo hi everybody just seeing your message now all right
[21:02] so t t we connect the wallet and I make a
[21:09] request okay and let's see if it works okay so now if I go to the data
[21:18] store in the request I should have a new entry so we're going to filter or sort
[21:27] by C at yes and you see here we
[21:38] have oh that's interesting we don't have the ICP amount oh maybe it's just a
[21:49] display that should not be a string but yeah we have the amount and our wallet
[21:54] [Music]
[21:56] owner and I think it's correct right yeah that's the one and now if we
[22:05] check what we add here we have no
[22:07] [Music]
[22:09] error but we don't use that yet so here we're going to
[22:16] do we have the data so here this there is a new request
[22:23] sub from for and here we're going to do data do
[22:35] wallet own to text ah value not to text I guess yes
[22:45] and here going we have a
[22:52] principal there all right okay so now we don't have a
[22:58] constant anymore and if we redo the same thing I should
[23:12] see all right
[23:22] so okay okay okay so let's try again t
[23:32] t a bit
[23:45] fast ah yeah it worked out oh sorry
[23:52] apologies uh so there is a new slap swap coming from for the value so that's not too bad
[24:02] that's not too bad so I think we can save that
[24:11] so pass pass yeah owner from front end to back
[24:18] end okay all right so
[24:40] okay if let uh what do that
[24:46] for if balance do is know I think it's a result
[24:55] right yeah so if bance dot is none ah
[25:03] no a result all right
[25:12] so it's a result at
[25:18] least so if let
[25:28] if we don't have one no let's do one
[25:38] more something is funky in my uh in my in my chain of uh of command here
[25:46] because here I should not have Okay so because I still want to keep that um
[25:55] that check I think it's interesting to even though we have an approve to not go
[26:02] straight like maybe we can do later but you know like having something
[26:10] like if balance is smaller than
[26:18] ICP amount then we already know that we cannot do anything
[26:28] but yeah we can do that later so let's try
[26:38] to implement the transfer from so here we're going to have
[26:45] a I'm just going to copy that to get started so we're going to have a nice CRC transfer
[26:53] from okay and what did we say
[27:02] we want to transfer from an account so Ledger ID of course from
[27:10] account okay and we also want the amount we say
[27:17] ICP yeah ICP amount which
[27:24] is I don't remember but let's see where was the time
[27:32] Ty so let's take let's the ARs
[27:40] here all right so what do we say ah not okay so
[27:47] amount is the ICP amount okay from that's our from account
[27:58] two that's ourself we says so let's
[28:08] create a two account where we says that the destination
[28:18] is the satellite so the IDE of the satellite as the owner why
[28:26] not okay to account what do we have now I'm not sure
[28:34] of this SP we're going to have to check out I'm going to have to check but for now and for testing purpose we're going
[28:42] to go full n
[28:48] okay and then we're going to do this but that's not going to be an
[28:56] icc1 balance off that will be a transfer from
[29:03] so oh once again that ler ID I think every time I say that I
[29:10] forget what's the what's the id ah here
[29:22] so IC transfer from
[29:30] it's quite a complicated anwers I guess we have a type then
[29:39] somewhere create so let's search the those types
[29:51] here where is the link oh okay so
[29:59] so let's search the code of the foundation then and I want to search for transfer
[30:15] from looks like it's always the same okay so let's do something like
[30:24] that no one send not what we are looking to
[30:38] do is there not a better example
[30:59] you don't tell me there is no result type error
[31:07] yeah where
[31:17] is so
[31:28] all right do we have that in
[31:39] noisy ah thank you all right so as a
[31:49] result we get okay is a not transfer error
[31:59] okay so where was
[32:08] I so here I should pass the
[32:21] ax here I should pass this and here I should have a another
[32:29] again probably probably not let's
[32:37] see let's try I mean EUR um okay so we say that so here we going
[32:47] to do just push this the same stuff so
[32:54] ICC transfer from and here what do we have we have The
[33:01] Ledger the from account from account is this
[33:07] one yes I can R name it from from account
[33:17] right you scream if I do something wrong and the amount
[33:23] is this one
[33:35] but or do
[33:43] I does that work or it's a try
[33:56] from you okay so fail it to
[34:03] call EC ledger balance
[34:11] ofc transfer from and fail it to execute the
[34:19] transfer from Yo
[34:25] result and here let's pass the result result of the transfer
[34:36] from E and maybe it
[34:50] works okay so oh do I pass that not
[35:06] every time I forget how to do that
[35:14] from all right
[35:21] yeah I do this stuff but I mean it's probably going to need a round of review of security before I go live right I
[35:29] just do a from but yeah generally speaking when you convert number it's better to be sure that there is not like
[35:38] I don't know like you introduce 1,000 and then it's 1 million or something like that can be quite
[35:45] quite a difference right even if even if it's CED by the approval anyway
[36:07] all right so let's see if it's scream or what it says
[36:34] okay that's where there was an error I
[36:43] guess but
[36:56] okay and what I did I
[37:03] no no stock Trace nothing what did I do ah it's because I trap I guess so if we
[37:10] go to the console in the function yeah that's right now there is
[37:17] a new swap here we have it
[37:24] so to Z
[37:27] [Music]
[37:29] yeah of course so that means
[37:39] that so good things is it that work but this type e is
[37:47] wrong to blah from table blah blah
[37:55] so again if you know or if you have an example
[38:02] just ping me because I never implemented a transfer from in the back
[38:12] end really come
[38:25] on so
[38:39] Ah that's probably the reason so let's try again so that should be this this
[38:48] one yeah there you see here
[38:58] I don't know who cyer bubble that's cool so
[39:07] let's try again
[39:29] no I should stop making snapshot every time um I
[39:47] connect oh yeah it's a bit weird but insufficient
[39:55] allowance okay we are coming somewhere right oh
[40:04] yeah it's because there are fees so I
[40:13] guess like if if I ask for this
[40:30] set so I can actually I can
[40:39] actually transfer this minus the fees right
[40:47] so either we take a bit less or we ask for a bit more so
[40:58] just let's not think too much here so what we're going to do is here user
[41:06] amount user amount approve and request I have nowhere the
[41:12] fees really funny so assert okay
[41:27] fee we use the transfer fee so just to make like super simple stuff what we're
[41:34] going to do is here user amount is a string and here when we valid that we
[41:42] have the Fe so what we going to do is
[41:52] Ion cover amount plus v which is good I guess I'm not sure
[42:02] actually it's kind of weird I'm not
[42:09] sure maybe maybe I'm I'm I'm I'm telling maybe maybe it's not
[42:19] correct what I'm saying so let's just have a try let smaller amount just call it like
[42:28] that and we're going to do
[42:38] this okay and here we do that just to to try
[43:02] it's interesting it's it's a bit new Tory because I always take care of implementing front end and stuff but I
[43:09] never implemented that swap features with approve and transfer from in one of my own projects
[43:17] so yeah I hope the stream remains relatively interesting despite me having
[43:24] to to go through this iteration but at least for me it's
[43:35] interesting once again I've been signing off
[43:42] here right so we did not change that right
[43:53] but yeah that's that's the reason you see here we have result of the transfer
[44:00] was okay so we should yeah I did not pay attention but here
[44:08] wasn't let's try with uh so 63 so here let's
[44:17] request 63 and that should
[44:27] yeah you know it's it's hard to right so I
[44:38] approve right and if we yeah it works it out you see here the balance went
[44:45] down so so indeed it works out and we're
[44:53] going to have a look at that and just just to know what we are doing a bit it's
[45:03] like we see that the owner wallet went down but we do not
[45:10] see that's the wallet wallet the wallet owner we did not see
[45:19] the destination going up so what we can do is oh man I should really have a c iner
[45:27] function because that that starts to be reable so here we're going to call it satellite balance
[45:36] okay and here we're going to ask the balance
[45:49] yeah a bit of clean up from
[46:05] to maybe it's a bit so cleaner
[46:13] to so that in the color I can use those without caring too
[46:20] much yeah doesn't matter and here we're going to also
[46:30] oh nice I would have expected it to to complain here interesting
[46:42] so so here we want the balance of the destination
[46:51] account and we're going to print this is not the
[47:01] balance of the satellite
[47:16] yes clean up
[47:32] all right so let's close this refresh that to the
[47:42] connection and here we're going to ask for
[47:49] 0.9 right
[47:57] and yeah you see it ined mm yeah not too
[48:09] bad okay so we are almost good for today the only things I think we should do is
[48:16] like in in the process that we are implementing is oh it's going to be a bit short
[48:26] oh we have time let me think two seconds and I
[48:38] explain what we need to do or maybe just had to do and we do
[48:45] that next week
[48:53] so let's add some things that I might do this week or we might just do next week
[49:07] so one um I clean up this uh story
[49:13] of including the amount of the fees within the allowed amount right
[49:31] okay and one things that is missing here
[49:37] is all right so now here we have transferred money from The Ledger
[49:44] to the satellite but I mean the person that has the satellite have send sorry the person that have the wallet have
[49:53] sent money to the satellites but has nothing in return right now right so it just like yeah give me your money
[50:02] basically and on one end we want to really implement the swap on the
[50:10] other we also want to keep track of the things because if that person complain and
[50:17] says yeah I mean they can show that they have a proof that look this happened on The Ledger
[50:26] that's aded blah blah blah but on our end we we probably have some sort of bookkeeping when we say okay there was a
[50:34] request we transfer amount now we did the swap it failed it succeeded and so on and so on
[50:41] so so I think it here it's good to
[50:48] update some sort of status bookkeeping to to to keep track back of
[50:58] the request and transfer and when that is done we
[51:07] effectively going to implement
[51:16] swap effectively many yeah and finally I'm not sure we can manage to do that
[51:24] everything next week but finally we also update again some sort of
[51:32] status because we want to save if it succeeded or if error
[51:40] right and at this point we're going to be fine and
[51:49] uh yeah clean includ and here maybe I will add also
[52:00] clean up code because like it's lots of duplication
[52:08] with the map error blah blah blah it's all the time the same thing it's a bit annoying so it's it would be probably a bit more readable if I would have just
[52:16] one line for each uh each request y all
[52:25] right yeah given the the number of bug I fa it
[52:31] today I think it didn't work that badly so we had a look
[52:38] on how to handle types like begin and principal on Juno then we played a bit with the
[52:47] balance to get the balance of the wallet and so on we passed more information and then we implemented that transfer
[52:54] from where we Act send
[53:01] ICP from the ler to the satellite so if I take this one we
[53:13] are here now right and uh yeah we close to the to the
[53:22] completion so as always if you have question ping me any any
[53:28] time and uh enjoy your week bye-bye
