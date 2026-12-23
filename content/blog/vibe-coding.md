Vibe coding is a way of building software by describing what you want to an AI coding tool, running the result and asking for changes based on what you see. In its loosest form, you can keep going without understanding much of the generated code. That makes the first ten minutes exciting and the first mysterious bug quite revealing.

Suppose you want to find out whether other founders would give feedback on an early idea. You could spend the evening choosing a database, planning accounts and designing notifications. Or you could show someone a single idea and see what they write back.

Here’s how I’d use an AI coding tool to learn something from that second option.

## What is vibe coding good for?

It’s useful when you have a decision that’s easier to make with a working interface in front of you. Should visitors see earlier comments before they write their own? Should you ask a specific question or give them an empty box? Is a single sentence enough to explain the idea?

Those questions come up in products like [IdeaVault](/projects/ideavault), a site I built for founders to publish ideas and return to discussions. The exercise below uses an imaginary idea and a local prototype. It’s a way to explore a design decision without needing the whole product.

I’d start with a tool that lets you inspect the generated files, run the preview and go back to an earlier version. A browser-based builder can be convenient when you want to show someone a layout. A coding assistant in your editor makes sense when you already have a repository and a set of components.

## The first prompt should fit on a screen

Give the tool a user, a task and a clear stopping point. Include the actual words you’d like someone to read. That forces the tool to design for a real sentence rather than a short placeholder.

> Build one responsive page for a fictional idea called Lunch Loop. It helps a group of coworkers choose where to eat. Show the question “What happened the last time your team picked lunch?” Give the reader one text area and a Post feedback button. Put submitted replies below the form. Use local memory only. Explain that refreshing clears the demo. No accounts or external services.

Run it before asking for prettier styling. Enter an answer, press the button twice, submit a blank comment and try a long sentence without spaces. Refresh the tab. A useful prototype should behave the way its instructions say it does, including the deliberate loss of data on refresh.

Save this version. Name it after the decision you’re testing, such as “question before replies.” Keep a screenshot and a copy of the prompt. You’ll want both when you compare it with the next attempt.

## A second prompt that changes one thing

A natural follow-up is to ask the AI to improve the experience. That’s too broad for an experiment. It might rearrange the comments, change the question and add voting at the same time. If readers respond differently, you won’t know which change they noticed.

Instead, duplicate the first version and ask for this one change.

> Keep the existing question, button, type and layout. Add two fictional replies above the text area. The first mentions price and the second mentions distance. Label them as examples. Leave all other behavior unchanged.

Check the difference yourself. If the tool rewrites the form or quietly adds persistent storage, return to the saved version and narrow the request. Read the changed files if you can. When a part is unfamiliar, ask the tool to explain which event changes the reply list and where the text stays after submission.

## Watch someone try it

Give one version to a colleague and the other to a different colleague. Let each person read the page and write a response without you explaining the idea. With only two people, you’re looking for clues to investigate. You can’t conclude that one design wins across a larger audience.

Record a few observations in plain language. Did they tell a story about their last lunch or propose a feature? Did the words “price” and “distance” show up after the sample replies? Did either person think their comment had been sent to a real founder?

If someone expects a response, ask which part of the page created that expectation. The button may need a different label. “Add to this demo” makes a much smaller promise than “Post feedback.” It’s a change you can try in minutes without touching a database.

## Where AI-generated code needs a closer look

A demo can feel complete because it responds instantly. Move the same interaction onto a shared server and several questions appear. Who owns a reply? Can the founder remove it? Can an author recover an unfinished paragraph if a request fails? What happens if the same submission reaches the server twice?

Here’s a compact review sheet for the first engineering pass.

| Try this | Decide what should happen |
| --- | --- |
| Press Post twice quickly | Show one accepted reply and a clear pending state. |
| Switch to another idea midway | Keep each draft attached to its own idea. |
| Submit while offline | Preserve the text and offer a retry. |
| Open a removed discussion | Explain why replies are unavailable. |
| Return tomorrow | Show where to find the conversation again. |

For the public version, each row needs a decision, implementation and test. Sign-in, data permissions, moderation and deletion also deserve review before you accept real submissions. Use fictional material until you can explain what gets stored and who can read it.

## When to move from prompts to engineering

I’d stop improvising once the prototype answers the design question or starts handling information another person relies on. At that point I want a short specification, a repeatable way to run the app and tests for the behaviors that matter most.

Ask the coding tool to produce a list of assumptions in the current version. Check it against the files. For example, it might say the project has no network calls even though the page still fetches an external font. The [Claude Code best practices guide](https://code.claude.com/docs/en/best-practices) is useful for setting up work the assistant can verify. I’ve also written about [using MCP to check design references](/blog/claude-code-mcp-server).

Sometimes the most valuable outcome is a sentence. “People wrote more specific stories when we asked about the last time they chose lunch” would be a good reason to run a wider test, if that’s what you observed. Keep the prompt and the prototype as evidence of what you tried. The next build can start with a question you’ve already made clearer.
