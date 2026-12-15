// WORKSHOP · Bloque 1: gift mode context (contract shared by every gift block)
//
// What goes here:
// - GiftContext: the React context, created with a default value
//   (blocks rendered outside the provider must see "not a gift").
// - useGift(): the hook every block uses to read the context.

export interface GiftContextValue {
  isGift: boolean
  setGift: (value: boolean) => void
}

// TODO (WORKSHOP · Bloque 1): export const GiftContext
// TODO (WORKSHOP · Bloque 1): export function useGift(): GiftContextValue
