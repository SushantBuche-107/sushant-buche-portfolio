A commerce repository can look modular while every feature still shares one deployment and one data path. The harder question is whether the boundaries are real enough to survive change. The Modular eCommerce Platform is an attempt to make those boundaries explicit without turning local development into a distributed-systems exercise.

![Modular commerce architecture](/projects/modular-ecommerce-architecture.svg)

## One gateway, five modules

The Angular storefront and admin workspace call a YARP gateway. The gateway routes traffic to Auth, Catalog, Cart, Order, and Notification services. Each service owns its endpoint modules and can be reasoned about independently, while the monorepo keeps local orchestration manageable.

This is a useful middle ground. It is not a claim that every module must be deployed separately on day one. It is a structure that makes separation possible without hiding the operational cost.

## Read and write paths do not have to use the same tool

Catalog writes use EF Core and migrations. Read-heavy catalog and order queries use Dapper. That split is deliberate: entity tracking and migrations are helpful for writes, while explicit SQL is often clearer for shaped read models.

The trade-off is two data-access styles to understand. The benefit is that each path can be optimized for its actual job instead of forcing one abstraction to cover both.

## Redis is not only a cache

Redis holds cached product data, persistent carts, and feature-flag state. That gives the storefront fast reads and lets runtime controls change without rebuilding the Angular application.

The feature flags are the interesting part. A flag that hides the cart UI must also make the cart API return a feature-disabled response. One source of truth across the UI and API is more valuable than a flag that only changes a button.

## Orders create an event boundary

Checkout publishes order.created to RabbitMQ. The notification service consumes it and logs a simulated confirmation email. The checkout request does not wait for notification delivery.

That is a good asynchronous boundary because a notification failure should not invalidate a completed order. It also adds a broker, a consumer, and a new failure mode. The project keeps the consumer simple and says clearly that email delivery is simulated.

## What the repository verifies, and what it does not

The README documents a .NET restore and build, an Angular production build, and EF Core migrations for the relevant services. Those are meaningful checks. They are not a load test, a security review, or a payment integration.

The demo OTP and seeded users are local-development conveniences. They must be replaced before any real deployment. The same is true for the placeholder notification flow and the absence of a payment provider.

## Trade-offs worth naming

- A monorepo makes local orchestration easier but can hide accidental cross-module coupling.
- Redis improves cart and catalog behaviour but adds a second stateful dependency.
- RabbitMQ creates a clean async boundary but increases operational surface area.
- Runtime flags are powerful but need an auditable admin model.

## Takeaway

Microservice-ready is not the same as microservices in production. The useful part of this project is the explicit contract between the gateway, modules, data stores, and events. You can inspect the implementation in the [Modular eCommerce Platform repository](https://github.com/SushantBuche-107/modular-ecommerce-platform).
