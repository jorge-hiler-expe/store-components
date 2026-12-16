/**
 * Minimal types for vtex.order-placed, enough for this workshop.
 * `vtex setup --typings` downloads the official ones; if you run it,
 * delete this file to avoid duplicate declarations.
 */
declare module 'vtex.order-placed/OrderContext' {
  interface Order {
    orderId: string
  }

  export function useOrder(): Order
}
