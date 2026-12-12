# Mini Order Service

A hands-on preparation project for Khanh's Amazon SDE internship.

Mentor and intern workflow:

1. The mentor assigns one ticket at a time from `TASKS.md`.
2. Khanh implements the ticket and writes tests.
3. Khanh sends the code, or asks for review of the files in this project.
4. The mentor reviews correctness, encapsulation, naming, tests, and design tradeoffs.
5. Khanh fixes review comments. A ticket is done only when tests pass and Khanh can explain the design out loud.

## Stack

- Java 21 for the backend
- JUnit 5 for tests
- Maven for build and dependencies
- AWS SDK for Java 2.x in a later ticket
- Python AWS CDK in a later ticket
- DynamoDB first, PostgreSQL and RDS concepts second
- React and TypeScript frontend in `frontend/`, mock API first, real API later

## Run the tests

```bash
mvn test
```

Run the frontend:

```bash
cd frontend
npm install
npm run dev
```

## Project rules

- Business rules live in domain classes, not in API handlers.
- AWS types stay out of the domain layer.
- Every ticket needs tests.
- No hardcoded AWS keys, ever.
- Small changes, one ticket at a time.

## Current ticket

MOS-1: Implement the `Money` value object. See `tasks/MOS-1-money.md`.
