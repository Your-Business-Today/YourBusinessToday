---
videoId: vU0paHs4aS4
title: Juno Live 2
streamed: Streamed live on 15 Jul 2024
url: https://www.youtube.com/watch?v=vU0paHs4aS4
---
[0:00] all right hi everybody I hope everyone is doing
[0:08] fine um welcome to this new edition or
[0:16] actually the second edition of Juno live and uh yeah so let's try to
[0:24] continue what we started last week so just as a reminder what we were
[0:30] doing we were working on this suggestion that son had on a on a on
[0:39] GitHub the idea is that we find a way to generate Json data for
[0:47] our data in the back end so that we have like an easy way to fetch those at run time right and
[0:57] um last week I going to zoom in my editor
[1:05] here I hope that's appropriate if you watch the stream in a in a on your
[1:13] mobile so what we where we stand last week is that we we have initiated our uh
[1:22] serverless function we were reading the the data that we
[1:28] were uh um persisting from the from the front end we were decoding those and we
[1:36] were also saving that back after having changed their their their state but
[1:44] maybe we we just give it a try that's going to be easier so I'm going to start dock because we were developing locally
[1:53] right super so what we had
[1:59] so going to start like a zoomed view so I
[2:13] was here I start the local replica right as always if you have question you
[2:23] scream okie dokie and what I going to do because I've made some experiment this weekend to prepare the call I just going
[2:31] to rebuild the current status of the of the of our serverless function so I'm sure that we have them
[2:39] installed super and now I start the front
[2:48] end so where did we we we had our sample admin
[2:56] view we can sign in and you see have made on
[3:06] test if we save a data here you see we see let's go and that's because in our serverless
[3:15] function we start with let's go and then here i' I've written hello word so if I
[3:24] refresh I should have hello word checked yeah you see we have it here because I
[3:30] added this and then we save but that's not exactly what we want to achieve what
[3:38] we want to achieve is actually generate a Json data for that that we
[3:45] expose through HTTP so we defined various steps we can do
[3:55] and we concluded last week that there were some function that were missing and have now added this
[4:02] function in the sense that if we go to the dependency of our
[4:09] smart contract here I've created a new function that I've publish in a patch of the library
[4:17] that is used by the satellites I gen what I generally do is like I generate patch for the the the library until
[4:26] there is like a version and then when there is a version of Juno we have the the effective version
[4:35] that gets uh released and I also had to add a new utility that we're going to use and I
[4:44] also had to make a small change storage because right that's that's kind of
[4:52] recent but there is a new library or new crate for us which is the storage which extrap that's all
[5:01] the storage web capabilities of the of of of a satellite
[5:09] because a satellite gives this asset on the web but as recently if you go to console.
[5:18] Juno build all the assets comes also from from a smart contracts and that use the same technology that's why I extracted all the codes from a
[5:26] satellites to put it in a library and then the console and the satellites use the same same same same crate so
[5:34] potentially that's kind of really really neat for the Future Okay do key
[5:42] so what we want to do now
[5:51] seeing we want to make this available as a just
[6:00] file on on the web and for remember in a note we have like a text the text that I'm entering and an URL which we don't
[6:08] use here but doesn't matter so what we want to do is here we have like a a rust struct and object so what the first
[6:17] things we want to do is transform that object into uh string that we can expose on the
[6:27] web to do so got a newable and here there is like a
[6:33] new H it's encode actually encode do to string that's a new function that I've built this
[6:42] weekend and we paste the note that should be like this and we
[6:49] just going to as a first step we're going to print that out to the console all right
[6:57] so format
[7:04] Jon here we print that Json right so let me
[7:16] build okay here it should upgrade okay so if now if I had like
[7:26] a these a test if everything goes well you see here we have the Json
[7:34] okay so that means that thanks to this new functionality that comes from job
[7:44] utils that's a that's a creates you can find.
[7:50] creates. iio you see here you have all the creates that are provided by Juno and here you have that utils one
[7:59] dated two two days ago you see I told you I did it that Saturday and thanks to that we can we can transform into a Json
[8:09] okay so we have the the Json so what we need
[8:16] to do now is push that somewhere so that it gets fetched on the web so to do so
[8:26] we're going to use a new function that I have also added this weekend which is called s asset on so it's a new function
[8:35] but technically in the satellit nothing change it's kind of like I I added a utility that use existing
[8:44] function so let's check what does that things need so here that's the Json fure we're going to need some heads and we
[8:52] also going to need an asset key so let's start with the asset key I command that
[8:58] that way I can build so we need a key okay so what do we have in a
[9:09] key in a key we have the name which is the name of the file so in our case it doesn't matter really since since we are
[9:16] generating it on the fly so let's just call it I don't know
[9:23] like like notes Json doesn't matter then we
[9:31] need full pass so you know that also the full pass from from from the JavaScript library if you use
[9:38] it it's it's yeah it's honestly it's a it's not a good name if if I would be
[9:47] like one year earlier I would probably use another name but it's just the name I came with when I when when I started
[9:54] Juno and it's too late to change it so so so that's basically the the the rest of the URL is like if you go to for
[10:04] example Juno ear the Full Pass would be SL do/ intro and if you go HTML so the
[10:10] Full Pass is SL do inro index.html all right I don't know yeah is
[10:18] probably I would probably be more in French we we say sometimes that you are
[10:24] always clever afterwards so yeah so let's call it full pass here and you
[10:33] see that Full Pass is is is not just the file name it's also the The Collection so here we're going to need the
[10:43] collection and then we're going to have for example nodes.
[10:48] Json and yeah so we need a collection here so that means
[10:55] that to to develop local no we need a collection to save doors so I head up to my
[11:03] um where is it Juno de config and we already have not images but that data
[11:11] store we want oh no that's a storage one but I don't want to save that IM me m given that it's it's really particular
[11:20] so oh uh yeah let's do that we create a new collection that we're going to name notes
[11:29] manage manage and the stab memory permission and here if everything goes fine the the the dev only should should
[11:38] notice that the file change I think yeah you see and it applies that so I I to to
[11:46] not stress too much the the the the image I I've said like 30 seconds it means like every 30 seconds it checks if
[11:54] there is a change in the config and if there is a config then it updates yeah
[12:02] so all right so we want notes so since we want to have notes as a collection
[12:09] then that that's that's not like a really really Endy name so what I suggest that we do is that we actually
[12:18] name the the key and we generate each time a no Json so and here I will pass
[12:25] the key that that way we have it and here here let's call it so we going to do a format
[12:35] here and here we going to do key. Json okay
[12:44] so just as a reminder when you are in your hook you get a context and that context contains various information
[12:52] like the color the original color of the of the not the color of the ook but the color of the original end point that was
[13:00] triggered on the satellite and then in the do context you get the collection you get the key which is what we we're
[13:08] going to use and in the data you get the data before it was changed and the data after it was changed but here in our
[13:17] case we're going to use the key and because I want to be a bit so let's
[13:27] call it name doesn't matter like this so here we going to
[13:35] use name yeah and I don't need that I guess and I
[13:42] don't need that and here we're going to do a format that way I I just use for consistency I'm going to use the same
[13:52] uh what did I say yeah so slash not slash name name
[14:00] Json okay so here we can have the name all right and uh yeah
[14:10] so by the way I hope that my mic works this week because last week we had issue with the mic you but no one has said
[14:17] anything so I guess it works out so uh we have the full pass no we need a token
[14:26] um we don't need one here just just as a reminder so the token is like it's adding a
[14:34] um a query param that that makes the file kind of private
[14:41] in the sense that only those that knew the the token query param can access the
[14:47] file for example let's say here we would have a Json file so that's public but if I had the token it
[14:56] means that only that those who know the particular token can download it so that if I would do that I would not be
[15:04] able to see the file okay okay and then we need a
[15:11] collection because why not and our collection is notes so let's do
[15:19] that notes like this and here I'm going to do
[15:28] that that way have two and E we're going to do collection and by the way there is
[15:35] the checks so what why why do I need the collection here and there then there is a check that when I upload an asset the
[15:44] the full pass through start with the name of the collection this is to
[15:51] avoid the storage to be used to push stuff in the in the route because that
[15:57] will conflict with the dep that you host in the same uh same storage uh where do we where where we
[16:06] collection a owner so now we we need to to Define who's the owner of that
[16:14] file and given that we are generating it for a serverless function I
[16:20] think a good owner is the Smart contracts itself and ID is the ID of the
[16:27] canister so that's a function that comes from the iccd
[16:35] key and there is one last one which is description so we don't use that here
[16:42] description is a field that you can use to add some more uh some more information so it can be either some
[16:50] more information sorry or you can also use that that field to add some
[16:58] data that are useful for you when you do a a search because when you search you can apply regx on the key but you can
[17:06] also apply yourex on the description so typically for example if you want to
[17:14] to to use hashtags maybe you you can use that that description field to as hello
[17:21] super blah blah blah that that's that's kind of only way to to do that but here we don't have this
[17:29] all right so I got the key I got the Json I
[17:36] need uh the headers right um and for that the do I have like
[17:45] the Shelf somewhere here or do I have to I don't have
[17:51] that okay so
[18:00] I'm lazy so I just going to I just going to have a look quickly where have already done that
[18:09] that way I don't have to reinvent the wheel okay so here we going to create
[18:18] some headers okay and here that will be
[18:26] application. Json right so there are two types of of header on
[18:35] the on the on Juno you can apply the header with your config configuration and then those header are applied up to
[18:43] any assets well depends of the reex you use or you can Define Eder each time you
[18:50] you you upload a file and here just for for it's it's ND because I don't have like the CLI and so on I just going to
[18:59] set the all right so finally we need to pass the
[19:06] key the content and the headers and
[19:19] everything and E I just going to Bubble the the errors because I don't care that much about the user experience and if
[19:27] the errors is bub Le and just goes away right okay so I
[19:42] print going to print here the name
[19:49] okay and blah blah blah blah blah all right ah doesn't sound too bad I think
[19:59] yeah of course that was too beautiful to be true um okay
[20:08] so clone here I'm not sure it's there actually
[20:19] but let name move occurs because name type string which does not the TR
[20:26] copy okay okay so let's do that that was not
[20:40] that not my
[20:49] day value bed yeah it's always a bit stressful for
[20:57] me to do rest in in life coding because that's not my my my my main skills never
[21:03] nevertheless so ah I know uh
[21:15] yeah still have one name
[21:24] name no
[21:38] um Mo because name doopy okay
[21:46] here okay and value moved
[21:54] here right so and not going to lose too much too much time here
[22:02] because I think we are
[22:11] good so let me
[22:22] just ah I'm done name do clone here I just
[22:29] I just had to read the the error message you know all right sorry for that okay
[22:36] so Bim bom boom yeah so so the issue is like you in
[22:46] R you you cannot borrow multiple time the the same same same same resources it checks that you that you have only one
[22:55] one access to it and yeah I've B put my code here but here it's not a
[23:05] reference it's really like I want a copy of the value and that's why I clone it and that way this one is unique and
[23:12] this one is unique and it's not like two times the same reference all right
[23:21] so what we going to do test test Super Test
[23:29] all right so if it works well here I should have let's go here that's already done and here you see I got the Json
[23:38] that's this output here with the name that's the Json file right and that's
[23:47] what I should get as Json so now we are uploading to nodes slash name
[23:56] so if I I go to my browser so look um I need the satellite
[24:05] ID which is here so satellite id. loal host
[24:14] dot okay that's the port of the local development and here technically if I
[24:22] enter notes and where is the key
[24:30] ke here I should get a Json
[24:40] file yeah like the it's the small thing that makes me really happy so here it's going to be better
[24:47] formatted so we see that work it out so now every time
[24:56] we enter a entry it's the same thing that is done blah blah blah and then we got a new
[25:09] entry etc etc cool now yeah I
[25:16] mean um yeah I don't know you but I'm really happy with that already so I
[25:23] going to commit that just going to format my code so
[25:32] that so here we added new collection
[25:40] [Music]
[25:43] not and E
[25:54] we what we did so let's say that
[26:01] we created a Json give a name file a collection we created an asset key for this information some headers and then
[26:10] we put everything in the in the in the satellite so here it's like
[26:16] upload Json file for each
[26:22] entry and before we continue I can maybe show you
[26:30] something so exactly that's the feeling
[26:40] so yeah I just thought maybe it's interesting to know under the Ood or it works so that function that we use set
[26:49] set a set does the follow me it gets the the the the rules for the collection
[26:59] so you know like here we have defined manage and manage so it get those
[27:06] rules then it checks if there is already an assets for that file and if an asset what already
[27:15] uploaded it going to check if based on this rules the Coler has the
[27:23] right to to update those and given that it's just a function for the for the for the serverless function it basically use
[27:32] the ID of of of the the smart contract to to to perform that and then if everything is all right
[27:41] it goes further it create a new Mt asset and so an asset is the entity that is
[27:49] saved and first it upload the chunks for the bytes like for the content of the Json
[27:57] and when everything is uh is is persisted it basically save a reference
[28:04] to that so that we can retrieve the the file and finally it updates the certificate so that we are able to
[28:14] to query that Json file with the security without the need to use row so that means that we know that this is
[28:23] securely saved on the blockchain and what's interesting here is that you see that I've use
[28:32] no compression because right now it's maybe for for for just for the for the sake of
[28:40] Simplicity I I just use the compression for example there is no jzip or or or other compression mechanism so in
[28:49] the future if anyone want to use that that function uh where was I that function set onler and ear pass some
[28:58] some compression let's say jzip you know that file is jzip head
[29:05] just just tell me then we we extend it because the the satellite support identity which
[29:13] is the the term for no compression in in web and also JZ compress the flat and
[29:22] be all right so that stuff is cool but
[29:30] but I mean now I have to go to my uh to my terminal to
[29:36] see what key was uh was um generated so it would be nice also to
[29:44] retrieve the list of skis easily
[29:51] right so maybe we can we can publish another Json file that contain the list
[29:59] of the other Json file you if you know what I mean so that would be
[30:06] that yeah I really do like just go I just go for it but otherwise I I would I would
[30:13] create function so on so what we can do is like list Json
[30:22] asset right and to transform the list into a Json
[30:31] string and three do the same stuff here that would be that would be kind of
[30:43] cool actually let's let's make a module because I'm tense when there is so much
[30:49] uh so much so not okay so here I added a new module so here we going to make
[31:00] public function generate list of
[31:07] assets why not okay and here we're going to call that a the
[31:16] end okay right
[31:21] so we need to get the list of files so I think I also made
[31:31] that added that to the to the patch this weekend there should be a list
[31:41] assets list asset store you see so let's result I have no idea what's in
[31:51] it okay so what do we need to pass we need to pass the color so color is
[31:58] ourself the smart contract The Collection so okay I'm going to that's not really beautiful but
[32:08] let's make a duplicate what
[32:13] o yes and then we need to pass the list params
[32:20] okay so
[32:23] [Music]
[32:34] okay that's dumb it's not exposed okay I going to do if was
[32:42] exposed and we I we going to correct that afterwards so we have a matcher and we want we want to to list everything so
[32:51] we're just going to go with the flow and we're going to go like give me
[33:02] everything okay and that's a bit dumb
[33:10] so here I'm going to do params that's not going to compile for sure okay
[33:19] and you see this one gives also potential error so what
[33:26] we do here is we're going to Bubble the potential
[33:32] error so here I bubble the errors and I return okay at the end that everything
[33:40] is works fine and here I also bubble the error as previously I don't care about the uix
[33:48] here so if there is an error there is an error okay
[33:55] so we're going to come back to the so here we have the the the list now okay if I check here you know it's the
[34:05] same as when you use the the the the JavaScript library and that's
[34:15] what interests us it's the items so what we going to do is
[34:25] again we're going to encode the
[34:33] result itms okay
[34:40] interesting oh you see it's good I'm really happy for that Ser because that's two stuff that we need to
[34:49] add in in Juno so given that we still have a bit of time I think that we we go off of of of of
[34:58] of the the grid and we quickly do those things so here I'm in Juno on Main so what do we need we need to
[35:07] expose o list so list
[35:16] baram Ah that's from sh types
[35:22] actually actually
[35:32] this says it's not too bad so
[35:40] here okay so I've added the dependency and
[35:48] now here oh you see I was able to to um to fge those which is nice now the issue we
[35:58] have is that the assets ah yeah yeah no but
[36:05] that's actually a good things we get asset no content but here in those assets we have the key the
[36:14] encodings the the which is like the content you know or reference to the content when it was created when when it
[36:22] was updated and a version but what's interesting for us is just the key and moreover in the key we are just
[36:30] interested in the full pass
[36:37] so like we want a Json so what we want to to the Json we
[36:46] want to expose is basically if I would do like a like a
[36:55] quick what we probably want to to
[37:00] to to to expose is let's say that
[37:12] o for example as a starter you know we we just want a a Json object that contains the list of of of things
[37:21] so what we need to do is to map that to that Json
[37:30] so let that's going to be
[37:37] just let list of keys which
[37:44] is f of string right and to do that we going to do oh I'm bad at rest so it's
[37:54] going to be result do items Dot eer and
[38:02] map and here we have the item
[38:10] okay which is a key and a set no content so there is
[38:18] probably a better way to iterate to just have the keys but I don't have right now that in mind so here we can do
[38:27] that's the asset right and here we can do asset dot key do Full Pass do
[38:39] clone right what's the error ah do
[38:46] collect and here now I can do that so let me format and and we show
[38:54] that so what we did is I take the results in the results I took all the items and I say I want an iterator on
[39:02] those items and then I do a map and it's like it's like doing object.
[39:10] entries in JavaScript so you get the key and the value so we are just interested in the value and in the value I know
[39:18] that I want key Full Pass and then I clone it and I collect it so that I
[39:25] transform it to a vector and then here I do a Json object
[39:32] okay and now to update the file that's going to be the same M jumbo at before so I just going
[39:40] to yeah that's going to be the exact M jumbo so I'm not sure I want to make we're going to make a function
[39:50] because I don't want to repeat the code so we need
[39:59] this so here we're going to make a function uh insert or upload let's make insert a
[40:08] set okay maybe a function here okay and what do we want
[40:16] we want the name is that a string I think so and the Json which
[40:25] is this one this one so blah blah blah print blah blah blah collection blah
[40:32] blah asset key BL puff okay okay okay and here and here it just Wars me because
[40:40] it's a duplicate ah because here you see I bubble the
[40:53] error oh no without semicolon it
[41:00] just means so for those that are not familiar to to rust like when you have the the last colum the last line in a
[41:09] function so this is the same as that yeah yeah I say that but yeah really
[41:18] like H is not my my my my main things anyway so here we have an insert set so
[41:25] here I should be able to do name and uh what was the second param
[41:34] the Jon object object ah not that's a string okay
[41:45] string Jon all right and here we do that and I can okay and then here if we go in
[41:54] our function params result list Json so here
[42:06] technically we going I need a name so let's call it
[42:13] uh not. Json right I don't need don't know what I
[42:23] did okay oh all
[42:29] right uh let's see
[42:39] incredible okay so let's try yeah and let's see if it works if not we we might have to to to De so now
[42:49] if list okay
[42:59] okay sounds good so we have generate we have generated a new
[43:09] entry right superly checked and because there were already two other entry no we have generated an
[43:18] array with three entry so if we take that one here we should have notes. Json
[43:29] taada so cool yeah that's cool H all right so I
[43:39] uh I'm maybe going to summarize and commit what we got so because I think that's that's
[43:47] basically the the solution so let me here so what we did first or not first but after I noticed
[43:56] that some times we're missing we added that Library here junob shared because sometimes we're
[44:05] missing goob chair is a library used by all the smart
[44:14] contracts of Juno where I basically put all the stuff that I USS everywhere I
[44:21] don't have a better better explanation you know like you're going to find stuff like assertion
[44:27] which maybe no one use or old the you know like when you go in your
[44:35] um in the in the console and here for example you you see
[44:41] the the memory so that comes from here because that memory here you have is on your satellites but you also have it on
[44:49] your mission control and so on then you have some controller tools some tools to convert this
[44:57] and interact with the IC blah blah blah blah blah blah but you also have types and that's the list where we find our
[45:04] list params because that's types that are used everywhere for example that
[45:11] list params is used in the satellites but I
[45:17] bet yeah it's also used in the storage crate and so
[45:24] on then we created a new module and we added a
[45:31] function generate list because which we can basically oopa
[45:39] which we can by the way rename generate list of notes which do the
[45:47] following one search for all
[45:54] noes in the collection well not we don't pass any params because we
[46:03] want everything then we get the list and
[46:11] here we map the list of items to their pass because we just want to
[46:20] have a list of of this full pass and then we converted back the Json to
[46:33] string map results to the Full Pass which is the
[46:41] information we are interested
[46:47] in convert the list to Jon string
[46:57] and here and finally here we insert the
[47:08] Json in the memory of the smart contract expose
[47:17] the content on the web and what we did also is we we took
[47:23] that function that was previously here Cod coded we SE and we extracted a function where we pass the name and just
[47:31] Json and here we generate the key the headers and we set
[47:39] and yeah that's that's that's very good so fit uh what was that that
[47:53] was um
[47:57] [Music]
[48:00] not. Json
[48:02] [Music]
[48:04] so all right and blah blah
[48:12] blah clean up s a bit okay
[48:27] [Music]
[48:31] and I think that's good to to be match in the in the list of
[48:38] sample
[48:49] so I just going to see if in the other repository we had the ri yes
[48:58] so do we have ay here yes but it's not what we need
[49:09] so so it's juston a simple a simple an
[49:18] example that showcas is all to generate Json
[49:29] in blockchain this is cool function on June so here blah blah blah first Json NP local development npm
[49:39] to develop the backend function you know star yeah it's it's really rough on the edges but we do
[49:46] right okay go simple description
[49:59] and uh here do we need something no
[50:17] okay okay yeah that's a wrap so if you want to try it out I've added it in the Juno
[50:27] build examples repo if you come here you have the
[50:33] rest folder and here we have Json so
[50:40] here we have developed an
[50:47] example of how to solve this with server
[50:53] this function in junal live one and two
[50:59] the results are available in okay
[51:08] um one one things to note is that works fine but there are some limitation in in that things because here we
[51:17] just we we don't do much work so if it's small data set it works but for example
[51:23] here we are introducing like a we have introduced a a
[51:32] list so here I list everything in that collection and then we we we do a collect so that means that this counts
[51:41] like a search on everything and then we filter again and then we we do the Json so if you would do that like in a
[51:50] productive application you probably would need to do some metrics to see where are the limits because I rather think it's like more for a small data
[51:59] set that like a data set that going to contains one millions of
[52:05] three all right yeah basically it so I don't know if anyone has
[52:14] [Music]
[52:20] question if no though that was a wrap for the second Journal
[52:29] live for the next uh Edition as always feel free to ping me with your
[52:36] IDs um what I have in mind is actually would like to to try to to build a small
[52:45] app where we ultimately use serverless function to send notification so the ID
[52:52] will have to have like a small app and then use serverless function or yeah not necessarily sayess
[52:59] function maybe have like a um some function somewhere that that craws also
[53:06] the the back end so that securely and and then transmit the information per email yeah the the idea would be that to
[53:15] have like one D where uh where we had some kind of uh real time
[53:20] notification but again if anyone have more question about the example we have buil I'm happy to dig
[53:29] deeper otherwise yeah thanks for joining and
[53:38] uh schedu function is it fible
[53:42] [Music]
[53:43] um so is it technically possible is it supported right now now but yes you can
[53:51] on the on the IC so the I can show you even the serverless function
[54:00] s are just a scheduled function with a zero timer so if we where do I have that
[54:10] something o something yeah no not this
[54:20] one you see
[54:23] [Music]
[54:25] here no where do I have
[54:41] that here you see it's set timer that's a function that comes from the IC
[54:47] cdk set function and I just pass zero so they differ it but you can pass a number of Nan and basically say in so much S start.
[55:00] command and uh it's used in in in few pces already in the code um you know
[55:07] there is that um that canister that sends um I don't know like every every every hour a message if if you if you
[55:17] have two little Cycles left and that's use a set timer too so you see here it's
[55:24] like so when when I when you install that that smart contract it start that job and every
[55:33] hour it it build the crown it it collects the data
[55:43] maybe yeah so you cannot send the the
[55:50] email on on the IC itself there is not an IP to send email but you can you can call a web to provider that send the email
[55:59] for you so we we can do that so that would be an HTTP out call so either either you have like a a
[56:08] job that periodically checks if he should send email or you do the other way around like just like a push or pull
[56:17] basically yeah all right so yeah sounds good so yeah maybe we can I'm not sure we're going to do the crown next week but maybe we can first try to build like
[56:26] a like a small apps that that that do something and then afterwards we we
[56:32] build that uh that uh email stuff yeah I guess you can use HTTP
[56:41] codes the only thing is like HTTP out calls you need basically when you do
[56:48] an I'm going to explain that in other there are some limitation it works well but uh yeah let's let's tackle that in a
[56:55] in another one all right okay
[57:03] so thanks everybody for attending uh I hope you had it was a nice session I'm happy that it works smoothly and uh
[57:12] enjoy your week and uh see you next week bye-bye
