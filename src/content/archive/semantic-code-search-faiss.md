Keyword search works when you remember the exact term. It fails when the question and the source use different words. A semantic search flow solves a different problem: find the closest meaning, then use that source as context for an answer.

![AI knowledge base architecture](/projects/ai-knowledge-architecture.svg)

## The two flows

The application has an ingestion path and a query path.

Ingestion stores a file, embeds its description, and adds the vector to a FAISS index. Querying embeds the question and retrieves the nearest indexed entry. The chat view then sends the associated source file to OpenRouter along with the question.

The important boundary is that the model does not answer from memory alone. It receives a retrieved artifact that a developer can inspect.

## Embedding and indexing

The project uses SentenceTransformers with the all-MiniLM-L6-v2 model. Embeddings are generated locally, so source descriptions do not need to be sent to an embedding provider. FAISS stores the vectors and performs inner-product search.

The metadata is intentionally simple: a local JSON knowledge base points to uploaded files. That keeps the prototype inspectable, but it also means the index and storage do not behave like a multi-user service. There is no tenant isolation, no access control, and no managed durability.

A production version would separate at least three concerns:

1. Metadata in a relational database.
2. Files in object storage with access rules.
3. Vectors in a managed or rebuildable index.

## Grounding the chat response

The chat flow retrieves the best match and sends it as context. That is a useful grounding mechanism, but it is not a guarantee of correctness. Retrieval can return a plausible but wrong file, and the model can still misread the source.

The interface should make the source visible. A user needs to know which artifact informed the answer. The backend should also treat uploaded code as untrusted input: files may contain secrets, prompt injection text, or instructions that should not be followed.

## The constraints are part of the design

The current implementation uses one best-matching file. That keeps prompts small and makes the answer traceable, but it misses cases where relevant material is spread across multiple documents. The next step is chunking and multi-document retrieval, not simply a larger prompt.

There is also no authentication. That is acceptable for a local personal project and unacceptable for a shared deployment. Uploaded filenames are made unique and secure, provider keys live in environment variables, and knowledge-base content is excluded from version control, but those are baseline protections rather than a complete security model.

## What I would test next

A semantic search project needs evaluation, not just a working demo. Useful next tests would include:

- A labelled set of questions and expected source files.
- Retrieval recall at one, three, and five results.
- Chunking strategies for long code files.
- Behaviour when the nearest match is not actually relevant.
- Prompt-injection attempts embedded in uploaded content.

## Takeaway

Semantic search is a retrieval product, not a model trick. The value comes from a clear ingestion path, an inspectable source boundary, and honest limits around accuracy, access, and scale. You can explore the code in the [AI knowledge base repository](https://github.com/SushantBuche-107/ai-knowledge-base-code-assistant).
