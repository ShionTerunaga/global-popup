import type { ReactNode } from 'react'

interface OpenPopup {
  isOpen: true
  content: ReactNode
}

interface ClosedPopup {
  isOpen: false
}

export type PopupState = OpenPopup | ClosedPopup
