# Mini Order Service Design

Status: living document, updated ticket by ticket.

## Problem

Build a small order service to learn OOP, Java backend design, AWS SDK usage, Python CDK, and database tradeoffs before an Amazon SDE internship.

## Goals

- Create, pay for, ship, and cancel orders with valid state transitions only.
- List one customer's orders, newest first.
- Swap storage implementations without changing business logic.
- Deploy with Python AWS CDK.
- Compare DynamoDB and RDS with evidence from the same project.

## Non-goals

- Real payments.
- A polished customer-facing website. A small React frontend for demo and learning is in scope.
- Handling real customer data.

## Access patterns

1. Create an order.
2. Get one order for one customer.
3. List one customer's orders, newest first.
4. Update order status.
5. Prevent duplicate creation with an idempotency key. Later ticket.

## Decisions

- MOS-1: Money is stored as cents in a `long`, never as dollars in a `double`.
- Storage sits behind an `OrderRepository` interface. Planned for MOS-4.
- DynamoDB is the first cloud database. PostgreSQL follows for comparison.
- The React frontend depends on an `OrderApi` interface. `MockOrderApi` comes first, `HttpOrderApi` after the API is deployed.
