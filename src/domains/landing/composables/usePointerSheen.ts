/** Feeds pointer position (as percentages) to `--pointer-x/y` for card hover lighting. */
export function usePointerSheen() {
  function onPointerMove(event: PointerEvent): void {
    const card = event.currentTarget
    if (!(card instanceof HTMLElement)) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width) * 100}%`)
    card.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height) * 100}%`)
  }
  return { onPointerMove }
}
