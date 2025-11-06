import { PopupProvider } from '@/lib/popup'
import { LayoutPopup } from '@/lib/popup/layout/layout'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

export const Route = createRootRoute({
  component: () => (
    <>
      <PopupProvider layoutPopup={<LayoutPopup />}>
        <Outlet />
      </PopupProvider>
      <TanStackRouterDevtools />
    </>
  ),
})
