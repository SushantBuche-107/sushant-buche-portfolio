Most AI demos put the workflow in application code: call a model, parse the response, call the next tool, repeat. That is quick to start and difficult to review when the sequence changes. AgentFlow explores a different starting point: describe the pipeline as data, then let an orchestrator resolve and run the nodes.

![AgentFlow architecture](/projects/agentflow-architecture.svg)

## Why make the workflow data?

A workflow expressed in YAML can be reviewed, diffed, versioned, and reused without editing the scheduler. The orchestration layer only needs to understand nodes, implementations, order, and context. Domain logic stays inside agents.

That separation is the core idea. The orchestrator owns control flow. The agent owns the work. An implementation can change without rewriting the execution engine.

## The execution model

The sample workflow lists an entry node and an ordered set of steps. Each step has an id, a type, and a dotted path to a Python callable.

~~~yaml
version: '1.0'
id: demo_workflow
description: Demo workflow: Invoice + RAG agent integration
entry: invoice_start
nodes:
  - id: invoice_start
    type: InputHandler
    impl: agents.invoice_agent.worker.InvoiceAgent.run
    next: invoice_validate
  - id: rag_search
    type: InputHandler
    impl: agents.rag_agent.worker.RAGAgent.run
    next: workflow_end
~~~

The scheduler resolves those paths, executes each node, and records the result under the node id in a shared context. The next node can inspect the input and any previous result without a second coordination store.

That design is easy to reason about because execution is sequential. It is also deliberately limited. A production orchestration layer eventually needs a DAG, parallel branches, conditional edges, and stronger validation.

## Failure handling and context

Every network call and model call can fail. AgentFlow gives the scheduler configurable retry attempts and records errors instead of terminating silently. Each node result is also published to Kafka on the agentflow topic, which creates an observability boundary separate from the HTTP response.

This is useful even in a prototype. The Kafka event is not there to make the demo look distributed. It establishes a place where a future consumer could replay results, build a dashboard, or decouple downstream processing.

The shared context remains a dictionary for now. A stricter model would use typed envelopes for every node and explicit context schemas.

## What is intentionally missing

The repository is a reference scaffold, not a production agent platform. The README is explicit about the missing pieces:

- No DAG execution, branching, or parallel nodes.
- No strict Pydantic request models or YAML schema validation.
- No workflow-run persistence in PostgreSQL.
- No Redis locks or idempotency keys.
- No authentication or sandboxed execution.
- No test suite or CI yet.

Those omissions matter. Dynamic dotted-path resolution is convenient in a trusted local project and dangerous for arbitrary user-supplied workflows. Before any public deployment, the implementation would need an allow-list for agent paths, resource limits, and a clear authorisation model.

## What I would build next

The next useful slice is not more agents. It is making the existing control plane trustworthy: strict schemas, explicit node results, safer resolution, and a small test suite around retries and context propagation. After that, DAG execution can be added without guessing whether the current state is correct.

You can review the implementation and roadmap in the [AgentFlow repository](https://github.com/SushantBuche-107/agentflow).

## Takeaway

Declarative orchestration is valuable because it makes the shape of a workflow visible. It is only safe when validation and execution boundaries are treated as first-class engineering work. A scaffold can be useful, but it should say exactly where the scaffold ends.
