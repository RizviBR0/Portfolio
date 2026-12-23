A driver accepts a ride in Dhaka. At that exact moment, the rider loses signal. One phone says a driver is coming. The other still shows a spinner. What should the rider see when they open the app again?

I work on both sides of that problem at [Arohon](/projects/arohon). I also build the tools our team uses when someone calls about a trip. The same incident looks different from every seat. The rider wants to know whether to wait. The driver needs to know whether to keep moving. The person answering the phone needs a trustworthy account of what just happened.

If I were looking for a product engineer in Bangladesh, I’d start the interview with those two phones. An answer tells me more about a candidate than a list of frameworks ever could.

## What makes someone your number one choice?

A search for “top 1 product engineer in Bangladesh” suggests there’s a scoreboard somewhere. I haven’t found a credible national ranking that compares the work a founder actually needs. Even if one existed, the best person to build a dispatch system might be a poor match for a team trying to find its first ten customers.

Write down the decision your new engineer will own in their first month. For a ride sharing business, it might be whether to allow another booking when the previous request has no visible result. For a creator storefront, it might be what a buyer can do after paying and accidentally closing the tab.

Now write down who pays the price if that decision goes wrong. In the first case, two drivers could turn up for one passenger. In the second, a creator could spend the evening manually finding orders. You’ve just turned a job title into a practical hiring brief.

## Product engineer or full stack developer?

There’s considerable overlap. A full stack developer might handle the booking interface, the API and the database. A product engineer working on that same feature might also interview the person answering support calls, decide which exceptions belong in the first release and define what to measure after the change.

Many people can do both. The difference worth settling is who has the authority to change the proposed solution. If the specification says “retry automatically after ten seconds,” can the engineer come back with evidence that the proposed retry creates a second booking? Who can approve a different approach that afternoon?

For a tightly defined implementation, use a [full stack development trial](/blog/full-stack-developer-bangladesh). When you’re still deciding what the feature should do, try the interview below.

## A 45-minute interview with two phones

Draw two rectangles on a sheet of paper. Label one Rider and the other Driver. Give the candidate a pen and explain the lost connection. Keep the details of the backend to yourself until they ask. This is a conversation about what can be known.

### First ten minutes

Ask them to draw the next screen. I’m interested in when the pen stops. Perhaps they ask if the app knows the request reached the server. Maybe they ask what happens when the rider switches phones. Give a clear answer to each question and let them revise the sketch.

Someone who immediately draws a red “Booking failed” banner has made a consequential assumption. Ask what evidence would justify the word “failed.” Give them room to change their mind. That second answer is often more useful than the first.

### Next twenty minutes

Tell them a driver accepted the request while the phone was offline. Ask them to show the steps between reopening the app and seeing a license plate. Where does the app get the current trip? What does it display during the lookup? Can a late response from the original request overwrite a newer update?

One possible design is to give the initial request a stable reference. On reconnect, the app checks the current trip before offering a new booking. While it waits, a short message explains the uncertainty. “Checking your ride. We’ll show your driver here if someone accepted.” The candidate may find a better design. Ask them to explain the cost.

### Final fifteen minutes

Add a third rectangle for support. A rider has called and says the driver never arrived. What can a support teammate see without asking an engineer to query the database? I’d want a trip reference, the last confirmed status, the time of the last update and the next action available to that teammate.

Finish by removing a week from the proposed schedule. A candidate might keep the reconnect check and a simple support lookup, then postpone a live map replay. Listen for a reason tied to a person who needs the feature.

## How I’d score the answers

Write down one piece of evidence in each row before discussing the candidate with anyone else. An empty row is a prompt for a follow-up question. It’s easy to mistake a subject you never asked about for a weakness.

| Area | Evidence to listen for |
| --- | --- |
| Product judgment | Identifies the cost of booking twice and the cost of leaving someone waiting. |
| Interface design | Sketches an honest waiting state and a way to recover. |
| Engineering | Explains how both phones converge on one trip after reconnecting. |
| Operations | Gives support enough context to help without an engineer. |
| Scope | Names the first thing to cut and explains who can live without it. |

I’d score each row from zero to two. Zero means there’s still an unanswered question, one means there’s an explanation, and two means the candidate has shown how to test it. Decide in advance which rows matter most. For a first engineering hire, a gap in product judgment might outweigh a polished technical answer.

## Take the idea outside the meeting room

For a paid follow-up, offer a fictional route and two test devices. Walk from a room with Wi-Fi into a lift or turn connectivity off manually. Try the same request with the app in the background. Ask the candidate to keep a short timeline of what each device showed.

On a second pass, ask a teammate who wasn’t in the interview to play the rider. Don’t explain the new screen. Ask when they would tap again or call the driver. If they reach for the booking button twice, you have a design question worth working through together.

A useful handover fits on a page. Show the observed behavior, the change, the remaining uncertainty and one signal to watch after release. A possible signal is the share of reconnecting riders who attempt a second booking while they already have an active trip. Pair it with time to see the assigned driver so a slower interface can’t look like an improvement simply because it stops every tap.

## Where to look in my own work

I started in UI/UX design and moved into implementation because I wanted to build the interactions I was sketching. You can see the two sides together in [Arohon’s rider and driver apps](/projects/arohon) and the [temporary rooms in Woff Space](/projects/woff-space).

If you’re putting together a brief, [send me the part of the flow you’re unsure about](/#contact). A screenshot and a sentence about what a customer expected to happen are enough to start a useful conversation.
