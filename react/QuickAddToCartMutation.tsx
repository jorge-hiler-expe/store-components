import React, { useCallback, useState } from 'react'
import { FormattedMessage, defineMessages } from 'react-intl'
import { useMutation } from 'react-apollo'
import { OrderForm } from 'vtex.order-manager'
import MutationAddToCart from 'vtex.checkout-resources/MutationAddToCart'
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
  skuId?: string
  seller?: string
  quantity?: number
}

interface AddToCartData {
  addToCart: Record<string, unknown>
}

/**
 * Same button as QuickAddToCart, but running the checkout mutation by hand
 * with react-apollo. The mutation only changes the cart on the server:
 * the local orderForm (and the minicart) do not know about it until we
 * call setOrderForm with the orderForm the mutation returns.
 *
 * Use the hook when it exists; run your own operation when you need
 * something the hook does not cover.
 */
function QuickAddToCartMutation({ skuId, seller = '1', quantity = 1 }: Props) {
  const { handles } = useCssHandles(CSS_HANDLES)
  const { setOrderForm } = OrderForm.useOrderForm()
  const [addToCart, { loading }] = useMutation<AddToCartData>(MutationAddToCart)
  const [status, setStatus] = useState<Status>('idle')

  const handleClick = useCallback(async () => {
    if (!skuId) {
      return
    }

    setStatus('loading')

    try {
      const { data } = await addToCart({
        variables: {
          items: [{ id: Number(skuId), quantity, seller }],
        },
      })

      // Comment this line out in the demo: the minicart stays the same
      // until the page is reloaded
      if (data?.addToCart) {
        setOrderForm(data.addToCart)
      }

      setStatus('added')
    } catch (error) {
      console.error('[QuickAddToCartMutation] addToCart failed', error)
      setStatus('error')
    }
  }, [addToCart, setOrderForm, skuId, quantity, seller])

  if (!skuId) {
    return null
  }

  return (
    <div className={`${applyModifiers(handles.quickAddToCart, status)} mv4`}>
      <button
        type="button"
        className={`${handles.quickAddToCartButton} pointer bn br2 ph6 pv4 t-action bg-action-secondary c-on-action-secondary`}
        onClick={handleClick}
        disabled={loading}
      >
        <FormattedMessage
          {...(loading ? messages.adding : messages.button)}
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

export default QuickAddToCartMutation
