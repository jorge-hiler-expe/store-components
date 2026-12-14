/**
 * Minimal types for vtex.order-manager, enough for this workshop.
 * `vtex setup --typings` downloads the official ones; if you run it,
 * delete this file to avoid duplicate declarations.
 */
declare module 'vtex.order-manager' {
  interface Totalizer {
    id: string
    name?: string
    // Money in cents
    value: number
  }

  interface OrderFormItem {
    id: string
    quantity: number
  }

  interface OrderFormData {
    id: string
    items: OrderFormItem[]
    totalizers: Totalizer[]
    // Order total in cents
    value: number
  }

  interface OrderFormContext {
    orderForm: OrderFormData
    loading: boolean
    // Replaces the local orderForm, e.g. after a custom checkout mutation
    setOrderForm: (orderForm: Partial<OrderFormData>) => void
  }

  export const OrderForm: {
    useOrderForm: () => OrderFormContext
  }
}
