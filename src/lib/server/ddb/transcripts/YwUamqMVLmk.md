---
videoId: YwUamqMVLmk
title: Stable Memory Hosting & Internet Identity on id.ai
streamed: Streamed live on 22 Sept 2025
url: https://www.youtube.com/watch?v=YwUamqMVLmk
---
[0:01] Hi everybody, welcome in this new episode of Chino Live which we recently
[0:08] used to always showcase some new features. So we will do the same today.
[0:14] But before that just wanted to say as always that I hope that you are fine, everything goes well and that you started well this new week.
[0:23] All right. So, I really literally finished the releasing like 5 minutes ago
[0:33] and um I'm still testing two things in my apps because I always like
[0:40] do the release, upgrade my apps and then announce that there is a new version.
[0:46] But, uh yeah, we can try that together today. So
[0:55] there is one really one major features in this new release
[1:02] and um another a bit I would say less complicated to implement.
[1:11] So the the that first big release is the fact that now when you
[1:21] create a new satellites or when you have one satellite you can decide
[1:28] what types of memory will be used for your hosting like to serve your front end.
[1:36] So let's have a look at that.
[1:41] Um yeah and let's try to do that in production. All right. So here I go to
[1:48] the console that has been deployed and we will create a new satellites for today's demo.
[2:06] And you see now here there is a new question. What are you building websites or application? And if I don't select
[2:15] that should be a warning but if I don't select uh an answer I cannot go further.
[2:20] So website is a static website right and an application is meant for something
[2:28] where you're going to use the data store or use the authentication use the storage and so on and so on.
[2:35] um it's not like an issue like for example if you pick website and then later you want to
[2:43] transform it that's not an issue you can always go back and forth but the idea is more like that we introduced that idea that there is some option when you
[2:51] scaffold a new satellite and yeah basically that's it important to
[3:00] note that because of those two new option there is a new mission control because there is also a new console because we have to pass the option along
[3:09] right so that's why if you already are a developer on Juno you're going to have be ask to also update your mission
[3:16] control anyway so let's start with website that would be
[3:24] like the standard behavior as we have right Okay.
[3:38] And while it's doing that, I prepared like a demo. So, we will jump into that
[3:46] project live.
[3:50] Yes. Here. And I'll open that in webtorm.
[3:57] Right. And I will zoom to How many should I type? Yeah. All right.
[4:09] So, we have created our satellite. So, I take the satellites ID here and I going to push it there.
[4:20] Right. So, if we open here, we have the default satellite. So I will
[4:28] build my application and I will deploy it
[4:35] and u for that I going to need key. So I going to do a Juno
[4:44] login with a profile called Juno live this
[4:51] uh data I will destroy it afterwards as always so I don't encoded and here
[5:02] you see I retrieve my profile so I just going to Take
[5:11] control of this one,
[5:20] right? And uh going to deploy.
[5:36] Okay. So while it's doing that I spoke about memory.
[5:44] So if you go to the hosting now you have a new tab here which is settings and here you're going to retrieve that information which is called hosting
[5:51] memory and you're going to have either E or stable. So E for website application you will have stable. So now we just
[6:00] deploy Right. So now we are using e memory. So if I open this one, right?
[6:16] And we going to do we're going to run a test
[6:29] to get the performance. Right. So we have a good app blah blah blah we say oh blah blah blah and the performance are
[6:36] relatively good you see we have like a first content
[6:42] pale so that's super now imagine we don't pay attention to all
[6:51] uh if our app is reproducible and so on and so on and someday you know we have that limit that if we
[7:02] reach one gig on E then we will start to have issue when we upgrade to the next version and so on.
[7:13] So that's a bit the idea behind introducing the way of stable is
[7:22] meaning that if we have a large app or we don't want
[7:31] to pay too much attention to to the to the website size we might want to use double.
[7:39] So that's why you can create a satellites with stable or application or you can ear switch memory. But to switch memory
[7:48] because there are some settings behind it, you first have to
[7:54] clear your front end assuming that's an existing app, right?
[8:02] And when it's cleared, you can switch memory.
[8:07] So what it does it basically configure the satellites so that now when I will deploy
[8:17] my app won't be served anymore from E but will be served by the stable memory.
[8:24] Okay. And the difference is that when you use tabel every time you request or the browser request the data
[8:33] that data might be must be derialized from the the satellite. So it doesn't
[8:39] take too much time or effort but it has an impact and that's the trade-off. So
[8:48] and that's why I make a test before. So let's have a look. So, first of all, it should still work,
[8:57] which is the case, right? So, it doesn't change anything.
[9:01] But let's um run a lighthouse test to here
[9:11] and see if there is a difference.
[9:18] All right. So before where is my we had 98 and here we already see that's a little bit less.
[9:29] So first content full page
[9:36] you see like the total blocking time and this kind of
[9:44] things already goes up a bit but the largest contendant full pen is higher.
[9:49] So we do it again. Maybe there was just a a sparkle.
[10:01] All right. So now what we have something similar, but we have also a bit slower.
[10:09] So let's try to put it back on the E and see if got something comparable.
[10:18] So I do the same same as before.
[10:23] I go to hosting settings switch memory and I go to E
[10:36] just noticed that the sentence is wrong.
[10:38] Are you sure you want to switch the hosting storage to E? No, that's that should be the contrary. I'm going to fix that. Anyway, so I'm on EP.
[10:50] I deploy again.
[11:11] All
[11:26] right. And if I go to my That was this one, right? And here we do a new report.
[11:46] And you see we we got a bit better performance all the time but we still got large content painful.
[11:55] So yeah, I mean it will evolve, but I think it's
[12:01] interesting to have this this approach where we say uh where did I put that?
[12:14] No, maybe I should refresh.
[12:24] [Music]
[12:26] Where did I put those information? I have documented it, but I don't find it anymore. Ah, no, I'm done. Sorry. So,
[12:38] it's documented here. Maybe I should put some stuff. But basically when you scaffold an app e it's better because it's faster.
[12:49] So better to deliver content to your user or for the SEO because speed matters since speed is one of the criterium to for the ranking in Google.
[13:00] I think stable is a bit more expensive and a bit slower as we seen.
[13:08] But the advantage is is that you are not limited to one gig of assets then it can just grow because like the overall size
[13:16] was 500 gig or something like that. So if you have a single page application typically like this one where you have
[13:24] to log in anyway where SEO doesn't matter that much and where your user
[13:30] maybe are fine if half a second slower then I think it can be interesting and that's why it's the default for no with
[13:39] um with application right so yeah I hope it's clear and if you have question just ping Okay. Anytime.
[13:52] All right. And beside that, um, we have a new sign in option. So, more suggested
[14:01] it. It's a good point. So, I think it should be documented now.
[14:21] So we can use um internet identity on id.ai
[14:30] which I understand will become the new primary domain. So right now it's just an option but I guess at some point we will have a breaking change where this
[14:38] will probably becomes the main but for that first internet should migrate the use the user and so on and
[14:47] so on but if you already want to use it you can so to do that uh let's have a look.
[14:57] So here we have login with internet identity. So let's uh
[15:05] let's have two button and here's column
[15:14] flex call right two and um continue with
[15:23] I don't know it's let's do that and here we're going to
[15:31] like this. And to use that new domain, you just go to the option here and
[15:40] you add ID.I. So here you have the choice of internet computer which is the default IC0. I guess is not really used anymore or ID AI. Right?
[15:53] So let's build this. But I guess I don't have to build since I have a pre.
[16:03] Yes, exactly.
[16:36] All right. So if we go back to our app and we have no that continue with. So
[16:45] what's maybe interesting first is you see when I click this that's the
[16:52] size of the model that I get but ID AI as a new look. So what I did is when you use this one, you see it's narrower.
[17:04] I use that because I felt like the kind of like that kind of mobileish
[17:11] displays a bit better. And then yes, I mean it's it's going to be a user. So it's going to be fine.
[17:20] Here I will have error because I don't have created yet the collection. So let's do that.
[17:37] There was a glitch here which I corrected like there was two table stuck on navigation there was ugly so it's
[17:46] good. So if if we refresh
[17:57] Yeah. See, it works out right. And um yeah, if we have a look, it's what I
[18:03] mean. It's like I think this would have be a bit
[18:10] I don't know like kind of too much information. I don't know feel like this is a bit more compact.
[18:21] I mean preferences anyway you can tweak that in in in there is probably there there is some settings here where you
[18:28] can I think you can provide uh
[18:40] some some window pin. I don't remember where I put that.
[18:47] That's a good question. Yeah.
[18:59] Interesting.
[19:02] So here you have the domain and here you have window it just true or false. Yeah.
[19:09] So if you need like an option to specify a different size, you can ask, we can tweak it, I mean, right? And yeah,
[19:21] so that's it for those two things.
[19:25] And uh like I say, you need to upgrade your mission control satellites
[19:34] to have the new features. The console was also upgraded and um the rest is is
[19:42] a bit more um I would say less important like for example I updated a spinner or
[19:49] there is a new whatever QR code library and this kind of things doesn't matter at all
[19:59] right so that was short for today
[20:05] and Um, I have an idea of I had an idea this weekend about building a cool new feature for the CLI.
[20:15] So, if everything goes well next uh next Monday, we will have a bit more code to play with and it's going to be pretty
[20:23] fun. So yeah, ping me anytime if you have question and enjoy your
