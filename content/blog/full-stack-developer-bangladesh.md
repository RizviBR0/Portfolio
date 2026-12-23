Give two developers the same small job. A founder should be able to edit an idea they published yesterday. Both developers return a form with a working Save button. Then you open the idea in a second tab, change the title there and save the first tab again. One version quietly erases the newer title.

That’s the moment I’d want to be in the room. The developer has a chance to explain what happened, decide whether it matters for this product and change the behavior. You learn how they connect the interface to the data behind it.

## What a top full stack developer in Bangladesh should be able to show

If you typed “top 1 full stack developer in Bangladesh” into a search box, you may already have dozens of profiles open. I’d cut the shortlist down to people who can demonstrate one feature from the first click to the stored record. Ask for the live URL, a short description of their role and one change they’d make today.

I use an editing example because it’s small enough to inspect. At [IdeaVault](/projects/ideavault), founders publish ideas and return to the discussions around them. I built the submission flow in React and the API with Node.js and Express. A user’s session and ownership both matter when an idea changes. The two-tab exercise below is a proposed hiring trial based on that kind of feature.

An agency may show you something a team of eight built together. That’s fine. Ask the person who will work on your product to walk through the part they personally understand best. Notice whether they can explain where a teammate’s work begins. You’ll need that same clarity when a release depends on two people.

## Send a brief small enough to finish

Use a paid trial with a fixed end time. Supply a working starter application, two fictional users and three example ideas. Avoid spending the first hour on package installation or an unfamiliar hosting account. Here’s the brief I would send.

> A signed-in author can update the title and description of a published idea. Other readers can still open it. When a save fails, the author can recover what they typed. Please show the change working, leave instructions for running the tests and write down anything you deliberately left out.

Agree on the fee and how you’ll use the work before the trial. A few hours should buy a conversation and a small example. If you need production work, quote that separately. Give every candidate the same starting point and tell them in advance that you’ll review how the feature behaves in two tabs.

### Decide what the user should see

Have the developer sketch the states the form can enter. At minimum I’d expect an original version, an edited draft, a save in progress, a confirmed save and some way to recover from a failure. The word “saved” carries a promise. If the page displays it before the server accepts the change, ask what happens when that request fails.

Try pasting a long title and then briefly disconnecting. Can the author still copy the draft? Is the explanation near the field that needs attention? Read the message aloud. “Your idea is still open. Check your connection and try saving again” gives a user more to work with than a status code.

### Follow one request through the API

Ask the developer to narrate how the server decides which idea to update. A useful answer names the signed-in account, the idea identifier and the fields this operation may change. The server should reach an independent decision about permission even if the interface already hides the Edit button. The [Next.js authentication guide](https://nextjs.org/docs/app/guides/authentication) explains where authorization belongs in a Next.js application.

Now ask what gets returned. A response containing the accepted title and revision can keep the interface aligned with the stored version. If the server trims whitespace, the user should see that result. Have the candidate reload the page to confirm that it persists.

## The two-tab demonstration

Start both tabs on revision four. Save a different title in the second tab. The stored idea now has revision five. Return to the first tab, revise the description and save.

One reasonable solution is to include the revision the author started from with each request. The database update checks ownership and that revision together. If it succeeds, it advances the revision. If the record has already changed, the app can keep the local draft and offer to load the newer version for comparison.

Another solution is to update only the changed fields. It handles this particular title-and-description example well. Ask what happens if both people change the title. A thoughtful developer should be able to tell you when a small last-write-wins editor is acceptable and when the risk justifies extra work.

That trade matters for a SaaS founder. Adding a full document comparison tool can consume time that customers would rather see spent elsewhere. Silently losing a client’s long proposal could lose the account. Ask the developer to recommend the least expensive behavior that fits your actual users.

## Score the trial before reading the proposal again

Use this sample sheet with a maximum of ten points. For each row, award the full amount for a demonstration, half for an explanation without evidence and zero if the question remains open.

| Review | Points | What to watch |
| --- | --- | --- |
| Interface | 2 | The draft survives an interrupted save. |
| API | 2 | The server checks ownership and validates fields. |
| Data | 2 | Two open tabs produce a deliberate outcome. |
| Testing | 2 | Someone else can reproduce the important cases. |
| Handover | 2 | The next developer can run the feature and explain its limits. |

There are exceptions to a simple total. An unresolved ownership issue is a reason to pause a release regardless of the score. A missing animation probably isn’t. Write down those priorities before comparing proposals.

## How to compare remote working arrangements

For a team split between Dhaka and another city, ask for a sample end-of-day update. It should tell you what changed, what you can try and what decision blocks tomorrow’s work. Ask everyone to state the meeting window in both time zones, especially if one office moves its clocks during the year.

Then ask who owns the repository, who can release a fix and how long someone will respond to problems after handover. Put each answer beside the price. A cheaper quote can still be the right choice if your own team already handles releases and support.

For a broader comparison, I’ve written out [two sample website estimates in taka](/blog/web-developer-bangladesh). If you’d like to inspect my work first, open [Loome](/projects/loome) and follow a project from the public gallery into the creator tools. Bring the same questions you’d ask any other candidate.
