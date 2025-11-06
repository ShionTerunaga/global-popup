import type { ReactNode } from 'react'
import type { PopupState } from './types'

export const popupStore = (function () {
  let state: PopupState = { isOpen: false }
  const listeners = new Set<() => void>()

  function getSnapshot(): PopupState {
    return state
  }

  function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  function showPopup(content: ReactNode) {
    state = { isOpen: true, content }

    listeners.forEach((l) => l())
  }

  function hidePopup() {
    state = { isOpen: false }

    listeners.forEach((l) => l())
  }

  return {
    getSnapshot,
    subscribe,
    showPopup,
    hidePopup,
  }
})()
