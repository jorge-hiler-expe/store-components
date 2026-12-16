import React, { useEffect, useState } from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { useOrder } from 'vtex.order-placed/OrderContext'

// WORKSHOP · Bloque 5: gift block on the order placed page. The order-placed
// query does not bring customData, so the order is read from the OMS user API,
// in the browser, with the shopper's own session (credentials: 'same-origin').

const APP_ID = 'sirena-gift'
// Right after the purchase the order may not be in OMS yet: retry a few times
const MAX_TRIES = 3
const RETRY_MS = 2000

const CSS_HANDLES = [
  'giftOrderSummary',
  'giftOrderSummaryTitle',
  'giftOrderSummaryMessage',
] as const

interface CustomApp {
  id: string
  fields: Record<string, string>
}

interface OmsOrder {
  customData?: { customApps?: CustomApp[] } | null
}

interface GiftFields {
  recipientName: string
  giftMessage: string
}

// Never customApps[0]: the order of the apps is not guaranteed
function readGift(order: OmsOrder): GiftFields | null {
  const app = order.customData?.customApps?.find(function isGiftApp(a) {
    return a.id === APP_ID
  })

  // customData stores strings: compare with 'true'
  if (!app || app.fields.isGift !== 'true') return null

  return {
    recipientName: app.fields.recipientName ?? '',
    giftMessage: app.fields.giftMessage ?? '',
  }
}

function GiftOrderSummary() {
  const { orderId } = useOrder()
  const { handles } = useCssHandles(CSS_HANDLES)
  const [gift, setGift] = useState<GiftFields | null>(null)

  useEffect(
    function loadGift() {
      if (!orderId) return undefined

      let cancelled = false
      let timer: ReturnType<typeof setTimeout> | undefined

      async function load(attempt: number) {
        try {
          const response = await fetch(`/api/oms/user/orders/${orderId}`, {
            credentials: 'same-origin',
          })

          if (response.ok) {
            const order: OmsOrder = await response.json()

            if (!cancelled) setGift(readGift(order))

            return
          }
          // 401/403: guest checkout without a session, nothing to show
          if (response.status === 401 || response.status === 403) return
        } catch (error) {
          console.error('[sirena-gift] order read failed', error)
        }

        if (!cancelled && attempt < MAX_TRIES) {
          timer = setTimeout(function retry() {
            load(attempt + 1)
          }, RETRY_MS)
        }
      }

      load(1)

      return function cleanup() {
        cancelled = true
        if (timer) clearTimeout(timer)
      }
    },
    [orderId]
  )

  if (!gift) return null

  // React escapes the text: the message written by the shopper is never parsed as HTML
  return (
    <div className={`${handles.giftOrderSummary} ba b--emphasis br2 pa5 mv5`}>
      <p className={`${handles.giftOrderSummaryTitle} t-heading-6 mt0 mb3`}>
        Este pedido es un regalo para {gift.recipientName}
      </p>
      {gift.giftMessage && (
        <blockquote
          className={`${handles.giftOrderSummaryMessage} t-body ma0 pl4 bl bw2 b--emphasis`}
        >
          {gift.giftMessage}
        </blockquote>
      )}
    </div>
  )
}

export default GiftOrderSummary
