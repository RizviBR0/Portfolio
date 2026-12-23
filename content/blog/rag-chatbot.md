A student asks a chatbot when registration closes. The bot finds a notice with the right course name, the right department and a perfectly clear date. There’s only one problem. The notice is from last semester.

That’s a good first test for a chatbot that answers questions about documents. The hardest part of giving a useful answer can happen before the model writes a single word.

## What is RAG in an AI chatbot?

RAG stands for retrieval-augmented generation. The application looks up material related to a question and gives the relevant passages to a model as context for its answer. You can update the collection when a notice changes and ask the system to return the source alongside the response.

A teammate and I built [Ulala AI](https://ulalaai.vercel.app/) for questions about university courses, admissions and policies. Our project used Next.js, FastAPI, LangChain, ChromaDB and Groq. We also built an importer so the team could update the source material without changing code.

The worked example below uses fictional deadlines and a simplified design. It’s a way to test the system without turning a sample answer into academic advice. If you’re planning a similar project, start with the source files and a list of difficult questions. The choice of database can wait.

## Create a small collection you can check by hand

Write three short notices about an imaginary university. In the spring notice, registration closes on 10 January. In the autumn notice, it closes on 5 September. A third notice says that students returning from leave must contact the department before registering. Leave the late fee out of every document.

Give each notice a stable identifier, a readable title, the term it applies to and a link that opens the original. Record whether the notice is current or archived. If the university publishes a correction, you want the system to keep a record of which version supplied an earlier answer.

Now write questions you can grade yourself. Include “When does autumn registration close?”, “Can I sign up after leave?” and “How much is the late fee?” Add a deliberately incomplete question, “When is the deadline?” A chatbot that asks which term the person means may be doing a better job than one that gives a confident date.

## Split documents without losing the heading

Imagine a handbook with a heading called “Students returning from leave.” Below it is a sentence saying “Contact your department before registering.” Separate those two lines and the instruction suddenly sounds like a requirement for every student.

Keep the section title with each passage. For a short notice, try retrieving the entire notice first. For a longer document, start with sections that each explain a single rule. Preserve nearby exceptions and the heading above any table. A row that says “September 5” is almost meaningless when the column that identifies the term is missing.

Here’s an example record for one passage.

```json
{
  "source": "notice-autumn-v2",
  "section": "Autumn registration",
  "term": "autumn",
  "state": "current",
  "text": "Registration closes on 5 September."
}
```

Try reading that object without opening the source file. Can you tell who the rule applies to? If the original notice limits it to first-year students, add that condition to the passage before moving on.

## Test retrieval before asking for an answer

Build a small view that shows the first few retrieved passages for each question. Leave the generative model out of this step. When the wrong source appears, you can see the error directly.

A keyword search is a useful baseline for exact course codes. A search using embeddings can help connect different ways of asking the same question, such as “returning after a break” and “coming back from leave.” Compare both approaches on the same set of examples. The [LangChain retrieval guide](https://docs.langchain.com/oss/python/langchain/retrieval) gives an overview of the components involved.

Add a question in Bangla if you expect students to use both languages. For example, “রেজিস্ট্রেশনের শেষ দিন কবে?” asks about the last day for registration. Have a fluent speaker check the intended meaning and verify what the search retrieves. A translated answer doesn’t help if the system never found the right notice.

When the user specifies autumn, narrow the search to the relevant term. If they explicitly ask about last spring, archived notices may be exactly what they need. Keep that distinction visible when you present the answer.

## Make every citation earn its place

Give the model the retrieved passages and a short instruction. Ask it to use only those passages for university facts, cite the source identifier for each factual claim and ask for missing context when a question is ambiguous.

Have the application build the clickable link from the stored identifier. If the model returns an identifier outside the retrieved set, flag the answer for review. That check can catch a made-up reference. It can’t tell you whether a real passage actually supports the sentence, so include that question in your evaluation.

A good answer to the fictional autumn question could be “Autumn registration closes on 5 September.” Put a link labeled “Autumn registration notice” immediately beside it. Open the link on a phone. If it lands on the front page of a 90-page handbook, add a section name or page number so the reader can find the line.

## Test the questions that should go unanswered

Ask for the late fee. A plausible amount is a failure in this exercise. I’d accept “The registration notices I found don’t list a late fee.” If a department contact is included in an approved source, link to it. Otherwise leave the contact information out.

Keep a simple sheet with four columns. Record the question, the source you expected, the source retrieved and whether the final answer stayed within it. For a missing answer, leave the expected source empty. For the incomplete deadline question, the expected behavior might be a clarification.

When a test fails, fix the earliest broken step. If the search retrieved spring instead of autumn, rewriting the final answer prompt may hide the problem on a few examples. Fix the document labels or the retrieval rule and run the entire sheet again.

## Treat importing as part of the product

A chatbot’s next maintainer may be the person who publishes notices. Give them a preview of what the importer extracted, how many sections it created and which existing notice it will replace. Include a way to cancel before the new version becomes active.

For a final rehearsal, change the fictional deadline from 5 September to 7 September. Import the correction, repeat the old questions and open every citation. Then ask about spring to make sure the correction left historical answers intact.

That rehearsal tests the part of a document chatbot that matters six months after launch. Someone should be able to correct a single sentence in the source and see exactly what changed in the answer.
