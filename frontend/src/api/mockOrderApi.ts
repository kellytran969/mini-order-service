import type { CreateOrderRequest, OrderDto, OrderStatus } from "../types/order";
import type { OrderApi } from "./orderApi";

const sampleOrders: OrderDto[] = [
  {
    id: "order-1001",
    customerId: "customer-1",
    status: "PAID",
    items: [
      {
        productId: "book-java-oop",
        quantity: 1,
        unitPrice: { cents: 1299, currency: "USD" },
      },
    ],
    total: { cents: 1299, currency: "USD" },
    createdAt: "2026-12-11T12:00:00Z",
  },
  {
    id: "order-1002",
    customerId: "customer-1",
    status: "CREATED",
    items: [
      {
        productId: "notebook",
        quantity: 2,
        unitPrice: { cents: 501, currency: "USD" },
      },
    ],
    total: { cents: 1002, currency: "USD" },
    createdAt: "2026-12-11T13:00:00Z",
  },
];

/** In-memory fake so the UI can be built before the backend exists. */
export class MockOrderApi implements OrderApi {
  private orders: OrderDto[] = [...sampleOrders];

  async listOrders(customerId: string): Promise<OrderDto[]> {
    return this.orders.filter((order) => order.customerId === customerId);
  }

  async createOrder(request: CreateOrderRequest): Promise<OrderDto> {
    const totalCents = request.items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice.cents,
      0,
    );
    const order: OrderDto = {
      id: `order-${1000 + this.orders.length + 1}`,
      customerId: request.customerId,
      status: "CREATED",
      items: request.items,
      total: { cents: totalCents, currency: "USD" },
      createdAt: new Date().toISOString(),
    };
    this.orders = [order, ...this.orders];
    return order;
  }

  async payOrder(customerId: string, orderId: string): Promise<OrderDto> {
    return this.updateStatus(customerId, orderId, "PAID");
  }

  async shipOrder(customerId: string, orderId: string): Promise<OrderDto> {
    return this.updateStatus(customerId, orderId, "SHIPPED");
  }

  async cancelOrder(customerId: string, orderId: string): Promise<OrderDto> {
    return this.updateStatus(customerId, orderId, "CANCELLED");
  }

  private updateStatus(
    customerId: string,
    orderId: string,
    status: OrderStatus,
  ): OrderDto {
    const order = this.orders.find(
      (candidate) => candidate.id === orderId && candidate.customerId === customerId,
    );
    if (!order) {
      throw new Error(`Order not found: ${orderId}`);
    }
    const updated = { ...order, status };
    this.orders = this.orders.map((candidate) =>
      candidate.id === orderId ? updated : candidate,
    );
    return updated;
  }
}
