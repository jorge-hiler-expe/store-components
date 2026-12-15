import React, { useCallback } from 'react'
import { applyModifiers, useCssHandles } from 'vtex.css-handles'

import { useGift } from './shared/giftContext'
import { useSaveGift } from './shared/giftCustomData'

// WORKSHOP · Bloques 1, 2 y 3: gift-notice block, the single reader of the
// gift context. One instance per place, each with its variant.

type Variant = 'header' | 'shelf' | 'pdp' | 'minicart'

interface Props {
  variant?: Variant
}

const CSS_HANDLES = ['giftNotice', 'giftNoticeRemove'] as const

const TEXTS: Record<Variant, string> = {
  header: 'Modo regalo activo',
  shelf: 'Ideal para regalar',
  pdp:
    'Este pedido se enviará como regalo. Podrás escribir la dedicatoria en el carrito.',
  minicart: 'Modo regalo activo',
}

const CLASSES: Record<Variant, string> = {
  header: 't-small c-on-emphasis bg-emphasis br-pill ph3 pv1',
  shelf: 'dib t-mini c-on-emphasis bg-emphasis br2 ph2 pv1 mb2',
  pdp: 't-small c-emphasis ba b--emphasis br2 pa3 mv3',
  minicart: 'flex items-center justify-between t-small bg-muted-5 pa4',
}

interface RemoveProps {
  className: string
}

// Minicart only: its own component, so the order-manager hook runs only where it is needed
function RemoveGiftButton({ className }: RemoveProps) {
  const saveGift = useSaveGift()

  const handleClick = useCallback(
    function handleClick() {
      // The context goes off right away; the cart flag is best effort
      saveGift(false).catch(function logError(error: unknown) {
        console.error(error)
      })
    },
    [saveGift]
  )

  return (
    <button
      type="button"
      className={`${className} bn bg-transparent c-link underline pointer`}
      onClick={handleClick}
    >
      Quitar
    </button>
  )
}

function GiftNotice({ variant = 'header' }: Props) {
  const { isGift } = useGift()
  const { handles } = useCssHandles(CSS_HANDLES)

  if (!isGift) return null

  // giftNotice--header, giftNotice--shelf...: one handle, one modifier per reader
  return (
    <div
      className={`${applyModifiers(handles.giftNotice, variant)} ${
        CLASSES[variant]
      }`}
    >
      <span>{TEXTS[variant]}</span>
      {variant === 'minicart' && (
        <RemoveGiftButton className={handles.giftNoticeRemove} />
      )}
    </div>
  )
}

export default GiftNotice
