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

## Workshop S7: modo regalo

Punto de partida del workshop de la sesión 7. Busca los comentarios `WORKSHOP · Bloque N`. La guía es `Sesion-07-Workshop-Modo-Regalo.pdf`.

| Archivo | Qué se agrega |
| --- | --- |
| `react/shared/giftContext.tsx` | El contexto `GiftContext` y el hook `useGift()` (Bloque 1). |
| `react/GiftProvider.tsx` | El Provider con `localStorage` (`sirena.giftMode`) (Bloque 1). |
| `react/GiftNotice.tsx` | El lector con la prop `variant`: `header` (Bloque 1), `shelf` y `pdp` (Bloque 2), `minicart` (Bloque 3). |
| `react/GiftModeToggle.tsx` | El botón de `/regalos` (Bloques 2 y 3). |
| `react/shared/giftCustomData.ts` | El hook `useSaveGift()` (Bloque 3). |
| `store/interfaces.json` | **Bloque 1:** `gift-provider` y `gift-notice`. **Bloque 2:** `gift-mode-toggle`. Es JSON puro y no admite comentarios: por eso el punto de inserción está aquí y en el comentario de cada componente. |

Sin dependencias nuevas: `vtex.css-handles` y `vtex.order-manager` ya están en `manifest.json`.
