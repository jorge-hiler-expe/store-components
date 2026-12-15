// WORKSHOP · Bloques 1, 2 y 3: gift-notice block, the single reader of the
// gift context. Register it in store/interfaces.json ("gift-notice").
//
// What goes here:
// - Prop variant: 'header' (block 1), 'shelf' and 'pdp' (block 2),
//   'minicart' with a "Quitar" button (block 3).
// - Nothing when the gift mode is off; a notice when it is on, with the
//   CSS handle giftNotice and the variant as modifier.

type Variant = 'header'

interface Props {
  variant?: Variant
}

// TODO (WORKSHOP · Bloque 1): read the gift context and render the notice
function GiftNotice(_props: Props) {
  return null
}

export default GiftNotice
