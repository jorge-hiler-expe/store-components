import React, { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { GiftContext } from './shared/giftContext'

// WORKSHOP · Bloque 1: gift-provider block, mounted for the whole store by
// storeWrapper (CustomContext slot) in training-theme/store/blocks/global.jsonc

const STORAGE_KEY = 'sirena.giftMode'

interface Props {
  children?: ReactNode
}

function GiftProvider({ children }: Props) {
  const [isGift, setIsGift] = useState(false)

  // localStorage only exists in the browser: read it after mounting (SSR safe)
  useEffect(function readStoredGiftMode() {
    setIsGift(window.localStorage.getItem(STORAGE_KEY) === 'true')
  }, [])

  // Called from click handlers only, so it always runs in the browser
  const setGift = useCallback(function setGift(value: boolean) {
    setIsGift(value)
    window.localStorage.setItem(STORAGE_KEY, String(value))
  }, [])

  // Stable value: the provider wraps every page, avoid re-rendering the store
  const value = useMemo(() => ({ isGift, setGift }), [isGift, setGift])

  return <GiftContext.Provider value={value}>{children}</GiftContext.Provider>
}

export default GiftProvider
