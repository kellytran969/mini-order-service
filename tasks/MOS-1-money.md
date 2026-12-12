# MOS-1: Implement the Money value object

Assignee: Khanh
Reviewer: Mentor
Status: IN PROGRESS

## Why this ticket exists

Orders deal with money. If money can be negative, or if dollars are stored in a `double`, totals will eventually be wrong. We fix that at the smallest possible level first: one class that protects its own rules.

## Concepts

- Class versus object
- State in fields, behavior in methods
- Encapsulation with `private` fields
- Invariant: a rule that must always be true
- Immutability with `final`
- `equals`, `hashCode`, and `toString`

## Files to edit

- `src/main/java/com/khanh/orders/domain/Money.java`
- `src/test/java/com/khanh/orders/domain/MoneyTest.java` (add your own tests)

## Acceptance criteria

1. `new Money(1299, "USD")` creates money worth 12 dollars and 99 cents.
2. Negative cents are rejected with `IllegalArgumentException`.
3. Currency is required: null, blank, or not exactly 3 letters is rejected with `IllegalArgumentException`.
4. Currency is normalized: `" usd "` becomes `"USD"`.
5. `cents()` and `currency()` return the stored values.
6. `add` returns a new `Money` and does not change either original object.
7. Adding different currencies is rejected with `IllegalArgumentException`.
8. Adding null is rejected with `IllegalArgumentException`.
9. `multiply(3)` returns a new `Money` with 3 times the cents.
10. Multiplying by a negative number is rejected with `IllegalArgumentException`.
11. Two `Money` objects with the same cents and currency are equal and have the same hash code.
12. `toString()` returns text like `USD 12.99`, `USD 0.05`, and `USD 12.00`.
13. At least 3 tests written by Khanh are added to `MoneyTest.java`.
14. `mvn test` passes.

## Stretch goal, only if the rest is easy

Use `Math.addExact` and `Math.multiplyExact` so overflow throws `ArithmeticException` instead of silently wrapping to a wrong value. Add a test for it.

## Questions to answer when you submit for review

1. What is the difference between a class and an object?
2. What invariant does `Money` protect?
3. Why are the fields `private` and `final`?
4. Why store money as cents in a `long` instead of dollars in a `double`?
5. Why does `add` return a new object instead of changing `this`?

## How to submit

Send your `Money.java`, your added tests, the `mvn test` output, and your 5 answers. Expect code review comments. That is the point.
