/**
 * Minimal types for vtex.format-currency, enough for this workshop.
 * `vtex setup --typings` downloads the official ones; if you run it,
 * delete this file to avoid duplicate declarations.
 */
declare module 'vtex.format-currency' {
  import { FC } from 'react'

  // Formats a value in currency units with the store locale and currency
  export const FormattedCurrency: FC<{ value: number }>
}
