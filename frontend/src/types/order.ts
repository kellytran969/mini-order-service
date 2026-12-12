export type OrderStatus = "CREATED" | "PAID" | "SHIPPED" | "CANCELLED";

export interface MoneyDto {
  cents: number;
  currency: string;
}

export interface OrderItemDto {
  productId: string;
  quantity: number;
  unitPrice: MoneyDto;
}

export interface OrderDto {
  id: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItemDto[];
  total: MoneyDto;
  createdAt: string;
}

export interface CreateOrderRequest {
  customerId: string;
  items: OrderItemDto[];
}

/** Same rule as the Java Money class: cents in, display text out. */
export function formatMoney(money: MoneyDto): string {
  const dollars = Math.floor(money.cents / 100);
  const cents = money.cents % 100;
  return `${money.currency} ${dollars}.${String(cents).padStart(2, "0")}`;
}
