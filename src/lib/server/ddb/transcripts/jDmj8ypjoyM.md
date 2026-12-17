---
videoId: jDmj8ypjoyM
title: Juno Live 9 - Special Edition
streamed: Streamed live on 9 Sept 2024
url: https://www.youtube.com/watch?v=jDmj8ypjoyM
---
[0:01] Hello everybody welcome to this new episode of chinol
[0:08] Live direct from rainy Z and my kitchen I hope everything and everyone
[0:18] is all right and um yeah today we going to have
[0:25] a bit like a special episode assuming someone is watching the Stream and
[0:32] um yeah so as you may know I'm planning
[0:41] to propose a SNS or general or to turn
[0:50] General um yeah
[0:57] so if I can shorten why
[1:05] um the ecosystem on the platform J know is providing code and smart contracts and
[1:13] tools for developers and why of course I guess most people I hope
[1:21] trust me when when when I deliver code um I think it will be it will string
[1:30] and amplify that trust by making Juno itself be down and the second things to is
[1:40] like Juno is really paying attention to giving full control to the developer that means that
[1:48] IID has a to many times no control whatsoever on what what people are building on joural and I think it would
[1:57] be a bit like I don't know what's the English word let's say stupid to say yeah look that
[2:04] you have full control but actually the front end of the administration console is controlled by a central person but
[2:12] just like doesn't make sense so yeah that's why I want to to turn Jun and uh
[2:21] the process is the following so last week I anoun said the the intention if you Le in that video I
[2:29] guess you subscribe it in some ways on on on the news of Juno but if you don't you
[2:36] can join the newsletter or follow on Twitter what we do um I've published a white paper with
[2:44] all the ideas I got in mind so if you got question please feel
[2:53] free to P me now otherwise P me any time on any channel
[3:00] and uh yeah the next step is going to be like let's say a bit more rly two weeks
[3:08] from now to c a proposal
[3:15] I hi Eric by the way to create a proposal so that people can vote if the initial
[3:25] parameter are okay or not okay if we want that swap to happen or
[3:32] not yeah money right and um if that swap happen then I
[3:40] don't know yet exactly what parameter I would say but let's say a few few days later or few hours
[3:48] later I don't know like if it's executed then uh a swap will be uh scheduled which is
[3:56] basically yeah I guess everybody in the chat knows what it is but it's like a it's like a crown funding basically that will least
[4:06] two weeks I think and uh the result of the crown funding is
[4:12] [Music]
[4:13] either Juno becomes a d or Juno becomes nothing and
[4:20] um yeah I I don't see a pass forward without you know being a dow so
[4:28] it means that if it fails the project with be discontinued
[4:34] um um but of course like for everybody that already use the the platform I'm
[4:41] not going to plug the switch like one day to the other in any case even though even if even if I shut down the the
[4:48] console everybody is still going to be able to do whatever they want because I don't hold on anything but um
[4:55] nevertheless I I will provide enough time and you support as much as I can to help people
[5:04] transition so yeah that's basically the the plan let's see
[5:13] um I don't know if anyone has
[5:23] question all right I never know there is always like a slight delay between what I'm talking
[5:31] and people that are interacting so I just going to assume that there is
[5:38] maybe no question and never see this Crystal Clear anyway you can always ping me anytime and
[5:47] um what we're goingon to do instead is I was thinking that we
[5:54] can ah I'm glad to hear that that it makes sense thanks a lot
[6:02] yeah like actually like fun fact is like building the white paper what was kind
[6:08] of work actually if maybe as a tips I can give if anyone of you want someday to make your
[6:14] SNS um I think it took me like almost a month to to to write the the white paper
[6:22] not like it's not like I worked 100% on it you know but it's most like thinking
[6:28] at it's searching uh and like I basically read or went through most of
[6:36] the SNS white paper that are out I check it what they are for for initial parameters and so on and then I I read
[6:45] many many many white paper to see what are the structure what what information you yeah anyway if you ever make a SNS
[6:53] don't don't underestimate the time you're going to need to to write a white paper
[7:00] yeah but yeah and then then then then you should my dad was the the first person
[7:07] to to read the the white paper and then was really funny he wrote me an IM
[7:14] was you DAV I I read that chapter like I trans with Chad GPT but is is that
[7:20] correct that number it doesn't seem accurate and had a look and in fact he was correct there were like 5%
[7:28] difference in some calcul I was like yeah sorry and yeah really funny that he found that even though he doesn't speak
[7:37] English anyway um yeah sorry um in my my mind all right so
[7:46] um last week we we already started a bit like the SSR topic by trying to um to
[7:56] preer an image uh from a satellite I don't know if you remember like we did that
[8:04] um we generated that uh that beautiful image here in a in
[8:11] a in in a in a serverless function so the idea was that when a document is
[8:19] is what was like yeah when no document is created that the the image was generated and then I I noticed that this
[8:28] week there was also many question in the community not just Jun like on the IC generally speaking about server side
[8:36] oning and that's kind of like a subject that um that comes often and I thought yeah
[8:45] maybe like as a Next Step uh it would be interesting to try to
[8:52] generate a an HTML page on the fly with in a satellit because if if we have a
[9:00] look to our um our example so what we are
[9:09] building start
[9:17] that big screen so
[9:37] is it up yes so if we have a look at what we are building
[9:47] here we are actually cting creating like public event you know like it's we create super party or super event and
[9:55] then we set a date and then we create an event and then when that is created we actually
[10:04] share a link to to um to whatever should come to the
[10:11] party so and I was thinking yeah maybe as an example what we can do is instead of having this using a query parameter
[10:19] and having like a static Pages we can maybe try to generate that on the Fly and
[10:27] um yeah so on the IC for a long time I say it's not
[10:36] possible to have SSR and then I transition it to thinking to
[10:44] saying it's possible but with tradeoff and maybe I just want to explain first
[10:50] what what what's the tradeoff for me so
[11:00] if we take what's what's done generally speaking like with with SSR regardless of what is done it's like you have like
[11:09] a you have a client a browser right I mean on the web I'm going to
[11:18] anyway so you have a client
[11:26] that quer is uh server
[11:33] right and instead of returning
[11:42] directly the static pages when we when we discuss server side rendering we say okay so instead of
[11:51] returning that what the server does like that yeah beautiful it's
[12:01] the server start some do some logic and then actually
[12:09] rers R generate on the
[12:17] Fly the answer take this back and then send it
[12:23] back as a dynamic answer okay this allow for example in in in our case that would
[12:29] mean like querying that particular event and
[12:36] then the server here loads the event update the HTML page for example with the right tile and send it that back to
[12:45] the Ty to the to the client and to replicate that on the IC
[12:53] what some have done is that
[13:01] they they they use um an update code to do that okay so I Swit a step
[13:10] but let's not say that this is the IC okay no this is a
[13:19] smart contract so when your smart contract
[13:26] answer with a static page is actually use something called like the HTTP request and points okay so we can have a
[13:35] look at the specification somewhere we're going to
[13:43] find the HTTP request in the in the spec right and what is done is when you have
[13:52] an HTTP request it takes
[13:59] file which is often like a blob in memory it also takes a
[14:07] certificate I really I summarize and then it sends those information back
[14:16] and what's done is either if the client has a proxy running on on on on the
[14:22] machine or if it goes through the bondin node and there is no other things like that's certificate will be tested to be
[14:31] sure that there is no malicious actor in in the system and that's that's the way the IC
[14:39] can validate that an answer is not compromised and also the way the IC can
[14:47] deliver that answer really quickly so because the file is already there and the certificate is already validated on
[14:57] the IC it can answer with a static content which is actually a query I guess you heard that
[15:05] name and what's generally done to
[15:13] to to replicate this in term when someone wants to implement SSR because
[15:20] this is always eal to a query one things you can do
[15:27] is within the logic of that HTTP request you can say no but
[15:34] actually I want to transform my answer into an update then you give the answer and then
[15:43] you're going to have something like a second kick basically which going to be the HTTP update where here you're
[15:52] going to be able to compute the certificate
[16:00] and then here doing that you are able to answer with a dynamic
[16:09] content which ultimately is an update so that way you have replicated
[16:17] that that logic of having like server site ring because you have generated something dynamically and you have sent that
[16:25] back however there is a trade off it's not a query anymore it's an update
[16:33] means you have to pay cycles for that so one way
[16:42] to not pay too much Cycles is to have a cash and but before saying that another
[16:50] thing is cycles and so time like a query is basically as fast as anything on the web an update takes what two seconds or
[16:59] four seconds so yes it's Ser side rendering but no it's not as fast at server side R the
[17:08] Ring of we to so what you can do is you can to mitigate those two issue you can here build the
[17:17] cash where you put that file and that certificate in a local kind of local in your smart contract cach and you'd say
[17:25] okay the next time there is the same request then you save the cache and that way the
[17:32] cach can be used to serve a query so basically you have like a mix of the
[17:44] two yeah that works the only thing is that yeah as I
[17:51] say like it means that either you have a crone somewhere that generate those FY on the fly or it means that the first
[17:59] client that request the new file going to have a slower answer and that's the part that I'm not a fan
[18:08] of personally because to me it's like server s side rering should be
[18:15] fast and um also because the the first that request the file might be I don't know might be a crawler might be Google
[18:23] so and if they get the answer too slowly they they might then you might have like a bad
[18:29] ranking in terms of s so yeah long story short um it's not my favorite solution
[18:38] not speaking of the fact that here on on that level on this HTTP request you don't have any control so that means
[18:47] that it's Anonymous call so like a bad bad client can just start
[18:56] generating URL and then always generate update calls and so on and so on really easy so yeah long story short that's
[19:05] what not what we're going to implement what we're going to do is we're going to do that
[19:15] so in our application the client will generate an event as we
[19:24] do and when that document is
[19:34] created the serverless function will kicks with hook and then
[19:40] within our serverless function here we're going to render the HTML
[19:49] page okay so at this point here that answer is has already happened so this
[19:56] two here goes together right and something asynchronous where we render the page
[20:04] and we we save the page certificate Etc we in the
[20:12] memory so that sometimes where that client and other client query that
[20:19] particular event instead of generating now the update here we just going to answer with
[20:26] the static and query so the tradeoff here is there are two is like but it's the
[20:35] same so just this one just say one tradeoff is that while the page is run the red if
[20:44] this SC happen at the same times then here this answer may be a 404
[20:52] but in in our case here is like I create an event and then when I finish the event I copy the link and then I send
[21:00] the link to my to my friends or open it it's like there is uxy enough time to generate the
[21:09] page I hope that's kind of clear I just wanted to explain a bit maybe along the way there will be some other tradeoff but
[21:18] yeah that's basically it all right okay as always if there is any question
[21:25] you you you ask me any time so as always I spent a part of
[21:34] my like theay thday I spent a part of my Sunday building that but as you see it
[21:41] was way less complicated that last week I just I just needed three commit so there wasn't too too too tricky
[21:49] um the tricky part was actually not related to Juno but related
[21:56] to spel Kit because I never had generated Dynamic pgs within the within
[22:04] the app because our application right now is a
[22:12] PR on app we are using the the adapter static so we seen that adapter static we
[22:19] want to inject a page that is not Dynamic so that was a bit the tricky part so let's do that um so so what I
[22:28] have to do is no not that that's good so I going to compare the pages I'm
[22:37] going to skip a bit so what we
[22:43] need okay so we got SSR so we're going to
[22:51] take this
[23:03] hey all right so what we have done is we're going to see that
[23:11] later in the public page where was I here in that page
[23:18] instead of having event question mark query par blah blah blah the query what I've done is the
[23:27] event now going to get a slug and in the slug we're going to have the page
[23:34] so I want to go from here to there
[23:45] right okay so what I've done is here in that particular page I think that's not
[23:54] I've changed the loader to no that was not updated which is kind of
[24:04] weird lay out okay ah it's because I need to
[24:16] update that we used to get the search param get so we used
[24:24] to take this so now we need to take the slug so to do that in spell kit we just
[24:31] switch from search param to to event
[24:39] and just going to check that it's working out so when I BR this page EV
[24:47] slug E I should have the SL all right okay so again that's
[24:54] not really related to the question and another
[25:02] problem that I had is that what I wanted to achieve I wanted to be able to build the
[25:11] project and generate an HTML page for that slug because my IDE is the
[25:19] following here in that R page we we want to have an HTML page and
[25:28] then then render the real page with the with the data updated so I want template to do that
[25:37] and so what I want to do is I want to take the template I
[25:44] want to take a document and the two together should
[25:54] produce an HTML page that I save in the in the satellite so to have the template I
[26:04] can AR code it in in in my satellites but I just thought rather than AR coding
[26:11] that I can generate an HTML page with my front end app I upload that to the satellit and then in the serverless
[26:18] function we read the template we have automatically uploaded so that's
[26:25] why it was a bit tricky to find how to do that with with with SW kit but
[26:32] basically what I do is here I have like a page server page where I can give a list of pre-rendered
[26:40] page and I say okay I want to pre-render a page that is called sample with my
[26:46] page and that way here in my output folder I see that sample page
[26:55] right so what we're going to do is is in our sess function we're going to read
[27:05] that sample page yeah long story short so o
[27:17] sorry okay so I build I got that template now we are developing
[27:25] locally so what what I need to do
[27:35] is upload deploy my we my front end locally and
[27:47] currently nice to have join the the the call um currently there is no way to
[27:55] um to yeah there is a way but there is no out of the box way to deploy your front
[28:02] end locally in the in the in the Juno doer so if you want to do that you have to to Fork the the
[28:10] CLI and build the CLI to work locally
[28:17] so I know to do that and I'm not aware of anyone who need it so just think me
[28:24] if anyone needs it anytime and then we have the function to do that and it's result so just the things to do okay
[28:32] right so in that particular project I just going to tweak
[28:42] it a bit by we going
[28:52] to force it to go to the satellite ID that I use
[28:59] locally and here we're going to come to that in two second
[29:10] so that's the URL to my local local C right
[29:18] and when I run it I've got like a controller a local controller so what do
[29:24] I need need to do is also I need to set up the controller so that I can
[29:32] deploy locally to my things
[29:41] so again it just all the code is here if anyone needs it we can write a blog post
[29:51] about it we can add function in the CLI we can do everything everything is already there just uh just ask
[29:58] so you see just like here I did like a a standard deployment
[30:04] and another things that I want to do I want to remove that because we
[30:11] don't use it and I also want to force my uh my front
[30:19] end to always use local development and that's why here I set the controller to
[30:27] so again and I'm going to
[30:34] deploy all right so at this
[30:42] point if I go to my local environment here and I
[30:53] say okay on Local Host I have the application right but I
[30:59] should find that event sample file okay right so it's e okay so what we
[31:07] want to do now is read that page with a serverless hook when an event is created
[31:14] change the title and then put it back so that we can query it with that D
[31:21] directly okay all right so go in
[31:34] first okay I on to zoom there
[31:50] so all right so we already had like a generate social
[31:58] images so what we want to do in addition to that is generate that new HTML page so I'm going to do
[32:07] this and for consistency I will follow the code of made yesterday and I going
[32:15] to generate a new module with which I called PR
[32:40] okay okay and E pass
[32:53] text and here I say okay and and we going to do the same
[32:59] logic as for the image in our preer we say if there was a Data before we do
[33:09] nothing because that means that's an update and we just want to generate an HTML page when it's Creed we can choose
[33:17] to update it but yeah just do like that all right so
[33:31] hint okay start so if we
[33:43] build all right it's updating but if I create an event here
[33:50] now I should have the P
[33:56] right okay see see here we are in our PR
[34:02] okay now let's go further
[34:09] so we want to have the key that's the document that is
[34:17] generated that's this key right
[34:24] and once we want that key we also want to have that famous
[34:31] tample HTML page right we want to get this content so what do we do
[34:39] is we use this piece of code which I going to share and explain so what does
[34:48] it do get asset store comes from the serverless function so is
[34:57] the function it's like get document it's like get asset right and we pass the satellite ID meaning that we
[35:06] are the the controller the manager of this and we use the collection DB so the
[35:13] collection DB is the collection that is used when you do a um a Juno deploy then
[35:20] everything lands in Dap and you see here it's prefixed with a dash because every every collection that have a dash are
[35:28] are preserved collection there is probably a constant somewhere but I just thought okay I'm going to do that and here we have the
[35:37] pass to the file that we want to to get right so when we have that we can assert
[35:46] that it was found and if it's not fun then it's not
[35:54] good if it's F it's good right and at this point we have the asset but we don't
[36:02] have the the the content yet the blob the the bite area so what we need to do
[36:09] is go this other method which I going to copy everything
[36:15] right let's do one step after the other so blob also comes from Juno that's the
[36:25] vector and get content check is the function that you can use
[36:33] that return the the encoding and the collection D comes from the e
[36:41] because you know like on the E unlike on stable it's serialized when you upgrade so that
[36:50] when you get the when you request the content it's directly there so it's a bit faster
[37:02] and what did I do yeah so a file can be chunked for example if you
[37:10] have let's say 10 mega then you have multiple chunk of Max I think 1
[37:18] comma n me me and here because for two reason because
[37:25] it's a it's a it's a it's an exploration project right but also because I doubt that you're
[37:34] going to have an HTML page that is so heavy it's probably not good if you HTML is super heavy so we just going to take
[37:42] the the first element that's that's everything we we take we want because we
[37:48] know that that's enough for our HTML page of course you can interact and get
[37:57] more but it just like doesn't make sense here all right so we got the blob and if we got the blob that's where we going to
[38:05] have some some some fun but um yeah let's let's let's print just to
[38:15] be sure that we are here and we can say yes we have the blob
[38:24] all right so we have the simple HTML page as blob let's do like
[38:33] that so that now aha ah yeah all right so it's just
[38:44] that that's not the right
[38:49] collection two second so this come
[38:55] from collection so that's another Juno crate the one
[39:03] that defines all the logic to create collection their property this kind of things sorry wrong wrong editor so here
[39:12] we add collection I was thinking maybe someday I should had all the cre directly in the cargo Tel so that people
[39:19] don't have to to download those yeah anyway so just do that so that rust
[39:26] Rover picks the Library maybe there is another way I don't know
[39:35] and and here now I can import that memory
[39:43] sing all right so if everything goes well I should be able to
[39:51] compile prare and if we do the test again where were we here
[39:59] I do that I should have yes we have the sample page as blob yes yes we have the simple page as
[40:07] funny all right good
[40:16] so to some extension we already have the page so do do do I
[40:25] wonder the yeah here you see I rer the ID
[40:34] so if I go here to that page right now I should get an error now what do I
[40:43] do it works that's that's interesting but that's not the right
[40:52] event hello world
[41:04] that's the new idea I think correct I think so so if I go
[41:14] here ah yeah but I'm stupid so here I'm locally of course it works but if I go
[41:20] to the the version that is deployed if I do that you see that doesn't work everything is crashing because there is
[41:29] no HTML pH for that yeah for two second I thought there was a BG again all right
[41:38] so but now here at this point we have the blobe we have the file so even if we
[41:45] don't do anything what we can try to do already is to generate that HTML page so
[41:53] what we're going to do is I going take this
[42:04] and put it here and here I'm going to explain you
[42:11] something interesting is that I'm just lazy because that piece of code to insert an asset you know like saying
[42:19] which collection which SP which asset key then defining the header then uploading that file with the with the
[42:27] content is basically the same thing as we did last week where we generated a page and when the page was gener sorry
[42:35] we generated an image and when the image was generated we have the full pass an asset key blah blah blah and then we just put the
[42:43] images in the in the smart contract so if that would be a real application I
[42:50] would ref refactor that function and pass the collection the name and
[42:58] header or M TP as parameter with together with The Blob and that will be the same thing but yeah because I'm lazy
[43:06] I just going to copy it and um at this point we
[43:14] can insert our file so if I go where we add the blog I going to do is
[43:23] e I will insert
[43:30] it all right
[43:45] okay okay so now if we go back to we
[43:52] create an event oh already done and you see here it has
[44:02] created the page so now if I take this ID and goes here I
[44:11] should not have the but I should have the HTM page
[44:18] taada nice huh so execute corner is not execute with
[44:25] the SC m t check K is enabl I may have some other issue but that's not like the
[44:34] the what what I want to to convey in anyways so that's
[44:43] nice this point I hope you you are still following a there was a there was a
[44:51] there was a there was a tier I'm sorry for that okay
[45:01] um right so we have the page that's cool but maybe now we want to update the
[45:10] title so I found a create to do that yesterday
[45:18] and it comes with a small issue so I think it's good that we try to do the same
[45:25] stuff ah no no no I wanted to I really wanted to generate the HTML but yeah that's a good
[45:33] point um yeah so I found that create which is called
[45:41] Scrapper yeah I found I mean I ask GPT to be honest again so I'm going to have
[45:50] this create and what we're going to do is we going to had a function
[46:00] to edit the meta tag so just going to comp it I mean the
[46:10] the we just want to edit it so blah blah blah and I'm going to put
[46:19] the import at the top so there and here we want to do that
[46:31] okay so what I get I get the blob then I want to edit the HTML page get an edited blob and then insert that edited blob in
[46:39] the in the satellites and you see with that scripper things you can we can convert our blob to string so it's not
[46:49] super performant in that sense because here you still you start with a conversion first and then load something and then edit and then convert again but
[46:58] yeah I mean it's for demo purpose again I guess you can probably solve that by for example in your HTML page
[47:05] you add some some placeholder and then you just replace placeholder with string and manipulation and that will work too but yeah you still need to to convert
[47:15] anyway so here I load a document in the document I search for the title and then if there is a title if there is no tile
[47:24] I crash an error if there is a tile I I I just replace it yeah I don't think we should go in
[47:32] detail here but now when I going to build I think there will be an
[47:41] issue it Should Crash I think yes so you see if it crashes why
[47:51] is because unfortunately because we still have the code that we developed last week where we we we have the the
[47:58] images and all the stuff the satellit now once JZ pad is more than 2 Mega and we have currently
[48:07] that limit of 2 Mega so as I said last week we can go up to 100 Mega that would
[48:15] mean that we have to use chunk upload at the WM and then tell thec to use the chunk to to to install the the wasm and
[48:23] it's just that I did not have implemented it yet
[48:29] so the first one that that fa isue just P me and then I going to implement
[48:35] it and uh yeah I mean of course if if I mean like yeah or I can also
[48:45] implement it sooner if the the SNS passes I'm joking but I mean like yeah you know what I mean so for demo purpose
[48:54] what I going to do right now I just going to uncommon the the import here of the
[49:02] font that way the the the the satellite is going to be a bit lighter and we are able to deploy but then the other
[49:10] function doesn't work anymore but just we just want to to to have a try right so
[49:27] just slightly smaller and I think it should it should work oh no it's still too big oh a
[49:35] p all right uh so let's let's let's get rid of that
[49:43] let's get rid of that and here I just going to remove the images it's going to be easier like that
[49:51] right and I'm not sure if I if I should stop and restart
[50:02] bit come on yeah way smaller so now here it should update
[50:10] it all right and if I go to the event here I going to
[50:21] my super we're going to say our SNS right let's let's let like a super
[50:30] positive things and here if I take the HTML
[50:46] page you see oh no it's called super super that's a Pity what did I
[50:55] do yeah I do I have like a mistake
[51:11] somewhere yeah that's a bit
[51:23] weird ah yeah but of course if I AR code the title then it will always be the
[51:31] same yeah I was always thinking that what did I do again blah blah blah so yeah so what we do need to know is we
[51:40] need to get the title so okay so what we need to do is
[51:49] um we should have types right so we need that evance data so we need to decode the data so
[51:58] let's go here and so I think it's going to be
[52:09] content data dot data dot after do data yeah there is
[52:18] way too much data in that data did I make something wrong
[52:32] T ah yeah because we need no but no we have the no no no no no no
[52:39] no wait context doc context we got the data and
[52:46] the data is this one which is after we got the dock and in the dock we got the
[52:51] data so this should work why ah yeah that wasn't too
[52:59] complicated and um okay we got the data here and where
[53:07] do we did the metad data here so here we're going to pass the
[53:13] tile okay so e we're going to pass what do I call
[53:20] that let's call it Event Event Dot
[53:28] TI super and here we're going to have the tile which is
[53:34] here all right
[53:50] so so oh SNS all capital now really
[54:00] important and we
[54:08] are yooo all right uh it's always it's always nice when it works at the end
[54:16] so there there is still a bit some some tradeoffs of course like for example you see generate things with update codes
[54:24] and you see there are some manipulation and also there is the question of what happens if the layout of that pitch
[54:32] Chang so it means that you have to reer all the page that you have rered that you have preer it so you will have to to
[54:41] create a job to do that but I guess that's the same issue if you do server s side rendering generally
[54:50] speaking I mean assuming that you have a cash but uh yeah the good things here
[54:57] it's like you you have some controls on when or not when the the page is on
[55:06] the all right so yeah that's it for
[55:13] today uh thanks for having joined the call as always if anyone has question
[55:20] observation ping me and uh
[55:27] yeah see you next week in the next call don't don't know what we're going to
[55:35] do we are already quite uh quite doing some some cool stuff so enjoy your week
[55:43] and uh see you our r
