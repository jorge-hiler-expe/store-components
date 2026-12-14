/**
 * Minimal types for vtex.order-items, enough for the session 5 examples.
 * `vtex setup --typings` downloads the official ones; if you run it,
 * delete this file to avoid duplicate declarations.
 */
declare module 'vtex.order-items' {
  interface ItemToAdd {
    // SKU id
    id: string
    quantity: number
    seller: string
  }

  interface OrderItemsContext {
    // Adds the items to the cart and updates the local orderForm
    addItems: (items: ItemToAdd[]) => Promise<unknown>
  }

  export const OrderItems: {
    useOrderItems: () => OrderItemsContext
  }
}
