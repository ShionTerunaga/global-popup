import { Box } from '@/components/ui'
import { useGlobalPopup } from '@/lib/popup'

export function OpenPopupButton() {
  const { show } = useGlobalPopup()

  return (
    <button onClick={() => show(<Box>Hello World</Box>)}>
      Show Global Popup
    </button>
  )
}
