You ask Claude Code to match a button in Figma. The result looks close enough until you switch to dark mode. The border disappears, the icon jumps a few pixels, and the new button has its own shade of blue. Somewhere in the repository there’s already a component that gets all three things right.

Before adding another tool, find out which piece of information was missing. If the answer lives in the repository, point Claude at the existing component. If the answer lives in a separate design system that changes independently, an MCP server can give Claude Code a way to look it up.

## What is an MCP server?

MCP stands for Model Context Protocol. A server can make information and operations available to an AI application through a common interface. In this example Claude Code is the client. A design library is the source of information. The server sits between them and describes what the client can request.

The [MCP server concepts guide](https://modelcontextprotocol.io/docs/learn/server-concepts) describes tools, resources and prompts. A tool can look up a component by name. A resource might be the published list of color tokens. A prompt could provide a starting point for a component review. An integration can expose a selection of those capabilities.

Here’s the quickest way to decide whether the connection is worthwhile. Write the question you want the integration to answer. Mine would be “What’s the published name of the secondary button, and which design token does its border use in dark mode?” If the design library has no record of that decision, a protocol can’t supply it for you.

## Make a tiny reference design

Use a disposable example before connecting a large project. Create a frame with a Save draft button, a Cancel button and a small note explaining where drafts go. Create light and dark versions. Give each button a default state and a keyboard focus state. Make the second label long enough to wrap on a phone.

For this walkthrough, imagine the design team calls the secondary variant “Quiet” while the React code calls it “secondary.” The two names refer to the same component. That mismatch is the most useful part of the exercise. You want to see whether the tool finds the source and whether Claude can relate it to something already in the codebase.

Write down the expected mapping before you start. Otherwise it’s easy to accept a plausible answer simply because the screenshot looks convincing.

| Design reference | Expected implementation |
| --- | --- |
| Quiet | Existing secondary button |
| Border / subdued | Theme variable for subtle borders |
| Action / small | Existing compact size |
| Focused | Visible keyboard focus ring |

These are example names. Replace them with the labels your team actually uses. A screenshot alone can’t tell you the name of a token.

## Connect Claude Code to a server

Start with the provider’s documented connection instructions. If your team has an approved remote HTTP endpoint, the command below shows the shape of the configuration. Replace the example address with the real endpoint. The example domain doesn’t host a design library.

```sh
claude mcp add --transport http design-library https://mcp.example.com/mcp
claude mcp list
```

In a Claude Code session, open `/mcp` to inspect the connection and complete sign-in if the provider requires it. For a server that runs locally, follow the provider’s launch command instead. The [Claude Code MCP documentation](https://code.claude.com/docs/en/mcp) covers both transports, configuration scope and removal.

Start with read access to the example file. Check the permissions requested by the integration and keep private client files outside the exercise. If a team member can’t access a source through their own account, arrange the appropriate access with the owner before continuing.

## Ask for evidence before a code change

My first prompt would ask for a short report. You can paste a link to the test frame where the prompt says “this frame.”

> Inspect this frame with the design library connection. List the two buttons, their variants and the published color names you can actually read. Find existing components in this repository that could represent them. Show the file paths and flag uncertain mappings. Leave the files unchanged.

Read the answer with the design open. If the tool returned an image but no variable names, the correct entry for a variable is “unknown.” Ask which information came from the tool and which came from a repository search. A proposed mapping between Quiet and secondary is an interpretation you should confirm.

Now narrow the edit. Ask for a single example screen using the existing components. Tell Claude to leave shared styling alone and report any gap in the component API. You can review one screen much faster than a change to every secondary button in the application.

## Review the rendered result

Open the screen at desktop width and then at 320 CSS pixels. Increase text size, use Tab to reach both controls and switch the operating theme. Try changing “Save draft” to “Save changes and return to projects.” A layout that matched the original frame may now push the second action outside the visible area.

Review the code diff beside the browser. Look for a second button implementation, literal colors that duplicate a theme variable and a click handler that doesn’t preserve the draft. For accessibility checks, the W3C guides to [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) explain what to measure and how exceptions work.

The last check is to change the original component. In a local branch, adjust the shared secondary button’s padding. Does the example follow it? Undo that experiment. It’s a quick way to distinguish a reusable implementation from a very convincing copy.

## Where the integration usually needs help

If `claude mcp list` shows the server but the session can’t find the frame, check which account finished authorization and whether it can open that exact file. When the component appears but the theme values are missing, inspect what the integration actually exposes. The problem may be an unpublished library or a tool that returns rendered images only.

If the connection works and the mapping still goes wrong, document the naming difference next to the component. A small mapping table helps future developers as much as it helps an AI coding tool. Keep the person who maintains the component involved when those names change.

For a short-lived sketch, manual context may be enough. For a team moving frequently between Figma and a shared React library, I’d repeat this exercise on a second component before deciding to keep the server. The interesting result is how many design decisions survive the trip into running code.
