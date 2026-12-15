import React, { useCallback, useState } from 'react'
import { useCssHandles } from 'vtex.css-handles'

import { useGift } from './shared/giftContext'
import { useSaveGift } from './shared/giftCustomData'

// WORKSHOP · Bloques 2 y 3: gift-mode-toggle block, the button of /regalos

const CSS_HANDLES = ['giftToggle'] as const

function GiftModeToggle() {
  const { isGift } = useGift()
  const saveGift = useSaveGift()
  const { handles } = useCssHandles(CSS_HANDLES)
  const [saving, setSaving] = useState(false)

  const handleClick = useCallback(
    async function handleClick() {
      setSaving(true)
      try {
        await saveGift(!isGift)
      } catch (error) {
        // The context already changed; the shopper can still mark the gift in the cart
        console.error(error)
      } finally {
        setSaving(false)
      }
    },
    [isGift, saveGift]
  )

  return (
    <button
      type="button"
      className={`${handles.giftToggle} pointer bg-action-primary c-on-action-primary bn br2 ph5 pv3 t-action`}
      disabled={saving}
      onClick={handleClick}
    >
      {isGift ? 'Desactivar modo regalo' : 'Activar modo regalo'}
    </button>
  )
}

export default GiftModeToggle
