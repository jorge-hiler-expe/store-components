import { createContext, useContext } from 'react'

// WORKSHOP · Bloque 1: gift mode context (contract shared by every gift block)

export interface GiftContextValue {
  isGift: boolean
  setGift: (value: boolean) => void
}

function noop() {
  return undefined
}

// Default value: blocks rendered outside the provider see "not a gift" instead of crashing
export const GiftContext = createContext<GiftContextValue>({
  isGift: false,
  setGift: noop,
})

export function useGift() {
  return useContext(GiftContext)
}
