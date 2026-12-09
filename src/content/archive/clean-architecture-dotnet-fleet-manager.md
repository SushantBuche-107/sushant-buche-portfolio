Clean Architecture is often presented as a folder layout. The more useful question is whether the constraints change how the code behaves. In a small service, five projects can be unnecessary ceremony. In a domain with lifecycle rules and audit requirements, the boundaries can earn their keep.

![Fleet Manager architecture](/projects/fleet-manager-architecture.svg)

## Dependency direction is the product

Fleet Manager separates API, Application, Contracts, Domain, and Infrastructure. The Domain project has no outward dependencies. Application depends on Domain and Contracts. Infrastructure implements persistence and depends inward.

The practical benefit is not a prettier diagram. It is that domain rules can be reasoned about without a web request, a database, or a specific serializer. If a hostname value object is invalid, that decision lives in the model rather than in a controller.

## Model the rules where they belong

The node aggregate owns its identity, hostname, IP address, lifecycle state, and last-seen metadata. Hostname and IP address are value objects with validation. State transitions such as MarkHealthy and MarkUnreachable are expressed as domain methods.

That is more verbose than a public setter on an entity. It is also easier to protect. A future endpoint cannot accidentally put a node into an impossible state without changing the model.

## Audit at the persistence edge

Every update to an auditable entity needs an audit entry. Asking each command handler to remember that requirement is a reliability problem waiting to happen. The project uses an EF Core save-changes interceptor to record entity name, identifier, action, actor, and timestamp.

The trade-off is that important behaviour now exists in the persistence layer. That behaviour needs integration tests. It should not become invisible magic. An interceptor is a good fit when the rule is genuinely cross-cutting and the test strategy covers it.

## A foundation is not a finished service

The repository currently stops at the architectural foundation. The solution builds and hosts a Swagger-enabled API. The node endpoints, DbContext registration in the host, migrations, SSH health probes, authentication, role-based authorization, and tests are still roadmap work.

That boundary is important. A Clean Architecture diagram can make a repository look more complete than it is. The README calls out the missing wiring so reviewers can judge the foundation for what it is.

## What would make the architecture prove itself

The next slice should be small and end-to-end:

1. Register the DbContext and audit interceptor.
2. Generate the initial migration.
3. Add one node registration command and one list query.
4. Test the aggregate rules and the audit record together.
5. Add a health probe only after the persistence path is trustworthy.

That sequence would validate the boundaries against a real request instead of adding more layers in advance.

## Takeaway

Clean Architecture is useful when it enforces a dependency rule the product actually needs. In Fleet Manager, the domain model and audit boundary justify the structure. The remaining work is to connect it to persistence and prove the design with tests. You can review the current state in the [Fleet Manager repository](https://github.com/SushantBuche-107/fleet-manager).
