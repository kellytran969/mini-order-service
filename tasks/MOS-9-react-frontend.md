# MOS-9: React frontend with mock API

Assignee: Khanh
Reviewer: Mentor
Status: TODO, starts after the Java core tickets

## Why this ticket exists

A backend is easier to demo and debug when you can see it. The frontend also teaches the same design idea as the backend: depend on an interface, swap the implementation.

## Concepts

- Components, props, and state
- Controlled forms
- Loading, error, and empty states
- TypeScript types that mirror backend DTOs
- API client interface: `OrderApi`, with `MockOrderApi` now and `HttpOrderApi` later

## Acceptance criteria

1. Order list shows id, status, items, and formatted total.
2. Create order form validates product id, quantity of at least 1, and price before submitting.
3. Pay, ship, and cancel buttons appear only for valid status transitions.
4. Loading, error, and empty states are visible and clear.
5. No component calls `fetch` directly. All data goes through `OrderApi`.
6. `npm run typecheck` and `npm run build` pass.

## Questions to answer when you submit for review

1. Why do components depend on `OrderApi` instead of calling `fetch` directly?
2. Which state lives in `App`, and which state lives in the form? Why?
3. How does the frontend avoid showing a Ship button for a cancelled order?
