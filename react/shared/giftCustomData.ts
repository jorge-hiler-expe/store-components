import { useCallback } from 'react'
import { OrderForm } from 'vtex.order-manager'

import { useGift } from './giftContext'

// WORKSHOP · Bloque 3: useSaveGift(), shared by GiftModeToggle and the
// minicart variant of GiftNotice

const APP_ID = 'sirena-gift'
// Before the cart loads, order-manager uses a placeholder id
const PLACEHOLDER_ID = 'default-order-form'

// The same customData the checkout script reads: the flag travels with the cart
async function saveGiftFlag(orderFormId: string, value: boolean) {
  const response = await fetch(
    `/api/checkout/pub/orderForm/${orderFormId}/customData/${APP_ID}/isGift`,
    {
      method: 'PUT',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      // customData always stores strings
      body: JSON.stringify({ value: String(value) }),
    }
  )

  if (!response.ok) {
    // CHK0090 / CHK0091: the app or the field is not in the orderForm configuration
    throw new Error(`[sirena-gift] PUT isGift failed with ${response.status}`)
  }
}

// Changes the gift mode in the store (context) and in the cart (customData)
export function useSaveGift(): (value: boolean) => Promise<void> {
  const { setGift } = useGift()
  const { orderForm } = OrderForm.useOrderForm()
  const orderFormId = orderForm.id

  return useCallback(
    async function saveGift(value: boolean) {
      setGift(value)
      // No cart yet: the checkout script copies the flag from localStorage (block 4)
      if (!orderFormId || orderFormId === PLACEHOLDER_ID) return
      await saveGiftFlag(orderFormId, value)
    },
    [orderFormId, setGift]
  )
}
