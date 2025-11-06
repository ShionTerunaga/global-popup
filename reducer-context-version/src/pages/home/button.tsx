import { Box } from '@/components/ui'
import { usePopup } from '@/lib/popup'

export function OpenPopupButton() {
  const { openPopup } = usePopup()

  return (
    <button
      onClick={() =>
        openPopup({
          children: <Box>Hello World</Box>,
        })
      }
    >
      Show Global Popup
    </button>
  )
}
