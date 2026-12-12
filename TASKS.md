# Task Board

Status key: TODO, IN PROGRESS, IN REVIEW, DONE

| Ticket | Title | Concept you learn | Status |
| --- | --- | --- | --- |
| MOS-1 | Implement the Money value object | Classes, objects, encapsulation, invariants, immutability | IN PROGRESS |
| MOS-2 | Implement OrderItem | Composition, validation, value objects inside entities | TODO |
| MOS-3 | Implement Order and status transitions | Enums, state machines, defensive copying | TODO |
| MOS-4 | OrderService with OrderRepository interface | Interfaces, polymorphism, dependency injection, fakes | TODO |
| MOS-5 | Pricing and notification strategies | Strategy pattern, composition over inheritance | TODO |
| MOS-6 | DynamoDbOrderRepository with AWS SDK for Java | Adapters, mapping, conditional writes, access patterns | TODO |
| MOS-7 | Python CDK stack for the DynamoDB table | Constructs, synth, diff, IAM least privilege, CDK tests | TODO |
| MOS-8 | Java Lambda and API Gateway routes | DTOs, validation, error mapping, logging | TODO |
| MOS-9 | React frontend with mock API | Components, props, state, forms, API client interface | TODO |
| MOS-10 | Connect frontend to deployed API and deploy with CDK | HTTP client, CORS, env config, S3 and CloudFront basics | TODO |
| MOS-11 | PostgresOrderRepository and decision memo | SQL, joins, transactions, RDS versus DynamoDB | TODO |
| MOS-12 | Design doc, README polish, and demo | Technical writing, tradeoffs, production readiness | TODO |

## Definition of done for every ticket

- Code compiles.
- Tests pass with `mvn test`. Frontend tickets also pass `npm run typecheck` and `npm run build`.
- New behavior has new tests.
- Khanh can explain what each new class is responsible for.
- Mentor review comments are addressed.
