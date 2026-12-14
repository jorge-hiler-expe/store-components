# store-components

App de componentes React para la capacitación VTEX IO de Sirena. Expone bloques que el theme (`training-theme`) usa en sus páginas.

- **Builders:** `react`, `store`, `messages`
- **Vendor:** `experimentality`. Cámbialo por el nombre de la cuenta donde vas a linkear.

```
store-components/
├── manifest.json
├── store/
│   ├── interfaces.json      Bloques que expone la app
│   └── contentSchemas.json  Schema del Site Editor de training-banner
├── messages/                Textos del Site Editor (es, en, pt y context)
└── react/
    ├── TrainingBanner.tsx   Banner con CSS handles
    ├── CityList.tsx         Lista de ciudades editable en el Site Editor (CityList.schema)
    ├── ProductShortName.tsx Nombre corto del producto con useProduct
    ├── FeaturedProduct.tsx  Producto por slug con una query propia (react-apollo + graphql/product.gql)
    ├── QuickAddToCart.tsx   Agregar al carrito con el hook de vtex.order-items
    └── QuickAddToCartMutation.tsx  Lo mismo con useMutation(MutationAddToCart) + setOrderForm
```

| Bloque | Componente |
| --- | --- |
| `training-banner` | `TrainingBanner` |
| `city-list` | `CityList` |
| `product-short-name` | `ProductShortName` |
| `featured-product` | `FeaturedProduct` |
| `quick-add-to-cart` | `QuickAddToCart` |
| `quick-add-to-cart-mutation` | `QuickAddToCartMutation` |

## Sesión 5: CSS handles, mensajes y GraphQL

- `featured-product`, `quick-add-to-cart` y `quick-add-to-cart-mutation` se usan en la página `/session-5` del theme.
- Los textos del storefront usan ids `store/…` en `messages/` y se pueden sobrescribir con la mutation `saveV2` de `vtex.messages`.
- `react/package.json` incluye `react-apollo`, `graphql` y `react-intl` solo para los tipos; `react/typings/gql.d.ts` permite importar archivos `.gql`.

## Cómo linkear

Siempre en un workspace de desarrollo, nunca en `master`. Linkea esta app antes que el theme, porque el theme depende de ella.

```powershell
vtex use tunombre
```

```powershell
vtex link
```

## Workshop: barra de envío gratis

Esta app es el punto de partida del workshop. En ella se crea el bloque `free-shipping-bar`, que lee el carrito con `useOrderForm`. La guía paso a paso es `Sesion-04-Workshop-Barra-Envio-Gratis.pdf`.

| Archivo | Qué se agrega |
| --- | --- |
| `manifest.json` | Dependencias `vtex.order-manager` y `vtex.format-currency` (Paso 1). |
| `store/interfaces.json` | El bloque `free-shipping-bar` (Paso 1). |
| `react/FreeShippingBar.tsx` | El componente: primero estático (Paso 1), luego con el carrito (Paso 3) y el schema del Site Editor (Paso 4). |
| `messages/*.json` | Los textos del Site Editor (Paso 4). |

`react/typings/` ya trae los tipos de `vtex.order-manager` y `vtex.format-currency` para que el editor reconozca los imports.
