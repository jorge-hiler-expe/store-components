import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

/**
 * CSS handles are shared by every component of this app
 * (experimentality-store-components-0-x-{handle}), so they are prefixed
 * with "cityList" to avoid clashing with the banner handles.
 */
const CSS_HANDLES = [
  'cityList',
  'cityListTitle',
  'cityListItems',
  'cityListItem',
  'cityListName',
  'cityListRegion',
  'cityListEmpty',
] as const

interface City {
  // Only used by the Site Editor to label each row of the list
  __editorItemTitle?: string
  name: string
  region?: string
}

/**
 * Props come from the block declaration in the theme and from the
 * Site Editor (store/contentSchemas.json → definitions.CityList).
 */
interface Props {
  title?: string
  cities?: City[]
  emptyMessage?: string
}

function CityList({
  title = 'Cities where we deliver',
  cities = [],
  emptyMessage = 'No cities yet. Add them in the Site Editor.',
}: Props) {
  const { handles } = useCssHandles(CSS_HANDLES)

  // The Site Editor can save rows with an empty name: skip them
  const validCities = cities.filter((city) => city?.name?.trim())

  return (
    <section className={`${handles.cityList} mw8 center pa5`}>
      {title && (
        <h2 className={`${handles.cityListTitle} t-heading-3 c-on-base tc mt0 mb5`}>
          {title}
        </h2>
      )}

      {validCities.length === 0 ? (
        <p className={`${handles.cityListEmpty} t-body c-muted-1 tc`}>
          {emptyMessage}
        </p>
      ) : (
        <ul className={`${handles.cityListItems} list pa0 ma0 flex flex-wrap justify-center`}>
          {validCities.map((city, index) => (
            <li
              key={`${city.name}-${index}`}
              className={`${handles.cityListItem} ma2 pa4 br3 ba b--muted-4 tc`}
            >
              <span className={`${handles.cityListName} db t-heading-5 c-on-base`}>
                {city.name}
              </span>
              {city.region && (
                <span className={`${handles.cityListRegion} db t-small c-muted-1 mt1`}>
                  {city.region}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/**
 * JSON Schema read by the Site Editor: it generates the form
 * to edit the title and the list of cities without touching code.
 * Titles are message ids translated in messages/{locale}.json.
 */
CityList.schema = {
  title: 'admin/editor.city-list.title',
  description: 'admin/editor.city-list.description',
  type: 'object',
  properties: {
    title: {
      title: 'admin/editor.city-list.field.title',
      type: 'string',
      default: 'Cities where we deliver',
    },
    emptyMessage: {
      title: 'admin/editor.city-list.field.emptyMessage',
      type: 'string',
      default: 'No cities yet. Add them in the Site Editor.',
    },
    cities: {
      title: 'admin/editor.city-list.field.cities',
      type: 'array',
      items: {
        title: 'admin/editor.city-list.field.city',
        type: 'object',
        properties: {
          // Special field: the Site Editor shows its value as the row label
          // in the list, instead of a generic "Item"
          __editorItemTitle: {
            title: 'admin/editor.city-list.field.editorItemTitle',
            type: 'string',
          },
          name: {
            title: 'admin/editor.city-list.field.name',
            type: 'string',
          },
          region: {
            title: 'admin/editor.city-list.field.region',
            type: 'string',
          },
        },
      },
    },
  },
}

export default CityList
