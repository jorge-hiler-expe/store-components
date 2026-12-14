import React, { useCallback, useState } from 'react'
import { FormattedMessage, defineMessages } from 'react-intl'
import { OrderItems } from 'vtex.order-items'
import { useCssHandles, applyModifiers } from 'vtex.css-handles'

// Static ids so the react builder can extract them (messages builder)
const messages = defineMessages({
  button: { id: 'store/quick-add-to-cart.button' },
  adding: { id: 'store/quick-add-to-cart.adding' },
  added: { id: 'store/quick-add-to-cart.added' },
  error: { id: 'store/quick-add-to-cart.error' },
})

const CSS_HANDLES = [
  'quickAddToCart',
  'quickAddToCartButton',
  'quickAddToCartFeedback',
] as const

type Status = 'idle' | 'loading' | 'added' | 'error'

interface Props {
  // SKU id (item id), not the product id
  skuId?: string
  seller?: string
  quantity?: number
}

/**
 * Adds a SKU to the cart with the hook of vtex.order-items.
 * The hook runs the checkout mutation for us and updates the local
 * orderForm, so the minicart refreshes without any extra code.
 *
 * Button texts come from the messages builder (store/… ids): they are
 * not editable in the Site Editor, they are overwritten with the
 * saveV2 mutation of vtex.messages.
 */
function QuickAddToCart({ skuId, seller = '1', quantity = 1 }: Props) {
  const { handles } = useCssHandles(CSS_HANDLES)
  const { addItems } = OrderItems.useOrderItems()
  const [status, setStatus] = useState<Status>('idle')

  const handleClick = useCallback(async () => {
    if (!skuId) {
      return
    }

    setStatus('loading')

    try {
      await addItems([{ id: skuId, quantity, seller }])
      setStatus('added')
    } catch (error) {
      console.error('[QuickAddToCart] addItems failed', error)
      setStatus('error')
    }
  }, [addItems, skuId, quantity, seller])

  if (!skuId) {
    return null
  }

  const isLoading = status === 'loading'

  return (
    // Adds ".quickAddToCart--idle | --loading | --added | --error"
    <div className={`${applyModifiers(handles.quickAddToCart, status)} mv4`}>
      <button
        type="button"
        className={`${handles.quickAddToCartButton} pointer bn br2 ph6 pv4 t-action bg-action-primary c-on-action-primary`}
        onClick={handleClick}
        disabled={isLoading}
      >
        <FormattedMessage
          {...(isLoading ? messages.adding : messages.button)}
        />
      </button>

      {(status === 'added' || status === 'error') && (
        <p className={`${handles.quickAddToCartFeedback} t-small mt3 mb0`}>
          <FormattedMessage
            {...(status === 'added' ? messages.added : messages.error)}
            values={{ quantity }}
          />
        </p>
      )}
    </div>
  )
}

export default QuickAddToCart
