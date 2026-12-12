import type { CreateOrderRequest, OrderDto } from "../types/order";

/**
 * The contract the UI depends on.
 *
 * Components use this interface only. They do not know whether data
 * comes from mock data or from API Gateway. Same idea as the Java
 * OrderRepository interface.
 */
export interface OrderApi {
  listOrders(customerId: string): Promise<OrderDto[]>;
  createOrder(request: CreateOrderRequest): Promise<OrderDto>;
  payOrder(customerId: string, orderId: string): Promise<OrderDto>;
  shipOrder(customerId: string, orderId: string): Promise<OrderDto>;
  cancelOrder(customerId: string, orderId: string): Promise<OrderDto>;
}
