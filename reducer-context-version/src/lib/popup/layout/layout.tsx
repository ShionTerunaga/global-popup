import { usePopup } from '../hooks/popup'

export function LayoutPopup() {
  const { openState, closePopup } = usePopup()

  return (
    <>
      {openState.isOpen && (
        <div style={overlayStyle} onClick={() => closePopup()}>
          <div style={contentStyle} onClick={(e) => e.stopPropagation()}>
            {openState.children}
          </div>
        </div>
      )}
    </>
  )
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
