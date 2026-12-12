import { formatMoney, type OrderDto } from "../types/order";

interface OrderListProps {
  orders: OrderDto[];
}

/**
 * TODO MOS-9: Add status action buttons (pay, ship, cancel).
 * Buttons should be enabled only for valid transitions:
 * CREATED can pay or cancel, PAID can ship or cancel,
 * SHIPPED and CANCELLED are final.
 */
export function OrderList({ orders }: OrderListProps) {
  if (orders.length === 0) {
    return <p>No orders yet.</p>;
  }

  return (
    <ul>
      {orders.map((order) => (
        <li key={order.id}>
          <strong>{order.id}</strong> - {order.status} - {formatMoney(order.total)}
          <ul>
            {order.items.map((item) => (
              <li key={item.productId}>
                {item.productId} x {item.quantity} at {formatMoney(item.unitPrice)}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
