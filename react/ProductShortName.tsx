import React from 'react'
import { useProduct } from 'vtex.product-context'
import { useCssHandles } from 'vtex.css-handles'

const CSS_HANDLES = ['productShortName'] as const

const SEPARATOR = '-'

/**
 * Returns the part of the name before the first "-".
 * "Blusa color solido - manga larga" → "Blusa color solido"
 * A name without "-" is returned as it is.
 */
function getShortName(name: string) {
  const [firstPart] = name.split(SEPARATOR)

  return firstPart.trim()
}

/**
 * Reads the product from the product context. It only works inside a block
 * that provides that context, such as store.product or product-summary.shelf.
 */
function ProductShortName() {
  const { handles } = useCssHandles(CSS_HANDLES)
  const productContext = useProduct()
  const productName = productContext?.product?.productName

  // Outside a product context, or while the product loads, render nothing
  if (!productName) {
    return null
  }

  return (
    <p className={`${handles.productShortName} t-body c-muted-1 mt2 mb0`}>
      {getShortName(productName)}
    </p>
  )
}

export default ProductShortName
