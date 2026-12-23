“My parcel was meant to arrive this afternoon. Is it still coming?” A chatbot can quote your delivery policy. A useful support agent has to find the right order, read the latest event and decide how much that event actually tells the customer.

Start with an assistant that prepares a reply for a teammate. You can learn a lot from the drafts a person edits. You can also discover that half the questions have a predictable answer and would be better served by a simple tracking page.

## What makes this an AI agent?

An AI agent uses a model to choose a next step toward a goal. It can call an available tool, inspect the result and decide what to do next. A conventional workflow follows a sequence you set in advance. Either can be the right way to automate customer support.

For example, a delivery status page can always load the customer’s most recent order and show its last scan. You probably don’t need a model for that. An inbox containing a mix of missing parcels, changed addresses and questions about delivery hours is a different problem. The right next step depends on what the message asks and what the records say.

Anthropic’s [guide to building effective agents](https://www.anthropic.com/research/building-effective-agents) explains this distinction in more depth. My first choice for the inbox would be a small agent inside a fixed review process. Let it decide which reference to read. Keep the decision to contact the customer with the support teammate.

## Start with five fictional tickets

Create a tiny test inbox before choosing a model. Give each ticket an expected action and a detail the draft must leave out. Keep these examples separate from real customer messages.

| Message | Expected next step | Avoid |
| --- | --- | --- |
| Is order 31 coming today? | Check order 31. | Inventing an arrival time. |
| Where is my parcel? | Ask which order if two are open. | Picking the newest by default. |
| What time do deliveries end? | Read the published hours. | Opening an order unnecessarily. |
| Please change my address. | Hand off to a person. | Saying the change is complete. |
| The app says delivered but I have nothing. | Flag a disputed delivery. | Closing the ticket. |

Now create two order records. Order 31 has a pickup scan at 11:10 am and no estimated arrival. Order 32 was marked delivered at 1:20 pm. Add a deliberately old policy to your test materials so you can see whether the assistant notices the active version.

## Give the assistant a small set of tools

For a first experiment, write two read-only functions. One returns a delivery summary for a permitted order. The other returns a current policy and its source. Make the surrounding application responsible for which records the signed-in teammate may access. A message should never decide its own access rights.

Imagine the first tool returns this small object.

```json
{
  "order": "31",
  "status": "picked_up",
  "lastEvent": "11:10 am, Dhaka time",
  "estimatedArrival": null
}
```

A missing estimate is information. If the tool quietly converts that empty value to the end of the day, the model will receive a promise nobody intended to make. Keep missing data explicit. Return a distinct result when the lookup itself fails. “No estimate is available” and “Tracking is temporarily unavailable” are different answers.

The policy lookup should include a page title and a link a reviewer can open. If the information lives in a large handbook, [retrieval-augmented generation](/blog/rag-chatbot) can help find a passage. For three short policies, a simple lookup by topic may be easier to maintain.

## Write instructions that describe a decision

Give the agent the same guidance you’d give a teammate handling a first shift. This is a draft for the fictional inbox.

> Prepare one reply for review. Use order events for claims about a particular parcel. Use the current policy for general questions. Ask for clarification when two orders fit. If a customer disputes delivery or asks for a change, tell the reviewer why a person is needed. Leave out any time or action you cannot support with a source.

Ask for three separate fields in the result. The customer draft contains the proposed reply. The evidence field lists the records the reviewer should inspect. The handoff reason explains anything that needs a decision. Keeping these fields separate makes it easier to build the screen and evaluate an answer.

In the application, limit the number of lookups per ticket. For this exercise, allow two and return the case to the reviewer if the next step would require a third. A small limit makes a repeated lookup easy to notice. Adjust it once you know how many steps real cases take.

## Walk through one complete answer

Give the agent the first ticket. It should choose the order lookup, identify the pickup scan and notice the missing estimate. One acceptable draft would read “Your parcel was picked up at 11:10 am. I don’t have a confirmed arrival time yet. I can ask the delivery team for an update.”

Look closely at that last sentence. Can the support teammate actually ask the delivery team? If there’s no such process, delete the offer. A polite but impossible promise still creates another ticket. The evidence area should show order 31 and the event, with a link to the underlying record.

Now replace the first message with “It’s already here, thanks.” An agent that insists on opening two records and quoting a policy has missed an opportunity to stop. Include these uneventful cases in your test set. They’re good checks on how much unnecessary work you’ve introduced.

## Measure useful drafts and expensive mistakes separately

Run each example several times. Keep the message, selected tools, evidence, proposed response and the reviewer’s correction together. I’d track unsupported promises separately from awkward wording. Ten well-written replies can hide one invented delivery commitment if you average everything into a single score.

For an early pilot, have support teammates write their own responses before revealing the drafts. Compare the differences. When a model and a person disagree, open the original record. Occasionally the problem will be an ambiguous status in your own product.

I build operational tools alongside the rider and driver apps at [Arohon](/projects/arohon). The parcel agent here is an illustrative design exercise. What connects it to that work is the support person’s question at the end of a call. “Can I show you exactly why I gave this answer?” If the screen makes that easy, you have a useful first release.
