import { useSyncExternalStore } from 'react'
import { popupStore } from './store'
import type { PopupState } from './types'

export type UseGlobalPopupReturn = PopupState & {
  show: typeof popupStore.showPopup
  hide: typeof popupStore.hidePopup
}

export function useGlobalPopup(): UseGlobalPopupReturn {
  const state = useSyncExternalStore(
    popupStore.subscribe,
    popupStore.getSnapshot,
  )
  return { ...state, show: popupStore.showPopup, hide: popupStore.hidePopup }
}
