import { useEffect, useState } from "react";
import { MockOrderApi } from "./api/mockOrderApi";
import type { OrderApi } from "./api/orderApi";
import { OrderList } from "./components/OrderList";
import type { OrderDto } from "./types/order";

// Later ticket: swap MockOrderApi for HttpOrderApi.
// Nothing else in the UI should need to change.
const orderApi: OrderApi = new MockOrderApi();
const CUSTOMER_ID = "customer-1";

export default function App() {
  const [orders, setOrders] = useState<OrderDto[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    orderApi
      .listOrders(CUSTOMER_ID)
      .then(setOrders)
      .catch((caught: unknown) => {
        setError(caught instanceof Error ? caught.message : "Failed to load orders");
      });
  }, []);

  return (
    <main>
      <h1>Mini Order Service</h1>
      <p>React frontend, currently running on mock data.</p>
      {error ? <p role="alert">{error}</p> : <OrderList orders={orders} />}
      {/* TODO MOS-9: Create order form goes here. */}
    </main>
  );
}
