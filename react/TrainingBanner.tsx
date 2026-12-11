import React, { useMemo } from 'react'
import { useCssHandles, applyModifiers } from 'vtex.css-handles'

/**
 * CSS handles exposed by this block. The theme can style each one
 * from styles/css/experimentality.store-components.css (e.g. `.title { ... }`).
 */
const CSS_HANDLES = [
  'container',
  'image',
  'content',
  'title',
  'description',
  'button',
] as const

type Variant = 'light' | 'dark' | 'brand'
type Alignment = 'left' | 'center' | 'right'

/**
 * Props come from two places:
 * 1. The block declaration in the theme (store/blocks/*.jsonc).
 * 2. The Site Editor, using store/contentSchemas.json.
 * The Site Editor value wins when both are set.
 */
interface Props {
  title?: string
  description?: string
  imageUrl?: string
  imageAlt?: string
  showButton?: boolean
  buttonText?: string
  buttonLink?: string
  variant?: Variant
  alignment?: Alignment
  backgroundColor?: string
  textColor?: string
}

// Default look per variant, using VTEX design tokens (Tachyons classes)
const VARIANT_CLASSES: Record<Variant, string> = {
  light: 'bg-base c-on-base',
  dark: 'bg-base--inverted c-on-base--inverted',
  brand: 'bg-action-primary c-on-action-primary',
}

const ALIGNMENT_CLASSES: Record<Alignment, string> = {
  left: 'tl items-start',
  center: 'tc items-center',
  right: 'tr items-end',
}

function TrainingBanner({
  title = 'Hello from a React block',
  description = 'This text can be edited in the Site Editor.',
  imageUrl,
  imageAlt = '',
  showButton = true,
  buttonText = 'Learn more',
  buttonLink = '/',
  variant = 'light',
  alignment = 'center',
  backgroundColor,
  textColor,
}: Props) {
  const { handles } = useCssHandles(CSS_HANDLES)

  // Optional colors from the Site Editor override the variant colors
  const containerStyle = useMemo(
    () => ({
      backgroundColor: backgroundColor || undefined,
      color: textColor || undefined,
    }),
    [backgroundColor, textColor]
  )

  // Adds ".container--light | --dark | --brand" so the theme can style each variant
  const containerClass = `${applyModifiers(handles.container, variant)} ${
    VARIANT_CLASSES[variant]
  } flex flex-column flex-row-ns items-center pa7 br3`

  return (
    <section className={containerClass} style={containerStyle}>
      {imageUrl && (
        <img
          className={`${handles.image} w-100 w-40-ns mb5 mb0-ns mr6-ns br2`}
          src={imageUrl}
          alt={imageAlt}
        />
      )}

      <div
        className={`${handles.content} flex flex-column flex-grow-1 ${ALIGNMENT_CLASSES[alignment]}`}
      >
        <h2 className={`${handles.title} t-heading-2 mt0 mb4`}>{title}</h2>

        {description && (
          <p className={`${handles.description} t-body mt0 mb5`}>
            {description}
          </p>
        )}

        {showButton && buttonText && (
          <a
            className={`${handles.button} dib ph6 pv4 br2 bg-action-secondary c-on-action-secondary no-underline t-action`}
            href={buttonLink}
          >
            {buttonText}
          </a>
        )}
      </div>
    </section>
  )
}

export default TrainingBanner
