import React from 'react'
import type { ReactNode } from 'react'

// WORKSHOP · Bloque 1: gift-provider block.
// Register it in store/interfaces.json ("gift-provider") and mount it in
// training-theme with the CustomContext slot of storeWrapper (global.jsonc).
//
// What goes here:
// - The isGift state, persisted in localStorage with the key sirena.giftMode.
// - setGift, which changes the state and the stored value.
// - GiftContext.Provider (shared/giftContext.tsx) around children.

interface Props {
  children?: ReactNode
}

function GiftProvider({ children }: Props) {
  // TODO (WORKSHOP · Bloque 1): provide the gift context to the whole store
  return <>{children}</>
}

export default GiftProvider
