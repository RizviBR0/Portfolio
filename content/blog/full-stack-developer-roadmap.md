If you’ve finished a React course and still hesitate when someone asks what you can build, pick a project small enough to explain in one sentence. Then make it work on someone else’s phone.

My first version of a full stack developer roadmap would have been a list of technologies. I’d write it differently now. Build a searchable gallery, a feedback board and a room for handing over a file. Each project adds one responsibility that the last one didn’t have. You finish with three different stories to tell in a web developer portfolio.

## Before React, make one page work

Create a small page with six project titles, a short description of each and links to the details. Use ordinary HTML headings, lists, links and a labeled search input. Write enough CSS to make it readable on a phone. Tab through the page without touching the mouse.

Add a little JavaScript to hide projects that don’t match a search. Decide whether “pink” and “Pink” should return the same list. Try a query with a space at the end. Add a clear action when the results disappear. These details become easier to understand when there’s no framework between your input and the list.

Put the project in Git and make a commit after each change you can describe. Practice going back to a working version and reading the difference between two commits. You’ll use that skill every time a feature stops working and you can’t remember what changed.

## 1. Build a searchable design gallery

Use [Loome](/projects/loome) as a reference for the problem. A visitor remembers a project’s color or design tool but has forgotten the title. Give them a way to combine those clues.

Move the page into React and describe a project with a TypeScript type. Start with an ID, title, list of colors and list of tools. Keep the selected filters in state and calculate the visible projects from the original array. Changing the filter should never destroy the list you started with.

Once that works, put the selected filters into the URL. Send the link to someone else and ask them to describe the list that opened. Click into a project and use Back. If the filters disappear, you’ve found a practical reason to learn how routing and browser history work.

### Your first demo

Start with twelve items. Narrow them to three, choose a combination that returns nothing, then remove a single filter. Show the same results in a fresh tab. Explain which parts of the page come from the URL and which parts can be calculated each time it renders.

For your portfolio, include the original six-item page and the final filtered view. Write a caption about the moment you decided a search should be shareable. That’s a more interesting story than a list of the packages you installed.

## 2. Give a feedback board an API

Now give a user the ability to publish an idea and return to edit it. That’s part of what I built in [IdeaVault](/projects/ideavault). Your practice version only needs a list, a detail page and an editing form.

Write an API with Node.js and Express, or use the server features in your existing web framework. Pick one database. PostgreSQL is a useful choice for practicing relationships between authors, ideas and comments. If you already know MongoDB, use it and explain how you’ll connect a comment to its parent idea.

On paper, describe four operations. List the ideas, create one, update one and add a comment. Write a sample request and response for each. Decide what the caller sees if an idea has been removed or the title is empty. Build the simplest version and try it before adding visual polish.

Use an established authentication library for sign-in. The server should decide whether the signed-in user owns the idea before it accepts a change. If you use Next.js, the [authentication guide](https://nextjs.org/docs/app/guides/authentication) gives a useful starting point for separating sign-in from permissions.

### Your second demo

Create an idea in one browser, open it in another and add a comment as a different test user. Show that the original author can edit the idea while the second person can only perform the actions you intended for a reader. Reload both pages. Explain where the data survived.

Add one automated test for a change that should succeed and one for a change the application should refuse. Then follow a save from the React event through the API to the database. If you can describe that path clearly, you’ve earned the “full stack” part of the project description.

## 3. Create a temporary handoff room

For the final project, use [Woff Space](/projects/woff-space) as inspiration. A person creates a room, writes a short note and shares it with someone on another device. Begin with text. Add a single file only after you understand how the room works.

Decide when the room expires and who can change it. Show a visible difference between a note saved locally and one the recipient can see. Introduce one deliberate interruption. Disconnect while typing, reopen the page and recover the unfinished draft.

Once you add file storage, keep the file’s state visible. A recipient should know when a download is ready. The sender should be able to retry a failed transfer. I’ve written a separate [Next.js and Supabase file sharing walkthrough](/blog/supabase-file-sharing) if you want to explore large uploads and anonymous sessions.

### Your final demo

Use a laptop and a phone. Share the link, check the note, interrupt an upload and try again. Then open an expired test room. Ask a friend to explain what happened without your help. If they need you to narrate every step, revise the interface before adding another feature.

## Turn the builds into a full stack developer portfolio

Give each project a live link, a short setup guide and a sample task that takes less than a minute to try. Provide fictional data so nobody needs to enter personal details just to see the feature. Open each link from a signed-out browser before putting it on your résumé.

| Project | Question to prepare for an interview |
| --- | --- |
| Gallery | Why can I share the filtered view? |
| Feedback board | Where does the app decide who can edit an idea? |
| Handoff room | How do you recover work after a connection failure? |

I’d spend the next practice session answering one of those questions with the code open. Ask another developer to change a small requirement while you explain. Maybe the gallery needs a second color or the room needs a shorter lifetime. Make the smallest change you can and rerun the demo.

When you’re ready for an interview, try the [paid trial brief I’d give a full stack developer](/blog/full-stack-developer-bangladesh). A roadmap has done its job when you can pick up a requirement you haven’t practiced and work out where to begin.
