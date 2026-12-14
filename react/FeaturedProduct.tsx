import React from 'react'
import { useQuery } from 'react-apollo'
import { FormattedMessage, defineMessages } from 'react-intl'
import { FormattedCurrency } from 'vtex.format-currency'
import { useCssHandles } from 'vtex.css-handles'

import PRODUCT_QUERY from './graphql/product.gql'
import QuickAddToCart from './QuickAddToCart'

// Static ids so the react builder can extract them (messages builder)
const messages = defineMessages({
  loading: { id: 'store/featured-product.loading' },
  notFound: { id: 'store/featured-product.notFound' },
  unavailable: { id: 'store/featured-product.unavailable' },
})

const CSS_HANDLES = [
  'featuredProduct',
  'featuredProductTitle',
  'featuredProductImage',
  'featuredProductName',
  'featuredProductPrice',
  'featuredProductListPrice',
  'featuredProductMessage',
] as const

interface Seller {
  sellerId: string
  commertialOffer: {
    // Search prices come in currency units, not in cents
    Price: number
    ListPrice: number
    AvailableQuantity: number
  }
}

interface Item {
  itemId: string
  images: Array<{ imageUrl: string; imageLabel?: string }>
  sellers: Seller[]
}

interface ProductQueryData {
  product: {
    productId: string
    productName: string
    linkText: string
    items: Item[]
  } | null
}

interface ProductQueryVariables {
  slug: string
}

/**
 * title and slug are editable in the Site Editor (FeaturedProduct.schema).
 * Fixed texts (loading, not found, out of stock) come from the messages builder.
 */
interface Props {
  title?: string
  // Product slug: the part of the URL before /p
  slug?: string
}

function FeaturedProduct({ title = 'Featured product', slug }: Props) {
  const { handles } = useCssHandles(CSS_HANDLES)

  // Custom query: runs on render; skip it while there is no slug
  const { data, loading, error } = useQuery<
    ProductQueryData,
    ProductQueryVariables
  >(PRODUCT_QUERY, {
    variables: { slug: slug ?? '' },
    skip: !slug,
  })

  const product = data?.product
  const item = product?.items?.[0]
  const seller = item?.sellers?.find(
    (s) => s.commertialOffer.AvailableQuantity > 0
  )
  const image = item?.images?.[0]

  let message: { id: string } | null = null

  if (loading) {
    message = messages.loading
  } else if (!slug || error || !product || !item) {
    message = messages.notFound
  }

  return (
    <section className={`${handles.featuredProduct} mw6 center pa6 br3 ba b--muted-4`}>
      {title && (
        <h3 className={`${handles.featuredProductTitle} t-heading-4 mt0 mb5`}>
          {title}
        </h3>
      )}

      {message ? (
        <p className={`${handles.featuredProductMessage} t-body c-muted-1`}>
          <FormattedMessage {...message} />
        </p>
      ) : (
        <>
          {image && (
            <img
              className={`${handles.featuredProductImage} w-100 br2 mb4`}
              src={image.imageUrl}
              alt={image.imageLabel ?? product?.productName ?? ''}
            />
          )}

          <a
            className={`${handles.featuredProductName} db t-heading-5 c-on-base no-underline mb3`}
            href={`/${product?.linkText}/p`}
          >
            {product?.productName}
          </a>

          {seller ? (
            <>
              <p className={`${handles.featuredProductPrice} t-heading-5 mv2`}>
                {seller.commertialOffer.ListPrice >
                  seller.commertialOffer.Price && (
                  <span
                    className={`${handles.featuredProductListPrice} t-small c-muted-1 strike mr3`}
                  >
                    <FormattedCurrency value={seller.commertialOffer.ListPrice} />
                  </span>
                )}
                <FormattedCurrency value={seller.commertialOffer.Price} />
              </p>

              <QuickAddToCart skuId={item?.itemId} seller={seller.sellerId} />
            </>
          ) : (
            <p className={`${handles.featuredProductMessage} t-body c-danger`}>
              <FormattedMessage {...messages.unavailable} />
            </p>
          )}
        </>
      )}
    </section>
  )
}

FeaturedProduct.schema = {
  title: 'admin/editor.featured-product.title',
  description: 'admin/editor.featured-product.description',
  type: 'object',
  properties: {
    title: {
      title: 'admin/editor.featured-product.field.title',
      type: 'string',
      default: 'Featured product',
    },
    slug: {
      title: 'admin/editor.featured-product.field.slug',
      description: 'admin/editor.featured-product.field.slugHint',
      type: 'string',
    },
  },
}

export default FeaturedProduct
