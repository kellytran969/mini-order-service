# Mini Order Service Frontend

React and TypeScript frontend for the Mini Order Service.

## Run it

```bash
npm install
npm run dev
```

## Design rule

Components never call `fetch` directly. They depend on the `OrderApi`
interface in `src/api/orderApi.ts`.

- `MockOrderApi` returns sample data so the UI can be built before the backend exists.
- `HttpOrderApi` will call API Gateway in a later ticket.

This is the same idea as the Java `OrderRepository` interface: depend on a
contract, swap the implementation.

## Later tickets

- MOS-9: Build the order list, create order form, and status actions against the mock API.
- MOS-10: Connect to the deployed API, handle loading and error states, and deploy the frontend with CDK.
