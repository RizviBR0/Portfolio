The file usually travels with a second message. “Use the smaller logo for the footer. The other one is for print.” A few days later, the person who downloaded both files has to search their chat history to remember which is which.

I built [Woff Space](/projects/woff-space) so the file and the explanation can stay together. A person can create a temporary room, add files and notes, and share a link. A QR code or a short room code helps someone move between devices.

Here’s how I’d plan a similar file sharing app with Next.js and Supabase. I’ll use Woff’s features as examples and a simplified design to explain the choices behind them.

## Give the room its own identity

Start with a room that has a stable internal ID, an owner and an expiry time. Keep the display name separate from that identifier. People rename things. You don’t want a room title to determine where an existing file lives.

A note belongs to the room and can have its own revision. A file entry needs a reference to an object in storage, a display name, a size and a state. Separating the file’s visible name from its storage location lets someone send two different attachments called logo.png without one silently replacing the other.

| Record | Useful fields |
| --- | --- |
| Room | Internal ID, owner, expiry |
| Note | Room ID, body, revision |
| Attachment | Room ID, object path, original name, upload state |
| Access grant | Room ID, allowed action, expiry |

This is a sketch for discussion. A real project has to decide how someone joins, what the owner can revoke and how the storage layer enforces those decisions. Make those choices before wiring up the download button.

## How anonymous sign-in works in Supabase

In Woff Space, I used anonymous sessions so the person creating a room can begin without filling in an account form. Supabase gives an anonymous user an identity. That means the database can associate the new room with its creator even though the interface never asked for a name.

There’s a naming detail worth getting right. An anonymous sign-in uses the authenticated Postgres role. The public anonymous API key by itself doesn’t give someone a user identity. The [Supabase anonymous sign-in guide](https://supabase.com/docs/guides/auth/auth-anonymous) explains the distinction and what happens when a person signs out or clears local data.

For a new implementation, I’d create a session when someone chooses to start a room. Reuse a valid session on the next visit. Check the room’s actual owner or explicit access grant in the database policies. An authenticated session alone tells you very little about which room someone should be able to change.

Consider the second device. A person who opens a link on their phone has a different browser session from the laptop that created the room. Woff includes an owner recovery key. Whatever approach you choose, explain the difference between joining as a recipient and regaining control as an owner. A short code that’s easy to type is a convenience for finding a room. Keep authorization separate.

## Treat an upload as a sequence

A common first implementation adds a file to the room as soon as someone selects it. On the sender’s screen that feels quick. On the recipient’s screen it can produce a download link to an object that hasn’t arrived yet.

I’d model four visible states. A local selection shows what the sender chose. An uploading state shows progress and a cancel control. A ready state appears after the application confirms the stored object. An interrupted state explains which actions are still available.

Only ready files should appear as downloadable to the recipient. If the browser closes after storage finishes but before the room entry updates, you need a way to reconcile those records. One option is a background check that looks for pending entries, confirms which objects exist and flags anything incomplete for cleanup.

## Resume a file after the connection drops

For larger transfers, Woff includes progress, retry and cancellation. Supabase Storage supports resumable uploads using the TUS protocol. A client can use a previous upload reference to continue an interrupted transfer while that reference is valid. See the [Supabase resumable upload guide](https://supabase.com/docs/guides/storage/uploads/resumable-uploads) for client setup and expiry rules.

Try this rehearsal with a large, disposable sample file. Let the upload reach a visible percentage, turn off the connection and wait for the interface to change. Restore the connection and choose Resume. Watch whether the transfer continues or starts over. Then repeat the same steps but choose Cancel while the connection is down.

After cancellation, a late progress event should never bring the canceled row back to life. Give each attempt its own identity and let the interface ignore updates for an earlier attempt. If a previous upload is too old to resume, explain that it needs to start again before spending the user’s data.

## Keep an offline note attached to the right room

Notes have a different failure mode. Someone can spend ten minutes describing a design change, lose connectivity and close the tab without noticing a save failed. In Woff I keep a local draft while the device is offline.

A useful label distinguishes “Saved on this device” from “Saved to the room.” Put the draft under a key that includes the room and author. When the connection returns, compare the version the person edited with the latest saved version. If another device changed the note, offer to show the two versions before applying the draft.

Test this by opening two rooms in different tabs. Type a distinct sentence into each while offline. Reload and reconnect in the opposite order. A successful recovery puts both sentences back where they belong and leaves the other room untouched.

## Decide what temporary means

A room can close to visitors at a specific time while cleanup of the underlying files happens later. Define those events separately. Explain when the link stops working and what happens to stored files, local drafts and copies people have already downloaded. Use language your actual retention process supports.

I’d finish the review on a second device. Open the room, read the note and download the expected attachment. Wait for a test room to expire and check that the interface explains what happened. Finally, return to the sender’s original tab. An old page should give a clear answer when someone tries to add another file.

You can [open the Woff Space case study](/projects/woff-space) to see the actual interface and follow the source link. For a smaller practice version, start with a room containing one plain-text note. The moment you open it from a different browser, you’ll have most of the important questions in front of you.
