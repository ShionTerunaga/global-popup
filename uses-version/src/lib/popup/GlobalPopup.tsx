import React from 'react'
import { createPortal } from 'react-dom'
import { useGlobalPopup } from './useGlobalPopup'

export function GlobalPopup() {
  const popup = useGlobalPopup()

  if (!popup.isOpen) return null

  const { content, hide } = popup

  const overlay = (
    <div style={overlayStyle} onClick={() => hide()}>
      <div style={contentStyle} onClick={(e) => e.stopPropagation()}>
        {content}
      </div>
    </div>
  )

  return createPortal(overlay, document.body)
}

const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  background: 'rgba(0,0,0,0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 9999,
}

const contentStyle: React.CSSProperties = {
  background: '#fff',
  padding: '16px',
  borderRadius: 8,
  maxWidth: '90%',
  maxHeight: '90%',
  overflow: 'auto',
}
