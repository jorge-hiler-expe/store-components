// WORKSHOP · Bloque 3: useSaveGift(), shared by GiftModeToggle and the
// minicart variant of GiftNotice.
//
// What goes here:
// - Change the gift context (setGift).
// - Save the field isGift of the app sirena-gift in the customData of the
//   orderForm (vtex.order-manager), as a string.
// - Skip the cart while it is still the placeholder "default-order-form".

// TODO (WORKSHOP · Bloque 3): implement the hook
export function useSaveGift(): (value: boolean) => Promise<void> {
  return async function saveGift() {
    // TODO (WORKSHOP · Bloque 3)
  }
}
